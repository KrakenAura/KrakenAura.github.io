"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CaseStudyProvider } from "@/components/CaseStudyProvider";
import CaseStudyTrigger from "@/components/CaseStudyTrigger";
import ContactHub from "@/components/ContactHub";
import { useLanguage, type Lang } from "@/components/LanguageProvider";
import LanyardWrapper from "@/components/LanyardWrapper";
import MobileScreenShowcase from "@/components/MobileScreenShowcase";
import ProjectIndex from "@/components/ProjectIndex";
import ShippingLens from "@/components/ShippingLens";
import { getProjectById, localizeProject, SITE_LINKS, type ProjectId } from "@/data/projects";

interface DisciplineRow {
  title: string;
  description: string;
  tools: string;
}

const DISCIPLINES: Record<Lang, readonly DisciplineRow[]> = {
  en: [
    {
      title: "Core web engineering",
      description:
        "Server-rendered applications, relational database schemas, responsive interfaces, and verified API endpoints built and maintained directly by hand.",
      tools:
        "PHP · Laravel · JavaScript · MySQL · HTML/CSS · Bootstrap · Figma · Git · Postman",
    },
    {
      title: "AI-augmented delivery",
      description:
        "Structured multi-role coding workflows used to ship modern web apps, native Android software, and internal tooling faster while keeping review independent.",
      tools: "Next.js · Kotlin · Jetpack Compose · Bun · SQLite WAL",
    },
    {
      title: "Lumen Studio delivery",
      description:
        "End-to-end website and brand execution for local businesses—combining clean Figma layout systems, fast static edge hosting, and practical handover documentation.",
      tools: "Lumen Studio · Static Edge · Responsive UI · Client Handoff",
    },
  ],
  id: [
    {
      title: "Engineering web inti",
      description:
        "Aplikasi server-rendered, skema database relasional, antarmuka responsif, dan endpoint API terverifikasi yang dibangun serta dirawat langsung.",
      tools:
        "PHP · Laravel · JavaScript · MySQL · HTML/CSS · Bootstrap · Figma · Git · Postman",
    },
    {
      title: "Pengembangan berbantuan AI",
      description:
        "Alur coding multi-peran terstruktur untuk merilis aplikasi web modern, Android native, dan alat internal lebih cepat dengan tinjauan tetap independen.",
      tools: "Next.js · Kotlin · Jetpack Compose · Bun · SQLite WAL",
    },
    {
      title: "Layanan Lumen Studio",
      description:
        "Pengerjaan website dan identitas digital menyeluruh untuk bisnis lokal—memadukan sistem layout Figma yang rapi, hosting statis cepat, dan dokumentasi serah terima.",
      tools: "Lumen Studio · Static Edge · Responsive UI · Client Handoff",
    },
  ],
};

const PAGE_COPY = {
  en: {
    heroTitle: "Web developer building products that stay dependable.",
    heroBio:
      "Grounded in PHP, Laravel, JavaScript, MySQL, and Figma. I also run structured AI workflows to ship Next.js web apps, native Android software, and commercial websites through Lumen Studio.",
    seeWork: "See selected work",
    getInTouch: "Get in touch",
    roteraBody:
      "Players check in with a short session code without installing an app, toggle ready status from the sideline, and follow doubles court rotations and live 21-point scoring on one shared screen.",
    kuraExtra:
      "Every wallet balance, quick transaction, and recurring bill stays on-device in Room SQLite, opening fast without waiting on accounts or mobile signal.",
    kuraSecond:
      "Recurring schedules also check the assigned wallet balance in advance—flagging shortfalls like an upcoming fiber bill before you tap pay.",
    lumenLabel: "Lumen Studio · Flagship showcase",
    lumenBody:
      "Lumen Studio is the active web and brand studio I run for cafes, spaces, and local businesses. NARA Coffee & Space in Malang is its live editorial showcase, deployed statically on Cloudflare.",
    liveSiteBadge: "Live site",
    visitLive: "Visit live site",
    commissionLumen: "Commission via Lumen Studio",
    readCaseStudy: "Read case study",
    openGithub: "Open GitHub",
    disciplinesTitle: "Systems & discipline",
    disciplinesLead:
      "Where core web foundations end and AI-assisted or commercial studio delivery begins.",
    approachTitle: "How I actually ship",
    approachLead:
      "Toggle between the decisions I handle personally and the structured three-role workflow used when shipping with agentic tools—plus the standards enforced before launch.",
    indexTitle: "Project index",
    indexLead: "Browse all builds and active systems by name, role, and stack.",
    contactTitle: "Start a conversation",
    contactLead:
      "Reach out directly for engineering work or prepare a short website brief for Lumen Studio.",
    emailLabel: "Email",
  },
  id: {
    heroTitle: "Developer web yang membangun produk yang bisa diandalkan.",
    heroBio:
      "Berbasis pada PHP, Laravel, JavaScript, MySQL, dan Figma. Saya juga menjalankan alur AI terstruktur untuk merilis aplikasi web Next.js, Android native, dan situs komersial bersama Lumen Studio.",
    seeWork: "Lihat karya pilihan",
    getInTouch: "Hubungi saya",
    roteraBody:
      "Pemain cukup masuk lewat kode sesi singkat tanpa instal aplikasi, mengaktifkan status siap dari pinggir lapangan, lalu mengikuti rotasi ganda dan skor langsung 21 poin di satu layar.",
    kuraExtra:
      "Seluruh saldo dompet, catatan cepat, dan tagihan rutin tersimpan lokal di perangkat dengan Room SQLite sehingga terbuka cepat tanpa akun maupun sinyal.",
    kuraSecond:
      "Jadwal tagihan rutin juga memeriksa saldo dompet terkait lebih dulu—menandai kekurangan dana seperti tagihan internet sebelum Anda menekan bayar.",
    lumenLabel: "Lumen Studio · Karya unggulan",
    lumenBody:
      "Lumen Studio adalah studio web dan brand aktif yang saya jalankan untuk kafe, ruang kerja, dan bisnis lokal. NARA Coffee & Space di Malang menjadi etalase editorial resminya di Cloudflare.",
    liveSiteBadge: "Situs aktif",
    visitLive: "Kunjungi situs",
    commissionLumen: "Konsultasi via Lumen Studio",
    readCaseStudy: "Baca studi kasus",
    openGithub: "Buka GitHub",
    disciplinesTitle: "Sistem & disiplin",
    disciplinesLead:
      "Batas jelas antara fondasi engineering web inti, pengiriman berbantuan AI, dan layanan studio komersial.",
    approachTitle: "Cara saya bekerja",
    approachLead:
      "Beralih antara keputusan teknis yang saya pegang langsung dan alur kerja tiga peran saat membangun bersama alat AI—lengkap dengan standar sebelum rilis.",
    indexTitle: "Indeks proyek",
    indexLead: "Telusuri seluruh karya dan sistem aktif berdasarkan nama, peran, dan stack.",
    contactTitle: "Mulai percakapan",
    contactLead:
      "Hubungi langsung untuk kebutuhan tim engineering atau siapkan brief website singkat untuk Lumen Studio.",
    emailLabel: "Email",
  },
} as const;

export default function HomeContent() {
  const { lang } = useLanguage();
  const copy = PAGE_COPY[lang];
  const disciplines = DISCIPLINES[lang];

  const rotera = localizeProject(getProjectById("rotera"), lang);
  const kura = localizeProject(getProjectById("kura"), lang);
  const studioItems = [
    { id: "lumen-studio" as ProjectId, domain: "lumenstudio.id", url: SITE_LINKS.lumenLive, label: "Lumen Studio" },
    { id: "lumen-nara" as ProjectId, domain: "nara.lumenstudio.id", url: SITE_LINKS.naraLive, label: "NARA Coffee" },
    { id: "nara-pos" as ProjectId, domain: "pos.lumenstudio.id", url: SITE_LINKS.posLive, label: "NARA POS" },
    { id: "lumen-bimbel" as ProjectId, domain: "bimbel.lumenstudio.id", url: SITE_LINKS.bimbelLive, label: "Lumen Bimbel" },
  ];
  const [activeStudioId, setActiveStudioId] = useState<ProjectId>("lumen-studio");
  const activeStudioMeta = studioItems.find((item) => item.id === activeStudioId) ?? studioItems[0];
  const activeStudioProject = localizeProject(getProjectById(activeStudioMeta.id), lang);
  const activeStudioScreen = activeStudioProject.screens?.[0];

  const handleOpenStudioContact = () => {
    window.dispatchEvent(new Event("ka-open-studio-contact"));
  };

  return (
    <CaseStudyProvider>
      <div id="top" className="flex-1 bg-[#0B0B0C] text-[#ECEBE6]">
        <main>
          {/* Section 1: Hero — split intro + free-hanging 3D lanyard */}
          <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-4 px-4 pb-12 pt-6 sm:gap-8 sm:px-6 sm:pb-16 sm:pt-8 lg:grid-cols-[1.06fr_0.94fr] lg:items-stretch lg:gap-10 lg:px-8 lg:pb-20 lg:pt-0">
            <div className="relative z-10 flex flex-col items-start justify-center lg:py-20">
              <p className="inline-flex items-center gap-2.5 text-[14px] text-[#A3A098]">
                <span
                  className="h-2 w-2 rounded-full bg-[#3E7B5E]"
                  aria-hidden="true"
                />
                <span>Abdul Karim · Indonesia (UTC+8)</span>
              </p>

              <h1 className="mt-6 max-w-xl text-[2.45rem] font-semibold leading-[1.06] tracking-[-0.032em] text-[#ECEBE6] sm:text-5xl lg:text-[3.45rem]">
                {copy.heroTitle}
              </h1>

              <p className="mt-6 max-w-[34rem] text-[16px] leading-[1.65] text-[#A3A098] sm:text-[17px]">
                {copy.heroBio}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#work"
                  className="focus-ring inline-flex h-12 items-center justify-center rounded-lg bg-[#ECEBE6] px-6 text-[15px] font-semibold text-[#0B0B0C] transition-colors hover:bg-[#DDDAD2]"
                >
                  {copy.seeWork}
                </a>
                <a
                  href="#contact"
                  className="focus-ring inline-flex h-12 items-center justify-center rounded-lg border border-[#2F2D29] px-6 text-[15px] font-medium text-[#ECEBE6] transition-colors hover:border-[#49453E] hover:bg-[#141416]"
                >
                  {copy.getInTouch}
                </a>
              </div>
            </div>

            {/* Free-hanging 3D Lanyard directly on the page canvas (no box, no toolbar) */}
            <div className="relative h-[470px] w-full sm:h-[530px] lg:h-auto lg:min-h-[600px]">
              <LanyardWrapper />
            </div>
          </section>

          {/* Section 2: Flagship Case — Rotera (asymmetric 3-screen PWA spread) */}
          <section
            id="work"
            className="scroll-mt-16 bg-[#111113] py-20 lg:py-28"
          >
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.76fr_1.24fr] lg:gap-14 lg:px-8">
              <div className="flex flex-col items-start">
                <p className="text-[14px] text-[#7FB99B]">
                  {rotera.category} · {rotera.year}
                </p>

                <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.025em] text-[#ECEBE6] sm:text-4xl">
                  {rotera.name}
                </h2>

                <p className="mt-4 text-[16px] leading-[1.65] text-[#C9C6BE]">
                  {rotera.summary}
                </p>

                <p className="mt-4 text-[15px] leading-[1.65] text-[#A3A098]">
                  {copy.roteraBody}
                </p>

                <p className="mt-6 font-mono text-[13px] text-[#A3A098]">
                  {rotera.stack.join(" · ")}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <CaseStudyTrigger
                    projectId="rotera"
                    className="focus-ring inline-flex h-11 cursor-pointer items-center justify-center rounded-lg bg-[#ECEBE6] px-5 text-[14px] font-semibold text-[#0B0B0C] transition-colors hover:bg-[#DDDAD2]"
                  >
                    {copy.readCaseStudy}
                  </CaseStudyTrigger>
                  <a
                    href={SITE_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex h-11 items-center gap-1.5 rounded-lg border border-[#2F2D29] px-5 text-[14px] font-medium text-[#ECEBE6] transition-colors hover:border-[#49453E]"
                  >
                    <span>{copy.openGithub}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#A3A098]" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {rotera.screens && (
                <MobileScreenShowcase
                  groupLabel={rotera.name}
                  screens={rotera.screens}
                  variant="rotera"
                />
              )}
            </div>
          </section>

          {/* Section 3: Mobile Case — Kura (warm matte dark spread #171512) */}
          <section className="bg-[#171512] py-20 lg:py-28">
            <div className="mx-auto flex max-w-6xl flex-col px-4 sm:px-6 lg:px-8">
              <div className="order-2 mt-12 lg:order-1 lg:mt-0">
                {kura.screens && (
                  <MobileScreenShowcase
                    groupLabel={kura.name}
                    screens={kura.screens}
                    variant="kura"
                  />
                )}
              </div>

              <div className="order-1 grid grid-cols-1 gap-8 lg:order-2 lg:mt-16 lg:grid-cols-[0.72fr_1.28fr] lg:items-start lg:gap-12">
                <div>
                  <p className="text-[14px] text-[#C99A5B]">
                    {kura.category} · {kura.year}
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-[#ECEBE6] sm:text-4xl">
                    {kura.name}
                  </h2>
                  <p className="mt-4 font-mono text-[13px] text-[#B8AE9F]">
                    {kura.stack.join(" · ")}
                  </p>
                </div>

                <div className="max-w-2xl">
                  <p className="text-[16px] leading-[1.68] text-[#DDD6CA]">
                    {kura.summary} {copy.kuraExtra}
                  </p>
                  <p className="mt-3.5 text-[15px] leading-[1.65] text-[#B8AE9F]">
                    {copy.kuraSecond}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3.5">
                    <CaseStudyTrigger
                      projectId="kura"
                      className="focus-ring inline-flex h-11 cursor-pointer items-center justify-center rounded-lg bg-[#ECEBE6] px-5 text-[14px] font-semibold text-[#171512] transition-colors hover:bg-[#DDDAD2]"
                    >
                      {copy.readCaseStudy}
                    </CaseStudyTrigger>
                    <a
                      href={SITE_LINKS.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex h-11 items-center gap-1.5 rounded-lg border border-[#3E372E] px-5 text-[14px] font-medium text-[#ECEBE6] transition-colors hover:border-[#5C5143]"
                    >
                      <span>{copy.openGithub}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#B8AE9F]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Commercial Studio — Lumen Studio Ecosystem Showcase */}
          <section className="bg-[#0B0B0C] py-20 lg:py-28">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="max-w-xl">
                  <p className="text-[14px] text-[#C99A5B]">{copy.lumenLabel}</p>
                  <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-[#ECEBE6] sm:text-4xl">
                    Lumen Studio Ecosystem
                  </h2>
                </div>

                <p className="max-w-md text-[15px] leading-[1.65] text-[#A3A098]">
                  {copy.lumenBody}
                </p>
              </div>

              {/* Responsive tab switcher across all 4 live Lumen Studio builds */}
              <div
                role="tablist"
                aria-label="Lumen Studio builds"
                className="mt-8 flex flex-wrap gap-2"
              >
                {studioItems.map((item) => {
                  const isActive = item.id === activeStudioMeta.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveStudioId(item.id)}
                      className={`focus-ring min-h-[40px] cursor-pointer rounded-lg border px-3.5 text-[13px] font-medium transition-colors ${
                        isActive
                          ? "border-[#ECEBE6] bg-[#ECEBE6] text-[#0B0B0C]"
                          : "border-[#2F2D29] bg-[#141416] text-[#C9C6BE] hover:border-[#49453E] hover:text-[#ECEBE6]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Browser frame synced to the selected Lumen Studio build */}
              {activeStudioScreen && (
                <div className="mt-5 overflow-hidden rounded-2xl border border-[#3A352E] bg-[#E8E3DB] p-2 shadow-[0_32px_68px_-28px_rgba(0,0,0,0.8)] sm:rounded-[22px] sm:p-3.5">
                  <div className="mb-2.5 flex items-center justify-between gap-3 rounded-lg bg-[#F1EDE6] px-3 py-2 sm:mb-3 sm:px-4">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#C6BEB1]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#C6BEB1]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#C6BEB1]" />
                    </div>
                    <span className="min-w-0 truncate font-mono text-[12px] text-[#4E463E]">
                      {activeStudioMeta.domain}
                    </span>
                    <span className="hidden text-[12px] text-[#6E655A] sm:inline">
                      {copy.liveSiteBadge}
                    </span>
                  </div>
                  <div className="overflow-hidden rounded-lg bg-[#FBF9F5] sm:rounded-xl">
                    <img
                      src={activeStudioScreen.src}
                      alt={activeStudioScreen.alt}
                      loading="lazy"
                      className="block h-auto w-full"
                    />
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div className="space-y-1.5">
                  <p className="text-[15px] text-[#DDD6CA]">{activeStudioProject.summary}</p>
                  <p className="font-mono text-[13px] text-[#A3A098]">
                    {activeStudioProject.stack.join(" · ")}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3.5">
                  <CaseStudyTrigger
                    projectId={activeStudioMeta.id}
                    className="focus-ring inline-flex h-11 cursor-pointer items-center justify-center rounded-lg border border-[#2F2D29] px-5 text-[14px] font-medium text-[#ECEBE6] transition-colors hover:border-[#49453E]"
                  >
                    {copy.readCaseStudy}
                  </CaseStudyTrigger>
                  <a
                    href={activeStudioMeta.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex h-11 items-center gap-1.5 rounded-lg bg-[#ECEBE6] px-5 text-[14px] font-semibold text-[#0B0B0C] transition-colors hover:bg-[#DDDAD2]"
                  >
                    <span>{copy.visitLive}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <CaseStudyTrigger
                    projectId="lumen-nara"
                    className="focus-ring inline-flex h-11 cursor-pointer items-center justify-center rounded-lg border border-[#2F2D29] px-5 text-[14px] font-medium text-[#ECEBE6] transition-colors hover:border-[#49453E]"
                  >
                    {copy.readCaseStudy}
                  </CaseStudyTrigger>
                  <a
                    href="#contact"
                    onClick={handleOpenStudioContact}
                    className="focus-ring inline-flex h-11 items-center justify-center rounded-lg px-2 text-[14px] font-medium text-[#C99A5B] underline decoration-[#C99A5B]/40 underline-offset-4 transition-colors hover:decoration-[#C99A5B]"
                  >
                    {copy.commissionLumen}
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Section 5: Systems & Discipline — typographic hairline rows (no 3-card grid) */}
          <section className="bg-[#111113] py-20 lg:py-28">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-xl">
                <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[#ECEBE6] sm:text-4xl">
                  {copy.disciplinesTitle}
                </h2>
                <p className="mt-3 text-[16px] leading-[1.65] text-[#A3A098]">
                  {copy.disciplinesLead}
                </p>
              </div>

              <div className="mt-12 divide-y divide-[#262523] border-y border-[#262523]">
                {disciplines.map((row) => (
                  <div
                    key={row.title}
                    className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-[0.75fr_1.35fr_0.9fr] lg:items-baseline lg:gap-10"
                  >
                    <h3 className="text-xl font-semibold tracking-tight text-[#ECEBE6]">
                      {row.title}
                    </h3>
                    <p className="text-[15px] leading-[1.68] text-[#B5B2AA]">
                      {row.description}
                    </p>
                    <p className="font-mono text-[13px] leading-relaxed text-[#A3A098] lg:text-right">
                      {row.tools}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 6: How I Actually Ship — interactive lens + engineering guardrails */}
          <section id="approach" className="scroll-mt-16 bg-[#0B0B0C] py-20 lg:py-28">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="mb-10 max-w-2xl">
                <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[#ECEBE6] sm:text-4xl">
                  {copy.approachTitle}
                </h2>
                <p className="mt-3 text-[16px] leading-[1.65] text-[#A3A098]">
                  {copy.approachLead}
                </p>
              </div>

              <ShippingLens />
            </div>
          </section>

          {/* Section 7: Project Index — compact clickable rows */}
          <section className="bg-[#111113] py-20 lg:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[#ECEBE6]">
                    {copy.indexTitle}
                  </h2>
                  <p className="mt-2 text-[15px] text-[#A3A098]">
                    {copy.indexLead}
                  </p>
                </div>
              </div>

              <ProjectIndex />
            </div>
          </section>

          {/* Section 8: Dual-Track Contact */}
          <section id="contact" className="scroll-mt-16 bg-[#0B0B0C] py-20 lg:py-28">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="mb-10 max-w-xl">
                <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[#ECEBE6] sm:text-4xl">
                  {copy.contactTitle}
                </h2>
                <p className="mt-3 text-[16px] leading-[1.65] text-[#A3A098]">
                  {copy.contactLead}
                </p>
              </div>

              <ContactHub />
            </div>
          </section>
        </main>

        {/* Clean Colophon Footer (no framework boilerplate) */}
        <footer className="border-t border-[#262523] bg-[#0B0B0C]">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-[14px] text-[#A3A098] sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <p>
              &copy; 2026 Abdul Karim · KrakenAura · Lumen Studio · Indonesia (UTC+8)
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={SITE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring rounded transition-colors hover:text-[#ECEBE6]"
              >
                GitHub
              </a>
              <a
                href={SITE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring rounded transition-colors hover:text-[#ECEBE6]"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${SITE_LINKS.email}`}
                className="focus-ring rounded transition-colors hover:text-[#ECEBE6]"
              >
                {copy.emailLabel}
              </a>
            </div>
          </div>
        </footer>
      </div>
    </CaseStudyProvider>
  );
}
