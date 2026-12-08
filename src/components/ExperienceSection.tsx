"use client";

import React, { useEffect, useRef } from "react";
import { portfolioConfig } from "@/data/portfolio";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const IMPACT_METRICS = [
  { value: "~60%", label: "DB Round-Trip Reduction (MSSQL / ADO.NET)" },
  { value: "10+", label: "Shipped Production Platforms & Portals" },
  { value: "End-to-End", label: "Auth, Razorpay Billing & OMS Admin" },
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
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        ".exp-item",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.14,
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
      id="experience"
      ref={sectionRef}
      className="relative border-t border-[rgba(244,242,236,0.1)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-widest text-[#c8ff00]">
              05 // EXPERIENCE
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-syne)] text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f2ec]">
              Engineering Timeline
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#a3a098]">
            Shipping production SaaS platforms, e-commerce OMS engines, and
            custom client portals with measurable database performance gains.
          </p>
        </div>

        {/* Quantified Impact Strip */}
        <div className="exp-item mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-[rgba(244,242,236,0.1)] py-6">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col gap-1">
              <span className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-bold text-[#c8ff00]">
                {metric.value}
              </span>
              <span className="font-[family-name:var(--font-jetbrains)] text-xs text-[#a3a098]">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        {/* Multi-Node Progression Timeline */}
        <div className="timeline-container relative mt-12 pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-0 w-[1px] bg-[rgba(244,242,236,0.12)]"
          />
          <div
            aria-hidden="true"
            className="timeline-spine absolute top-2 bottom-2 left-0 w-[1px] origin-top bg-[#c8ff00]"
          />

          <div className="flex flex-col gap-10">
            {/* Node 01: Full-Time ASP.NET Developer */}
            <article className="exp-item relative rounded-2xl border border-[rgba(244,242,236,0.12)] bg-[#111113] p-6 sm:p-8">
              <span
                aria-hidden="true"
                className="absolute top-8 -left-[29px] sm:-left-[45px] flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#c8ff00] ring-4 ring-[#0a0a0b]"
              />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <span className="font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-wider text-[#c8ff00]">
                    {primaryExp.period}
                  </span>
                  <h3 className="mt-1.5 font-[family-name:var(--font-syne)] text-2xl font-bold text-[#f4f2ec]">
                    {primaryExp.role} —{" "}
                    <span className="text-[#a3a098] font-medium">
                      {primaryExp.organization}
                    </span>
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-[rgba(244,242,236,0.12)] bg-[#161619] px-3 py-1 font-[family-name:var(--font-jetbrains)] text-[11px] text-[#a3a098]">
                    {primaryExp.type}
                  </span>
                  <span className="rounded-full border border-[rgba(244,242,236,0.12)] bg-[#161619] px-3 py-1 font-[family-name:var(--font-jetbrains)] text-[11px] text-[#6e6b64]">
                    {primaryExp.location}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#a3a098]">
                {primaryExp.summary}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[rgba(244,242,236,0.08)] pt-5">
                {primaryExp.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 text-sm text-[#f4f2ec]/85"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#c8ff00]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Node 02: Production Systems & Multi-Tenant Architecture */}
            <article className="exp-item relative border-b border-[rgba(244,242,236,0.1)] pb-6 pl-2">
              <span
                aria-hidden="true"
                className="absolute top-2 -left-[29px] sm:-left-[45px] flex h-2.5 w-2.5 items-center justify-center rounded-full border border-[#c8ff00] bg-[#0a0a0b] ring-4 ring-[#0a0a0b]"
              />
              <span className="font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-wider text-[#a3a098]">
                Parallel Product Engineering
              </span>
              <h3 className="mt-1.5 font-[family-name:var(--font-syne)] text-xl font-bold text-[#f4f2ec]">
                Full-Stack SaaS &amp; Modern Web Architecture (Next.js + .NET)
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#a3a098]">
                Designed and built multi-tenant command centers (TentSaaS),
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
