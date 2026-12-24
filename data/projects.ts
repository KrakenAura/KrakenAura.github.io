import type { Lang } from "@/components/LanguageProvider";

export type ProjectId =
  | "rotera"
  | "kura"
  | "lumen-nara"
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
  naraLive: "https://nara-coffee-space.lumenstudio4749.workers.dev/",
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
    id: "lumen-nara",
    name: "NARA Coffee & Space",
    year: "2026",
    role: "Lumen Studio flagship build",
    category: "Brand & website",
    summary:
      "Editorial multi-page website built through Lumen Studio for a coffee and coworking space in Malang, deployed as static pages on Cloudflare.",
    problem:
      "Cafes and shared workspaces often rely on slow link-in-bio pages that fail to explain seating, power outlets, Wi-Fi, opening hours, or room reservations clearly.",
    solution:
      "A calm editorial site with warm paper surfaces, clear opening hours and location details above the fold, dedicated menu and space pages, and fast static edge delivery.",
    notes: [
      "Lumen Studio is the active web and brand studio Abdul runs for cafes and local businesses.",
      "NARA Coffee & Space is its flagship live showcase, covering story, menu, spaces, agenda, and visit guides.",
      "Delivered as lightweight static pages hosted on Cloudflare.",
    ],
    stack: ["Next.js", "Cloudflare Pages", "Editorial UI"],
    primaryLinkLabel: "Visit live site",
    primaryLinkUrl: SITE_LINKS.naraLive,
    secondaryLinkLabel: "Open GitHub",
    secondaryLinkUrl: SITE_LINKS.github,
    visualKind: "desktop-browser",
    tone: "warm",
    screens: [
      {
        id: "hero",
        label: "Landing page",
        src: "/projects/lumen-nara.png",
        alt: "NARA Coffee and Space landing page built by Lumen Studio showing warm editorial typography, workspace photography, hours, and booking links",
        width: 1262,
        height: 720,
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
  "lumen-nara": {
    role: "Karya unggulan Lumen Studio",
    category: "Brand & website",
    summary:
      "Situs editorial multi-halaman yang dibangun melalui Lumen Studio untuk kafe dan ruang kerja di Malang, dirilis sebagai halaman statis di Cloudflare.",
    problem:
      "Kafe dan ruang kerja bersama sering mengandalkan halaman link-in-bio yang lambat dan kurang jelas menampilkan fasilitas duduk, stopkontak, Wi-Fi, jam buka, atau reservasi.",
    solution:
      "Situs editorial tenang dengan nuansa kertas hangat, jam buka dan lokasi langsung terlihat di bagian atas, halaman menu dan ruang terpisah, serta pengiriman statis cepat.",
    notes: [
      "Lumen Studio adalah studio web dan brand aktif yang dijalankan Abdul untuk kafe dan bisnis lokal.",
      "NARA Coffee & Space adalah etalase utama yang mencakup cerita brand, menu, ruang, agenda, dan panduan kunjungan.",
      "Dikirim sebagai halaman statis ringan yang di-host di Cloudflare.",
    ],
    primaryLinkLabel: "Kunjungi situs",
    secondaryLinkLabel: "Buka GitHub",
    screenLabels: {
      hero: "Halaman utama",
    },
    screenAlts: {
      hero: "Halaman utama NARA Coffee & Space buatan Lumen Studio dengan tipografi editorial hangat, foto ruang kerja, jam buka, dan tautan reservasi",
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
