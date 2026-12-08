import type { Metadata } from "next";
import { Instrument_Serif, Inter, Noto_Sans_Devanagari } from "next/font/google";
import { siteConfig } from "../../site.config";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.liveUrl),
  title: `${siteConfig.projectName} (${siteConfig.devanagariName}) — ${siteConfig.tagline}`,
  description:
    "A voice-first AI skill passport for India’s informal workers. Speak about your work; receive structured skills, task-level AI exposure guidance, reskilling paths, and a QR-verifiable skill card.",
  openGraph: {
    title: `${siteConfig.projectName} — ${siteConfig.tagline}`,
    description:
      "Voice-first AI skill passport & task-level AI exposure guide for India’s informal workers. Submitted to the FITT × Microsoft AI Hackathon, Unnati AI 2.0.",
    url: siteConfig.liveUrl,
    siteName: siteConfig.projectName,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.projectName} — ${siteConfig.tagline}`,
    description:
      "A voice-first AI skill passport for India’s informal workers.",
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
      className={`${instrumentSerif.variable} ${inter.variable} ${notoSansDevanagari.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-[var(--accent)] selection:text-white">
        {children}
      </body>
    </html>
  );
}
