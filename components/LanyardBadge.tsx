"use client";

import React, {
  Component,
  type ReactNode,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import * as THREE from "three";
import {
  Canvas,
  extend,
  useFrame,
  useThree,
  type ThreeElement,
  type ThreeEvent,
} from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  type RapierRigidBody,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import { KRAKENAURA_QR_PATH, KRAKENAURA_QR_SIZE } from "@/data/qr";
import { useLanguage, type Lang } from "./LanguageProvider";

// Official Lumen Studio mark paths (viewBox="0 0 100 100")
const LUMEN_PATH_MAIN = "M14 12 H38 V64 H86 V76 L74 88 H14 Z";
const LUMEN_PATH_PRISM = "M56 12 H86 V42 H68 L56 30 Z";

extend({ MeshLineGeometry, MeshLineMaterial });

declare module "@react-three/fiber" {
  interface ThreeElements {
    meshLineGeometry: ThreeElement<typeof MeshLineGeometry>;
    meshLineMaterial: ThreeElement<typeof MeshLineMaterial>;
  }
}

const CARD_WIDTH = 1.66;
const CARD_HEIGHT = 2.42;
const CARD_RADIUS = 0.11;
// Core depth 0.024 + bevelThickness 0.008 on each side => exact ±0.020 surface
const CARD_CORE_DEPTH = 0.024;
const CARD_BEVEL_THICKNESS = 0.008;
const CARD_FACE_Z = CARD_CORE_DEPTH / 2 + CARD_BEVEL_THICKNESS + 0.0005; // ±0.0205

interface ExtendedRigidBody extends RapierRigidBody {
  lerped?: THREE.Vector3;
}

interface CardTextures {
  front: THREE.CanvasTexture;
  back: THREE.CanvasTexture;
  band: THREE.CanvasTexture;
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;

  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);

  return shape;
}

function createNormalizedCardFaceGeometry(
  width: number,
  height: number,
  radius: number
): THREE.ShapeGeometry {
  const shape = createRoundedRectShape(width, height, radius);
  const geometry = new THREE.ShapeGeometry(shape, 24);
  const posAttr = geometry.getAttribute("position");
  const uvs = new Float32Array(posAttr.count * 2);

  for (let i = 0; i < posAttr.count; i += 1) {
    const px = posAttr.getX(i);
    const py = posAttr.getY(i);
    uvs[i * 2] = (px + width / 2) / width;
    uvs[i * 2 + 1] = (py + height / 2) / height;
  }

  geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  return geometry;
}

function createCardCoreGeometry(width: number, height: number, radius: number): THREE.ExtrudeGeometry {
  const shape = createRoundedRectShape(width, height, radius);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: CARD_CORE_DEPTH,
    bevelEnabled: true,
    bevelThickness: CARD_BEVEL_THICKNESS,
    bevelSize: 0.008,
    bevelSegments: 4,
    curveSegments: 24,
  });
  geometry.translate(0, 0, -CARD_CORE_DEPTH / 2);
  geometry.computeVertexNormals();
  return geometry;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawKrakenMark(
  ctx: CanvasRenderingContext2D,
  originX: number,
  originY: number,
  cellSize: number
): void {
  const matrix: number[][] = [
    [0, 1, 0, 1, 0],
    [1, 0, 1, 0, 1],
    [0, 1, 2, 1, 0],
    [1, 0, 1, 0, 1],
    [0, 1, 0, 1, 0],
  ];

  const gap = Math.max(1.5, Math.round(cellSize * 0.16));
  const block = cellSize - gap;

  for (let row = 0; row < matrix.length; row += 1) {
    for (let col = 0; col < matrix[row].length; col += 1) {
      const value = matrix[row][col];
      if (value === 0) continue;
      ctx.fillStyle = value === 2 ? "#3E7B5E" : "#ECEBE6";
      ctx.fillRect(originX + col * cellSize, originY + row * cellSize, block, block);
    }
  }
}

function drawLumenMark(
  ctx: CanvasRenderingContext2D,
  originX: number,
  originY: number,
  size: number
): void {
  const scale = size / 100;
  ctx.save();
  ctx.translate(originX, originY);
  ctx.scale(scale, scale);

  ctx.fillStyle = "#ECEBE6";
  ctx.fill(new Path2D(LUMEN_PATH_MAIN));

  ctx.fillStyle = "#3B82F6";
  ctx.fill(new Path2D(LUMEN_PATH_PRISM));

  ctx.restore();
}

function drawRealQrCode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  boxSize: number
): void {
  // Generous quiet zone so mobile cameras reliably scan https://krakenaura.github.io
  const quietModules = 2.5;
  const totalModules = KRAKENAURA_QR_SIZE + quietModules * 2;
  const moduleSize = boxSize / totalModules;
  const qrOffset = quietModules * moduleSize;

  drawRoundedRectPath(ctx, x, y, boxSize, boxSize, 18);
  ctx.fillStyle = "#F5F4F0";
  ctx.fill();

  const qrPath = new Path2D(KRAKENAURA_QR_PATH);
  ctx.save();
  ctx.translate(x + qrOffset, y + qrOffset);
  ctx.scale(moduleSize, moduleSize);
  ctx.fillStyle = "#0B0B0C";
  ctx.fill(qrPath);
  ctx.restore();
}

function createFrontCardTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 1492;
  const scale = 2;
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }
  ctx.scale(scale, scale);

  // Tactile warm graphite surface
  const bgGrad = ctx.createLinearGradient(0, 0, width * 0.4, height);
  bgGrad.addColorStop(0, "#1A1917");
  bgGrad.addColorStop(0.55, "#131211");
  bgGrad.addColorStop(1, "#0E0D0C");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle matte grain weave
  ctx.strokeStyle = "rgba(236, 235, 230, 0.022)";
  ctx.lineWidth = 1;
  for (let i = -height; i < width + height; i += 28) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + height * 0.42, height);
    ctx.stroke();
  }

  // Lanyard slot recess
  drawRoundedRectPath(ctx, width / 2 - 74, 48, 148, 22, 11);
  ctx.fillStyle = "#09090A";
  ctx.fill();
  ctx.strokeStyle = "#32302C";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Inner warm hairline frame
  drawRoundedRectPath(ctx, 40, 40, width - 80, height - 80, 42);
  ctx.strokeStyle = "#2E2C28";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Subtle holographic foil corner sheen accent
  const foilGrad = ctx.createLinearGradient(60, 260, width - 60, 900);
  foilGrad.addColorStop(0, "rgba(201, 154, 91, 0.0)");
  foilGrad.addColorStop(0.45, "rgba(201, 154, 91, 0.055)");
  foilGrad.addColorStop(0.65, "rgba(127, 185, 155, 0.05)");
  foilGrad.addColorStop(1, "rgba(127, 185, 155, 0.0)");
  ctx.fillStyle = foilGrad;
  drawRoundedRectPath(ctx, 42, 42, width - 84, height - 84, 40);
  ctx.fill();

  // Top mark row
  drawKrakenMark(ctx, 88, 134, 15);
  ctx.fillStyle = "#ECEBE6";
  ctx.font = '600 34px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.textBaseline = "middle";
  ctx.fillText("@KrakenAura", 182, 171);

  // Quiet status text right side
  ctx.beginPath();
  ctx.arc(width - 294, 171, 7, 0, Math.PI * 2);
  ctx.fillStyle = "#3E7B5E";
  ctx.fill();
  ctx.fillStyle = "#C9C6BE";
  ctx.font = '500 28px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("Open for work", width - 274, 172);

  // Main identity block
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#ECEBE6";
  ctx.font = '700 102px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("Abdul", 88, 420);
  ctx.fillText("Karim", 88, 526);

  ctx.fillStyle = "#C9C6BE";
  ctx.font = '500 38px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("Web Developer · Lumen Studio", 88, 608);

  // Brass location marker
  ctx.fillStyle = "#C99A5B";
  ctx.fillRect(88, 658, 14, 14);
  ctx.fillStyle = "#A3A098";
  ctx.font = '500 30px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.fillText("Indonesia · UTC+8", 118, 675);

  // Concise stack panel
  drawRoundedRectPath(ctx, 88, 760, width - 176, 178, 22);
  ctx.fillStyle = "rgba(255, 252, 246, 0.035)";
  ctx.fill();
  ctx.strokeStyle = "#302E2A";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#ECEBE6";
  ctx.font = '600 32px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.fillText("PHP · Laravel · JS · MySQL · Figma", 122, 836);

  ctx.fillStyle = "#7FB99B";
  ctx.font = '500 27px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("AI-augmented: Next.js, Kotlin, Python", 122, 892);

  // Scannable real QR footer
  drawRealQrCode(ctx, 88, 1084, 276);

  ctx.fillStyle = "#A3A098";
  ctx.font = '500 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("Scan to open portfolio", 398, 1148);

  ctx.fillStyle = "#ECEBE6";
  ctx.font = '600 34px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.fillText("krakenaura.github.io", 398, 1212);

  ctx.fillStyle = "#C9C6BE";
  ctx.font = '400 26px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.fillText("github.com/KrakenAura", 398, 1268);

  ctx.fillStyle = "#C99A5B";
  ctx.font = '500 25px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("Click pass to read reverse", 398, 1332);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.anisotropy = 16;
  texture.needsUpdate = true;
  return texture;
}

function createBackCardTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 1492;
  const scale = 2;
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }
  ctx.scale(scale, scale);

  // Deep warm espresso-graphite reverse
  ctx.fillStyle = "#11100E";
  ctx.fillRect(0, 0, width, height);

  // Matte brushed magnetic strip
  ctx.fillStyle = "#1D1B18";
  ctx.fillRect(0, 146, width, 118);
  ctx.fillStyle = "#2E2B26";
  ctx.fillRect(0, 146, width, 2);
  ctx.fillRect(0, 264, width, 2);

  // Inner border
  drawRoundedRectPath(ctx, 40, 40, width - 80, height - 80, 42);
  ctx.strokeStyle = "#2C2A26";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Official Lumen Studio mark & studio identity
  drawLumenMark(ctx, width / 2 - 62, 378, 124);

  ctx.textAlign = "center";
  ctx.fillStyle = "#ECEBE6";
  ctx.font = '700 54px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("Lumen Studio", width / 2, 574);

  ctx.fillStyle = "#A3A098";
  ctx.font = '500 28px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("Web & brand work · Indonesia (UTC+8)", width / 2, 632);

  // Clean stack & details block (no numeric indexes)
  ctx.textAlign = "left";
  drawRoundedRectPath(ctx, 92, 736, width - 184, 430, 24);
  ctx.fillStyle = "#171614";
  ctx.fill();
  ctx.strokeStyle = "#2E2C28";
  ctx.lineWidth = 2;
  ctx.stroke();

  const entries: readonly [string, string, string][] = [
    ["Core stack", "PHP · Laravel · JS · MySQL · Figma", "#7FB99B"],
    ["AI-augmented", "Next.js · Kotlin · Python workflows", "#C99A5B"],
    ["Flagship work", "Rotera · Kura · NARA Coffee & Space", "#ECEBE6"],
  ];

  entries.forEach(([label, detail, color], idx) => {
    const y = 824 + idx * 124;
    ctx.fillStyle = color;
    ctx.font = '500 25px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(label, 134, y);

    ctx.fillStyle = "#ECEBE6";
    ctx.font = '600 32px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
    ctx.fillText(detail, 134, y + 48);
  });

  // Footer contact line
  ctx.textAlign = "center";
  ctx.fillStyle = "#ECEBE6";
  ctx.font = '500 29px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.fillText("akarim18641@gmail.com", width / 2, 1296);

  ctx.fillStyle = "#A3A098";
  ctx.font = '400 26px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.fillText("krakenaura.github.io  ·  Indonesia · UTC+8", width / 2, 1354);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.anisotropy = 16;
  texture.needsUpdate = true;
  return texture;
}

function createLanyardBandTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 256;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  // Warm charcoal woven nylon strap
  ctx.fillStyle = "#1A1917";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(236, 235, 230, 0.048)";
  ctx.lineWidth = 3;
  for (let x = -height; x < width + height; x += 22) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + height, height);
    ctx.stroke();
  }

  // Muted sage outer stitching + fine brass accent thread
  ctx.fillStyle = "#3E7B5E";
  ctx.fillRect(0, 14, width, 9);
  ctx.fillRect(0, height - 23, width, 9);

  ctx.fillStyle = "rgba(201, 154, 91, 0.65)";
  ctx.fillRect(0, 28, width, 3);
  ctx.fillRect(0, height - 31, width, 3);

  ctx.fillStyle = "#ECEBE6";
  ctx.font = '600 48px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  ctx.fillText("KRAKENAURA  ·  LUMEN STUDIO", width / 2, height / 2 + 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  texture.needsUpdate = true;
  return texture;
}

function buildAllTextures(): CardTextures {
  return {
    front: createFrontCardTexture(),
    back: createBackCardTexture(),
    band: createLanyardBandTexture(),
  };
}

interface BandProps {
  maxSpeed?: number;
  minSpeed?: number;
  reducedMotion?: boolean;
  isFlipped: boolean;
  onToggleFlip: () => void;
  onCursorChange: (cursor: "auto" | "grab" | "grabbing") => void;
}

function Band({
  maxSpeed = 50,
  minSpeed = 10,
  reducedMotion = false,
  isFlipped,
  onToggleFlip,
  onCursorChange,
}: BandProps) {
  const band = useRef<THREE.Mesh<MeshLineGeometry, MeshLineMaterial>>(null!);
  const fixed = useRef<ExtendedRigidBody>(null!);
  const j1 = useRef<ExtendedRigidBody>(null!);
  const j2 = useRef<ExtendedRigidBody>(null!);
  const j3 = useRef<ExtendedRigidBody>(null!);
  const card = useRef<ExtendedRigidBody>(null!);

  const vec = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const frontWorld = useMemo(() => new THREE.Vector3(), []);
  const cardQuat = useMemo(() => new THREE.Quaternion(), []);
  const dragOffset = useMemo(() => new THREE.Vector3(), []);
  const lastDragPos = useMemo(() => new THREE.Vector3(), []);
  const releaseVelocity = useMemo(() => new THREE.Vector3(), []);
  const pointerDownRef = useRef<{ x: number; y: number; time: number } | null>(null);

  const { size } = useThree();
  const [dragged, setDragged] = useState(false);
  const [hovered, setHovered] = useState(false);
  const initialResolution = useMemo(() => new THREE.Vector2(800, 600), []);

  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
      ]),
    []
  );

  const cardCoreGeom = useMemo(
    () => createCardCoreGeometry(CARD_WIDTH, CARD_HEIGHT, CARD_RADIUS),
    []
  );
  const cardFaceGeom = useMemo(
    () =>
      createNormalizedCardFaceGeometry(
        CARD_WIDTH - 0.02,
        CARD_HEIGHT - 0.02,
        CARD_RADIUS - 0.01
      ),
    []
  );

  const [textures, setTextures] = useState<CardTextures>(() => buildAllTextures());
  const latestTexturesRef = useRef<CardTextures>(textures);

  // Redraw crisp canvas textures once web fonts (Plus Jakarta Sans & JetBrains Mono) load
  useEffect(() => {
    let active = true;
    const waitForFonts = async () => {
      if (typeof document !== "undefined" && document.fonts?.ready) {
        try {
          await document.fonts.ready;
        } catch {
          return;
        }
      }
      if (!active) return;

      const fresh = buildAllTextures();
      const old = latestTexturesRef.current;
      latestTexturesRef.current = fresh;
      setTextures(fresh);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          old.front.dispose();
          old.back.dispose();
          old.band.dispose();
        });
      });
    };

    void waitForFonts();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      cardCoreGeom.dispose();
      cardFaceGeom.dispose();
      latestTexturesRef.current.front.dispose();
      latestTexturesRef.current.back.dispose();
      latestTexturesRef.current.band.dispose();
    };
  }, [cardCoreGeom, cardFaceGeom]);

  useEffect(() => {
    if (dragged) {
      onCursorChange("grabbing");
    } else if (hovered) {
      onCursorChange("grab");
    } else {
      onCursorChange("auto");
    }
    return () => {
      onCursorChange("auto");
    };
  }, [hovered, dragged, onCursorChange]);

  useEffect(() => {
    if (!dragged) return;
    const handleGlobalRelease = () => {
      setDragged(false);
    };
    window.addEventListener("pointerup", handleGlobalRelease);
    window.addEventListener("blur", handleGlobalRelease);
    return () => {
      window.removeEventListener("pointerup", handleGlobalRelease);
      window.removeEventListener("blur", handleGlobalRelease);
    };
  }, [dragged]);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.85]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.85]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.85]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.42, 0]]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (dragged && card.current) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));

      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());

      const targetX = THREE.MathUtils.clamp(vec.x - dragOffset.x, -1.1, 1.1);
      const targetY = THREE.MathUtils.clamp(vec.y - dragOffset.y, -0.38, 1.35);
      const targetZ = THREE.MathUtils.clamp(vec.z - dragOffset.z, -0.5, 0.7);

      releaseVelocity
        .set(targetX - lastDragPos.x, targetY - lastDragPos.y, targetZ - lastDragPos.z)
        .divideScalar(Math.max(dt, 0.008));
      lastDragPos.set(targetX, targetY, targetZ);

      card.current.setNextKinematicTranslation({
        x: targetX,
        y: targetY,
        z: targetZ,
      });
    }

    if (fixed.current && j1.current && j2.current && j3.current && card.current && band.current) {
      [j1, j2].forEach((ref) => {
        const body = ref.current;
        const pos = body.translation();
        if (!body.lerped) {
          body.lerped = new THREE.Vector3(pos.x, pos.y, pos.z);
        }
        const clampedDistance = Math.max(
          0.1,
          Math.min(1, body.lerped.distanceTo(vec.set(pos.x, pos.y, pos.z)))
        );
        body.lerped.lerp(
          vec.set(pos.x, pos.y, pos.z),
          dt * (minSpeed + clampedDistance * (maxSpeed - minSpeed))
        );
      });

      const j3Pos = j3.current.translation();
      const fixedPos = fixed.current.translation();

      curve.points[0].set(j3Pos.x, j3Pos.y, j3Pos.z);
      curve.points[1].copy(j2.current.lerped ?? vec.set(0, 2, 0));
      curve.points[2].copy(j1.current.lerped ?? vec.set(0, 2.8, 0));
      curve.points[3].set(fixedPos.x, fixedPos.y, fixedPos.z);

      band.current.geometry.setPoints(curve.getPoints(32));

      // Stable quaternion-based yaw target: locks either front (+Z) or back (-Z) cleanly
      if (!dragged) {
        const rotRaw = card.current.rotation();
        cardQuat.set(rotRaw.x, rotRaw.y, rotRaw.z, rotRaw.w);
        frontWorld.set(0, 0, 1).applyQuaternion(cardQuat);

        const lenXZ = Math.hypot(frontWorld.x, frontWorld.z);
        if (lenXZ > 0.05) {
          const fx = frontWorld.x / lenXZ;
          const fz = frontWorld.z / lenXZ;
          const tz = isFlipped ? -1 : 1;
          const crossY = -fx * tz;
          const dot = fz * tz;
          let err = Math.atan2(crossY, dot);

          // Break exact 180-degree symmetry in one consistent direction
          if (Math.abs(err) > 3.12 && dot < -0.99) {
            err = Math.PI;
          }

          const currentAng = card.current.angvel();
          ang.set(currentAng.x, currentAng.y, currentAng.z);

          if (Math.abs(err) > 0.004 || Math.abs(ang.y) > 0.004) {
            const gain = reducedMotion ? 16 : 9.5;
            const targetVelY = THREE.MathUtils.clamp(err * gain, -12, 12);
            const blend = reducedMotion ? 0.55 : 0.24;
            card.current.setAngvel(
              {
                x: ang.x,
                y: THREE.MathUtils.lerp(ang.y, targetVelY, blend),
                z: ang.z,
              },
              true
            );
          }
        }
      }
    }
  });

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const target = e.target as HTMLElement | null;
    target?.setPointerCapture?.(e.pointerId);

    pointerDownRef.current = {
      x: e.clientX,
      y: e.clientY,
      time: performance.now(),
    };

    if (!card.current) return;
    const t = card.current.translation();
    dragOffset.copy(e.point).sub(vec.set(t.x, t.y, t.z));
    lastDragPos.set(t.x, t.y, t.z);
    releaseVelocity.set(0, 0, 0);
    setDragged(true);
  };

  const handlePointerUp = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const target = e.target as HTMLElement | null;
    target?.releasePointerCapture?.(e.pointerId);
    setDragged(false);

    const down = pointerDownRef.current;
    pointerDownRef.current = null;

    if (down) {
      const dist = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      const elapsed = performance.now() - down.time;
      if (dist < 6 && elapsed < 350) {
        onToggleFlip();
        return;
      }
    }

    if (card.current) {
      card.current.wakeUp();
      const impulseScale = 0.042;
      card.current.applyImpulse(
        {
          x: THREE.MathUtils.clamp(releaseVelocity.x * impulseScale, -1.5, 1.5),
          y: THREE.MathUtils.clamp(releaseVelocity.y * impulseScale, -1.1, 1.1),
          z: THREE.MathUtils.clamp(releaseVelocity.z * impulseScale, -0.75, 0.75),
        },
        true
      );
    }
  };

  const segmentProps = {
    type: "dynamic" as const,
    canSleep: false,
    colliders: false as const,
    angularDamping: 4,
    linearDamping: 4,
  };

  return (
    <>
      <group position={[0, 3.85, 0]}>
        <RigidBody ref={fixed} type="fixed" canSleep={false} colliders={false} />

        <RigidBody position={[0, -0.85, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>

        <RigidBody position={[0, -1.7, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>

        <RigidBody position={[0, -2.55, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>

        <RigidBody
          position={[0, -3.97, 0]}
          ref={card}
          type={dragged ? "kinematicPosition" : "dynamic"}
          canSleep={false}
          colliders={false}
          angularDamping={4.4}
          linearDamping={3.6}
        >
          <CuboidCollider args={[0.83, 1.21, 0.04]} />

          <group
            onPointerOver={(e) => {
              e.stopPropagation();
              setHovered(true);
            }}
            onPointerOut={() => setHovered(false)}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            {/* Beveled graphite core (±0.020 total depth) */}
            <mesh geometry={cardCoreGeom} castShadow receiveShadow>
              <meshPhysicalMaterial
                color="#201E1B"
                metalness={0.55}
                roughness={0.34}
                clearcoat={0.45}
                clearcoatRoughness={0.26}
              />
            </mesh>

            {/* Front face flush at +0.0205 with subtle tilt-reactive iridescence */}
            <mesh geometry={cardFaceGeom} position={[0, 0, CARD_FACE_Z]} castShadow>
              <meshPhysicalMaterial
                map={textures.front}
                metalness={0.08}
                roughness={0.48}
                clearcoat={0.36}
                clearcoatRoughness={0.22}
                iridescence={0.24}
                iridescenceIOR={1.36}
                iridescenceThicknessRange={[180, 420]}
                polygonOffset
                polygonOffsetFactor={-1}
                polygonOffsetUnits={-1}
              />
            </mesh>

            {/* Back face flush at -0.0205 */}
            <mesh
              geometry={cardFaceGeom}
              position={[0, 0, -CARD_FACE_Z]}
              rotation={[0, Math.PI, 0]}
              castShadow
            >
              <meshPhysicalMaterial
                map={textures.back}
                metalness={0.08}
                roughness={0.5}
                clearcoat={0.32}
                clearcoatRoughness={0.24}
                iridescence={0.2}
                iridescenceIOR={1.34}
                iridescenceThicknessRange={[160, 380]}
                polygonOffset
                polygonOffsetFactor={-1}
                polygonOffsetUnits={-1}
              />
            </mesh>

            {/* Brushed dark metal clip & brass pin assembly */}
            <group position={[0, 1.22, 0]}>
              <mesh position={[0, -0.03, 0]} castShadow>
                <boxGeometry args={[0.26, 0.14, 0.075]} />
                <meshStandardMaterial color="#3B3833" metalness={0.86} roughness={0.26} />
              </mesh>

              <mesh position={[0, -0.03, 0.042]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.024, 0.024, 0.014, 16]} />
                <meshStandardMaterial color="#C99A5B" metalness={0.72} roughness={0.28} />
              </mesh>

              <mesh position={[0, 0.085, 0]} castShadow>
                <cylinderGeometry args={[0.068, 0.082, 0.1, 20]} />
                <meshStandardMaterial color="#504C45" metalness={0.88} roughness={0.22} />
              </mesh>

              <mesh position={[0, 0.18, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
                <torusGeometry args={[0.072, 0.016, 14, 32]} />
                <meshStandardMaterial color="#C8C4BB" metalness={0.92} roughness={0.2} />
              </mesh>
            </group>
          </group>
        </RigidBody>
      </group>

      {/* Woven strap */}
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          args={[{ resolution: initialResolution }]}
          color="#FFFFFF"
          depthTest={true}
          depthWrite={true}
          resolution={[size.width, size.height]}
          useMap={1}
          map={textures.band}
          repeat={[-3, 1]}
          lineWidth={0.76}
        />
      </mesh>
    </>
  );
}

function FallbackBadgeCard({
  isFlipped,
  onToggleFlip,
  lang,
}: {
  isFlipped: boolean;
  onToggleFlip: () => void;
  lang: Lang;
}) {
  const isId = lang === "id";
  return (
    <div className="flex h-full w-full flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-[300px]" style={{ perspective: "1000px" }}>
        <button
          type="button"
          onClick={onToggleFlip}
          aria-pressed={isFlipped}
          aria-label={
            isFlipped
              ? isId
                ? "Lihat sisi depan kartu"
                : "Show front of pass"
              : isId
                ? "Lihat sisi belakang kartu"
                : "Inspect back of pass"
          }
          className={`preserve-3d focus-ring relative block w-full cursor-pointer rounded-2xl text-left transition-transform duration-500 ${
            isFlipped ? "rotate-y-180" : ""
          }`}
        >
          {/* Front */}
          <div className="backface-hidden rounded-2xl border border-[#2E2C28] bg-[#141312] p-6 shadow-[0_24px_48px_rgba(0,0,0,0.55)]">
            <div className="mx-auto mb-5 h-2.5 w-16 rounded-full border border-[#2E2C28] bg-[#0B0B0C]" />
            <div className="flex items-center justify-between gap-2 pb-4">
              <span className="font-mono text-xs font-medium text-[#ECEBE6]">
                @KrakenAura
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#C9C6BE]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3E7B5E]" aria-hidden="true" />
                {isId ? "Terbuka untuk proyek" : "Open for work"}
              </span>
            </div>

            <div className="py-4">
              <p className="text-2xl font-bold tracking-tight text-[#ECEBE6]">
                Abdul Karim
              </p>
              <p className="mt-1 text-sm text-[#A3A098]">
                Web Developer · Lumen Studio
              </p>
              <p className="mt-2 font-mono text-xs text-[#C99A5B]">
                Indonesia · UTC+8
              </p>
            </div>

            <div className="mt-3 flex items-center gap-4 pt-3">
              <svg
                viewBox={`-2.5 -2.5 ${KRAKENAURA_QR_SIZE + 5} ${KRAKENAURA_QR_SIZE + 5}`}
                className="h-20 w-20 shrink-0 rounded-lg bg-[#F5F4F0] p-1"
                role="img"
                aria-label={
                  isId
                    ? "Kode QR menuju https://krakenaura.github.io"
                    : "QR code linking to https://krakenaura.github.io"
                }
              >
                <rect
                  x="-2.5"
                  y="-2.5"
                  width={KRAKENAURA_QR_SIZE + 5}
                  height={KRAKENAURA_QR_SIZE + 5}
                  fill="#F5F4F0"
                />
                <path fill="#0B0B0C" d={KRAKENAURA_QR_PATH} shapeRendering="crispEdges" />
              </svg>
              <div className="min-w-0">
                <p className="text-xs text-[#A3A098]">
                  {isId ? "Tautan portofolio" : "Portfolio link"}
                </p>
                <p className="mt-0.5 truncate font-mono text-xs text-[#ECEBE6]">
                  krakenaura.github.io
                </p>
              </div>
            </div>
          </div>

          {/* Back */}
          <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#2E2C28] bg-[#11100E] p-6 shadow-[0_24px_48px_rgba(0,0,0,0.55)]">
            <div className="h-8 w-full rounded bg-[#1D1B18]" aria-hidden="true" />
            <div>
              <div className="flex items-center gap-2.5">
                <svg
                  viewBox="0 0 100 100"
                  className="h-7 w-7 shrink-0"
                  aria-hidden="true"
                >
                  <path fill="#ECEBE6" d={LUMEN_PATH_MAIN} />
                  <path fill="#3B82F6" d={LUMEN_PATH_PRISM} />
                </svg>
                <p className="text-lg font-semibold text-[#ECEBE6]">Lumen Studio</p>
              </div>
              <p className="mt-3 text-xs text-[#7FB99B]">Core stack</p>
              <p className="mt-1 font-mono text-xs text-[#ECEBE6]">
                PHP · Laravel · JS · MySQL · Figma
              </p>
              <p className="mt-3 text-xs text-[#C99A5B]">AI-augmented</p>
              <p className="mt-1 font-mono text-xs text-[#ECEBE6]">
                Next.js · Kotlin · Python
              </p>
            </div>
            <p className="font-mono text-xs text-[#A3A098]">
              akarim18641@gmail.com
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}

interface BoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export default function LanyardBadge() {
  const { lang } = useLanguage();
  const [webglReady] = useState<boolean>(() => detectWebGLSupport());
  const [cursor, setCursor] = useState<"auto" | "grab" | "grabbing">("auto");
  const [isFlipped, setIsFlipped] = useState(false);
  const [reducedMotion] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  const handleToggleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  const flipLabel = isFlipped
    ? lang === "id"
      ? "Lihat depan"
      : "Show front"
    : lang === "id"
      ? "Lihat sisi belakang"
      : "Inspect back";
  const dragHint =
    lang === "id"
      ? "Tarik untuk ayun · Klik untuk balik"
      : "Drag to swing · Click to flip";

  return (
    <div className="relative flex h-full w-full flex-col">
      <div className="relative min-h-[430px] flex-1 sm:min-h-[490px] lg:min-h-[540px]">
        {!webglReady ? (
          <FallbackBadgeCard
            isFlipped={isFlipped}
            onToggleFlip={handleToggleFlip}
            lang={lang}
          />
        ) : (
          <CanvasErrorBoundary
            fallback={
              <FallbackBadgeCard
                isFlipped={isFlipped}
                onToggleFlip={handleToggleFlip}
                lang={lang}
              />
            }
          >
            <div
              className="relative h-full w-full select-none lg:-mx-24 lg:w-[calc(100%+12rem)]"
              style={{ cursor }}
            >
              <Canvas
                camera={{ position: [0, 0.0, 5.85], fov: 32 }}
                dpr={[1, 2]}
                gl={{ alpha: true, antialias: true }}
                onCreated={({ gl }) => {
                  gl.setClearColor(0x000000, 0);
                }}
              >
                <ambientLight intensity={Math.PI * 0.65} color="#F7F3EC" />
                <directionalLight position={[3, 4, 5]} intensity={1.15} color="#FFF8EE" />
                <directionalLight position={[-4, 1, 2]} intensity={0.45} color="#DCE8E1" />

                <Suspense fallback={null}>
                  <Physics interpolate gravity={[0, -32, 0]} timeStep={1 / 60}>
                    <Band
                      reducedMotion={reducedMotion}
                      isFlipped={isFlipped}
                      onToggleFlip={handleToggleFlip}
                      onCursorChange={setCursor}
                    />
                  </Physics>
                </Suspense>

                <Environment blur={0.75}>
                  <Lightformer
                    intensity={2.2}
                    color="#FFF8EC"
                    position={[0, -1, 5]}
                    rotation={[0, 0, Math.PI / 3]}
                    scale={[100, 0.14, 1]}
                  />
                  <Lightformer
                    intensity={2.3}
                    color="#E5E1D8"
                    position={[-1.5, -1, 1.2]}
                    rotation={[0, 0, Math.PI / 3]}
                    scale={[100, 0.14, 1]}
                  />
                  <Lightformer
                    intensity={2.0}
                    color="#C99A5B"
                    position={[2, 1.2, 1.5]}
                    rotation={[0, 0, -Math.PI / 4]}
                    scale={[80, 0.16, 1]}
                  />
                  <Lightformer
                    intensity={1.6}
                    color="#7FB99B"
                    position={[-2.5, 1.6, 1]}
                    rotation={[0, 0, Math.PI / 4]}
                    scale={[80, 0.14, 1]}
                  />
                  <Lightformer
                    intensity={5.8}
                    color="#FFFFFF"
                    position={[-8, 0, 12]}
                    rotation={[0, Math.PI / 3, Math.PI / 3]}
                    scale={[100, 8, 1]}
                  />
                </Environment>
              </Canvas>
            </div>
          </CanvasErrorBoundary>
        )}
      </div>

      {/* Quiet accessible flip control below the free-hanging stage */}
      <div className="flex flex-wrap items-center justify-center gap-3 pb-4 pt-1">
        <button
          type="button"
          onClick={handleToggleFlip}
          aria-pressed={isFlipped}
          className="focus-ring inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-full border border-[#2C2A26] bg-[#131315] px-4 text-[13px] font-medium text-[#ECEBE6] transition-colors hover:border-[#43403A] hover:bg-[#1B1A18]"
        >
          {flipLabel}
        </button>
        <span className="text-[13px] text-[#8B877F]">{dragHint}</span>
      </div>
    </div>
  );
}
