import { ArrowUpRight } from "lucide-react";

function KrakenLogo({ className = "h-4 w-4 shrink-0" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="0" width="3" height="3" fill="#F4F4F5" />
      <rect x="13" y="0" width="3" height="3" fill="#F4F4F5" />
      <rect x="0" y="4" width="3" height="3" fill="#F4F4F5" />
      <rect x="8.5" y="4" width="3" height="3" fill="#F4F4F5" />
      <rect x="17" y="4" width="3" height="3" fill="#F4F4F5" />
      <rect x="4" y="8.5" width="3" height="3" fill="#F4F4F5" />
      <rect x="8.5" y="8.5" width="3" height="3" fill="#10B981" />
      <rect x="13" y="8.5" width="3" height="3" fill="#F4F4F5" />
      <rect x="0" y="13" width="3" height="3" fill="#F4F4F5" />
      <rect x="8.5" y="13" width="3" height="3" fill="#F4F4F5" />
      <rect x="17" y="13" width="3" height="3" fill="#F4F4F5" />
      <rect x="4" y="17" width="3" height="3" fill="#F4F4F5" />
      <rect x="13" y="17" width="3" height="3" fill="#F4F4F5" />
    </svg>
  );
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#27272A]/80 bg-[#09090B]/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3.5 sm:px-6">
        <a
          href="#"
          className="inline-flex shrink-0 items-center gap-2 rounded-md py-1 text-[13px] font-semibold tracking-tight text-[#F4F4F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] sm:gap-2.5 sm:text-sm"
        >
          <KrakenLogo className="h-4 w-4 shrink-0" />
          <span>KrakenAura</span>
        </a>

        <nav
          aria-label="Primary"
          className="flex min-w-0 items-center gap-2.5 sm:gap-6"
        >
          <a
            href="#work"
            className="whitespace-nowrap text-[11px] text-[#A1A1AA] transition-colors hover:text-[#F4F4F5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10B981] sm:text-sm"
          >
            Work
          </a>
          <a
            href="#capabilities"
            className="whitespace-nowrap text-[11px] text-[#A1A1AA] transition-colors hover:text-[#F4F4F5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10B981] sm:text-sm"
          >
            Capabilities
          </a>
          <a
            href="#contact"
            className="whitespace-nowrap text-[11px] text-[#A1A1AA] transition-colors hover:text-[#F4F4F5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10B981] sm:text-sm"
          >
            Contact
          </a>
          <a
            href="https://github.com/KrakenAura"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-[#27272A] bg-[#141417] px-2 py-1 font-mono text-[11px] font-medium text-[#F4F4F5] transition-colors hover:border-[#3F3F46] hover:bg-[#1C1C20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] sm:px-3 sm:py-1.5 sm:text-xs"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3 text-[#A1A1AA] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
