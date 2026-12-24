"use client";

import dynamic from "next/dynamic";
import { useLanguage } from "./LanguageProvider";

function LanyardFallbackLoading() {
  const { lang } = useLanguage();
  const label =
    lang === "id" ? "Memuat kartu interaktif…" : "Loading interactive pass…";

  return (
    <div
      className="flex h-full min-h-[460px] w-full flex-col items-center justify-center gap-3 py-8 sm:min-h-[520px]"
      aria-label={label}
    >
      <div className="h-[310px] w-[212px] rounded-2xl border border-[#262523] bg-[#131315] p-5">
        <div className="mx-auto mb-5 h-2 w-12 rounded-full bg-[#262523]" />
        <div className="h-3 w-20 rounded bg-[#262523]" />
        <div className="mt-8 h-6 w-28 rounded bg-[#2E2C28]" />
        <div className="mt-2 h-6 w-24 rounded bg-[#2E2C28]" />
        <div className="mt-4 h-3 w-36 rounded bg-[#262523]" />
        <div className="mt-10 h-16 w-16 rounded-lg bg-[#1D1C19]" />
      </div>
      <span className="text-[13px] text-[#8B877F]">{label}</span>
    </div>
  );
}

const LanyardBadge = dynamic(() => import("./LanyardBadge"), {
  ssr: false,
  loading: () => <LanyardFallbackLoading />,
});

export default function LanyardWrapper() {
  return <LanyardBadge />;
}
