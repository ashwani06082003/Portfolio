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
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 92%",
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
      className="relative border-t border-[rgba(244,242,236,0.1)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div>
          <p className="font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-widest text-[#c8ff00]">
            06 // RESEARCH &amp; EDUCATION
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-syne)] text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f2ec]">
            Academic Foundation &amp; Publications
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Education: Graduation, 12th & 10th */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-widest text-[#6e6b64]">
              Education Milestones
            </p>
            {portfolioConfig.education.map((edu, idx) => (
              <article
                key={edu.level}
                className="re-card flex flex-col justify-between rounded-2xl border border-[rgba(244,242,236,0.12)] bg-[#111113] p-5 sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[rgba(244,242,236,0.12)] bg-[#161619] text-[#c8ff00]">
                        <GraduationCap className="h-4 w-4" />
                      </span>
                      <span className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-wider text-[#c8ff00]">
                        0{idx + 1} {"//"} {edu.level}
                      </span>
                    </div>
                    <span className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-wider text-[#6e6b64]">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-[family-name:var(--font-syne)] text-lg sm:text-xl font-bold text-[#f4f2ec]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#a3a098]">
                    {edu.institution}
                  </p>
                </div>

                <p className="mt-3.5 border-t border-[rgba(244,242,236,0.08)] pt-3 text-xs leading-relaxed text-[#a3a098]">
                  {edu.highlight}
                </p>
              </article>
            ))}
          </div>

          {/* Published Research Papers (Editorial Ruled Rows) */}
          <div className="lg:col-span-7 flex flex-col">
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-widest text-[#6e6b64]">
              Peer-Reviewed Research
            </p>
            <div className="mt-4 divide-y divide-[rgba(244,242,236,0.12)] border-y border-[rgba(244,242,236,0.12)]">
              {portfolioConfig.research.map((paper, idx) => (
                <article
                  key={paper.title}
                  className="re-card group relative py-8 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#c8ff00]/30 bg-[#c8ff00]/10 text-[#c8ff00]">
                        <BookOpen className="h-4 w-4" />
                      </span>
                      <span className="font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-wider text-[#c8ff00]">
                        Paper 0{idx + 1}
                      </span>
                    </div>

                    <span className="rounded-full border border-[#c8ff00]/40 bg-[#c8ff00]/10 px-3 py-1 font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-wider text-[#c8ff00]">
                      {paper.journal} · {paper.year}
                    </span>
                  </div>

                  <h3 className="mt-5 font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-bold tracking-tight text-[#f4f2ec] group-hover:text-[#c8ff00] transition-colors">
                    {paper.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#a3a098]">
                    {paper.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {paper.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-full border border-[rgba(244,242,236,0.1)] px-3 py-1 font-[family-name:var(--font-jetbrains)] text-[11px] text-[#a3a098]"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>

                    {paper.paperUrl && (
                      <a
                        href={paper.paperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(244,242,236,0.2)] px-4 py-1.5 text-xs font-medium text-[#f4f2ec] hover:border-[#c8ff00] hover:text-[#c8ff00] transition-colors"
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
