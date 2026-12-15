import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "KrakenAura — Abdul Karim | Full-Stack Web, Mobile & AI Systems Builder",
  description:
    "Portfolio of Abdul Karim (@KrakenAura) — building full-stack web apps, offline-first native Android software, and local-first multi-agent AI workflows from Indonesia.",
  metadataBase: new URL("https://krakenaura.github.io"),
  openGraph: {
    title: "KrakenAura — Abdul Karim",
    description:
      "Full-Stack Web, Mobile & AI Systems Builder. Next.js, TypeScript, Kotlin, Python, Bun.",
    url: "https://krakenaura.github.io",
    siteName: "KrakenAura",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#09090B] text-[#F4F4F5] selection:bg-emerald-500/20 selection:text-emerald-200">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
