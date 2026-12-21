"use client";

import React, { useEffect, useRef } from "react";
import { portfolioConfig } from "@/data/portfolio";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const IMPACT_METRICS = [
  { value: "~60%", label: "DB round-trip reduction (MSSQL / ADO.NET)" },
  { value: "10+", label: "Shipped production platforms & portals" },
  { value: "End-to-End", label: "Auth, Razorpay billing & OMS admin" },
];

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const primaryExp = portfolioConfig.experience[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".timeline-spine",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline-container",
            start: "top 85%",
            end: "bottom 75%",
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        ".exp-item",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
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
      id="experience"
      ref={sectionRef}
      className="relative border-t border-[var(--border-subtle)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Experience
            </p>
            <h2 className="mt-2.5 font-[family-name:var(--font-instrument-serif)] text-4xl sm:text-5xl font-normal tracking-tight text-[var(--text-primary)]">
              Work timeline
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Shipping production web platforms, e-commerce order systems, and
            custom client portals with measurable database gains.
          </p>
        </div>

        {/* Impact Strip */}
        <div className="exp-item mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-[var(--border-subtle)] py-6">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col gap-1">
              <span className="font-[family-name:var(--font-instrument-serif)] text-4xl text-[var(--accent)] tabular-nums">
                {metric.value}
              </span>
              <span className="text-xs text-[var(--text-secondary)]">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="timeline-container relative mt-12 pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-0 w-[1px] bg-[var(--border-subtle)]"
          />
          <div
            aria-hidden="true"
            className="timeline-spine absolute top-2 bottom-2 left-0 w-[1.5px] origin-top bg-[var(--accent)]"
          />

          <div className="flex flex-col gap-10">
            <article className="exp-item relative rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8">
              <span
                aria-hidden="true"
                className="absolute top-8 -left-[29px] sm:-left-[45px] flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[var(--accent)] ring-4 ring-[var(--bg-primary)]"
              />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <span className="font-[family-name:var(--font-jetbrains)] text-xs text-[var(--accent)]">
                    {primaryExp.period}
                  </span>
                  <h3 className="mt-1.5 font-[family-name:var(--font-instrument-serif)] text-3xl text-[var(--text-primary)]">
                    {primaryExp.role} —{" "}
                    <span className="text-[var(--text-secondary)] italic">
                      {primaryExp.organization}
                    </span>
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2 text-xs text-[var(--text-muted)]">
                  <span className="rounded-md bg-[var(--bg-surface)] px-2.5 py-1">
                    {primaryExp.type}
                  </span>
                  <span className="rounded-md bg-[var(--bg-surface)] px-2.5 py-1">
                    {primaryExp.location}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {primaryExp.summary}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-5">
                {primaryExp.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 text-sm text-[var(--text-primary)]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="exp-item relative border-b border-[var(--border-subtle)] pb-6 pl-1">
              <span
                aria-hidden="true"
                className="absolute top-2 -left-[29px] sm:-left-[45px] flex h-2.5 w-2.5 items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--bg-primary)] ring-4 ring-[var(--bg-primary)]"
              />
              <span className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                Independent Product Builds
              </span>
              <h3 className="mt-1.5 font-[family-name:var(--font-instrument-serif)] text-2xl text-[var(--text-primary)]">
                Full-Stack SaaS &amp; Modern Web Architecture (Next.js + .NET)
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
                Designed and built multi-tenant rental dashboards (TentSaaS),
                custom executive CMS panels (Eduluiza), and enterprise
                e-commerce OMS dashboards (Edigitronix) combining modern React /
                Next.js interfaces with C#, Razor Pages, and SQL databases.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
