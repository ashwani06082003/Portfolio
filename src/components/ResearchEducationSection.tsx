import React from "react";
import { ArrowUpRight, BookOpen, GraduationCap } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";

export function ResearchEducationSection() {
  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="scroll-mt-20 border-t border-[var(--border-subtle)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div>
          <p className="font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-[0.08em] text-[var(--accent)]">
            Education &amp; Research
          </p>
          <h2
            id="research-heading"
            className="mt-2 font-[family-name:var(--font-manrope)] text-[clamp(1.9rem,3vw,2.5rem)] font-bold leading-[1.14] tracking-[-0.025em] text-[var(--text-primary)]"
          >
            Academic background &amp; publications
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Education (ruled open-canvas list) */}
          <div className="lg:col-span-5">
            <p className="flex items-center gap-2 font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
              <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Education</span>
            </p>

            <div className="mt-4 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {portfolioConfig.education.map((edu, idx) => (
                <article key={edu.level} className="py-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-wider text-[var(--accent)]">
                      0{idx + 1} · {edu.level}
                    </span>
                    <span className="font-[family-name:var(--font-jetbrains)] text-[11px] text-[var(--text-muted)]">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--text-primary)]">
                    {edu.degree}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                    {edu.institution}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                    {edu.highlight}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Research Papers */}
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2 font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
              <BookOpen className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Peer-Reviewed Research</span>
            </p>

            <div className="mt-4 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {portfolioConfig.research.map((paper, idx) => (
                <article key={paper.title} className="py-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-[family-name:var(--font-jetbrains)] text-[11px] text-[var(--text-muted)]">
                      Paper 0{idx + 1}
                    </span>
                    <span className="rounded bg-[var(--accent-soft)] px-2.5 py-1 font-[family-name:var(--font-jetbrains)] text-[11px] font-medium text-[var(--accent)]">
                      {paper.journal} · {paper.year}
                    </span>
                  </div>

                  <h3 className="mt-3 font-[family-name:var(--font-manrope)] text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                    {paper.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-[1.65] text-[var(--text-secondary)]">
                    {paper.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <p className="font-[family-name:var(--font-jetbrains)] text-[11px] text-[var(--text-muted)]">
                      {paper.topics.join(" · ")}
                    </p>

                    {paper.paperUrl && (
                      <a
                        href={paper.paperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                      >
                        <span>Read Paper</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
