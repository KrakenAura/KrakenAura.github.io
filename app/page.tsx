import { Cpu, Layers, Server } from "lucide-react";
import ContactActions from "@/components/ContactActions";
import LanyardWrapper from "@/components/LanyardWrapper";
import ProjectShowcase from "@/components/ProjectShowcase";

interface CapabilityPillar {
  index: string;
  title: string;
  description: string;
  focus: readonly string[];
  icon: "backend" | "ui" | "ai";
}

const CAPABILITIES: readonly CapabilityPillar[] = [
  {
    index: "01",
    title: "Web & Backend Foundations",
    description:
      "Solid server-side and client-side web engineering grounded in relational schemas, RESTful endpoints, and responsive interface architecture.",
    focus: ["PHP & Laravel", "MySQL", "JavaScript & Bootstrap"],
    icon: "backend",
  },
  {
    index: "02",
    title: "UI/UX & API Workflow",
    description:
      "Structured design-to-code handoff from wireframes and tokens to semantic markup, disciplined Git version control, and verified API contracts.",
    focus: ["Figma", "HTML5 / CSS3", "Git & Postman"],
    icon: "ui",
  },
  {
    index: "03",
    title: "AI-Augmented Shipping",
    description:
      "Orchestrating multi-agent coding and verification workflows to rapidly deliver modern full-stack web, native Android, and automation systems.",
    focus: ["Next.js (via Agentic Workflows)", "Kotlin (via Agentic Workflows)", "Python Automation"],
    icon: "ai",
  },
];

const CORE_STACK = [
  "PHP",
  "Laravel",
  "JavaScript",
  "MySQL",
  "HTML5 & CSS3",
  "Bootstrap",
  "Figma",
  "Git",
  "Postman",
] as const;

const AI_AUGMENTED_STACK = [
  "Next.js",
  "Kotlin",
  "Python",
  "Agentic Workflows",
] as const;

function PillarIcon({ kind }: { kind: CapabilityPillar["icon"] }) {
  if (kind === "backend") {
    return <Server className="h-4 w-4 text-[#10B981]" aria-hidden="true" />;
  }
  if (kind === "ui") {
    return <Layers className="h-4 w-4 text-[#10B981]" aria-hidden="true" />;
  }
  return <Cpu className="h-4 w-4 text-[#10B981]" aria-hidden="true" />;
}

export default function Home() {
  return (
    <div className="flex-1 bg-[#09090B] text-[#F4F4F5]">
      <main className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        {/* Split Hero (55 / 45) */}
        <section className="grid grid-cols-1 items-center gap-10 py-12 lg:grid-cols-[1.22fr_1fr] lg:gap-12 lg:py-20">
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium tracking-wide text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
              <span>AVAILABLE FOR BUILDS · INDONESIA</span>
            </div>

            <h1 className="mt-6 max-w-xl text-4xl font-bold tracking-[-0.03em] text-[#F4F4F5] sm:text-5xl sm:leading-[1.08]">
              Full-Stack Web, Mobile &amp; AI Systems Builder
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#A1A1AA] sm:text-[17px]">
              I&apos;m <span className="font-medium text-[#F4F4F5]">Abdul Karim</span>{" "}
              (<span className="font-mono text-sm text-[#D4D4D8]">@KrakenAura</span>), a Web
              Developer grounded in{" "}
              <span className="text-[#E4E4E7]">PHP, Laravel, JavaScript, MySQL, and Figma</span>{" "}
              who also orchestrates AI and agentic workflows to ship modern web, Android, and
              automation products.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#work"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-[#F4F4F5] px-5 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#E4E4E7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
              >
                Explore Selected Work
              </a>
              <a
                href="#contact"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-[#27272A] bg-[#141417] px-5 text-sm font-medium text-[#F4F4F5] transition-colors hover:border-[#3F3F46] hover:bg-[#1C1C20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
              >
                Get in Touch
              </a>
            </div>

            {/* Core Stack & AI-Augmented Delivery Strip */}
            <div className="mt-10 w-full max-w-xl border-t border-[#27272A] pt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                Core Stack
              </p>
              <ul className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs text-[#E4E4E7]">
                {CORE_STACK.map((tech, idx) => (
                  <li key={tech} className="inline-flex items-center gap-2.5">
                    <span>{tech}</span>
                    {idx < CORE_STACK.length - 1 && (
                      <span className="text-[#3F3F46]" aria-hidden="true">
                        /
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px]">
                <span className="uppercase tracking-[0.1em] text-[#10B981]">
                  AI-Augmented Delivery:
                </span>
                <span className="text-[#A1A1AA]">
                  {AI_AUGMENTED_STACK.join(" · ")}
                </span>
              </div>
            </div>
          </div>

          {/* Right Stage: Interactive 3D Hanging Lanyard */}
          <div className="studio-card relative h-[480px] w-full overflow-hidden rounded-2xl bg-[#0F0F12] sm:h-[540px] lg:h-[580px]">
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-[#27272A]/70 px-4 py-2.5 font-mono text-[11px] text-[#71717A]">
              <span>PASS // KA-01</span>
              <span className="text-[#A1A1AA]">3D PHYSICS</span>
            </div>
            <LanyardWrapper />
          </div>
        </section>

        {/* Selected Work */}
        <section id="work" className="scroll-mt-20 border-t border-[#27272A] py-16 lg:py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#10B981]">
                Selected Work
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#F4F4F5] sm:text-3xl">
                Shipped products &amp; systems
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#A1A1AA]">
              Four builds spanning consumer web, native Android, brand sites, and local-first AI
              infrastructure. Select any card for details.
            </p>
          </div>

          <ProjectShowcase />
        </section>

        {/* Capabilities */}
        <section id="capabilities" className="scroll-mt-20 border-t border-[#27272A] py-16 lg:py-24">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#10B981]">
              Capabilities
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#F4F4F5] sm:text-3xl">
              Built end-to-end across three disciplines
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {CAPABILITIES.map((pillar) => (
              <div
                key={pillar.index}
                className="studio-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#27272A] bg-[#0F0F12]">
                      <PillarIcon kind={pillar.icon} />
                    </div>
                    <span className="tnum font-mono text-xs text-[#71717A]">
                      {pillar.index}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#F4F4F5]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {pillar.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-[#27272A]/80 pt-4 font-mono text-xs text-[#D4D4D8]">
                  {pillar.focus.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[#10B981]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 border-t border-[#27272A] pt-16 lg:pt-24">
          <div className="studio-card flex flex-col justify-between gap-8 rounded-2xl p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-lg">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#10B981]">
                Contact
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                Open for product builds &amp; engineering work
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                Available for full-stack web builds, offline-first Android applications, and
                local-first AI workflow engineering. Reach out directly or explore active
                repositories.
              </p>
            </div>

            <ContactActions />
          </div>
        </section>
      </main>

      {/* Minimal Footer Bar */}
      <footer className="border-t border-[#27272A] bg-[#09090B]">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-6 text-center sm:px-6">
          <p className="font-mono text-xs text-[#71717A]">
            &copy; 2026 Abdul Karim &bull; Built with Next.js &amp; TypeScript
          </p>
        </div>
      </footer>
    </div>
  );
}
