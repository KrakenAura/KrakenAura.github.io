"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

interface ProjectItem {
  index: string;
  name: string;
  category: string;
  actionLabel: string;
  summary: string;
  overview: string;
  highlights: readonly string[];
  stack: readonly string[];
  linkLabel: string;
  linkUrl: string;
  imageSrc?: string;
  imageAlt: string;
  previewType: "cover-top" | "kura-trio" | "agentic-diagram";
}

const PROJECTS: readonly ProjectItem[] = [
  {
    index: "01",
    name: "Rotera",
    category: "Web App / PWA",
    actionLabel: "Live App",
    summary:
      "Mobile-first badminton social and match-rotation PWA designed for fair player queuing, guest check-in, live 21-point scoreboards, and post-session recaps.",
    overview:
      "Built to remove court-side friction for recurring badminton groups. Players join via QR or link without installing an app, rotate fairly across courts with optional fixed-partner locks, track live 21-point win-by-2 scoring, and export clean session recaps.",
    highlights: [
      "Fair round-robin match rotation engine with fixed-partner and guest-player support",
      "Real-time 21-point / win-by-2 live scoreboard and compact session leaderboard",
      "Zero-install mobile-first PWA backed by Supabase auth and persistent session recaps",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "Supabase"],
    linkLabel: "Explore on GitHub",
    linkUrl: "https://github.com/KrakenAura",
    imageSrc: "/projects/rotera.png",
    imageAlt: "Rotera badminton match-rotation PWA interface screenshot",
    previewType: "cover-top",
  },
  {
    index: "02",
    name: "Kura",
    category: "Native Android",
    actionLabel: "Preview",
    summary:
      "Offline-first personal finance Android application engineered with local Room persistence, responsive Compose screens, quick-entry tracking, and recurring wallet flows.",
    overview:
      "Native Kotlin finance tracker engineered to remain fast and dependable without network dependency. All ledgers, wallets, and recurring schedules stay on-device in Room SQLite with smooth Jetpack Compose transitions.",
    highlights: [
      "100% offline-first Room SQLite schema for multi-wallet balances and recurring entries",
      "Fast quick-entry expense sheet designed for one-handed thumb reach",
      "Native Jetpack Compose UI with clean visual hierarchy and tabular numeric alignment",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Room SQLite"],
    linkLabel: "Explore on GitHub",
    linkUrl: "https://github.com/KrakenAura",
    imageSrc: "/projects/kura.png",
    imageAlt: "Kura offline-first personal finance Android app screens",
    previewType: "kura-trio",
  },
  {
    index: "03",
    name: "Lumen & NARA Coffee",
    category: "Brand & Web",
    actionLabel: "Live Site",
    summary:
      "Editorial brand identities and multi-page web experiences built for fast static delivery, clear architectural typography, and edge hosting.",
    overview:
      "Crafted cohesive visual identities and fast-loading multi-page editorial websites for Lumen Studio and NARA Coffee & Space, pairing calm architectural spacing with static edge deployment on Cloudflare.",
    highlights: [
      "Multi-page editorial architecture covering brand story, menu, spaces, and visit guides",
      "Cohesive token-driven design systems built for crisp contrast across mobile and desktop",
      "Static-first production build deployed globally on Cloudflare Pages",
    ],
    stack: ["Next.js", "Cloudflare Pages"],
    linkLabel: "View Live Site",
    linkUrl: "https://nara-coffee-space.lumenstudio4749.workers.dev/",
    imageSrc: "/projects/lumen-nara.png",
    imageAlt: "Lumen and NARA Coffee editorial website screenshot",
    previewType: "cover-top",
  },
  {
    index: "04",
    name: "Agentic & Quant Systems",
    category: "AI & Automation",
    actionLabel: "Architecture",
    summary:
      "Local-first multi-agent orchestration hub backed by SQLite WAL memory and MCP tooling, paired with MT5 algorithmic research and risk-audit automation.",
    overview:
      "Infrastructure combining a Bun + SQLite WAL multi-agent memory and task orchestration hub with deterministic Python MT5 walk-forward strategy evaluation and dual-control risk auditing.",
    highlights: [
      "Persistent SQLite WAL memory & MCP tool server for multi-agent handovers and routing",
      "Cross-model verification workflows separating code generation from independent audit",
      "Deterministic Python MT5 backtesting and daily drawdown guard execution pipelines",
    ],
    stack: ["Bun", "SQLite", "Python"],
    linkLabel: "Explore on GitHub",
    linkUrl: "https://github.com/KrakenAura",
    imageAlt: "Agentic orchestration and quant systems architecture diagram",
    previewType: "agentic-diagram",
  },
];

function AgenticArchitectureDiagram() {
  return (
    <svg
      viewBox="0 0 640 360"
      className="h-full w-full"
      role="img"
      aria-label="Agentic orchestration and quant systems architecture diagram"
    >
      <defs>
        <pattern id="archGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#18181D" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="360" fill="#09090C" />
      <rect width="640" height="360" fill="url(#archGrid)" />

      {/* Top pipeline row */}
      <path d="M 192 126 H 242" stroke="#10B981" strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M 398 126 H 448" stroke="#10B981" strokeWidth="1.5" strokeDasharray="4 4" />
      {/* Vertical bus lines */}
      <path d="M 126 164 V 206" stroke="#3F3F46" strokeWidth="1.5" />
      <path d="M 320 164 V 206" stroke="#10B981" strokeWidth="1.5" />
      <path d="M 514 164 V 206" stroke="#3F3F46" strokeWidth="1.5" />
      {/* Bottom bus horizontal */}
      <path d="M 192 242 H 242" stroke="#3F3F46" strokeWidth="1.5" />
      <path d="M 398 242 H 448" stroke="#3F3F46" strokeWidth="1.5" />

      {/* Node 1: Orchestrator */}
      <rect x="44" y="88" width="148" height="76" rx="12" fill="#121216" stroke="#27272A" />
      <text x="62" y="114" fill="#71717A" fontSize="9.5" fontFamily="monospace">COORDINATOR</text>
      <text x="62" y="136" fill="#F4F4F5" fontSize="13.5" fontWeight="600" fontFamily="sans-serif">Orchestrator</text>
      <text x="62" y="152" fill="#34D399" fontSize="9.5" fontFamily="monospace">Gemini 4 Neon</text>

      {/* Node 2: Lane Workers */}
      <rect x="242" y="88" width="156" height="76" rx="12" fill="#0F1F1A" stroke="#10B981" strokeOpacity="0.65" />
      <text x="260" y="114" fill="#34D399" fontSize="9.5" fontFamily="monospace">PARALLEL LANES</text>
      <text x="260" y="136" fill="#FFFFFF" fontSize="13.5" fontWeight="600" fontFamily="sans-serif">Agent Workers</text>
      <text x="260" y="152" fill="#A7F3D0" fontSize="9.5" fontFamily="monospace">UI · Backend · Quant</text>

      {/* Node 3: Cross-Model QA */}
      <rect x="448" y="88" width="148" height="76" rx="12" fill="#121216" stroke="#27272A" />
      <text x="466" y="114" fill="#71717A" fontSize="9.5" fontFamily="monospace">CROSS-MODEL GATE</text>
      <text x="466" y="136" fill="#F4F4F5" fontSize="13.5" fontWeight="600" fontFamily="sans-serif">QA &amp; Risk Audit</text>
      <text x="466" y="152" fill="#A1A1AA" fontSize="9.5" fontFamily="monospace">Independent Sign-Off</text>

      {/* Bottom Node 1: MCP Server */}
      <rect x="44" y="206" width="148" height="72" rx="12" fill="#101014" stroke="#27272A" />
      <text x="62" y="232" fill="#71717A" fontSize="9.5" fontFamily="monospace">TOOLING</text>
      <text x="62" y="254" fill="#E4E4E7" fontSize="13" fontWeight="600" fontFamily="sans-serif">MCP Tool Hub</text>

      {/* Bottom Node 2: SQLite WAL */}
      <rect x="242" y="206" width="156" height="72" rx="12" fill="#101014" stroke="#27272A" />
      <text x="260" y="232" fill="#71717A" fontSize="9.5" fontFamily="monospace">PERSISTENCE</text>
      <text x="260" y="254" fill="#E4E4E7" fontSize="13" fontWeight="600" fontFamily="sans-serif">SQLite WAL + Bun</text>

      {/* Bottom Node 3: MT5 Guard */}
      <rect x="448" y="206" width="148" height="72" rx="12" fill="#101014" stroke="#27272A" />
      <text x="466" y="232" fill="#34D399" fontSize="9.5" fontFamily="monospace">QUANT ENGINE</text>
      <text x="466" y="254" fill="#E4E4E7" fontSize="13" fontWeight="600" fontFamily="sans-serif">Python MT5 Guard</text>
    </svg>
  );
}

function KuraTrioShowcase({ interactiveHover }: { interactiveHover: boolean }) {
  const hoverCls = interactiveHover
    ? "transition-transform duration-300 ease-out group-hover:scale-[1.03]"
    : "";

  return (
    <div className="relative flex aspect-video w-full shrink-0 items-center justify-center overflow-hidden bg-[#09090C] px-4 pt-3">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(16,185,129,0.12),transparent_65%)]"
      />
      <div className={`relative z-10 flex h-full items-end justify-center gap-3 sm:gap-4 ${hoverCls}`}>
        <div className="h-[82%] overflow-hidden rounded-t-xl border border-b-0 border-[#27272A] bg-[#111114] shadow-xl">
          <img
            src="/projects/kura-2.png"
            alt="Kura GoPay wallet card view"
            loading="lazy"
            className="h-full w-auto object-cover object-top opacity-90"
          />
        </div>
        <div className="z-10 h-[94%] overflow-hidden rounded-t-2xl border border-b-0 border-[#3F3F46] bg-[#111114] shadow-2xl">
          <img
            src="/projects/kura.png"
            alt="Kura multi-wallet card stack"
            loading="lazy"
            className="h-full w-auto object-cover object-top"
          />
        </div>
        <div className="h-[82%] overflow-hidden rounded-t-xl border border-b-0 border-[#27272A] bg-[#111114] shadow-xl">
          <img
            src="/projects/kura-3.png"
            alt="Kura quick-entry expense sheet"
            loading="lazy"
            className="h-full w-auto object-cover object-top opacity-90"
          />
        </div>
      </div>
    </div>
  );
}

function ProjectScreenshot({
  project,
  interactiveHover = false,
}: {
  project: ProjectItem;
  interactiveHover?: boolean;
}) {
  if (project.previewType === "kura-trio") {
    return <KuraTrioShowcase interactiveHover={interactiveHover} />;
  }

  if (project.previewType === "agentic-diagram") {
    return (
      <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-[#09090C]">
        <AgenticArchitectureDiagram />
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-[#09090B]">
      <img
        src={project.imageSrc}
        alt={project.imageAlt}
        loading="lazy"
        className={`absolute inset-0 h-full w-full object-cover object-top ${
          interactiveHover
            ? "transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            : ""
        }`}
      />
    </div>
  );
}

export default function ProjectShowcase() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject]);

  return (
    <>
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <button
            key={project.index}
            type="button"
            onClick={() => setActiveProject(project)}
            className="studio-card studio-card-hover group flex cursor-pointer flex-col overflow-hidden rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
          >
            {/* 16:9 Real Screenshot Preview */}
            <div className="aspect-video w-full border-b border-[#27272A] bg-[#09090B]">
              <ProjectScreenshot project={project} interactiveHover />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="tnum font-mono text-xs text-[#71717A]">
                      {project.index}
                    </span>
                    <span className="rounded-md border border-[#27272A] bg-[#0F0F12] px-2.5 py-0.5 font-mono text-[11px] text-[#A1A1AA]">
                      {project.category}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 font-mono text-xs text-[#A1A1AA] transition-colors group-hover:text-[#10B981]">
                    <span>{project.actionLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#F4F4F5]">
                  {project.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {project.summary}
                </p>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2 border-t border-[#27272A]/80 pt-5">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-[#27272A] bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-[#D4D4D8]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </button>
        ))}
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="studio-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#141417] shadow-[0_24px_64px_rgba(0,0,0,0.75)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#27272A] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="tnum font-mono text-xs text-[#71717A]">
                  {activeProject.index}
                </span>
                <span className="rounded-md border border-[#27272A] bg-[#0F0F12] px-2.5 py-0.5 font-mono text-[11px] text-[#A1A1AA]">
                  {activeProject.category}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#27272A] bg-[#0F0F12] text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:text-[#F4F4F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-video w-full border-b border-[#27272A] bg-[#09090B]">
              <ProjectScreenshot project={activeProject} />
            </div>

            <div className="p-6 sm:p-7">
              <h3
                id="project-modal-title"
                className="text-2xl font-semibold tracking-tight text-[#F4F4F5]"
              >
                {activeProject.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                {activeProject.overview}
              </p>

              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                  Engineering Highlights
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#D4D4D8]">
                  {activeProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                  Stack
                </p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {activeProject.stack.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-[#27272A] bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-[#D4D4D8]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#27272A] pt-5">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="inline-flex h-10 cursor-pointer items-center justify-center rounded-lg border border-[#27272A] bg-[#0F0F12] px-4 text-sm font-medium text-[#D4D4D8] transition-colors hover:border-[#3F3F46] hover:text-[#F4F4F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
                >
                  Close
                </button>
                <a
                  href={activeProject.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#F4F4F5] px-4 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#E4E4E7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
                >
                  <span>{activeProject.linkLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
