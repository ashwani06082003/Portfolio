"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Download } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-reveal",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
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
      id="about"
      ref={sectionRef}
      className="relative border-t border-[var(--border-subtle)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left: Clean Framed Studio Portrait (no vignette bleed on light paper) */}
          <div className="lg:col-span-5">
            <p className="about-reveal text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              About
            </p>

            <figure className="about-reveal mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 shadow-[0_12px_36px_-22px_rgba(17,17,17,0.18)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#0c0c0c]">
                {portfolioConfig.person.portraitImage ? (
                  <Image
                    src={portfolioConfig.person.portraitImage}
                    alt={portfolioConfig.person.fullName}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="font-[family-name:var(--font-instrument-serif)] text-5xl text-[var(--bg-primary)]">
                      {portfolioConfig.person.brandMark}
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="flex items-center justify-between px-2 pt-3 pb-1 text-xs">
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
            <h2 className="about-reveal font-[family-name:var(--font-instrument-serif)] text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight text-[var(--text-primary)]">
              Practical systems, built cleanly from interface to database.
            </h2>

            <p className="about-reveal mt-6 text-base sm:text-[17px] leading-relaxed text-[var(--text-primary)]">
              {portfolioConfig.person.aboutIntro}
            </p>

            <p className="about-reveal mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {portfolioConfig.person.aboutPhilosophy}
            </p>

            {/* Core Focus & Resume Download */}
            <div className="about-reveal mt-10 border-t border-[var(--border-subtle)] pt-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Core Focus
                </h3>
                {portfolioConfig.person.cvUrl && (
                  <a
                    href={portfolioConfig.person.cvUrl}
                    download
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Resume PDF</span>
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
