import React from "react";
import { portfolioConfig } from "@/data/portfolio";

const OUTCOMES = [
  { value: "10", label: "Documented production & private platforms" },
  { value: "Full-Stack", label: "ASP.NET Core / MVC, C#, SQL Server & Next.js" },
  { value: "End-to-End", label: "Auth, Razorpay billing & admin workflows" },
];

export function ExperienceSection() {
  const primaryExp = portfolioConfig.experience[0];

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 border-t border-[var(--border-subtle)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-[0.08em] text-[var(--accent)]">
              Professional Experience
            </p>
            <h2
              id="experience-heading"
              className="mt-2 font-[family-name:var(--font-manrope)] text-[clamp(1.9rem,3vw,2.5rem)] font-bold leading-[1.14] tracking-[-0.025em] text-[var(--text-primary)]"
            >
              Work history &amp; delivery scope
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.65] text-[var(--text-secondary)]">
            Building and maintaining live web applications, order management
            systems, and SQL-backed portals in production.
          </p>
        </div>

        {/* Clean Ruled Summary Strip */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-y border-[var(--border-subtle)] py-6 sm:grid-cols-3">
          {OUTCOMES.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <span className="font-[family-name:var(--font-manrope)] text-2xl sm:text-3xl font-bold tracking-tight text-[var(--accent)] tabular-nums">
                {item.value}
              </span>
              <span className="text-xs text-[var(--text-secondary)]">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Open-Canvas Hairline Timeline */}
        <div className="mt-12 space-y-12 border-l border-[var(--border-strong)] pl-6 sm:pl-10">
          <article className="relative">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[29px] sm:-left-[45px] h-2.5 w-2.5 rounded-full bg-[var(--accent)] ring-4 ring-[var(--bg-primary)]"
            />

            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h3 className="font-[family-name:var(--font-manrope)] text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {primaryExp.role}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                  {primaryExp.organization} · {primaryExp.location} ·{" "}
                  {primaryExp.type}
                </p>
              </div>
              <span className="shrink-0 font-[family-name:var(--font-jetbrains)] text-xs text-[var(--accent)]">
                {primaryExp.period}
              </span>
            </div>

            <p className="mt-4 max-w-[68ch] text-[15px] leading-[1.65] text-[var(--text-secondary)]">
              {primaryExp.summary}
            </p>

            <ul className="mt-5 space-y-2.5 max-w-[68ch]">
              {primaryExp.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-primary)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="relative border-t border-[var(--border-subtle)] pt-8">
            <span
              aria-hidden="true"
              className="absolute top-[38px] -left-[29px] sm:-left-[45px] h-2.5 w-2.5 rounded-full border-2 border-[var(--accent)] bg-[var(--bg-primary)] ring-4 ring-[var(--bg-primary)]"
            />
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
              Production Systems &amp; Architecture
            </p>
            <h3 className="mt-1.5 font-[family-name:var(--font-manrope)] text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
              Full-Stack SaaS, E-Commerce OMS &amp; Custom CMS Delivery
            </h3>
            <p className="mt-2 max-w-[68ch] text-sm leading-[1.65] text-[var(--text-secondary)]">
              Built multi-tenant rental workflows (TentSaaS), executive CMS
              tooling (Eduluiza), and e-commerce order &amp; inventory systems
              (Edigitronix) across ASP.NET Core / MVC, C#, SQL Server, Next.js,
              and PostgreSQL.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
