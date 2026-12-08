"use client";

import React, { useEffect, useRef, useState } from "react";
import { portfolioConfig, TechCategory } from "@/data/portfolio";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function TechStackSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeCategoryId, setActiveCategoryId] = useState<
    TechCategory["id"]
  >("backend");

  const activeCategory =
    portfolioConfig.techCategories.find((c) => c.id === activeCategoryId) ??
    portfolioConfig.techCategories[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".stack-reveal",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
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

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    const cards = grid.querySelectorAll(".stack-item-card");
    gsap.fromTo(
      cards,
      { y: 16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.05,
        ease: "power3.out",
      }
    );
  }, [activeCategoryId]);

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="relative border-t border-[rgba(244,242,236,0.1)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="stack-reveal font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-widest text-[#c8ff00]">
              03 // TECHNOLOGY STACK
            </p>
            <h2 className="stack-reveal mt-3 font-[family-name:var(--font-syne)] text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f2ec]">
              Tools &amp; Technologies
            </h2>
          </div>
          <p className="stack-reveal max-w-md text-sm leading-relaxed text-[#a3a098]">
            A practical, production-tested toolkit organized by architectural
            layer — selected for reliability, clarity, and speed of delivery.
          </p>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Technology Stack Categories"
          className="stack-reveal mt-10 flex flex-wrap gap-2.5"
        >
          {portfolioConfig.techCategories.map((category) => {
            const isActive = category.id === activeCategoryId;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategoryId(category.id)}
                className={`rounded-full border px-5 py-2.5 text-xs sm:text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "border-[#c8ff00] bg-[#c8ff00] text-[#0a0a0b] font-semibold"
                    : "border-[rgba(244,242,236,0.14)] bg-[#111113] text-[#a3a098] hover:border-[rgba(244,242,236,0.3)] hover:text-[#f4f2ec]"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Active Category Panel */}
        <div
          role="tabpanel"
          className="mt-8 rounded-2xl border border-[rgba(244,242,236,0.12)] bg-[#111113] p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col gap-2 border-b border-[rgba(244,242,236,0.08)] pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-[#f4f2ec]">
                {activeCategory.label}
              </h3>
              <p className="mt-1 text-sm text-[#a3a098]">
                {activeCategory.description}
              </p>
            </div>
            <span className="font-[family-name:var(--font-jetbrains)] text-xs text-[#6e6b64]">
              {activeCategory.items.length} TECHNOLOGIES
            </span>
          </div>

          <div
            ref={gridRef}
            className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {activeCategory.items.map((item, idx) => (
              <div
                key={item.name}
                className="stack-item-card group flex flex-col justify-between rounded-xl border border-[rgba(244,242,236,0.08)] bg-[#0a0a0b]/70 p-5 transition-colors duration-200 hover:border-[#c8ff00]/50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-jetbrains)] text-[11px] text-[#6e6b64]">
                    0{idx + 1}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[rgba(244,242,236,0.2)] transition-colors group-hover:bg-[#c8ff00]" />
                </div>
                <div className="mt-4">
                  <p className="font-[family-name:var(--font-syne)] text-lg font-semibold text-[#f4f2ec] group-hover:text-[#c8ff00] transition-colors">
                    {item.name}
                  </p>
                  <p className="mt-1 text-xs text-[#a3a098]">{item.context}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
