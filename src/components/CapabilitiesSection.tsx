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
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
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
      id="capabilities"
      ref={sectionRef}
      className="relative border-t border-[var(--border-subtle)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Capabilities
            </p>
            <h2 className="mt-2.5 font-[family-name:var(--font-instrument-serif)] text-4xl sm:text-5xl font-normal tracking-tight text-[var(--text-primary)]">
              What I handle end-to-end
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
            From responsive frontends to stored procedures, payments, and live
            server deployment.
          </p>
        </div>

        {/* Hairline Architectural 2x2 Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
          {portfolioConfig.capabilities.map((cap) => (
            <article
              key={cap.index}
              className="cap-cell group relative flex flex-col justify-between border-r border-b border-[var(--border-subtle)] p-7 sm:p-10 transition-colors duration-200 hover:bg-[var(--bg-primary)]/60"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-[2px] w-0 bg-[var(--accent)] transition-all duration-400 group-hover:w-full"
              />

              <div>
                <span className="font-[family-name:var(--font-instrument-serif)] text-4xl text-[var(--border-strong)] transition-colors duration-200 group-hover:text-[var(--accent)] tabular-nums">
                  {cap.index}
                </span>

                <h3 className="mt-4 font-[family-name:var(--font-instrument-serif)] text-3xl font-normal tracking-tight text-[var(--text-primary)]">
                  {cap.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {cap.description}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
                {cap.deliverables.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
