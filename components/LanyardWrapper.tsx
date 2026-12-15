"use client";

import dynamic from "next/dynamic";

const LanyardBadge = dynamic(() => import("./LanyardBadge"), {
  ssr: false,
  loading: () => (
    <div
      className="flex h-full w-full flex-col items-center justify-center gap-3"
      aria-label="Loading interactive 3D pass"
    >
      <div className="h-[290px] w-[200px] rounded-2xl border border-[#27272A] bg-[#141417] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        <div className="mx-auto mb-5 h-2 w-12 rounded-full bg-[#27272A]" />
        <div className="h-3 w-24 rounded bg-[#27272A]/80" />
        <div className="mt-6 h-5 w-36 rounded bg-[#27272A]" />
        <div className="mt-2 h-3 w-28 rounded bg-[#27272A]/70" />
        <div className="mt-10 h-14 w-full rounded-xl bg-[#0F0F12] border border-[#27272A]" />
      </div>
      <span className="font-mono text-[11px] text-[#71717A]">
        Initializing physics stage…
      </span>
    </div>
  ),
});

export default function LanyardWrapper() {
  return <LanyardBadge />;
}
