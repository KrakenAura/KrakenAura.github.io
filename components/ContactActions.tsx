"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Mail } from "lucide-react";

const CONTACT_EMAIL = "akarim18641@gmail.com";

export default function ContactActions() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    let didCopy = false;

    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        didCopy = true;
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy && typeof document !== "undefined") {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = CONTACT_EMAIL;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        didCopy = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        didCopy = false;
      }
    }

    if (didCopy) {
      setCopied(true);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2400);
    }
  };

  return (
    <div className="flex flex-col items-start gap-3 lg:items-end">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-[#F4F4F5] px-4 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#E4E4E7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
        >
          {copied ? (
            <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          ) : (
            <Mail className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{copied ? "Copied" : "Email"}</span>
        </button>

        <a
          href="https://www.linkedin.com/in/abdulkarim49/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#27272A] bg-[#0F0F12] px-4 text-sm font-medium text-[#F4F4F5] transition-colors hover:border-[#3F3F46] hover:bg-[#1C1C20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
        >
          <span>LinkedIn</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
        </a>

        <a
          href="https://github.com/KrakenAura"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#27272A] bg-[#0F0F12] px-4 font-mono text-xs font-medium text-[#F4F4F5] transition-colors hover:border-[#3F3F46] hover:bg-[#1C1C20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
        >
          <span>GitHub (@KrakenAura)</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
        </a>
      </div>

      {/* Accessible copy confirmation toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-[#141417] px-3.5 py-2.5 font-mono text-xs text-[#F4F4F5] shadow-[0_12px_32px_rgba(0,0,0,0.6)] transition-all duration-200 ${
          copied
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-[#10B981]" aria-hidden="true" />
        <span>Email copied</span>
      </div>
    </div>
  );
}
