import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Manrope } from "next/font/google";
import { portfolioConfig } from "@/data/portfolio";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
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
    ".NET Developer",
    "ASP.NET Core",
    "ASP.NET MVC",
    "C#",
    "SQL Server",
    "MSSQL",
    "SaaS Architecture",
    "Business Applications",
    "Database Engineering",
    "Next.js",
    "React",
    "Ashwani Dwivedi",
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
      suppressHydrationWarning
      className={`${manrope.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('portfolio-theme')==='dark'){document.documentElement.classList.add('dark');}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased selection:bg-[var(--accent)] selection:text-[var(--on-accent)]">
        {children}
      </body>
    </html>
  );
}
