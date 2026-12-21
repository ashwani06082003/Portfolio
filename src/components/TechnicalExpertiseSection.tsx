"use client";

import React, { useState } from "react";
import { portfolioConfig, TechCategory } from "@/data/portfolio";
import { TechIcon } from "@/components/TechIcon";

export function TechnicalExpertiseSection() {
  const [activeCategoryId, setActiveCategoryId] = useState<TechCategory["id"]>("backend");

  const activeCategory =
    portfolioConfig.techCategories.find((c) => c.id === activeCategoryId) ??
    portfolioConfig.techCategories[0];

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="scroll-mt-20 border-t border-[var(--border-subtle)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-[0.08em] text-[var(--accent)]">
              Technical Expertise
            </p>
            <h2
              id="expertise-heading"
              className="mt-2 font-[family-name:var(--font-manrope)] text-[clamp(1.9rem,3vw,2.5rem)] font-bold leading-[1.14] tracking-[-0.025em] text-[var(--text-primary)]"
            >
              Stack &amp; engineering capabilities
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.65] text-[var(--text-secondary)]">
            A production-tested toolkit organized by architectural layer, paired
            with the core disciplines I deliver end-to-end.
          </p>
        </div>

        {/* Category Underline Tabs */}
        <div
          role="tablist"
          aria-label="Technical stack categories"
          className="mt-10 flex gap-6 overflow-x-auto border-b border-[var(--border-subtle)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                className={`relative shrink-0 pb-3 text-sm font-medium transition-colors whitespace-nowrap ${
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

        {/* Open-Canvas Ruled Stack List (zero nested box clutter) */}
        <div role="tabpanel" className="mt-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-[family-name:var(--font-manrope)] text-xl font-semibold text-[var(--text-primary)]">
              {activeCategory.label}
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              {activeCategory.description}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-x-10 border-t border-[var(--border-subtle)] sm:grid-cols-2 lg:grid-cols-3">
            {activeCategory.items.map((item) => (
              <div
                key={item.name}
                className="flex items-start gap-3.5 border-b border-[var(--border-subtle)] py-4"
              >
                <TechIcon name={item.name} />
                <div className="min-w-0">
                  <p className="font-[family-name:var(--font-manrope)] text-[15px] font-semibold text-[var(--text-primary)]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    {item.context}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
