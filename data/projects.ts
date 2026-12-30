import type { Lang } from "@/components/LanguageProvider";

export type ProjectId =
  | "rotera"
  | "kura"
  | "lumen-studio"
  | "lumen-nara"
  | "nara-pos"
  | "lumen-bimbel"
  | "agentic-hub";

export interface ProjectScreen {
  id: string;
  label: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectItem {
  id: ProjectId;
  name: string;
  year: string;
  role: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  notes: readonly string[];
  stack: readonly string[];
  primaryLinkLabel: string;
  primaryLinkUrl: string;
  secondaryLinkLabel?: string;
  secondaryLinkUrl?: string;
  visualKind: "mobile-group" | "desktop-browser" | "architecture-svg";
  screens?: readonly ProjectScreen[];
  tone?: "neutral" | "warm";
}

interface LocalizedProjectFields {
  year?: string;
  role: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  notes: readonly string[];
  primaryLinkLabel: string;
  secondaryLinkLabel?: string;
  screenLabels?: Record<string, string>;
  screenAlts?: Record<string, string>;
}

export const SITE_LINKS = {
  email: "akarim18641@gmail.com",
  github: "https://github.com/KrakenAura",
  linkedin: "https://www.linkedin.com/in/abdulkarim49/",
  lumenLive: "https://lumenstudio.id/",
  naraLive: "https://nara.lumenstudio.id/",
  posLive: "https://pos.lumenstudio.id/",
  bimbelLive: "https://bimbel.lumenstudio.id/",
  portfolio: "https://krakenaura.github.io",
} as const;

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: "rotera",
    name: "Rotera",
    year: "2025",
    role: "Product design & web build",
    category: "Web app / PWA",
    summary:
      "Mobile-first badminton social and match-rotation app for fair player queues, live 21-point scoring, and quick session recaps.",
    problem:
      "Weekly badminton groups lose court time juggling paper queues, uneven doubles pairings, and late arrivals who only want to check in from their phone.",
    solution:
      "A zero-install web app where organizers open a session code, players toggle ready status from the lobby, courts rotate fairly with doubles settings, and scores update to 21 right from the sideline.",
    notes: [
      "Session lobby designed around a short shareable code, ready-state toggles, and court count controls.",
      "Separate organizer controls and player waiting view so sideline phones stay uncluttered.",
      "Persistent match recaps and profile statistics backed by Supabase.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "Supabase"],
    primaryLinkLabel: "Open GitHub",
    primaryLinkUrl: SITE_LINKS.github,
    visualKind: "mobile-group",
    tone: "neutral",
    screens: [
      {
        id: "home",
        label: "Home",
        src: "/projects/rotera-home.png",
        alt: "Rotera home screen showing active badminton session, upcoming sessions, and recent recaps",
        width: 402,
        height: 1161,
      },
      {
        id: "lobby",
        label: "Organizer lobby",
        src: "/projects/rotera-lobby.png",
        alt: "Rotera organizer lobby with session code XY7K2P, court controls, player readiness, and generate match action",
        width: 402,
        height: 874,
      },
      {
        id: "player",
        label: "Player view",
        src: "/projects/rotera-player.png",
        alt: "Rotera player waiting screen with ready-to-play switch and court configuration summary",
        width: 402,
        height: 874,
      },
    ],
  },
  {
    id: "kura",
    name: "Kura",
    year: "2026",
    role: "Product design & Android build",
    category: "Native Android",
    summary:
      "Offline-first personal finance tracker in Kotlin and Jetpack Compose with local Room storage, multi-wallet balances, and recurring bill guards.",
    problem:
      "Daily expense logging stalls when apps require sign-in, wait on mobile signal, or hide whether an upcoming bill exceeds the balance of its assigned wallet.",
    solution:
      "An on-device ledger that opens directly into cash flow and recent activity, separates balances by wallet, and warns right inside recurring bills when a wallet runs short.",
    notes: [
      "All balances, transactions, and recurring schedules stay on-device inside Room SQLite.",
      "Stacked wallet cards let users jump from total balance into BCA, cash, or e-wallet activity.",
      "Recurring screen flags low-balance bills before recording a payment.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Room SQLite"],
    primaryLinkLabel: "Open GitHub",
    primaryLinkUrl: SITE_LINKS.github,
    visualKind: "mobile-group",
    tone: "warm",
    screens: [
      {
        id: "home",
        label: "Home",
        src: "/projects/kura-2.png",
        alt: "Kura home screen displaying total balance, monthly income and expense summary, bills due, and recent transactions",
        width: 1080,
        height: 2324,
      },
      {
        id: "wallet",
        label: "Wallet",
        src: "/projects/kura.png",
        alt: "Kura wallet screen showing stacked GoPay, Cash Wallet, and BCA Primary cards with recent transactions",
        width: 1080,
        height: 2324,
      },
      {
        id: "recurring",
        label: "Recurring",
        src: "/projects/kura-3.png",
        alt: "Kura recurring bills screen displaying Netflix Family, Home Fiber, and an insufficient GoPay balance warning",
        width: 1080,
        height: 2324,
      },
    ],
  },
  {
    id: "lumen-studio",
    name: "Lumen Studio",
    year: "2026",
    role: "Studio flagship & web",
    category: "Agency & product studio",
    summary:
      "Commercial web and operational systems studio for Indonesian SMEs, featuring transparent tier anchors, an interactive slide-over spec drawer, and live product demos.",
    problem:
      "Small business owners often hesitate to inquire with agencies due to hidden pricing, vague timelines, and static brochure sites that lack real operational proof.",
    solution:
      "An editorial Neo-Swiss website with single-CTA hero focus, full-bleed commitment bands, an asymmetric 3-project spread, and a slide-over drawer for packages and FAQs.",
    notes: [
      "Clear three-tier pricing structure covering static company profiles, CMS websites, and custom operational apps.",
      "Interactive slide-over drawer with hash routing (#paket, #faq) keeps the main scroll editorial and uncluttered.",
      "Hosted statically at the edge on Cloudflare with zero runtime overhead.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Cloudflare"],
    primaryLinkLabel: "Visit live site",
    primaryLinkUrl: SITE_LINKS.lumenLive,
    secondaryLinkLabel: "Open GitHub",
    secondaryLinkUrl: SITE_LINKS.github,
    visualKind: "desktop-browser",
    tone: "warm",
    screens: [
      {
        id: "hero",
        label: "lumenstudio.id",
        src: "/projects/lumen-studio-v5.png",
        alt: "Lumen Studio flagship website showing Neo-Swiss editorial typography and dark commitment band",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    id: "lumen-nara",
    name: "NARA Coffee & Space",
    year: "2026",
    role: "Editorial brand & web",
    category: "Brand & website",
    summary:
      "Editorial multi-page website built through Lumen Studio for a coffee and coworking space in Malang, featuring a build-time OpenStreetMap architectural map and curated space spreads.",
    problem:
      "Cafes and shared workspaces often rely on slow link-in-bio pages that fail to explain seating, power outlets, Wi-Fi, opening hours, or room reservations clearly.",
    solution:
      "A calm editorial site with warm paper surfaces, height-locked magazine spreads, an adaptive dark header, a custom OSM road map of Soekarno-Hatta Malang, and fast static edge delivery.",
    notes: [
      "Includes 6 curated pages covering story, 17-item filterable menu, height-locked gallery spreads, events, and visit guide.",
      "Architectural SVG map projected from real Malang OpenStreetMap road data at build time with zero runtime fetch.",
      "Delivered as lightweight static pages hosted on Cloudflare.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Cloudflare"],
    primaryLinkLabel: "Visit live site",
    primaryLinkUrl: SITE_LINKS.naraLive,
    secondaryLinkLabel: "Open GitHub",
    secondaryLinkUrl: SITE_LINKS.github,
    visualKind: "desktop-browser",
    tone: "warm",
    screens: [
      {
        id: "hero",
        label: "nara.lumenstudio.id",
        src: "/projects/lumen-nara.png",
        alt: "NARA Coffee and Space v5 landing page showing warm editorial typography, workspace photography, hours, and slim navigation",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    id: "nara-pos",
    name: "NARA POS",
    year: "2026",
    role: "Full-stack web app",
    category: "POS & inventory system",
    summary:
      "Full-stack cafe point-of-sale and inventory/COGS control web application built on Cloudflare Workers, D1 SQLite, and Drizzle ORM with 58mm/80mm thermal receipt printing.",
    problem:
      "Independent cafes lose track of ingredient stock, cash drawer totals, and per-item margins when relying on manual notes or expensive transaction-fee POS apps.",
    solution:
      "A responsive cashier and owner web app with category filtering, quick out-of-stock toggles, atomic stock deduction, locked cash-drawer counting, and thermal receipt printing.",
    notes: [
      "Supports cashier and owner role views, PB1 tax toggle, discounts, and Tunai/QRIS/Transfer/EDC payments.",
      "Tracks COGS and gross margin per item with CSV export for daily shift closing.",
      "Runs serverlessly on Cloudflare Workers + D1 SQLite with Drizzle ORM.",
    ],
    stack: ["React", "TypeScript", "Cloudflare Workers", "D1", "Drizzle"],
    primaryLinkLabel: "Visit live app",
    primaryLinkUrl: SITE_LINKS.posLive,
    secondaryLinkLabel: "Open GitHub",
    secondaryLinkUrl: SITE_LINKS.github,
    visualKind: "desktop-browser",
    tone: "warm",
    screens: [
      {
        id: "hero",
        label: "pos.lumenstudio.id",
        src: "/projects/nara-pos.png",
        alt: "NARA POS cashier interface showing espresso menu grid, out-of-stock toggles, and active order cart",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    id: "lumen-bimbel",
    name: "Lumen Bimbel",
    year: "2026",
    role: "Multi-role SaaS platform",
    category: "Academic operations",
    summary:
      "Multi-role tutoring center management platform for Admins, Tutors, Students/Parents, and public admissions (PPDB), built with React, Cloudflare Workers, and D1.",
    problem:
      "Local tutoring centers struggle with clashing room schedules, manual SPP tuition verification in chat threads, and scattered tutor honorarium calculations.",
    solution:
      "A unified operational portal with conflict-free weekly scheduling, SPP billing and payment verification, tutor honorarium tracking, cashbook ledger, and online PPDB registration.",
    notes: [
      "Four dedicated role portals (Admin, Tutor, Student/Parent, Public PPDB) backed by session authentication.",
      "Tracks monthly cash inflows, outflows, pending tutor payouts, and tuition proof verification in one place.",
      "Built on React, TypeScript, Tailwind CSS, Cloudflare Workers, D1, and Drizzle ORM.",
    ],
    stack: ["React", "TypeScript", "Cloudflare Workers", "D1", "Drizzle"],
    primaryLinkLabel: "Visit live app",
    primaryLinkUrl: SITE_LINKS.bimbelLive,
    secondaryLinkLabel: "Open GitHub",
    secondaryLinkUrl: SITE_LINKS.github,
    visualKind: "desktop-browser",
    tone: "neutral",
    screens: [
      {
        id: "hero",
        label: "bimbel.lumenstudio.id",
        src: "/projects/lumen-bimbel.png",
        alt: "Lumen Bimbel admin operational summary showing active students, PPDB intake, tuition verification, and cashflow metrics",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    id: "agentic-hub",
    name: "Local Agentic Hub",
    year: "Active",
    role: "Systems architecture & tooling",
    category: "Workflow infrastructure",
    summary:
      "Local-first workspace hub connecting structured task routing, persistent SQLite WAL memory, and MCP tooling for disciplined AI-assisted builds.",
    problem:
      "Ad-hoc AI chats lose project boundaries, mix unrelated file edits, and encourage approving unverified code without a separate review pass.",
    solution:
      "A local Bun and SQLite WAL hub that stores decisions on disk, isolates file ownership across tasks, and requires an independent review step before work is called done.",
    notes: [
      "Persistent local SQLite database in WAL mode keeps context across sessions without remote lock-in.",
      "MCP tool bindings expose scoped file, memory, and status checks instead of raw copy-paste loops.",
      "Separates planning, implementation, and verification so errors surface before shipping.",
    ],
    stack: ["Bun", "SQLite WAL", "MCP", "JavaScript"],
    primaryLinkLabel: "Open GitHub",
    primaryLinkUrl: SITE_LINKS.github,
    visualKind: "architecture-svg",
    tone: "neutral",
  },
];

const PROJECT_COPY_ID: Record<ProjectId, LocalizedProjectFields> = {
  rotera: {
    role: "Desain produk & web",
    category: "Aplikasi web / PWA",
    summary:
      "Aplikasi komunitas dan rotasi pertandingan badminton mobile-first untuk antrean pemain yang adil, skor langsung 21 poin, dan rekap sesi cepat.",
    problem:
      "Grup badminton rutin sering kehilangan waktu bermain karena antrean kertas, pasangan ganda yang tidak seimbang, dan pemain yang hanya ingin check-in lewat ponsel.",
    solution:
      "Aplikasi web tanpa instalasi di mana penyelenggara membuat kode sesi, pemain mengubah status siap dari lobi, lapangan berotasi adil, dan skor 21 poin diperbarui langsung dari pinggir lapangan.",
    notes: [
      "Lobi sesi memakai kode singkat yang mudah dibagikan, tombol status siap, dan pengaturan jumlah lapangan.",
      "Tampilan kontrol penyelenggara dan layar tunggu pemain dipisahkan agar tetap ringkas di ponsel.",
      "Rekap pertandingan dan statistik profil tersimpan secara persisten melalui Supabase.",
    ],
    primaryLinkLabel: "Buka GitHub",
    screenLabels: {
      home: "Beranda",
      lobby: "Lobi organizer",
      player: "Tampilan pemain",
    },
    screenAlts: {
      home: "Layar beranda Rotera yang menampilkan sesi aktif badminton, jadwal mendatang, dan rekap terbaru",
      lobby: "Lobi penyelenggara Rotera dengan kode sesi XY7K2P, pengaturan lapangan, kesiapan pemain, dan tombol buat pertandingan",
      player: "Layar tunggu pemain Rotera dengan tombol siap bermain dan ringkasan konfigurasi lapangan",
    },
  },
  kura: {
    role: "Desain produk & Android",
    category: "Android native",
    summary:
      "Pencatat keuangan pribadi offline-first dengan Kotlin dan Jetpack Compose, penyimpanan lokal Room, saldo multi-dompet, dan peringatan tagihan rutin.",
    problem:
      "Pencatatan pengeluaran harian terhambat saat aplikasi mewajibkan login, menunggu sinyal, atau tidak memberi tahu jika saldo dompet tidak cukup untuk tagihan mendatang.",
    solution:
      "Buku kas di perangkat yang langsung membuka arus kas dan aktivitas terbaru, memisahkan saldo per dompet, dan memberi peringatan di tagihan rutin saat saldo kurang.",
    notes: [
      "Seluruh saldo, transaksi, dan jadwal tagihan rutin tersimpan lokal di perangkat dengan Room SQLite.",
      "Kartu dompet bertumpuk memudahkan perpindahan dari total saldo ke riwayat BCA, tunai, atau e-wallet.",
      "Layar tagihan rutin menandai saldo dompet yang kurang sebelum transaksi dicatat.",
    ],
    primaryLinkLabel: "Buka GitHub",
    screenLabels: {
      home: "Beranda",
      wallet: "Dompet",
      recurring: "Tagihan rutin",
    },
    screenAlts: {
      home: "Layar beranda Kura yang menampilkan total saldo, ringkasan pemasukan dan pengeluaran bulanan, tagihan jatuh tempo, serta transaksi terbaru",
      wallet: "Layar dompet Kura dengan tumpukan kartu GoPay, Cash Wallet, dan BCA Primary beserta transaksi terbaru",
      recurring: "Layar tagihan rutin Kura yang menampilkan Netflix Family, Home Fiber, dan peringatan saldo GoPay tidak mencukupi",
    },
  },
  "lumen-studio": {
    role: "Website utama studio",
    category: "Agency & product studio",
    summary:
      "Website komersial Lumen Studio untuk UMKM Indonesia, menampilkan jangkar harga transparan, panel geser rincian paket, dan portofolio aplikasi aktif.",
    problem:
      "Pemilik usaha sering ragu menghubungi vendor karena harga tertutup, estimasi tidak jelas, dan situs brosur yang minim bukti sistem nyata.",
    solution:
      "Situs editorial Neo-Swiss dengan fokus satu tombol aksi utama, pita komitmen penuh layar, tata letak studi kasus asimetris, dan panel geser rincian paket serta FAQ.",
    notes: [
      "Struktur tiga paket jelas mulai dari profil usaha statis, CMS dinamis, hingga sistem operasional khusus.",
      "Panel geser interaktif dengan rute hash (#paket, #faq) menjaga alur halaman utama tetap ringkas.",
      "Dirilis sebagai halaman statis cepat di jaringan edge Cloudflare.",
    ],
    primaryLinkLabel: "Kunjungi situs",
    secondaryLinkLabel: "Buka GitHub",
    screenLabels: { hero: "lumenstudio.id" },
    screenAlts: {
      hero: "Halaman utama Lumen Studio v5 dengan tipografi editorial Neo-Swiss dan pita komitmen gelap",
    },
  },
  "lumen-nara": {
    role: "Brand & web editorial",
    category: "Brand & website",
    summary:
      "Situs editorial multi-halaman buatan Lumen Studio untuk kafe dan ruang kerja di Malang, dilengkapi peta jalan arsitektural OpenStreetMap dan galeri terkurasi.",
    problem:
      "Kafe dan ruang kerja bersama sering mengandalkan halaman link-in-bio yang lambat dan kurang jelas menampilkan fasilitas duduk, stopkontak, Wi-Fi, jam buka, atau reservasi.",
    solution:
      "Situs editorial tenang bernuansa kertas hangat, galeri rata-tinggi, header adaptif pada bagian gelap, peta jalan asli kawasan Soekarno-Hatta Malang, serta pengiriman statis cepat.",
    notes: [
      "Mencakup 6 halaman terkurasi: cerita brand, 17 menu dengan filter, galeri ruang, agenda, dan panduan kunjungan.",
      "Peta SVG arsitektural diproyeksikan dari data jalan OpenStreetMap Malang saat build tanpa fetch runtime.",
      "Dikirim sebagai halaman statis ringan yang di-host di Cloudflare.",
    ],
    primaryLinkLabel: "Kunjungi situs",
    secondaryLinkLabel: "Buka GitHub",
    screenLabels: {
      hero: "nara.lumenstudio.id",
    },
    screenAlts: {
      hero: "Halaman utama NARA Coffee & Space v5 buatan Lumen Studio dengan tipografi editorial hangat, foto ruang kerja, jam buka, dan navigasi ringkas",
    },
  },
  "nara-pos": {
    role: "Aplikasi web full-stack",
    category: "Sistem kasir & stok",
    summary:
      "Aplikasi web kasir (POS) dan kendali stok/HPP untuk kedai kopi di Cloudflare Workers, D1 SQLite, dan Drizzle ORM dengan cetak struk thermal 58mm/80mm.",
    problem:
      "Kedai kopi independen kerap kehilangan jejak stok bahan, selisih kas laci, dan margin per menu saat memakai catatan manual atau aplikasi POS berpotongan per transaksi.",
    solution:
      "Aplikasi kasir dan owner responsif dengan filter kategori, tombol tandai habis cepat, pengurangan stok atomik, hitung laci terkunci, serta cetak struk thermal.",
    notes: [
      "Mendukung peran kasir dan owner, pajak PB1 opsional, diskon, serta pembayaran Tunai/QRIS/Transfer/EDC.",
      "Menghitung HPP dan margin kotor per menu beserta ekspor CSV tutup kasir harian.",
      "Berjalan serverless di Cloudflare Workers + D1 SQLite dengan Drizzle ORM.",
    ],
    primaryLinkLabel: "Buka aplikasi",
    secondaryLinkLabel: "Buka GitHub",
    screenLabels: { hero: "pos.lumenstudio.id" },
    screenAlts: {
      hero: "Antarmuka kasir NARA POS menampilkan grid menu kopi, tombol tandai habis, dan keranjang pesanan aktif",
    },
  },
  "lumen-bimbel": {
    role: "Platform SaaS multi-peran",
    category: "Operasional bimbingan belajar",
    summary:
      "Platform manajemen bimbingan belajar untuk Admin, Tentor, Siswa/Orang Tua, dan pendaftaran PPDB publik berbasis React, Cloudflare Workers, dan D1.",
    problem:
      "Lembaga bimbel lokal sering kesulitan mengatur jadwal ruang tanpa bentrok, memverifikasi bukti transfer SPP di grup chat, dan merekap honor tentor.",
    solution:
      "Portal operasional terpadu dengan jadwal mingguan anti-bentrok, tagihan dan verifikasi SPP, rekap honor tentor, buku kas, serta halaman pendaftaran PPDB daring.",
    notes: [
      "Empat portal peran terpisah (Admin, Tentor, Siswa/Ortu, PPDB Publik) dengan autentikasi sesi.",
      "Memantau arus kas masuk/keluar bulanan, honor tertunda, dan bukti SPP dalam satu dasbor.",
      "Dibangun dengan React, TypeScript, Tailwind CSS, Cloudflare Workers, D1, dan Drizzle ORM.",
    ],
    primaryLinkLabel: "Buka aplikasi",
    secondaryLinkLabel: "Buka GitHub",
    screenLabels: { hero: "bimbel.lumenstudio.id" },
    screenAlts: {
      hero: "Dasbor admin Lumen Bimbel menampilkan ringkasan siswa aktif, PPDB, verifikasi SPP, dan arus kas",
    },
  },
  "agentic-hub": {
    role: "Arsitektur sistem & tooling",
    category: "Infrastruktur alur kerja",
    summary:
      "Hub ruang kerja local-first yang menghubungkan pembagian tugas terstruktur, memori SQLite WAL, dan alat MCP untuk proses pengembangan berbantuan AI.",
    problem:
      "Obrolan AI yang tidak terstruktur mudah kehilangan batas proyek, mencampur editan file yang tidak terkait, dan meloloskan kode tanpa pemeriksaan terpisah.",
    solution:
      "Hub lokal berbasis Bun dan SQLite WAL yang menyimpan keputusan di disk, mengisolasi kepemilikan file antar tugas, dan mewajibkan review independen sebelum dinyatakan selesai.",
    notes: [
      "Database SQLite lokal mode WAL menjaga konteks lintas sesi tanpa ketergantungan layanan eksternal.",
      "Binding MCP membuka akses file, memori, dan pengecekan status secara terukur.",
      "Memisahkan tahap perencanaan, implementasi, dan verifikasi agar error terlihat sebelum rilis.",
    ],
    primaryLinkLabel: "Buka GitHub",
  },
};

export function getProjectById(id: ProjectId): ProjectItem {
  const found = PROJECTS.find((project) => project.id === id);
  if (!found) {
    throw new Error(`Unknown project id: ${id}`);
  }
  return found;
}

export function localizeProject(project: ProjectItem, lang: Lang): ProjectItem {
  if (lang === "en") return project;
  const copy = PROJECT_COPY_ID[project.id];
  return {
    ...project,
    year: project.year === "Active" ? "Aktif" : (copy.year ?? project.year),
    role: copy.role,
    category: copy.category,
    summary: copy.summary,
    problem: copy.problem,
    solution: copy.solution,
    notes: copy.notes,
    primaryLinkLabel: copy.primaryLinkLabel,
    secondaryLinkLabel: copy.secondaryLinkLabel ?? project.secondaryLinkLabel,
    screens: project.screens?.map((screen) => ({
      ...screen,
      label: copy.screenLabels?.[screen.id] ?? screen.label,
      alt: copy.screenAlts?.[screen.id] ?? screen.alt,
    })),
  };
}

export function getLocalizedProjects(lang: Lang): readonly ProjectItem[] {
  return PROJECTS.map((project) => localizeProject(project, lang));
}
