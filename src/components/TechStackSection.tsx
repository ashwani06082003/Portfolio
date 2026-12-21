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

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    const cards = grid.querySelectorAll(".stack-item-card");
    gsap.fromTo(
      cards,
      { y: 10, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.35,
        stagger: 0.04,
        ease: "power2.out",
        clearProps: "transform",
      }
    );
  }, [activeCategoryId]);

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="relative border-t border-[var(--border-subtle)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="stack-reveal text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Stack
            </p>
            <h2 className="stack-reveal mt-2.5 font-[family-name:var(--font-instrument-serif)] text-4xl sm:text-5xl font-normal tracking-tight text-[var(--text-primary)]">
              Tools &amp; technologies
            </h2>
          </div>
          <p className="stack-reveal max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            A production-tested toolkit organized by layer, chosen for long-term
            maintainability and fast delivery.
          </p>
        </div>

        {/* Bottom-Ruled Category Tabs */}
        <div
          role="tablist"
          aria-label="Technology Stack Categories"
          className="stack-reveal mt-10 flex flex-wrap gap-6 border-b border-[var(--border-subtle)]"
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
                className={`relative pb-3 text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {category.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent)]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Category Panel */}
        <div
          role="tabpanel"
          className="mt-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-[family-name:var(--font-instrument-serif)] text-3xl text-[var(--text-primary)]">
                {activeCategory.label}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {activeCategory.description}
              </p>
            </div>
            <span className="font-[family-name:var(--font-jetbrains)] text-xs text-[var(--text-muted)] tabular-nums">
              {activeCategory.items.length} items
            </span>
          </div>

          <div
            ref={gridRef}
            className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {activeCategory.items.map((item, idx) => (
              <div
                key={item.name}
                className="stack-item-card border-b border-[var(--border-subtle)] py-4"
              >
                <span className="font-[family-name:var(--font-jetbrains)] text-[11px] text-[var(--text-muted)] tabular-nums">
                  0{idx + 1}
                </span>
                <p className="mt-1.5 text-base font-semibold text-[var(--text-primary)]">
                  {item.name}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {item.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
