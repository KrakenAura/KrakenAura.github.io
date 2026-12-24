"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { SITE_LINKS } from "@/data/projects";
import { useLanguage, type Lang } from "./LanguageProvider";

type ContactTrack = "engineering" | "studio";

interface StudioScope {
  id: string;
  title: string;
  summary: string;
}

const CONTACT_COPY: Record<
  Lang,
  {
    tabAria: string;
    engTab: string;
    studioTab: string;
    engHeading: string;
    engBody: string;
    copyEmail: string;
    emailCopied: string;
    emailAbdul: string;
    openLinkedin: string;
    openGithub: string;
    studioHeading: string;
    studioBody: string;
    scopeLegend: string;
    scopes: readonly StudioScope[];
    nameLabel: string;
    namePlaceholder: string;
    goalLabel: string;
    goalPlaceholder: string;
    draftHeading: string;
    subjectPrefix: string;
    draftGreeting: string;
    draftProject: string;
    draftScope: string;
    draftGoal: string;
    draftReply: string;
    draftFallbackName: string;
    draftFallbackGoal: string;
    copyDraft: string;
    draftCopied: string;
    openEmailDraft: string;
    draftHint: string;
    toastDraft: string;
    toastEmail: string;
  }
> = {
  en: {
    tabAria: "Choose who you are reaching out as",
    engTab: "For Engineering Teams",
    studioTab: "For Businesses · Lumen Studio",
    engHeading: "Hiring for web or full-stack roles",
    engBody:
      "I'm grounded in PHP, Laravel, JavaScript, MySQL, and Figma, and I use structured AI workflows to deliver Next.js, Kotlin, and Python builds cleanly. Based in Indonesia (UTC+8), open to remote roles and focused contract work.",
    copyEmail: "Copy email",
    emailCopied: "Email copied",
    emailAbdul: "Email Abdul",
    openLinkedin: "Open LinkedIn",
    openGithub: "Open GitHub",
    studioHeading: "Commission a site via Lumen Studio",
    studioBody:
      "Clean websites and practical web apps for cafes, studios, and local businesses. Pick a scope and note your goal to prepare a short draft.",
    scopeLegend: "Typical scope",
    scopes: [
      {
        id: "brand-site",
        title: "Brand & landing site",
        summary: "Story, menu or service pages, mobile layout, static deployment.",
      },
      {
        id: "booking-app",
        title: "Booking or web app",
        summary: "Custom flows, accounts, database-backed schedules, admin views.",
      },
      {
        id: "refresh",
        title: "Design refresh & speed",
        summary: "Restructure slow pages, clarify typography, clean responsive UI.",
      },
    ],
    nameLabel: "Business or project name",
    namePlaceholder: "e.g. Kopi Timur",
    goalLabel: "What should the site help you do?",
    goalPlaceholder: "e.g. Share menu & room bookings",
    draftHeading: "Ready message draft",
    subjectPrefix: "Subject:",
    draftGreeting: "Hi Abdul / Lumen Studio,",
    draftProject: "Project",
    draftScope: "Scope",
    draftGoal: "Goal",
    draftReply: "Preferred reply channel:",
    draftFallbackName: "[Your business or project]",
    draftFallbackGoal: "[Describe what visitors should be able to do]",
    copyDraft: "Copy message draft",
    draftCopied: "Draft copied",
    openEmailDraft: "Open email draft",
    draftHint:
      "Copy the draft to paste into WhatsApp, LinkedIn, or email. Nothing is sent until you confirm inside your mail or chat app.",
    toastDraft: "Message draft copied",
    toastEmail: "Email copied to clipboard",
  },
  id: {
    tabAria: "Pilih kebutuhan komunikasi Anda",
    engTab: "Untuk Tim Engineering",
    studioTab: "Untuk Bisnis · Lumen Studio",
    engHeading: "Rekrutmen peran web atau full-stack",
    engBody:
      "Berpengalaman dengan PHP, Laravel, JavaScript, MySQL, dan Figma, serta alur kerja AI terstruktur untuk menyelesaikan build Next.js, Kotlin, dan Python dengan rapi. Berbasis di Indonesia (UTC+8), terbuka untuk kerja jarak jauh maupun kontrak.",
    copyEmail: "Salin email",
    emailCopied: "Email disalin",
    emailAbdul: "Kirim email",
    openLinkedin: "Buka LinkedIn",
    openGithub: "Buka GitHub",
    studioHeading: "Konsultasi website via Lumen Studio",
    studioBody:
      "Website yang rapi dan aplikasi web praktis untuk kafe, studio, dan bisnis lokal. Pilih cakupan dan tulis tujuan singkat untuk menyiapkan draf pesan.",
    scopeLegend: "Cakupan umum",
    scopes: [
      {
        id: "brand-site",
        title: "Situs brand & landing page",
        summary: "Cerita brand, halaman menu atau layanan, tampilan ponsel, deploy statis.",
      },
      {
        id: "booking-app",
        title: "Sistem reservasi atau aplikasi web",
        summary: "Alur kustom, akun pengguna, jadwal berbasis database, panel admin.",
      },
      {
        id: "refresh",
        title: "Pembaruan desain & kecepatan",
        summary: "Merapikan halaman lambat, tipografi jelas, antarmuka responsif.",
      },
    ],
    nameLabel: "Nama bisnis atau proyek",
    namePlaceholder: "cth. Kopi Timur",
    goalLabel: "Apa tujuan utama situs ini?",
    goalPlaceholder: "cth. Menampilkan menu & reservasi ruang",
    draftHeading: "Draf pesan siap kirim",
    subjectPrefix: "Subjek:",
    draftGreeting: "Halo Abdul / Lumen Studio,",
    draftProject: "Proyek",
    draftScope: "Cakupan",
    draftGoal: "Tujuan",
    draftReply: "Saluran balasan pilihan:",
    draftFallbackName: "[Nama bisnis atau proyek Anda]",
    draftFallbackGoal: "[Jelaskan hal yang ingin dilakukan pengunjung]",
    copyDraft: "Salin draf pesan",
    draftCopied: "Draf disalin",
    openEmailDraft: "Buka draf email",
    draftHint:
      "Salin draf ini untuk ditempel ke WhatsApp, LinkedIn, atau email. Tidak ada pesan yang terkirim sebelum Anda mengonfirmasi sendiri.",
    toastDraft: "Draf pesan disalin",
    toastEmail: "Email disalin ke papan klip",
  },
};

async function copyTextSafely(value: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fallback below
    }
  }

  if (typeof document !== "undefined") {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }

  return false;
}

export default function ContactHub() {
  const { lang } = useLanguage();
  const copy = CONTACT_COPY[lang];
  const [track, setTrack] = useState<ContactTrack>("engineering");
  const engineeringTabRef = useRef<HTMLButtonElement>(null);
  const studioTabRef = useRef<HTMLButtonElement>(null);
  const [copiedKey, setCopiedKey] = useState<"email" | "draft" | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Lumen Studio 2-field brief composer
  const [scopeId, setScopeId] = useState<string>("brand-site");
  const [projectName, setProjectName] = useState("");
  const [goalNote, setGoalNote] = useState("");

  useEffect(() => {
    const onOpenStudio = () => setTrack("studio");
    window.addEventListener("ka-open-studio-contact", onOpenStudio);
    return () => {
      window.removeEventListener("ka-open-studio-contact", onOpenStudio);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerCopied = (key: "email" | "draft") => {
    setCopiedKey(key);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setCopiedKey(null);
    }, 2400);
  };

  const selectedScope =
    copy.scopes.find((item) => item.id === scopeId) ?? copy.scopes[0];

  const { draftSubject, draftBody, mailtoHref } = useMemo(() => {
    const cleanName = projectName.trim() || copy.draftFallbackName;
    const cleanGoal = goalNote.trim() || copy.draftFallbackGoal;

    const subject = `Lumen Studio inquiry — ${cleanName}`;
    const body = [
      copy.draftGreeting,
      "",
      `${copy.draftProject}: ${cleanName}`,
      `${copy.draftScope}: ${selectedScope.title}`,
      `${copy.draftGoal}: ${cleanGoal}`,
      "",
      copy.draftReply,
      "[Email / LinkedIn / WhatsApp]",
    ].join("\n");

    const href = `mailto:${SITE_LINKS.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    return { draftSubject: subject, draftBody: body, mailtoHref: href };
  }, [
    projectName,
    goalNote,
    selectedScope.title,
    copy.draftFallbackName,
    copy.draftFallbackGoal,
    copy.draftGreeting,
    copy.draftProject,
    copy.draftScope,
    copy.draftGoal,
    copy.draftReply,
  ]);

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label={copy.tabAria}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            const next: ContactTrack =
              track === "engineering" ? "studio" : "engineering";
            setTrack(next);
            (next === "engineering" ? engineeringTabRef : studioTabRef).current?.focus();
          }
        }}
        className="inline-flex max-w-full flex-wrap gap-1 rounded-xl bg-[#151517] p-1"
      >
        <button
          ref={engineeringTabRef}
          type="button"
          role="tab"
          id="contact-tab-engineering"
          aria-controls="contact-panel"
          aria-selected={track === "engineering"}
          tabIndex={track === "engineering" ? 0 : -1}
          onClick={() => setTrack("engineering")}
          className={`focus-ring min-h-[42px] cursor-pointer rounded-lg px-4 text-[14px] font-medium transition-colors ${
            track === "engineering"
              ? "bg-[#ECEBE6] text-[#0B0B0C]"
              : "text-[#A3A098] hover:text-[#ECEBE6]"
          }`}
        >
          {copy.engTab}
        </button>
        <button
          ref={studioTabRef}
          type="button"
          role="tab"
          id="contact-tab-studio"
          aria-controls="contact-panel"
          aria-selected={track === "studio"}
          tabIndex={track === "studio" ? 0 : -1}
          onClick={() => setTrack("studio")}
          className={`focus-ring min-h-[42px] cursor-pointer rounded-lg px-4 text-[14px] font-medium transition-colors ${
            track === "studio"
              ? "bg-[#ECEBE6] text-[#0B0B0C]"
              : "text-[#A3A098] hover:text-[#ECEBE6]"
          }`}
        >
          {copy.studioTab}
        </button>
      </div>

      <div
        id="contact-panel"
        role="tabpanel"
        aria-labelledby={
          track === "engineering" ? "contact-tab-engineering" : "contact-tab-studio"
        }
      >
        {track === "engineering" ? (
          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[#262523] bg-[#131315] p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="max-w-lg">
              <h3 className="text-2xl font-semibold tracking-tight text-[#ECEBE6]">
                {copy.engHeading}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A3A098]">
                {copy.engBody}
              </p>

              <p className="mt-5 font-mono text-[15px] text-[#ECEBE6] select-all">
                {SITE_LINKS.email}
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={async () => {
                    if (await copyTextSafely(SITE_LINKS.email)) {
                      triggerCopied("email");
                    }
                  }}
                  className="focus-ring inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-[#ECEBE6] px-4 text-sm font-semibold text-[#0B0B0C] transition-colors hover:bg-[#DDDAD2]"
                >
                  {copiedKey === "email" ? (
                    <Check className="h-4 w-4 text-[#2B5A43]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {copiedKey === "email" ? copy.emailCopied : copy.copyEmail}
                  </span>
                </button>

                <a
                  href={`mailto:${SITE_LINKS.email}`}
                  className="focus-ring inline-flex h-11 items-center gap-2 rounded-lg border border-[#32302C] px-4 text-sm font-medium text-[#ECEBE6] transition-colors hover:border-[#4D4942]"
                >
                  <Mail className="h-4 w-4 text-[#A3A098]" aria-hidden="true" />
                  <span>{copy.emailAbdul}</span>
                </a>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={SITE_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex h-11 items-center gap-1.5 rounded-lg border border-[#262523] px-4 text-sm font-medium text-[#C9C6BE] transition-colors hover:border-[#423F39] hover:text-[#ECEBE6]"
                >
                  <span>{copy.openLinkedin}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#8B877F]" aria-hidden="true" />
                </a>

                <a
                  href={SITE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex h-11 items-center gap-1.5 rounded-lg border border-[#262523] px-4 text-sm font-medium text-[#C9C6BE] transition-colors hover:border-[#423F39] hover:text-[#ECEBE6]"
                >
                  <span>{copy.openGithub}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#8B877F]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[#2C2823] bg-[#151310] p-6 sm:p-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-[#ECEBE6]">
                  {copy.studioHeading}
                </h3>
                <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-[#A3A098]">
                  {copy.studioBody}
                </p>
              </div>

              <fieldset className="space-y-2.5">
                <legend className="text-[13px] font-medium text-[#C9C6BE]">
                  {copy.scopeLegend}
                </legend>
                <div className="divide-y divide-[#2B2722] rounded-xl border border-[#2B2722] bg-[#100F0D]">
                  {copy.scopes.map((scope) => {
                    const selected = scope.id === scopeId;
                    return (
                      <label
                        key={scope.id}
                        className="flex cursor-pointer items-start gap-3 px-4 py-3.5 transition-colors hover:bg-[#191713]"
                      >
                        <input
                          type="radio"
                          name="studio-scope"
                          value={scope.id}
                          checked={selected}
                          onChange={() => setScopeId(scope.id)}
                          className="mt-1 h-4 w-4 accent-[#C99A5B]"
                        />
                        <span>
                          <span className="block text-[14px] font-semibold text-[#ECEBE6]">
                            {scope.title}
                          </span>
                          <span className="mt-0.5 block text-[13px] text-[#A3A098]">
                            {scope.summary}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="brief-name"
                    className="block text-[13px] font-medium text-[#C9C6BE]"
                  >
                    {copy.nameLabel}
                  </label>
                  <input
                    id="brief-name"
                    type="text"
                    placeholder={copy.namePlaceholder}
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    className="focus-ring mt-1.5 h-11 w-full rounded-lg border border-[#302C26] bg-[#0D0C0A] px-3 text-[14px] text-[#ECEBE6] placeholder:text-[#78746C]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="brief-goal"
                    className="block text-[13px] font-medium text-[#C9C6BE]"
                  >
                    {copy.goalLabel}
                  </label>
                  <input
                    id="brief-goal"
                    type="text"
                    placeholder={copy.goalPlaceholder}
                    value={goalNote}
                    onChange={(e) => setGoalNote(e.target.value)}
                    className="focus-ring mt-1.5 h-11 w-full rounded-lg border border-[#302C26] bg-[#0D0C0A] px-3 text-[14px] text-[#ECEBE6] placeholder:text-[#78746C]"
                  />
                </div>
              </div>
            </div>

            {/* Live Draft Preview */}
            <div className="flex flex-col justify-between rounded-xl border border-[#2B2722] bg-[#0F0E0C] p-5">
              <div>
                <p className="text-[13px] font-medium text-[#C99A5B]">
                  {copy.draftHeading}
                </p>
                <p className="mt-2 font-mono text-[12px] text-[#A3A098]">
                  {copy.subjectPrefix} {draftSubject}
                </p>
                <pre className="mt-3 whitespace-pre-wrap break-words rounded-lg bg-[#161411] p-4 font-mono text-[13px] leading-relaxed text-[#ECEBE6]">
                  {draftBody}
                </pre>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={async () => {
                      const fullDraft = `${copy.subjectPrefix} ${draftSubject}\n\n${draftBody}`;
                      if (await copyTextSafely(fullDraft)) {
                        triggerCopied("draft");
                      }
                    }}
                    className="focus-ring inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-[#ECEBE6] px-4 text-sm font-semibold text-[#0B0B0C] transition-colors hover:bg-[#DDDAD2]"
                  >
                    {copiedKey === "draft" ? (
                      <Check className="h-4 w-4 text-[#2B5A43]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>
                      {copiedKey === "draft" ? copy.draftCopied : copy.copyDraft}
                    </span>
                  </button>

                  <a
                    href={mailtoHref}
                    className="focus-ring inline-flex h-11 items-center gap-2 rounded-lg border border-[#34302A] px-4 text-sm font-medium text-[#ECEBE6] transition-colors hover:border-[#4D473F]"
                  >
                    <Mail className="h-4 w-4 text-[#C99A5B]" aria-hidden="true" />
                    <span>{copy.openEmailDraft}</span>
                  </a>
                </div>

                <p className="text-[12px] leading-relaxed text-[#8B877F]">
                  {copy.draftHint}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Live status toast for copy confirmation */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed right-5 bottom-5 z-40 rounded-lg border border-[#3E7B5E]/55 bg-[#151715] px-4 py-2.5 text-[13px] font-medium text-[#ECEBE6] shadow-[0_12px_32px_rgba(0,0,0,0.65)] transition-all duration-200 ${
          copiedKey
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        {copiedKey === "draft" ? copy.toastDraft : copy.toastEmail}
      </div>
    </div>
  );
}
