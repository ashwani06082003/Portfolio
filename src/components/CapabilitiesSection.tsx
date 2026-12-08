"use client";

import React, { useEffect, useRef } from "react";
import { portfolioConfig } from "@/data/portfolio";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cap-cell",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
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
      id="capabilities"
      ref={sectionRef}
      className="relative border-t border-[rgba(244,242,236,0.1)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-widest text-[#c8ff00]">
              04 // WHAT I DO
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-syne)] text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f2ec]">
              Capabilities Across the Stack
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#a3a098]">
            End-to-end engineering from pixel-accurate frontends to optimized
            database architectures.
          </p>
        </div>

        {/* Hairline Architectural 2x2 Grid (breaks bento-card monotony) */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 border-t border-l border-[rgba(244,242,236,0.1)]">
          {portfolioConfig.capabilities.map((cap) => (
            <article
              key={cap.index}
              className="cap-cell group relative flex flex-col justify-between border-r border-b border-[rgba(244,242,236,0.1)] p-7 sm:p-10 transition-colors duration-300 hover:bg-[#111113]/80"
            >
              {/* Top hover accent bar */}
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-[2px] w-0 bg-[#c8ff00] transition-all duration-500 group-hover:w-full"
              />

              <div>
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold text-[rgba(244,242,236,0.18)] transition-colors duration-300 group-hover:text-[#c8ff00]">
                    {cap.index}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[rgba(244,242,236,0.15)] transition-colors group-hover:bg-[#c8ff00]" />
                </div>

                <h3 className="mt-6 font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-bold tracking-tight text-[#f4f2ec]">
                  {cap.title}
                </h3>

                <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#a3a098]">
                  {cap.description}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 pt-4">
                {cap.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[rgba(244,242,236,0.12)] px-3 py-1 font-[family-name:var(--font-jetbrains)] text-[11px] text-[#a3a098] transition-colors group-hover:border-[rgba(244,242,236,0.22)] group-hover:text-[#f4f2ec]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
