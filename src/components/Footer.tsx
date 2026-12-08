"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { MagneticButton } from "@/components/MagneticButton";

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="relative z-10 border-t border-[rgba(244,242,236,0.1)] bg-[#0a0a0b]/90 py-10">
      <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div className="flex flex-col gap-1">
          <p className="font-[family-name:var(--font-syne)] text-base font-bold text-[#f4f2ec]">
            {portfolioConfig.person.fullName}
          </p>
          <p className="font-[family-name:var(--font-jetbrains)] text-xs text-[#6e6b64]">
            © 2026 {portfolioConfig.person.fullName}. Built
            with Next.js, TypeScript &amp; GSAP.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-5">
            {portfolioConfig.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#a3a098] transition-colors hover:text-[#c8ff00]"
              >
                {social.label}
              </a>
            ))}
          </div>

          <MagneticButton
            onClick={() => scrollTo(0)}
            ariaLabel="Back to top"
            className="gap-1.5 rounded-full border border-[rgba(244,242,236,0.18)] bg-[#111113] px-4 py-2 text-xs font-medium text-[#f4f2ec] transition-colors hover:border-[#c8ff00] hover:text-[#c8ff00]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
