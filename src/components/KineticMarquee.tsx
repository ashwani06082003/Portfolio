import React from "react";

const SECTORS = [
  "Clinics & Healthcare Portals",
  "Study-Abroad Consultancies",
  "E-Commerce & OMS Systems",
  "Paid-Ads Marketing Agencies",
];

export function KineticMarquee() {
  return (
    <section
      aria-label="Client sectors served"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 py-4"
    >
      <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <span className="shrink-0 text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
          Built for
        </span>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 text-sm text-[var(--text-secondary)]">
          {SECTORS.map((sector, idx) => (
            <span key={sector} className="inline-flex items-center gap-6">
              <span>{sector}</span>
              {idx < SECTORS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block h-1 w-1 rounded-full bg-[var(--border-strong)]"
                />
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
