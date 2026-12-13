import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PROFILE } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PROFILE.name} (${PROFILE.handle}) — Cybersecurity & Systems Portfolio`,
  description:
    "Personal portfolio of Yug Sharma: Cybersecurity, Red Team foundations, Systems Programming in C, Linux, and Networking. Featuring webcheck-report, cyber-lab, and C systems projects.",
  keywords: [
    "Yug Sharma",
    "yugs18",
    "Cybersecurity Portfolio",
    "Systems Programming",
    "C Programming",
    "Linux",
    "Networking",
    "webcheck-report",
    "cyber-lab",
    "Hack The Box",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.githubUrl }],
  openGraph: {
    title: `${PROFILE.name} — Cybersecurity & Systems Engineering Portfolio`,
    description: PROFILE.subheadline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#080a0c] bg-tech-grid text-slate-100 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-emerald-500 focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
