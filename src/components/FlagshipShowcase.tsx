"use client";

import React, { useState } from "react";
import { ArrowUpRight, Lock, Maximize2 } from "lucide-react";
import { ProjectItem } from "@/data/portfolio";
import { BrowserFrame } from "@/components/BrowserFrame";

interface FlagshipShowcaseProps {
  project: ProjectItem;
  priority?: boolean;
  onOpenLightbox: (projectId: string, viewIndex: number) => void;
}

export function FlagshipShowcase({
  project,
  priority = false,
  onOpenLightbox,
}: FlagshipShowcaseProps) {
  const [activeViewIdx, setActiveViewIdx] = useState(0);

  const gallery = project.gallery ?? [];
  const activeView = gallery[activeViewIdx];
  const src = activeView?.image ?? project.coverImage;
  const hasImage = Boolean(src);
  const fit = activeView?.fit ?? "cover";
  const darkSurface = activeView?.darkSurface ?? false;
  const displayDomain = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `${project.id}.app`;

  return (
    <article className="border-t border-[var(--border-subtle)] pt-12 lg:pt-16">
      {/* Header Row: Index, Title & Gallery View Switcher */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.08em] text-[var(--accent)]">
            {project.index} · {project.accentLabel} · {project.status}
          </p>
          <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-2xl sm:text-3xl lg:text-[2rem] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {project.subtitle}
          </p>
        </div>

        {/* Multi-view Gallery Tabs */}
        {gallery.length > 1 && (
          <div
            role="tablist"
            aria-label={`${project.title} views`}
            className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {gallery.map((view, idx) => {
              const isActive = idx === activeViewIdx;
              return (
                <button
                  key={view.label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveViewIdx(idx)}
                  className={`shrink-0 rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-[var(--accent)] text-[var(--on-accent)]"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {view.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Monumental Browser-Window Frame */}
      <div className="mt-6">
        <BrowserFrame
          src={src || undefined}
          alt={`${project.title} — ${activeView?.label ?? project.subtitle}`}
          domain={displayDomain}
          label={activeView?.label ?? (hasImage ? undefined : "Capture Pending")}
          fit={fit}
          darkSurface={darkSurface}
          aspectClass="aspect-[16/10]"
          sizes="(max-width: 1200px) 100vw, 1200px"
          priority={priority}
          onExpand={
            hasImage ? () => onOpenLightbox(project.id, activeViewIdx) : undefined
          }
          expandLabel={`Inspect ${project.title} (${activeView?.label ?? project.subtitle}) full screen`}
          placeholderTitle={`${project.title} — ${project.subtitle}`}
          placeholderNote="Previous captures were removed because they contained phone numbers and QA test rows. Clean 1440×900 demo screenshots will be added shortly."
        />

        {activeView?.caption && (
          <p className="mt-2.5 text-xs text-[var(--text-muted)]">
            {activeView.caption}
          </p>
        )}
      </div>

      {/* Structured 2-Column Case Study Metadata */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Overview & Actions */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <p className="text-[15px] sm:text-base leading-[1.65] text-[var(--text-secondary)]">
            {project.description}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2.5 text-xs font-medium text-[var(--on-accent)] hover:bg-[var(--accent-hover)] transition-colors"
              >
                <span>Visit live site</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--text-muted)]">
                <Lock className="h-3.5 w-3.5" />
                <span>Private SaaS portal</span>
              </span>
            )}

            {hasImage && (
              <button
                type="button"
                onClick={() => onOpenLightbox(project.id, activeViewIdx)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Inspect full screen</span>
              </button>
            )}
          </div>
        </div>

        {/* Right: Contribution, Highlights & Stack */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <h4 className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
              My Contribution
            </h4>
            <p className="mt-2 text-sm sm:text-[15px] leading-[1.65] text-[var(--text-primary)]">
              {project.contribution}
            </p>
          </div>

          {project.highlights && project.highlights.length > 0 && (
            <div className="border-t border-[var(--border-subtle)] pt-5">
              <h4 className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                Key Architectural &amp; Product Details
              </h4>
              <ul className="mt-3 space-y-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="border-t border-[var(--border-subtle)] pt-5">
            <h4 className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
              Technology Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1 font-[family-name:var(--font-jetbrains)] text-[11px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
