"use client";

import { useRef, useState } from "react";
import { useLanguage, type Lang } from "./LanguageProvider";

type LensTab = "decisions" | "pipeline";

interface LensStep {
  title: string;
  detail: string;
  artifact: string;
}

interface LensCopy {
  tabAria: string;
  decisionsTab: string;
  pipelineTab: string;
  decisionsLead: string;
  pipelineLead: string;
  decisions: readonly LensStep[];
  pipeline: readonly LensStep[];
  guardrailsTitle: string;
  guardrailsSubtitle: string;
  guardrails: readonly { label: string; detail: string }[];
}

const COPY: Record<Lang, LensCopy> = {
  en: {
    tabAria: "How work is planned and verified",
    decisionsTab: "My Decisions",
    pipelineTab: "Agentic Pipeline",
    decisionsLead:
      "Every build starts with concrete engineering decisions I own personally—data structure, user flow, API behavior, and final review.",
    pipelineLead:
      "When accelerating delivery with AI tooling, work moves through three separate roles so speed never replaces independent verification.",
    decisions: [
      {
        title: "Schema & data boundaries",
        detail:
          "Model tables, foreign keys, and offline Room entities before writing UI so state stays predictable when records grow or lose signal.",
        artifact: "MySQL · Room SQLite · Supabase",
      },
      {
        title: "Layout, flow & hierarchy",
        detail:
          "Draft responsive screens and interaction states in Figma first, checking mobile thumb reach, contrast, and readable copy before building.",
        artifact: "Figma · HTML5 / CSS3 · Tailwind",
      },
      {
        title: "API contracts & verification",
        detail:
          "Inspect request payloads, error responses, and auth guards manually in Postman, then test edge states and keyboard navigation on real viewports.",
        artifact: "Postman · Git · Laravel / REST",
      },
    ],
    pipeline: [
      {
        title: "Planner",
        detail:
          "Breaks the brief into exact file ownership, constraints, and measurable finish checks before any code is modified.",
        artifact: "Scope · Risk list · Done criteria",
      },
      {
        title: "Builder",
        detail:
          "Executes focused, isolated edits within its assigned files—accelerating Next.js, Kotlin, or Python delivery without sprawling rewrites.",
        artifact: "Isolated lane · Diff review",
      },
      {
        title: "Independent Auditor",
        detail:
          "A separate review pass inspects logic, accessibility, lint, type checks, and build output so generated code is never self-approved.",
        artifact: "Lint · Typecheck · Production build",
      },
    ],
    guardrailsTitle: "Release Guardrails",
    guardrailsSubtitle: "Standards enforced on every build before launch",
    guardrails: [
      {
        label: "Schema & contracts",
        detail:
          "Relational MySQL / Room tables and Postman API contracts verified before UI polish.",
      },
      {
        label: "Deterministic checks",
        detail:
          "TypeScript, lint, static builds, and local database queries run with real command output.",
      },
      {
        label: "Cross-viewport QA",
        detail:
          "Every layout is inspected on desktop (1440px) and mobile (375px) before deployment.",
      },
      {
        label: "Clean handover",
        detail:
          "Zero leaked internal keys, clear documentation, and predictable static or Laravel deploys.",
      },
    ],
  },
  id: {
    tabAria: "Cara kerja direncanakan dan diverifikasi",
    decisionsTab: "Keputusan Saya",
    pipelineTab: "Alur Agentic",
    decisionsLead:
      "Setiap proyek dimulai dari keputusan teknis yang saya pegang langsung—struktur data, alur pengguna, perilaku API, dan tinjauan akhir.",
    pipelineLead:
      "Saat mempercepat pengerjaan dengan alat AI, pekerjaan melewati tiga peran terpisah agar kecepatan tidak menggantikan verifikasi independen.",
    decisions: [
      {
        title: "Skema & batas data",
        detail:
          "Merancang tabel, relasi foreign key, dan entitas Room lokal sebelum menulis UI agar state tetap rapi saat data bertambah atau sinyal hilang.",
        artifact: "MySQL · Room SQLite · Supabase",
      },
      {
        title: "Tata letak, alur & hierarki",
        detail:
          "Menyusun layar responsif dan state interaksi di Figma terlebih dulu, memeriksa jangkauan jempol di ponsel, kontras, dan keterbacaan teks.",
        artifact: "Figma · HTML5 / CSS3 · Tailwind",
      },
      {
        title: "Kontrak API & verifikasi",
        detail:
          "Memeriksa payload request, respons error, dan guard autentikasi di Postman, lalu menguji kondisi tepi serta navigasi keyboard di layar nyata.",
        artifact: "Postman · Git · Laravel / REST",
      },
    ],
    pipeline: [
      {
        title: "Perencana",
        detail:
          "Memecah brief menjadi kepemilikan file yang jelas, batasan teknis, dan checklist selesai sebelum kode diubah.",
        artifact: "Ruang lingkup · Daftar risiko · Checklist",
      },
      {
        title: "Builder",
        detail:
          "Mengerjakan perubahan terfokus di file yang ditentukan—mempercepat build Next.js, Kotlin, atau Python tanpa merusak bagian lain.",
        artifact: "Lane terisolasi · Tinjau diff",
      },
      {
        title: "Auditor Independen",
        detail:
          "Pemeriksaan terpisah mengecek logika, aksesibilitas, lint, tipe data, dan hasil build agar kode tidak dinilai oleh pembuatnya sendiri.",
        artifact: "Lint · Typecheck · Build produksi",
      },
    ],
    guardrailsTitle: "Standar Rilis",
    guardrailsSubtitle: "Pemeriksaan wajib pada setiap proyek sebelum tayang",
    guardrails: [
      {
        label: "Skema & kontrak",
        detail:
          "Tabel relasional MySQL / Room dan kontrak API Postman dipastikan sebelum memoles UI.",
      },
      {
        label: "Pengecekan deterministik",
        detail:
          "TypeScript, lint, build statis, dan query database dijalankan dengan output perintah nyata.",
      },
      {
        label: "QA lintas layar",
        detail:
          "Setiap tata letak diperiksa pada desktop (1440px) dan ponsel (375px) sebelum rilis.",
      },
      {
        label: "Serah terima rapi",
        detail:
          "Tanpa kunci internal yang bocor, dokumentasi jelas, serta deploy statis atau Laravel yang stabil.",
      },
    ],
  },
};

export default function ShippingLens() {
  const { lang } = useLanguage();
  const copy = COPY[lang];
  const [activeLens, setActiveLens] = useState<LensTab>("decisions");
  const decisionsTabRef = useRef<HTMLButtonElement>(null);
  const pipelineTabRef = useRef<HTMLButtonElement>(null);

  const steps = activeLens === "decisions" ? copy.decisions : copy.pipeline;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:gap-12">
      {/* Left: Interactive workflow lens */}
      <div>
        <div
          role="tablist"
          aria-label={copy.tabAria}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              e.preventDefault();
              const next: LensTab =
                activeLens === "decisions" ? "pipeline" : "decisions";
              setActiveLens(next);
              (next === "decisions" ? decisionsTabRef : pipelineTabRef).current?.focus();
            }
          }}
          className="inline-flex rounded-xl bg-[#161618] p-1"
        >
          <button
            ref={decisionsTabRef}
            type="button"
            role="tab"
            id="lens-tab-decisions"
            aria-controls="lens-panel"
            aria-selected={activeLens === "decisions"}
            tabIndex={activeLens === "decisions" ? 0 : -1}
            onClick={() => setActiveLens("decisions")}
            className={`focus-ring min-h-[42px] cursor-pointer rounded-lg px-4 text-[14px] font-medium transition-colors ${
              activeLens === "decisions"
                ? "bg-[#ECEBE6] text-[#0B0B0C]"
                : "text-[#A3A098] hover:text-[#ECEBE6]"
            }`}
          >
            {copy.decisionsTab}
          </button>
          <button
            ref={pipelineTabRef}
            type="button"
            role="tab"
            id="lens-tab-pipeline"
            aria-controls="lens-panel"
            aria-selected={activeLens === "pipeline"}
            tabIndex={activeLens === "pipeline" ? 0 : -1}
            onClick={() => setActiveLens("pipeline")}
            className={`focus-ring min-h-[42px] cursor-pointer rounded-lg px-4 text-[14px] font-medium transition-colors ${
              activeLens === "pipeline"
                ? "bg-[#ECEBE6] text-[#0B0B0C]"
                : "text-[#A3A098] hover:text-[#ECEBE6]"
            }`}
          >
            {copy.pipelineTab}
          </button>
        </div>

        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#A3A098]">
          {activeLens === "decisions" ? copy.decisionsLead : copy.pipelineLead}
        </p>

        <div
          id="lens-panel"
          role="tabpanel"
          aria-labelledby={
            activeLens === "decisions" ? "lens-tab-decisions" : "lens-tab-pipeline"
          }
          className="mt-7 divide-y divide-[#262523] border-y border-[#262523]"
        >
          {steps.map((step) => (
            <div key={step.title} className="py-5">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <h3 className="text-[17px] font-semibold tracking-tight text-[#ECEBE6]">
                  {step.title}
                </h3>
                <span className="font-mono text-[12px] text-[#8B877F]">
                  {step.artifact}
                </span>
              </div>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[#A3A098]">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Non-negotiable engineering guardrails */}
      <div className="rounded-2xl border border-[#2A2824] bg-[#131210] p-6 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-[17px] font-semibold tracking-tight text-[#ECEBE6]">
              {copy.guardrailsTitle}
            </h3>
            <p className="mt-1 text-[13px] text-[#A3A098]">
              {copy.guardrailsSubtitle}
            </p>
          </div>
          <span
            className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#3E7B5E]"
            aria-hidden="true"
          />
        </div>

        <dl className="mt-6 divide-y divide-[#23211E]">
          {copy.guardrails.map((item) => (
            <div key={item.label} className="py-4 first:pt-0 last:pb-0">
              <dt className="font-mono text-[12px] font-medium text-[#7FB99B]">
                {item.label}
              </dt>
              <dd className="mt-1.5 text-[14px] leading-relaxed text-[#C9C6BE]">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
