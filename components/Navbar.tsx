"use client";

import { useLanguage } from "./LanguageProvider";

function KrakenMark({ className = "h-4 w-4 shrink-0" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="0" width="3" height="3" fill="#ECEBE6" />
      <rect x="13" y="0" width="3" height="3" fill="#ECEBE6" />
      <rect x="0" y="4" width="3" height="3" fill="#ECEBE6" />
      <rect x="8.5" y="4" width="3" height="3" fill="#ECEBE6" />
      <rect x="17" y="4" width="3" height="3" fill="#ECEBE6" />
      <rect x="4" y="8.5" width="3" height="3" fill="#ECEBE6" />
      <rect x="8.5" y="8.5" width="3" height="3" fill="#3E7B5E" />
      <rect x="13" y="8.5" width="3" height="3" fill="#ECEBE6" />
      <rect x="0" y="13" width="3" height="3" fill="#ECEBE6" />
      <rect x="8.5" y="13" width="3" height="3" fill="#ECEBE6" />
      <rect x="17" y="13" width="3" height="3" fill="#ECEBE6" />
      <rect x="4" y="17" width="3" height="3" fill="#ECEBE6" />
      <rect x="13" y="17" width="3" height="3" fill="#ECEBE6" />
    </svg>
  );
}

const NAV_LABELS = {
  en: {
    work: "Work",
    approach: "Approach",
    contact: "Contact",
    navAria: "Primary",
    langAria: "Language switcher",
  },
  id: {
    work: "Karya",
    approach: "Pendekatan",
    contact: "Kontak",
    navAria: "Navigasi utama",
    langAria: "Pilih bahasa",
  },
} as const;

export default function Navbar() {
  const { lang, setLang } = useLanguage();
  const labels = NAV_LABELS[lang];

  return (
    <header className="sticky top-0 z-40 border-b border-[#262523]/75 bg-[#0B0B0C]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-1.5 px-2.5 sm:gap-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="focus-ring inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md text-[12.5px] font-semibold tracking-tight text-[#ECEBE6] sm:gap-2.5 sm:text-[15px]"
        >
          <KrakenMark className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
          <span className="whitespace-nowrap">KrakenAura</span>
        </a>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-5">
          <nav aria-label={labels.navAria} className="flex items-center gap-1 sm:gap-5">
            <a
              href="#work"
              className="focus-ring inline-flex min-h-[44px] items-center whitespace-nowrap rounded-md px-0.5 text-[12px] text-[#A3A098] transition-colors hover:text-[#ECEBE6] sm:px-1.5 sm:text-[15px]"
            >
              {labels.work}
            </a>
            <a
              href="#approach"
              className="focus-ring inline-flex min-h-[44px] items-center whitespace-nowrap rounded-md px-0.5 text-[12px] text-[#A3A098] transition-colors hover:text-[#ECEBE6] sm:px-1.5 sm:text-[15px]"
            >
              {labels.approach}
            </a>
            <a
              href="#contact"
              className="focus-ring inline-flex min-h-[44px] items-center whitespace-nowrap rounded-md px-0.5 text-[12px] text-[#A3A098] transition-colors hover:text-[#ECEBE6] sm:px-1.5 sm:text-[15px]"
            >
              {labels.contact}
            </a>
          </nav>

          <div
            role="group"
            aria-label={labels.langAria}
            className="inline-flex shrink-0 items-center rounded-lg border border-[#2C2A26] bg-[#141416] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`focus-ring inline-flex min-h-[36px] min-w-[26px] cursor-pointer items-center justify-center whitespace-nowrap rounded-md px-1 font-mono text-[11px] font-semibold transition-colors sm:min-w-[34px] sm:px-2 sm:text-[12px] ${
                lang === "en"
                  ? "bg-[#ECEBE6] text-[#0B0B0C]"
                  : "text-[#A3A098] hover:text-[#ECEBE6]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("id")}
              aria-pressed={lang === "id"}
              className={`focus-ring inline-flex min-h-[36px] min-w-[26px] cursor-pointer items-center justify-center whitespace-nowrap rounded-md px-1 font-mono text-[11px] font-semibold transition-colors sm:min-w-[34px] sm:px-2 sm:text-[12px] ${
                lang === "id"
                  ? "bg-[#ECEBE6] text-[#0B0B0C]"
                  : "text-[#A3A098] hover:text-[#ECEBE6]"
              }`}
            >
              ID
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
