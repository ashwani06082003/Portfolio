"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Lock,
  MoveHorizontal,
  X,
} from "lucide-react";
import { portfolioConfig, ProjectItem } from "@/data/portfolio";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { ProjectCover } from "@/components/ProjectCover";

const CATEGORY_FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "saas", label: "SaaS & Admin" },
  { id: "ecommerce", label: "E-Commerce" },
  { id: "web", label: "Web Platforms" },
  { id: "healthcare", label: "Healthcare Portals" },
] as const;

type FilterId = (typeof CATEGORY_FILTERS)[number]["id"];

function ProjectCard({
  project,
  onOpenPreview,
}: {
  project: ProjectItem;
  onOpenPreview: (projectIndex: number, viewIndex: number) => void;
}) {
  const [selectedViewIdx, setSelectedViewIdx] = useState(0);
  const projectIdx = portfolioConfig.projects.findIndex(
    (p) => p.id === project.id
  );

  const activeView = project.gallery?.[selectedViewIdx];
  const activeImage = activeView?.image ?? project.coverImage;

  return (
    <article className="group flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-[border-color,box-shadow] duration-300 hover:border-[var(--border-strong)] hover:shadow-[0_14px_34px_-22px_rgba(17,17,17,0.2)]">
      {/* Cover Preview */}
      <div className="relative h-64 sm:h-72 lg:h-80 overflow-hidden border-b border-[var(--border-subtle)]">
        <ProjectCover
          project={project}
          activeImage={activeImage}
          onExpand={() => onOpenPreview(projectIdx, selectedViewIdx)}
        />
      </div>

      {/* Multi-View Switcher */}
      {project.gallery && project.gallery.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-5 py-2.5">
          <span className="mr-1.5 text-[11px] text-[var(--text-muted)]">
            Views:
          </span>
          {project.gallery.map((view, idx) => (
            <button
              key={view.label}
              type="button"
              onClick={() => setSelectedViewIdx(idx)}
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                idx === selectedViewIdx
                  ? "bg-[var(--accent)] text-[var(--on-accent)]"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              {view.label}
            </button>
          ))}
        </div>
      )}

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-[family-name:var(--font-jetbrains)] text-[11px] text-[var(--text-muted)]">
              {project.index} · {project.subtitle}
            </span>
            <span className="shrink-0 rounded-md bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
              {project.status}
            </span>
          </div>

          <h3 className="mt-2.5 font-[family-name:var(--font-instrument-serif)] text-3xl font-normal tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.description}
          </p>

          <div className="mt-4 border-l-2 border-[var(--accent)]/40 pl-3.5 py-0.5">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              Contribution
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)]">
              {project.contribution}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-0.5 font-[family-name:var(--font-jetbrains)] text-[11px] text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
            <button
              type="button"
              onClick={() => onOpenPreview(projectIdx, selectedViewIdx)}
              className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              Inspect screenshot →
            </button>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors"
              >
                <span>Visit live site</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <Lock className="h-3 w-3" />
                <span>Private SaaS portal</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function SelectedWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [showAll, setShowAll] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reelProgress, setReelProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const [modalState, setModalState] = useState<{
    projectIdx: number;
    viewIdx: number;
  } | null>(null);

  const dragState = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
  });

  const filteredProjects =
    activeFilter === "all"
      ? portfolioConfig.projects
      : portfolioConfig.projects.filter((p) => p.category === activeFilter);

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, 6);
  const remainingCount = filteredProjects.length - 6;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".work-header-reveal",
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
  }, [activeFilter]);

  const stepModalProject = useCallback((dir: -1 | 1) => {
    setModalState((prev) => {
      if (!prev) return null;
      const total = portfolioConfig.projects.length;
      const nextIdx = (prev.projectIdx + dir + total) % total;
      return { projectIdx: nextIdx, viewIdx: 0 };
    });
  }, []);

  useEffect(() => {
    if (!modalState) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalState(null);
      if (e.key === "ArrowRight") stepModalProject(1);
      if (e.key === "ArrowLeft") stepModalProject(-1);
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [modalState, stepModalProject]);

  const handleToggleShowAll = () => {
    const next = !showAll;
    setShowAll(next);

    if (next && !prefersReducedMotion()) {
      requestAnimationFrame(() => {
        const cards = gridRef.current?.querySelectorAll(".work-extra-card");
        if (cards && cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform",
              onComplete: () => ScrollTrigger.refresh(),
            }
          );
        } else {
          ScrollTrigger.refresh();
        }
      });
    } else {
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  };

  const scrollByCard = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const cardWidth = track.firstElementChild
      ? (track.firstElementChild as HTMLElement).offsetWidth + 20
      : 380;
    track.scrollBy({
      left: direction * cardWidth,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    setReelProgress(maxScroll > 0 ? (track.scrollLeft / maxScroll) * 100 : 0);

    const cardWidth = track.firstElementChild
      ? (track.firstElementChild as HTMLElement).offsetWidth + 20
      : 380;
    const idx = Math.round(track.scrollLeft / cardWidth);
    setActiveIndex(
      Math.max(0, Math.min(portfolioConfig.projects.length - 1, idx))
    );
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    if ((e.target as HTMLElement).closest("a, button")) return;
    dragState.current = {
      active: true,
      startX: e.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !dragState.current.active) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.4;
    track.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const handlePointerUpOrLeave = () => {
    dragState.current.active = false;
    setIsDragging(false);
  };

  const modalProject =
    modalState !== null ? portfolioConfig.projects[modalState.projectIdx] : null;
  const modalImage =
    modalProject && modalState
      ? modalProject.gallery?.[modalState.viewIdx]?.image ??
        modalProject.coverImage
      : "";
  const modalViewLabel =
    modalProject && modalState
      ? modalProject.gallery?.[modalState.viewIdx]?.label ??
        modalProject.subtitle
      : "";

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Clean Editorial Services Strip */}
        <div className="work-header-reveal mb-14 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-4 sm:px-7 sm:py-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              What I build
            </span>
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-2 text-sm text-[var(--text-primary)]">
              <span className="inline-flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                Clinic &amp; Consultant Slot-Booking + Patient/Student CRM ($0/mo SaaS fees)
              </span>
              <span className="inline-flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                White-Label ASP.NET Core + SQL Builds for Marketing Agencies (5–7 day delivery)
              </span>
            </div>
          </div>
        </div>

        {/* Section Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="work-header-reveal text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Selected Work
            </p>
            <h2 className="work-header-reveal mt-2.5 font-[family-name:var(--font-instrument-serif)] text-4xl sm:text-5xl font-normal tracking-tight text-[var(--text-primary)]">
              Live platforms &amp; client systems
            </h2>
          </div>
          <p className="work-header-reveal max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Production websites, multi-tenant rental dashboards, e-commerce order
            systems, and licensed healthcare portals. Inspect any screenshot or
            visit the live deployment.
          </p>
        </div>

        {/* Clean Underline Category Filter Bar */}
        <div className="work-header-reveal mt-8 flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-4">
          {CATEGORY_FILTERS.map((filter) => {
            const count =
              filter.id === "all"
                ? portfolioConfig.projects.length
                : portfolioConfig.projects.filter(
                    (p) => p.category === filter.id
                  ).length;
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => {
                  setActiveFilter(filter.id);
                  setShowAll(false);
                  requestAnimationFrame(() => ScrollTrigger.refresh());
                }}
                className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--accent)] text-[var(--on-accent)]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {filter.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Responsive Project Grid */}
        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8"
        >
          {visibleProjects.map((project, idx) => (
            <div
              key={project.id}
              className={idx >= 6 ? "work-extra-card" : undefined}
            >
              <ProjectCard
                project={project}
                onOpenPreview={(projectIdx, viewIdx) =>
                  setModalState({ projectIdx, viewIdx })
                }
              />
            </div>
          ))}
        </div>

        {/* Show More / Show Less Toggle */}
        {filteredProjects.length > 6 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={handleToggleShowAll}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)]"
            >
              <span>
                {showAll
                  ? "Show Less Projects"
                  : `Show ${remainingCount} More Projects`}
              </span>
              <span className="font-[family-name:var(--font-jetbrains)] text-[11px] opacity-80">
                {showAll ? "↑" : `+${remainingCount}`}
              </span>
            </button>
          </div>
        )}

        {/* Calm Editorial Visual Index Strip (zero canvas particles) */}
        <div className="mt-16 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <MoveHorizontal className="h-4 w-4 text-[var(--accent)]" />
              <span className="text-xs font-medium text-[var(--text-primary)]">
                Visual Index — Drag to browse ({activeIndex + 1}/
                {portfolioConfig.projects.length})
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Previous filmstrip slide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Next filmstrip slide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUpOrLeave}
            onPointerLeave={handlePointerUpOrLeave}
            className={`mt-5 flex gap-5 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            {portfolioConfig.projects.map((project, idx) => (
              <div
                key={`reel-${project.id}`}
                className="group w-[78vw] sm:w-[340px] lg:w-[380px] shrink-0 select-none overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-all duration-300 hover:border-[var(--border-strong)]"
              >
                <div className="relative h-48 overflow-hidden border-b border-[var(--border-subtle)]">
                  <ProjectCover
                    project={project}
                    onExpand={() => setModalState({ projectIdx: idx, viewIdx: 0 })}
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-4 py-3">
                  <div className="min-w-0">
                    <p className="font-[family-name:var(--font-jetbrains)] text-[10px] text-[var(--text-muted)]">
                      {project.index} · {project.accentLabel}
                    </p>
                    <p className="truncate font-[family-name:var(--font-instrument-serif)] text-xl text-[var(--text-primary)]">
                      {project.title}
                    </p>
                  </div>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-strong)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)]"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setModalState({ projectIdx: idx, viewIdx: 0 })}
                      aria-label={`Inspect ${project.title}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-strong)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
            <div
              className="h-full bg-[var(--accent)] transition-[width] duration-150"
              style={{ width: `${Math.max(10, reelProgress)}%` }}
            />
          </div>
        </div>
      </div>

      {/* High-Res Interactive Lightbox Modal (portaled to body so z-[80] always clears header z-50) */}
      {typeof document !== "undefined" &&
        modalProject &&
        modalState &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${modalProject.title} preview`}
            onClick={() => setModalState(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#111111]/75 backdrop-blur-sm p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-3.5">
                <div>
                  <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-wider text-[var(--accent)]">
                    {modalProject.index} · {modalViewLabel}
                  </p>
                  <p className="font-[family-name:var(--font-instrument-serif)] text-2xl text-[var(--text-primary)]">
                    {modalProject.title}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepModalProject(-1)}
                    aria-label="Previous project in lightbox"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepModalProject(1)}
                    aria-label="Next project in lightbox"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  {modalProject.liveUrl && (
                    <a
                      href={modalProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-1 inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 py-1.5 text-xs font-medium text-[var(--on-accent)] hover:bg-[var(--accent-hover)]"
                    >
                      <span>Open live site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setModalState(null)}
                    aria-label="Close preview"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* In-Modal View Switcher */}
              {modalProject.gallery && modalProject.gallery.length > 1 && (
                <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 py-2.5">
                  {modalProject.gallery.map((view, idx) => (
                    <button
                      key={view.label}
                      type="button"
                      onClick={() =>
                        setModalState((prev) =>
                          prev ? { ...prev, viewIdx: idx } : null
                        )
                      }
                      className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                        idx === modalState.viewIdx
                          ? "bg-[var(--accent)] text-[var(--on-accent)]"
                          : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {view.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="relative aspect-[16/10] w-full bg-[var(--bg-surface)]">
                <Image
                  src={modalImage}
                  alt={`${modalProject.title} — ${modalViewLabel}`}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
