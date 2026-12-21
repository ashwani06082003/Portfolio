"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { ActionButton } from "@/components/ActionButton";

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <div className="flex flex-col gap-1">
          <p className="font-[family-name:var(--font-manrope)] text-base font-bold text-[var(--text-primary)]">
            {portfolioConfig.person.fullName}
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            © 2026 {portfolioConfig.person.fullName}. Built with Next.js &amp;
            TypeScript.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-5">
            {portfolioConfig.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                {social.label}
              </a>
            ))}
          </div>

          <ActionButton
            onClick={() => scrollTo(0)}
            ariaLabel="Back to top"
            className="inline-flex gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </ActionButton>
        </div>
      </div>
    </footer>
  );
}
