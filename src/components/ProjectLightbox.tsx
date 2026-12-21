"use client";

import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { ProjectItem } from "@/data/portfolio";

interface ProjectLightboxProps {
  project: ProjectItem | null;
  viewIndex: number;
  onChangeView: (idx: number) => void;
  onStepProject: (dir: -1 | 1) => void;
  onClose: () => void;
}

export function ProjectLightbox({
  project,
  viewIndex,
  onChangeView,
  onStepProject,
  onClose,
}: ProjectLightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStepProject(1);
      if (e.key === "ArrowLeft") onStepProject(-1);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown, true);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown, true);
      previousFocusRef.current?.focus?.();
    };
  }, [project, onClose, onStepProject]);

  if (typeof document === "undefined" || !project) return null;

  const activeView = project.gallery?.[viewIndex];
  const imageSrc = activeView?.image ?? project.coverImage;
  const viewLabel = activeView?.label ?? project.subtitle;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — ${viewLabel} screenshot preview`}
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#111111]/78 backdrop-blur-sm p-3 sm:p-6 lg:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-4 py-3 sm:px-5 sm:py-3.5">
          <div className="min-w-0">
            <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-wider text-[var(--accent)]">
              {project.index} · {viewLabel}
            </p>
            <p className="truncate font-[family-name:var(--font-manrope)] text-lg font-bold text-[var(--text-primary)]">
              {project.title}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onStepProject(-1)}
              aria-label="Previous project"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onStepProject(1)}
              aria-label="Next project"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 hidden sm:inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 py-2 text-xs font-medium text-[var(--on-accent)] hover:bg-[var(--accent-hover)]"
              >
                <span>Open live site</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Multi-view switcher */}
        {project.gallery && project.gallery.length > 1 && (
          <div
            role="tablist"
            aria-label={`${project.title} screenshot views`}
            className="flex flex-wrap items-center gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 px-4 py-2.5 sm:px-5"
          >
            {project.gallery.map((view, idx) => (
              <button
                key={view.label}
                type="button"
                role="tab"
                aria-selected={idx === viewIndex}
                onClick={() => onChangeView(idx)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  idx === viewIndex
                    ? "bg-[var(--accent)] text-[var(--on-accent)]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {view.label}
              </button>
            ))}
          </div>
        )}

        {/* Full-resolution image viewport */}
        <div className="relative aspect-[16/10] w-full bg-[var(--bg-subtle)]">
          <Image
            src={imageSrc}
            alt={`${project.title} — ${viewLabel}`}
            fill
            sizes="92vw"
            className="object-contain"
          />
        </div>
      </div>
    </div>,
    document.body
  );
}
