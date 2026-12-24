"use client";

import React from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";

interface BrowserFrameProps {
  src?: string;
  alt: string;
  domain: string;
  label?: string;
  fit?: "cover" | "contain";
  aspectClass?: string;
  sizes: string;
  priority?: boolean;
  onExpand?: () => void;
  expandLabel?: string;
  darkSurface?: boolean;
  placeholderTitle?: string;
  placeholderNote?: string;
  flush?: boolean;
}

/**
 * Consistent editorial browser-window frame for real application screenshots.
 * Supports `cover` (for exact 16:10 captures), `contain` (for ultra-wide
 * admin captures so headers/sidebars never get clipped), and a clean honest
 * placeholder when a screenshot is withheld pending clean recapture.
 */
export function BrowserFrame({
  src,
  alt,
  domain,
  label,
  fit = "cover",
  aspectClass = "aspect-[16/10]",
  sizes,
  priority = false,
  onExpand,
  expandLabel,
  darkSurface = false,
  placeholderTitle,
  placeholderNote,
  flush = false,
}: BrowserFrameProps) {
  const hasImage = Boolean(src);
  return (
    <div
      onClick={hasImage ? onExpand : undefined}
      className={`group flex h-full w-full flex-col overflow-hidden bg-[var(--bg-elevated)] transition-shadow duration-300 ${
        flush
          ? "border-b border-[var(--border-subtle)]"
          : `rounded-lg border border-[var(--border-strong)] shadow-[0_14px_38px_-24px_rgba(17,17,17,0.16)] ${
              hasImage && onExpand
                ? "hover:shadow-[0_18px_44px_-22px_rgba(17,17,17,0.24)]"
                : ""
            }`
      } ${hasImage && onExpand ? "cursor-pointer" : ""}`}
    >
      {/* Proportional Browser Chrome */}
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--chrome-dot)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--chrome-dot)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--chrome-dot)]" />
        </div>

        <span className="max-w-[60%] truncate font-[family-name:var(--font-jetbrains)] text-[11px] text-[var(--text-muted)]">
          {domain}
        </span>

        {label ? (
          <span className="hidden sm:inline font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-wider text-[var(--accent)]">
            {label}
          </span>
        ) : (
          <span className="w-8" aria-hidden="true" />
        )}
      </div>

      {/* Screenshot Viewport (compact height when placeholder is shown) */}
      <div
        className={`relative w-full overflow-hidden ${
          hasImage ? aspectClass : "min-h-[168px]"
        } ${darkSurface && hasImage ? "bg-[#0d1117]" : "bg-[var(--bg-frame)]"}`}
      >
        {hasImage ? (
          <>
            <Image
              key={src}
              src={src!}
              alt={alt}
              fill
              priority={priority}
              sizes={sizes}
              className={
                fit === "contain"
                  ? "object-contain p-1.5 sm:p-2"
                  : "object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
              }
            />

            {onExpand && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onExpand();
                }}
                aria-label={expandLabel ?? `Inspect ${alt}`}
                className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 text-[var(--text-primary)] shadow-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            )}
          </>
        ) : (
          <div className="flex flex-col gap-1.5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-7">
            <div className="min-w-0">
              <span className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.08em] text-[var(--accent)]">
                Screenshot withheld for privacy
              </span>
              <p className="mt-1 font-[family-name:var(--font-manrope)] text-base sm:text-lg font-semibold text-[var(--text-primary)]">
                {placeholderTitle ?? alt}
              </p>
              <p className="mt-1 max-w-2xl text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                {placeholderNote ??
                  "Clean 1440×900 demo capture pending replacement. No artificial or redacted mockups are shown."}
              </p>
            </div>
            <span className="shrink-0 self-start rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 font-[family-name:var(--font-jetbrains)] text-[11px] text-[var(--text-muted)] sm:self-center">
              1440×900 pending
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
