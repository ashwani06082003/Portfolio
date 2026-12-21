"use client";

import React from "react";
import { ArrowDown, Download } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { ActionButton } from "@/components/ActionButton";

const CORE_FOCUS = [
  "ASP.NET Core",
  "ASP.NET MVC",
  "C#",
  ".NET Framework 4.8",
  "SQL Server",
  "Next.js",
  "Multi-Tenant SaaS",
];

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        {/* Subtle Metadata Line (no pulsing dot, no pill cloud) */}
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-[0.06em] text-[var(--text-muted)]">
          <span>{portfolioConfig.person.location}</span>
          <span aria-hidden="true">·</span>
          <span>{portfolioConfig.person.availability.label}</span>
        </p>

        {/* Primary Display Headline */}
        <h1
          id="hero-heading"
          className="mt-5 max-w-4xl font-[family-name:var(--font-manrope)] text-[clamp(2.25rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]"
        >
          Full-Stack Developer specialising in{" "}
          <span className="text-[var(--accent)]">.NET</span>, SaaS Architecture
          &amp; Database Engineering.
        </h1>

        {/* Short Meaningful Introduction */}
        <p className="mt-6 max-w-[62ch] text-base sm:text-lg leading-[1.65] text-[var(--text-secondary)]">
          {portfolioConfig.person.tagline}
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <ActionButton
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#work");
            }}
            className="inline-flex gap-2 rounded-md bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--on-accent)] hover:bg-[var(--accent-hover)]"
          >
            <span>Explore Selected Work</span>
            <ArrowDown className="h-4 w-4" />
          </ActionButton>

          <ActionButton
            href={portfolioConfig.person.cvUrl}
            download
            className="inline-flex gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </ActionButton>
        </div>

        {/* Restrained Technical Focus Strip */}
        <div className="mt-12 border-t border-[var(--border-subtle)] pt-6">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-[family-name:var(--font-jetbrains)] text-xs text-[var(--text-secondary)]">
            <span className="uppercase tracking-wider text-[var(--text-muted)] mr-1">
              Core stack:
            </span>
            {CORE_FOCUS.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-3">
                <span>{tech}</span>
                {idx < CORE_FOCUS.length - 1 && (
                  <span aria-hidden="true" className="text-[var(--border-strong)]">
                    /
                  </span>
                )}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
