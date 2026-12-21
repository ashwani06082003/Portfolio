"use client";

import React from "react";
import Image from "next/image";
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
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Primary Editorial Column */}
          <div className="lg:col-span-7">
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-[0.06em] text-[var(--text-muted)]">
              <span>{portfolioConfig.person.location}</span>
              <span aria-hidden="true">·</span>
              <span>{portfolioConfig.person.availability.label}</span>
            </p>

            <h1
              id="hero-heading"
              className="mt-5 font-[family-name:var(--font-manrope)] text-[clamp(2.2rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]"
            >
              Full-Stack Developer specialising in{" "}
              <span className="text-[var(--accent)]">.NET</span>, SaaS
              Architecture &amp; Database Engineering.
            </h1>

            <p className="mt-6 max-w-[58ch] text-base sm:text-lg leading-[1.65] text-[var(--text-secondary)]">
              {portfolioConfig.person.tagline}
            </p>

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
          </div>

          {/* Right: Clean Studio Portrait Card */}
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <figure className="w-full max-w-[320px] sm:max-w-[350px] lg:max-w-[380px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 shadow-[0_14px_38px_-24px_rgba(17,17,17,0.2)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-[#0c0c0c]">
                {portfolioConfig.person.portraitImage && (
                  <Image
                    src={portfolioConfig.person.portraitImage}
                    alt={portfolioConfig.person.fullName}
                    fill
                    priority
                    sizes="(max-width: 1024px) 350px, 380px"
                    className="object-cover object-top"
                  />
                )}
              </div>
              <figcaption className="flex items-center justify-between px-1.5 pt-3 pb-1 text-xs">
                <span className="font-medium text-[var(--text-primary)]">
                  {portfolioConfig.person.fullName}
                </span>
                <span className="text-[var(--text-muted)]">
                  {portfolioConfig.person.location}
                </span>
              </figcaption>
            </figure>
          </div>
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
