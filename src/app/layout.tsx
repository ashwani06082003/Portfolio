import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { portfolioConfig } from "@/data/portfolio";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolioConfig.seo.siteUrl),
  title: portfolioConfig.seo.title,
  description: portfolioConfig.seo.description,
  keywords: [
    "Full-Stack Developer",
    "Next.js Developer",
    "TypeScript",
    "SaaS Engineering",
    "Backend Systems",
    "AI Automation",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: portfolioConfig.person.fullName }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: portfolioConfig.seo.siteUrl,
    title: portfolioConfig.seo.title,
    description: portfolioConfig.seo.description,
    siteName: `${portfolioConfig.person.fullName} — Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioConfig.seo.title,
    description: portfolioConfig.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased selection:bg-[var(--accent)] selection:text-[var(--on-accent)]">
        {children}
      </body>
    </html>
  );
}
