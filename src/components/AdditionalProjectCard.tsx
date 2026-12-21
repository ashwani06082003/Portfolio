"use client";

import React from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { ProjectItem } from "@/data/portfolio";
import { BrowserFrame } from "@/components/BrowserFrame";

interface AdditionalProjectCardProps {
  project: ProjectItem;
  lead?: boolean;
  onOpenLightbox: (projectId: string, viewIndex: number) => void;
}

export function AdditionalProjectCard({
  project,
  lead = false,
  onOpenLightbox,
}: AdditionalProjectCardProps) {
  const displayDomain = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `${project.id}.app`;

  if (lead) {
    return (
      <article className="grid grid-cols-1 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] lg:grid-cols-12 lg:items-stretch transition-colors duration-200 hover:border-[var(--border-strong)]">
        <div className="lg:col-span-7 lg:border-r lg:border-[var(--border-subtle)]">
          <BrowserFrame
            src={project.coverImage}
            alt={`${project.title} — ${project.subtitle}`}
            domain={displayDomain}
            aspectClass="aspect-[16/10]"
            sizes="(max-width: 1024px) 100vw, 680px"
            flush
            onExpand={() => onOpenLightbox(project.id, 0)}
            expandLabel={`Inspect ${project.title} screenshot`}
          />
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-5 p-5 sm:p-6 lg:p-7">
          <div>
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.06em] text-[var(--accent)]">
              {project.index} · {project.accentLabel}
            </p>
            <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
              {project.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
              {project.subtitle}
            </p>
            <p className="mt-3 text-sm leading-[1.65] text-[var(--text-secondary)]">
              {project.description}
            </p>

            <div className="mt-4 border-l-2 border-[var(--accent)]/40 pl-3">
              <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Contribution
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)]">
                {project.contribution}
              </p>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-0.5 font-[family-name:var(--font-jetbrains)] text-[11px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
              <button
                type="button"
                onClick={() => onOpenLightbox(project.id, 0)}
                className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
              >
                Inspect screenshot →
              </button>

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors"
                >
                  <span>Visit live site</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                  <Lock className="h-3 w-3" />
                  <span>Private</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-colors duration-200 hover:border-[var(--border-strong)]">
      {/* Flush Edge-to-Edge 16:10 Browser Frame */}
      <BrowserFrame
        src={project.coverImage}
        alt={`${project.title} — ${project.subtitle}`}
        domain={displayDomain}
        aspectClass="aspect-[16/10]"
        sizes="(max-width: 768px) 100vw, 560px"
        flush
        onExpand={() => onOpenLightbox(project.id, 0)}
        expandLabel={`Inspect ${project.title} screenshot`}
      />

      {/* Consistent Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.06em] text-[var(--accent)]">
            {project.index} · {project.accentLabel}
          </span>
          <span className="text-[11px] text-[var(--text-muted)]">
            {project.status}
          </span>
        </div>

        <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-[1.375rem] font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)]">
          {project.title}
        </h3>

        <p className="mt-2 text-sm leading-[1.6] text-[var(--text-secondary)]">
          {project.description}
        </p>

        <div className="mt-4 border-l-2 border-[var(--accent)]/40 pl-3">
          <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            Contribution
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-primary)]">
            {project.contribution}
          </p>
        </div>

        {/* Bottom-aligned Tech Stack + Footer Actions */}
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-0.5 font-[family-name:var(--font-jetbrains)] text-[11px] text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
            <button
              type="button"
              onClick={() => onOpenLightbox(project.id, 0)}
              className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              Inspect screenshot →
            </button>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors"
              >
                <span>Visit live site</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                <Lock className="h-3 w-3" />
                <span>Private</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
