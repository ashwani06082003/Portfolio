import React from "react";
import { Database, Download, Layers, LayoutGrid, Server } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";

const FOCUS_ICONS = [Server, Layers, LayoutGrid, Database];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-t border-[var(--border-subtle)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left: Editorial Narrative */}
          <div className="lg:col-span-7">
            <p className="font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-[0.08em] text-[var(--accent)]">
              About Me
            </p>

            <h2
              id="about-heading"
              className="mt-2 font-[family-name:var(--font-manrope)] text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.14] tracking-[-0.025em] text-[var(--text-primary)]"
            >
              Practical engineering, from user interface to SQL Server schema.
            </h2>

            <p className="mt-6 max-w-[62ch] text-base leading-[1.7] text-[var(--text-primary)]">
              {portfolioConfig.person.aboutIntro}
            </p>

            <p className="mt-4 max-w-[62ch] text-[15px] sm:text-base leading-[1.7] text-[var(--text-secondary)]">
              {portfolioConfig.person.aboutPhilosophy}
            </p>
          </div>

          {/* Right: Primary Focus Areas & Resume */}
          <div className="lg:col-span-5 lg:pt-8">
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
                  <span>Resume PDF</span>
                </a>
              )}
            </div>

            <ul className="mt-5 border-t border-[var(--border-subtle)]">
              {portfolioConfig.person.aboutInterests.map((interest, idx) => {
                const Icon = FOCUS_ICONS[idx] ?? Server;
                return (
                  <li
                    key={interest}
                    className="flex items-center gap-3.5 border-b border-[var(--border-subtle)] py-3.5 text-sm text-[var(--text-primary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[var(--accent-soft)] text-[var(--accent)]"
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>{interest}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
