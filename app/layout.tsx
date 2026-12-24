import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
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
  title: "Abdul Karim — Web Developer & Lumen Studio",
  description:
    "Portfolio of Abdul Karim (@KrakenAura), a web developer grounded in PHP, Laravel, JavaScript, MySQL, and Figma who ships modern web apps, Android tools, and brand sites with Lumen Studio.",
  metadataBase: new URL("https://krakenaura.github.io"),
  openGraph: {
    title: "Abdul Karim — Web Developer & Lumen Studio",
    description:
      "PHP, Laravel, JavaScript, MySQL, and Figma foundations paired with AI-augmented shipping for web apps, offline-first Android software, and commercial sites.",
    url: "https://krakenaura.github.io",
    siteName: "KrakenAura",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0C",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#0B0B0C] text-[#ECEBE6] selection:bg-[#3E7B5E]/35 selection:text-[#ECEBE6]">
        <LanguageProvider>
          <Navbar />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
