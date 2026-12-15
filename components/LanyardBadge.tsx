"use client";

import React, {
  Component,
  type ReactNode,
  Suspense,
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

interface ExtendedRigidBody extends RapierRigidBody {
  lerped?: THREE.Vector3;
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
    depth: 0.024,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 4,
    curveSegments: 24,
  });
  geometry.translate(0, 0, -0.012);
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

function drawPixelCrossLogo(
  ctx: CanvasRenderingContext2D,
  originX: number,
  originY: number,
  cellSize: number
): void {
  // 5x5 geometric pixel-cross KrakenAura emblem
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
      ctx.fillStyle = value === 2 ? "#10B981" : "#F4F4F5";
      ctx.fillRect(
        originX + col * cellSize,
        originY + row * cellSize,
        block,
        block
      );
    }
  }
}

function buildDeterministicQrMatrix(seedText: string, size = 21): number[][] {
  const grid: number[][] = Array.from({ length: size }, () => Array(size).fill(0));

  const placeFinder = (startR: number, startC: number) => {
    for (let r = 0; r < 7; r += 1) {
      for (let c = 0; c < 7; c += 1) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[startR + r][startC + c] = isBorder || isInner ? 1 : 0;
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i += 1) {
    grid[6][i] = i % 2 === 0 ? 1 : 0;
    grid[i][6] = i % 2 === 0 ? 1 : 0;
  }

  // Deterministic hash state seeded by seedText
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i += 1) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isReserved = (r: number, c: number) => {
    if (r < 8 && c < 8) return true;
    if (r < 8 && c >= size - 8) return true;
    if (r >= size - 8 && c < 8) return true;
    if (r === 6 || c === 6) return true;
    return false;
  };

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (isReserved(r, c)) continue;
      hash ^= (r * 31 + c * 17) & 0xff;
      hash = Math.imul(hash, 16777619);
      grid[r][c] = ((hash >>> 3) & 1) === 1 ? 1 : 0;
    }
  }

  return grid;
}

function drawDeterministicQr(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  boxSize: number,
  seedText: string
): void {
  const modules = 21;
  const matrix = buildDeterministicQrMatrix(seedText, modules);
  const pad = Math.round(boxSize * 0.1);
  const moduleSize = (boxSize - pad * 2) / modules;

  drawRoundedRectPath(ctx, x, y, boxSize, boxSize, 16);
  ctx.fillStyle = "#F4F4F5";
  ctx.fill();

  ctx.fillStyle = "#09090B";
  for (let r = 0; r < modules; r += 1) {
    for (let c = 0; c < modules; c += 1) {
      if (matrix[r][c] === 1) {
        ctx.fillRect(
          x + pad + c * moduleSize,
          y + pad + r * moduleSize,
          Math.ceil(moduleSize),
          Math.ceil(moduleSize)
        );
      }
    }
  }
}

function createFrontCardTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 1492;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  // Base obsidian card finish
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, "#151519");
  bgGrad.addColorStop(0.5, "#101013");
  bgGrad.addColorStop(1, "#0B0B0E");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle diagonal technical weave
  ctx.strokeStyle = "rgba(255, 255, 255, 0.024)";
  ctx.lineWidth = 1;
  for (let i = -height; i < width + height; i += 24) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + height * 0.45, height);
    ctx.stroke();
  }

  // Top lanyard slot cutout indicator
  drawRoundedRectPath(ctx, width / 2 - 74, 48, 148, 22, 11);
  ctx.fillStyle = "#09090B";
  ctx.fill();
  ctx.strokeStyle = "#27272A";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Inner technical hairline frame
  drawRoundedRectPath(ctx, 36, 36, width - 72, height - 72, 42);
  ctx.strokeStyle = "#27272A";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Header row: Logo + @KrakenAura + AVAILABLE FOR BUILDS
  drawPixelCrossLogo(ctx, 84, 128, 16);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = '700 38px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.textBaseline = "middle";
  ctx.fillText("@KrakenAura", 184, 168);

  // Availability pill
  const pillW = 372;
  const pillH = 56;
  const pillX = width - 84 - pillW;
  const pillY = 140;
  drawRoundedRectPath(ctx, pillX, pillY, pillW, pillH, 28);
  ctx.fillStyle = "rgba(16, 185, 129, 0.14)";
  ctx.fill();
  ctx.strokeStyle = "rgba(16, 185, 129, 0.45)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(pillX + 28, pillY + pillH / 2, 7, 0, Math.PI * 2);
  ctx.fillStyle = "#10B981";
  ctx.fill();

  ctx.fillStyle = "#ECFDF5";
  ctx.font = '600 22px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.fillText("AVAILABLE FOR BUILDS", pillX + 48, pillY + pillH / 2 + 1);

  // Subtle horizontal divider
  ctx.strokeStyle = "#27272A";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(84, 256);
  ctx.lineTo(width - 84, 256);
  ctx.stroke();

  // Identity label
  ctx.fillStyle = "#A1A1AA";
  ctx.font = '600 26px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.textBaseline = "alphabetic";
  ctx.fillText("ENGINEER PASS // 01", 84, 342);

  // Name
  ctx.fillStyle = "#FFFFFF";
  ctx.font = '700 92px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText("ABDUL KARIM", 84, 448);

  // Role
  ctx.fillStyle = "#F4F4F5";
  ctx.font = '500 38px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText("Web Developer · AI-Augmented Builder", 84, 518);

  // Location tag with emerald marker
  ctx.fillStyle = "#10B981";
  ctx.fillRect(84, 564, 14, 14);
  ctx.fillStyle = "#D4D4D8";
  ctx.font = '500 32px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.fillText("Indonesia  ·  UTC+7", 114, 582);

  // Stack card block
  drawRoundedRectPath(ctx, 84, 650, width - 168, 240, 24);
  ctx.fillStyle = "#16161B";
  ctx.fill();
  ctx.strokeStyle = "#2E2E34";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#A1A1AA";
  ctx.font = '600 24px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.fillText("CORE STACK", 120, 712);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = '600 34px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.fillText("PHP · Laravel · JS · MySQL · Figma", 120, 778);

  ctx.fillStyle = "#34D399";
  ctx.font = '600 24px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.fillText("+ AI Workflows: Next.js · Kotlin · Python", 120, 840);

  // Bottom verification row: Deterministic QR + URL + Serial
  ctx.strokeStyle = "#27272A";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(84, 1076);
  ctx.lineTo(width - 84, 1076);
  ctx.stroke();

  drawDeterministicQr(ctx, 84, 1134, 244, "https://krakenaura.github.io");

  ctx.fillStyle = "#A1A1AA";
  ctx.font = '600 24px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.fillText("VERIFIED PORTAL", 364, 1184);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = '700 38px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.fillText("krakenaura.github.io", 364, 1244);

  ctx.fillStyle = "#D4D4D8";
  ctx.font = '500 28px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.fillText("github.com/KrakenAura", 364, 1298);

  ctx.fillStyle = "#34D399";
  ctx.font = '600 24px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.fillText("STATUS: ACTIVE // KA-01", 364, 1360);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  texture.needsUpdate = true;
  return texture;
}

function createBackCardTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 1492;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  ctx.fillStyle = "#0C0C0F";
  ctx.fillRect(0, 0, width, height);

  // Magnetic strip across top
  ctx.fillStyle = "#18181D";
  ctx.fillRect(0, 148, width, 128);
  ctx.fillStyle = "#27272A";
  ctx.fillRect(0, 148, width, 2);
  ctx.fillRect(0, 276, width, 2);

  // Inner border
  drawRoundedRectPath(ctx, 36, 36, width - 72, height - 72, 42);
  ctx.strokeStyle = "#27272A";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Center emblem watermark
  drawPixelCrossLogo(ctx, width / 2 - 70, 440, 28);

  ctx.fillStyle = "#F4F4F5";
  ctx.font = '700 48px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.textAlign = "center";
  ctx.fillText("KrakenAura Studio", width / 2, 650);

  ctx.fillStyle = "#A1A1AA";
  ctx.font = '500 26px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.fillText("SYSTEMS · WEB · ANDROID", width / 2, 710);

  // Spec box
  ctx.textAlign = "left";
  drawRoundedRectPath(ctx, 96, 810, width - 192, 340, 24);
  ctx.fillStyle = "#141417";
  ctx.fill();
  ctx.strokeStyle = "#27272A";
  ctx.lineWidth = 2;
  ctx.stroke();

  const specs = [
    ["01 / WEB", "Next.js, React, TypeScript, Tailwind"],
    ["02 / MOBILE", "Kotlin, Jetpack Compose, Room SQLite"],
    ["03 / AGENTS", "Bun, SQLite WAL, Python Workflows"],
  ];

  specs.forEach(([label, detail], index) => {
    const y = 894 + index * 96;
    ctx.fillStyle = "#10B981";
    ctx.font = '600 21px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
    ctx.fillText(label, 136, y);

    ctx.fillStyle = "#E4E4E7";
    ctx.font = '400 26px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
    ctx.fillText(detail, 136, y + 36);
  });

  ctx.textAlign = "center";
  ctx.fillStyle = "#71717A";
  ctx.font = '500 24px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.fillText("krakenaura.github.io", width / 2, 1360);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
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

  ctx.fillStyle = "#16161B";
  ctx.fillRect(0, 0, width, height);

  // Subtle woven twill diagonal lines
  ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
  ctx.lineWidth = 3;
  for (let x = -height; x < width + height; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + height, height);
    ctx.stroke();
  }

  // Crisp top & bottom edge stitching
  ctx.fillStyle = "#10B981";
  ctx.fillRect(0, 14, width, 8);
  ctx.fillRect(0, height - 22, width, 8);

  // High-contrast woven studio typography along strap
  ctx.fillStyle = "#F4F4F5";
  ctx.font = '700 54px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.textBaseline = "middle";
  ctx.fillText("KRAKENAURA  ·  BUILDER", 72, height / 2 + 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  texture.needsUpdate = true;
  return texture;
}

interface BandProps {
  maxSpeed?: number;
  minSpeed?: number;
  reducedMotion?: boolean;
  onCursorChange: (cursor: "auto" | "grab" | "grabbing") => void;
}

function Band({
  maxSpeed = 50,
  minSpeed = 10,
  reducedMotion = false,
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
  const rot = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const dragOffset = useMemo(() => new THREE.Vector3(), []);
  const lastDragPos = useMemo(() => new THREE.Vector3(), []);
  const releaseVelocity = useMemo(() => new THREE.Vector3(), []);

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
    () => createNormalizedCardFaceGeometry(CARD_WIDTH - 0.02, CARD_HEIGHT - 0.02, CARD_RADIUS - 0.01),
    []
  );

  const frontTex = useMemo(() => createFrontCardTexture(), []);
  const backTex = useMemo(() => createBackCardTexture(), []);
  const bandTex = useMemo(() => createLanyardBandTexture(), []);

  useEffect(() => {
    return () => {
      cardCoreGeom.dispose();
      cardFaceGeom.dispose();
      frontTex.dispose();
      backTex.dispose();
      bandTex.dispose();
    };
  }, [cardCoreGeom, cardFaceGeom, frontTex, backTex, bandTex]);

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

      const targetX = THREE.MathUtils.clamp(vec.x - dragOffset.x, -2.1, 2.1);
      const targetY = THREE.MathUtils.clamp(vec.y - dragOffset.y, -1.35, 1.85);
      const targetZ = THREE.MathUtils.clamp(vec.z - dragOffset.z, -0.7, 0.9);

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

      // Gentle angular recovery only when rotated so resting state has zero jitter
      const currentAng = card.current.angvel();
      const currentRot = card.current.rotation();
      ang.set(currentAng.x, currentAng.y, currentAng.z);
      rot.set(currentRot.x, currentRot.y, currentRot.z);

      if (Math.abs(rot.y) > 0.002 || Math.abs(ang.y) > 0.002) {
        const dampFactor = reducedMotion ? 0.45 : 0.22;
        card.current.setAngvel(
          {
            x: ang.x,
            y: ang.y - rot.y * dampFactor,
            z: ang.z,
          },
          true
        );
      }
    }
  });

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const target = e.target as HTMLElement | null;
    target?.setPointerCapture?.(e.pointerId);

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

    if (card.current) {
      card.current.wakeUp();
      const impulseScale = 0.045;
      card.current.applyImpulse(
        {
          x: THREE.MathUtils.clamp(releaseVelocity.x * impulseScale, -1.6, 1.6),
          y: THREE.MathUtils.clamp(releaseVelocity.y * impulseScale, -1.2, 1.2),
          z: THREE.MathUtils.clamp(releaseVelocity.z * impulseScale, -0.8, 0.8),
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
      <group position={[0, 3.7, 0]}>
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
          angularDamping={4.2}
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
            {/* Card Core Beveled Body */}
            <mesh geometry={cardCoreGeom} castShadow receiveShadow>
              <meshPhysicalMaterial
                color="#1B1B20"
                metalness={0.58}
                roughness={0.34}
                clearcoat={0.5}
                clearcoatRoughness={0.25}
              />
            </mesh>

            {/* Front Printed Pass Face */}
            <mesh geometry={cardFaceGeom} position={[0, 0, 0.026]} castShadow>
              <meshPhysicalMaterial
                map={frontTex}
                metalness={0.05}
                roughness={0.58}
                clearcoat={0.22}
                clearcoatRoughness={0.35}
                polygonOffset
                polygonOffsetFactor={-1}
                polygonOffsetUnits={-1}
              />
            </mesh>

            {/* Back Printed Pass Face */}
            <mesh
              geometry={cardFaceGeom}
              position={[0, 0, -0.026]}
              rotation={[0, Math.PI, 0]}
              castShadow
            >
              <meshPhysicalMaterial
                map={backTex}
                metalness={0.05}
                roughness={0.58}
                clearcoat={0.22}
                clearcoatRoughness={0.35}
                polygonOffset
                polygonOffsetFactor={-1}
                polygonOffsetUnits={-1}
              />
            </mesh>

            {/* Procedural Metallic Clip & Swivel Clasp Assembly */}
            <group position={[0, 1.22, 0]}>
              {/* Clasp Grip Jaws */}
              <mesh position={[0, -0.03, 0]} castShadow>
                <boxGeometry args={[0.26, 0.14, 0.075]} />
                <meshStandardMaterial color="#3F3F46" metalness={0.86} roughness={0.24} />
              </mesh>

              {/* Emerald Hardware Pin */}
              <mesh position={[0, -0.03, 0.042]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.024, 0.024, 0.014, 16]} />
                <meshStandardMaterial color="#10B981" metalness={0.45} roughness={0.3} />
              </mesh>

              {/* Swivel Collar */}
              <mesh position={[0, 0.085, 0]} castShadow>
                <cylinderGeometry args={[0.068, 0.082, 0.1, 20]} />
                <meshStandardMaterial color="#52525B" metalness={0.88} roughness={0.2} />
              </mesh>

              {/* Split Keyring Loop */}
              <mesh position={[0, 0.18, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
                <torusGeometry args={[0.072, 0.016, 14, 32]} />
                <meshStandardMaterial color="#D4D4D8" metalness={0.92} roughness={0.18} />
              </mesh>
            </group>
          </group>
        </RigidBody>
      </group>

      {/* Woven Lanyard Band MeshLine */}
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          args={[{ resolution: initialResolution }]}
          color="#FFFFFF"
          depthTest={true}
          depthWrite={true}
          resolution={[size.width, size.height]}
          useMap={1}
          map={bandTex}
          repeat={[-3, 1]}
          lineWidth={0.76}
        />
      </mesh>
    </>
  );
}

function FallbackBadgeCard() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-[300px] rounded-2xl border border-[#27272A] bg-[#141417] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.05)]">
        <div className="mx-auto mb-5 h-2.5 w-16 rounded-full border border-[#27272A] bg-[#09090B]" />
        <div className="flex items-center justify-between border-b border-[#27272A] pb-4">
          <div className="flex items-center gap-2.5">
            <span
              className="grid grid-cols-5 gap-[2px]"
              aria-hidden="true"
            >
              {[
                0, 1, 0, 1, 0,
                1, 0, 1, 0, 1,
                0, 1, 2, 1, 0,
                1, 0, 1, 0, 1,
                0, 1, 0, 1, 0,
              ].map((cell, idx) => (
                <span
                  key={idx}
                  className={
                    cell === 2
                      ? "h-1.5 w-1.5 bg-[#10B981]"
                      : cell === 1
                        ? "h-1.5 w-1.5 bg-[#F4F4F5]"
                        : "h-1.5 w-1.5 bg-transparent"
                  }
                />
              ))}
            </span>
            <span className="font-mono text-xs font-semibold text-[#F4F4F5]">
              @KrakenAura
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            AVAILABLE
          </span>
        </div>

        <div className="py-5">
          <p className="font-mono text-[10px] tracking-wider text-[#71717A]">
            ENGINEER PASS // 01
          </p>
          <p className="mt-1.5 text-xl font-bold tracking-tight text-[#F4F4F5]">
            ABDUL KARIM
          </p>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            Web Developer · AI-Augmented Builder
          </p>
          <p className="mt-2 font-mono text-xs text-[#71717A]">Indonesia · UTC+7</p>
        </div>

        <div className="rounded-xl border border-[#27272A] bg-[#0F0F12] p-3">
          <p className="font-mono text-[10px] text-[#71717A]">CORE STACK</p>
          <p className="mt-1 font-mono text-xs text-[#E4E4E7]">
            PHP · Laravel · JS · MySQL · Figma
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#34D399]">
            + AI Workflows: Next.js · Kotlin · Python
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#27272A] pt-4 font-mono text-[11px] text-[#A1A1AA]">
          <span>krakenaura.github.io</span>
          <span className="text-[#10B981]">KA-01</span>
        </div>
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
  const [webglReady] = useState<boolean>(() => detectWebGLSupport());
  const [cursor, setCursor] = useState<"auto" | "grab" | "grabbing">("auto");
  const [reducedMotion] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  if (!webglReady) {
    return <FallbackBadgeCard />;
  }

  return (
    <CanvasErrorBoundary fallback={<FallbackBadgeCard />}>
      <div
        className="relative h-full w-full select-none"
        style={{ cursor }}
      >
        <Canvas
          camera={{ position: [0, 0.08, 5.7], fov: 32 }}
          dpr={[1, 2]}
          gl={{ alpha: true, antialias: true }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
          }}
        >
          <ambientLight intensity={Math.PI * 0.7} />
          <directionalLight position={[3, 4, 5]} intensity={1.1} />

          <Suspense fallback={null}>
            <Physics
              interpolate
              gravity={[0, -32, 0]}
              timeStep={1 / 60}
            >
              <Band reducedMotion={reducedMotion} onCursorChange={setCursor} />
            </Physics>
          </Suspense>

          <Environment blur={0.75}>
            <Lightformer
              intensity={2.2}
              color="#FFFFFF"
              position={[0, -1, 5]}
              rotation={[0, 0, Math.PI / 3]}
              scale={[100, 0.12, 1]}
            />
            <Lightformer
              intensity={2.6}
              color="#FFFFFF"
              position={[-1, -1, 1]}
              rotation={[0, 0, Math.PI / 3]}
              scale={[100, 0.12, 1]}
            />
            <Lightformer
              intensity={2.8}
              color="#E4E4E7"
              position={[1, 1, 1]}
              rotation={[0, 0, Math.PI / 3]}
              scale={[100, 0.12, 1]}
            />
            <Lightformer
              intensity={6.5}
              color="#FFFFFF"
              position={[-8, 0, 12]}
              rotation={[0, Math.PI / 3, Math.PI / 3]}
              scale={[100, 8, 1]}
            />
          </Environment>
        </Canvas>

        <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
          <span className="rounded-full border border-[#27272A] bg-[#09090B]/85 px-3 py-1 font-mono text-[11px] tracking-wide text-[#A1A1AA]">
            Drag or flick the pass
          </span>
        </div>
      </div>
    </CanvasErrorBoundary>
  );
}
