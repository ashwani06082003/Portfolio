import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Syne } from "next/font/google";
import { portfolioConfig } from "@/data/portfolio";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
      className={`${syne.variable} ${jakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#0a0a0b] text-[#f4f2ec] antialiased selection:bg-[#c8ff00] selection:text-[#0a0a0b]">
        {children}
      </body>
    </html>
  );
}
