"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight, BookOpen, GraduationCap } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function ResearchEducationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".re-card",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="research"
      ref={sectionRef}
      className="relative border-t border-[var(--border-subtle)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
            Education &amp; Research
          </p>
          <h2 className="mt-2.5 font-[family-name:var(--font-instrument-serif)] text-4xl sm:text-5xl font-normal tracking-tight text-[var(--text-primary)]">
            Academic foundation &amp; publications
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Education */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Education
            </p>
            {portfolioConfig.education.map((edu, idx) => (
              <article
                key={edu.level}
                className="re-card flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-[var(--accent)]" />
                      <span className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-wider text-[var(--accent)]">
                        0{idx + 1} · {edu.level}
                      </span>
                    </div>
                    <span className="font-[family-name:var(--font-jetbrains)] text-[11px] text-[var(--text-muted)]">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="mt-3 font-[family-name:var(--font-instrument-serif)] text-2xl text-[var(--text-primary)]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                    {edu.institution}
                  </p>
                </div>

                <p className="mt-3.5 border-t border-[var(--border-subtle)] pt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {edu.highlight}
                </p>
              </article>
            ))}
          </div>

          {/* Published Research Papers */}
          <div className="lg:col-span-7 flex flex-col">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Peer-Reviewed Research
            </p>
            <div className="mt-4 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {portfolioConfig.research.map((paper, idx) => (
                <article key={paper.title} className="re-card group py-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-[var(--accent)]" />
                      <span className="font-[family-name:var(--font-jetbrains)] text-xs text-[var(--text-muted)]">
                        Paper 0{idx + 1}
                      </span>
                    </div>

                    <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-[family-name:var(--font-jetbrains)] text-[11px] font-medium text-[var(--accent)]">
                      {paper.journal} · {paper.year}
                    </span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-instrument-serif)] text-3xl text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {paper.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {paper.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--text-muted)]">
                      {paper.topics.map((topic) => (
                        <span key={topic}>{topic}</span>
                      ))}
                    </div>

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
