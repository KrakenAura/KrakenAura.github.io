"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { useLanguage } from "./LanguageProvider";

export function SystemsDiagram() {
  return (
    <svg
      viewBox="0 0 640 300"
      className="h-full w-full"
      role="img"
      aria-label="Local agentic workspace separating planner, builder, and independent auditor over SQLite WAL and MCP"
    >
      <rect width="640" height="300" fill="#101012" />
      <path d="M 192 106 H 240" stroke="#7FB99B" strokeWidth="1.5" />
      <path d="M 400 106 H 448" stroke="#7FB99B" strokeWidth="1.5" />
      <path d="M 122 148 V 188" stroke="#393733" strokeWidth="1.5" />
      <path d="M 320 148 V 188" stroke="#3E7B5E" strokeWidth="1.5" />
      <path d="M 518 148 V 188" stroke="#393733" strokeWidth="1.5" />

      <rect x="42" y="64" width="150" height="84" rx="14" fill="#151517" stroke="#2D2B28" />
      <text x="62" y="96" fill="#A3A098" fontSize="12" fontFamily="sans-serif">
        Scope &amp; plan
      </text>
      <text x="62" y="122" fill="#ECEBE6" fontSize="16" fontWeight="600" fontFamily="sans-serif">
        Planner
      </text>

      <rect x="240" y="64" width="160" height="84" rx="14" fill="#151C19" stroke="#3E7B5E" strokeOpacity="0.65" />
      <text x="260" y="96" fill="#7FB99B" fontSize="12" fontFamily="sans-serif">
        Isolated edits
      </text>
      <text x="260" y="122" fill="#ECEBE6" fontSize="16" fontWeight="600" fontFamily="sans-serif">
        Builder
      </text>

      <rect x="448" y="64" width="150" height="84" rx="14" fill="#151517" stroke="#2D2B28" />
      <text x="468" y="96" fill="#C99A5B" fontSize="12" fontFamily="sans-serif">
        Separate pass
      </text>
      <text x="468" y="122" fill="#ECEBE6" fontSize="16" fontWeight="600" fontFamily="sans-serif">
        Auditor
      </text>

      <rect x="42" y="188" width="556" height="58" rx="12" fill="#141416" stroke="#262523" />
      <text
        x="320"
        y="222"
        textAnchor="middle"
        fill="#A3A098"
        fontSize="13"
        fontFamily="monospace"
      >
        Bun runtime  ·  SQLite WAL memory  ·  Scoped MCP tools
      </text>
    </svg>
  );
}

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(",");

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang } = useLanguage();
  const isId = lang === "id";
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [selectedScreenId, setSelectedScreenId] = useState<string>("");

  const activeScreen =
    project?.screens?.find((s) => s.id === selectedScreenId) ?? project?.screens?.[0];

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const rafId = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const current = document.activeElement;

        if (event.shiftKey) {
          if (current === first || !dialogRef.current.contains(current)) {
            event.preventDefault();
            last.focus();
          }
        } else if (current === last || !dialogRef.current.contains(current)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        onClick={(event) => event.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#2D2B28] bg-[#131315] text-[#ECEBE6] shadow-[0_32px_72px_rgba(0,0,0,0.82)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#262523] px-5 py-4 sm:px-7 sm:py-5">
          <div>
            <p className="text-[13px] text-[#A3A098]">
              {project.category} · {project.year}
            </p>
            <h2
              id="case-study-title"
              className="mt-0.5 text-xl font-semibold tracking-tight text-[#ECEBE6] sm:text-2xl"
            >
              {project.name}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={
              isId
                ? `Tutup studi kasus ${project.name}`
                : `Close ${project.name} case study`
            }
            className="focus-ring inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#2E2C29] bg-[#1A1918] text-[#A3A098] transition-colors hover:border-[#4A463F] hover:text-[#ECEBE6]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto">
          <div className="border-b border-[#262523] bg-[#101012] px-5 py-5 sm:px-7">
            {project.visualKind === "desktop-browser" && activeScreen && (
              <div className="overflow-hidden rounded-xl border border-[#34312C] bg-[#E8E3DB] p-2">
                <div className="mb-2 flex items-center gap-1.5 px-1.5 text-[11px] font-mono text-[#524B42]">
                  <span className="h-2 w-2 rounded-full bg-[#B7AEA0]" aria-hidden="true" />
                  <span className="h-2 w-2 rounded-full bg-[#B7AEA0]" aria-hidden="true" />
                  <span className="h-2 w-2 rounded-full bg-[#B7AEA0]" aria-hidden="true" />
                  <span className="ml-2 truncate">
                    nara-coffee-space.lumenstudio4749.workers.dev
                  </span>
                </div>
                <img
                  src={activeScreen.src}
                  alt={activeScreen.alt}
                  className="block aspect-[1262/720] w-full rounded-lg object-cover object-top"
                />
              </div>
            )}

            {project.visualKind === "mobile-group" && project.screens && activeScreen && (
              <div className="flex flex-col items-center gap-4">
                {project.screens.length > 1 && (
                  <div
                    role="tablist"
                    aria-label={
                      isId ? `Layar ${project.name}` : `${project.name} screens`
                    }
                    className="flex flex-wrap items-center justify-center gap-1.5 rounded-lg bg-[#1A1918] p-1"
                  >
                    {project.screens.map((screen) => {
                      const isSelected = screen.id === activeScreen.id;
                      return (
                        <button
                          key={screen.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => setSelectedScreenId(screen.id)}
                          className={`focus-ring min-h-[36px] cursor-pointer rounded-md px-3 text-[13px] font-medium transition-colors ${
                            isSelected
                              ? "bg-[#ECEBE6] text-[#0B0B0C]"
                              : "text-[#A3A098] hover:text-[#ECEBE6]"
                          }`}
                        >
                          {screen.label}
                        </button>
                      );
                    })}
                  </div>
                )}

                <div
                  className={`mx-auto w-full max-w-[260px] ${
                    project.tone === "warm" ? "phone-frame-warm" : "phone-frame"
                  }`}
                >
                  <img
                    src={activeScreen.src}
                    alt={activeScreen.alt}
                    className="block h-auto w-full rounded-[19px]"
                  />
                </div>
              </div>
            )}

            {project.visualKind === "architecture-svg" && (
              <div className="overflow-hidden rounded-xl border border-[#262523]">
                <SystemsDiagram />
              </div>
            )}
          </div>

          <div className="space-y-6 px-5 py-6 sm:px-7 sm:py-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <h3 className="text-[14px] font-semibold text-[#ECEBE6]">
                  {isId ? "Tantangan" : "The friction"}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#A3A098]">
                  {project.problem}
                </p>
              </div>
              <div>
                <h3 className="text-[14px] font-semibold text-[#ECEBE6]">
                  {isId ? "Solusi yang dibangun" : "What was built"}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#A3A098]">
                  {project.solution}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-[14px] font-semibold text-[#ECEBE6]">
                {isId ? "Catatan implementasi" : "Implementation notes"}
              </h3>
              <ul className="mt-2.5 space-y-2 text-[15px] leading-relaxed text-[#C9C6BE]">
                {project.notes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3E7B5E]"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] font-mono text-[#A3A098]">
              {project.stack.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-3">
                  <span>{tech}</span>
                  {idx < project.stack.length - 1 && (
                    <span className="text-[#4F4B45]" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#262523] bg-[#101012] px-5 py-4 sm:px-7">
          <button
            type="button"
            onClick={onClose}
            className="focus-ring inline-flex h-11 cursor-pointer items-center justify-center rounded-lg border border-[#2E2C29] px-4 text-sm font-medium text-[#ECEBE6] transition-colors hover:border-[#4A463F]"
          >
            {isId ? "Tutup" : "Close"}
          </button>

          {project.secondaryLinkLabel && project.secondaryLinkUrl && (
            <a
              href={project.secondaryLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex h-11 items-center gap-1.5 rounded-lg border border-[#2E2C29] px-4 text-sm font-medium text-[#ECEBE6] transition-colors hover:border-[#4A463F]"
            >
              <span>{project.secondaryLinkLabel}</span>
              <ArrowUpRight className="h-4 w-4 text-[#A3A098]" aria-hidden="true" />
            </a>
          )}

          <a
            href={project.primaryLinkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex h-11 items-center gap-1.5 rounded-lg bg-[#ECEBE6] px-4 text-sm font-semibold text-[#0B0B0C] transition-colors hover:bg-[#DDDAD2]"
          >
            <span>{project.primaryLinkLabel}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
