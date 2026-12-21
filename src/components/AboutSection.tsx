import React from "react";
import Image from "next/image";
import { Download } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-t border-[var(--border-subtle)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left: Clean Studio Portrait Frame */}
          <div className="lg:col-span-5">
            <p className="font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-[0.08em] text-[var(--accent)]">
              About Me
            </p>

            <figure className="mt-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 shadow-[0_12px_34px_-22px_rgba(17,17,17,0.16)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-[#0c0c0c]">
                {portfolioConfig.person.portraitImage && (
                  <Image
                    src={portfolioConfig.person.portraitImage}
                    alt={portfolioConfig.person.fullName}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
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

          {/* Right: Editorial Narrative */}
          <div className="lg:col-span-7 lg:pt-8">
            <h2
              id="about-heading"
              className="font-[family-name:var(--font-manrope)] text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.14] tracking-[-0.025em] text-[var(--text-primary)]"
            >
              Practical engineering, from user interface to SQL Server schema.
            </h2>

            <p className="mt-6 max-w-[62ch] text-base leading-[1.7] text-[var(--text-primary)]">
              {portfolioConfig.person.aboutIntro}
            </p>

            <p className="mt-4 max-w-[62ch] text-[15px] sm:text-base leading-[1.7] text-[var(--text-secondary)]">
              {portfolioConfig.person.aboutPhilosophy}
            </p>

            {/* Core Focus & Resume Download */}
            <div className="mt-10 border-t border-[var(--border-subtle)] pt-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  Primary Focus Areas
                </h3>
                {portfolioConfig.person.cvUrl && (
                  <a
                    href={portfolioConfig.person.cvUrl}
                    download
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Resume (PDF)</span>
                  </a>
                )}
              </div>

              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 border-t border-[var(--border-subtle)]">
                {portfolioConfig.person.aboutInterests.map((interest, idx) => (
                  <li
                    key={interest}
                    className="flex items-baseline gap-3 border-b border-[var(--border-subtle)] py-3.5 sm:pr-6 text-sm text-[var(--text-primary)]"
                  >
                    <span className="font-[family-name:var(--font-jetbrains)] text-[11px] text-[var(--accent)] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
