"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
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
import { FilmstripWaveBackdrop } from "@/components/FilmstripWaveBackdrop";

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
    <article className="group flex w-full flex-col justify-between rounded-2xl border border-[rgba(244,242,236,0.12)] bg-[#111113] transition-colors duration-300 hover:border-[rgba(244,242,236,0.28)]">
      {/* Cover Preview with GSAP clip-path target */}
      <div className="project-cover-reveal relative h-64 sm:h-72 lg:h-80 overflow-hidden rounded-t-2xl border-b border-[rgba(244,242,236,0.08)]">
        <ProjectCover
          project={project}
          activeImage={activeImage}
          onExpand={() => onOpenPreview(projectIdx, selectedViewIdx)}
        />
      </div>

      {/* Interactive View Switcher for Multi-View SaaS / Admin Projects */}
      {project.gallery && project.gallery.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5 border-b border-[rgba(244,242,236,0.08)] bg-[#0a0a0b]/60 px-5 py-2.5">
          <span className="mr-1 font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-wider text-[#6e6b64]">
            Views:
          </span>
          {project.gallery.map((view, idx) => (
            <button
              key={view.label}
              type="button"
              onClick={() => setSelectedViewIdx(idx)}
              className={`rounded-full px-2.5 py-1 font-[family-name:var(--font-jetbrains)] text-[10px] transition-colors duration-150 ${
                idx === selectedViewIdx
                  ? "bg-[#c8ff00] font-semibold text-[#0a0a0b]"
                  : "border border-[rgba(244,242,236,0.12)] bg-[#111113] text-[#a3a098] hover:text-[#f4f2ec]"
              }`}
            >
              {view.label}
            </button>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-[family-name:var(--font-jetbrains)] text-xs text-[#c8ff00]">
              {project.index} — {project.subtitle}
            </span>
            <span className="shrink-0 rounded-full border border-[rgba(244,242,236,0.12)] bg-[#161619] px-2.5 py-0.5 font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-wider text-[#a3a098]">
              {project.status}
            </span>
          </div>

          <h3 className="mt-3 font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-bold tracking-tight text-[#f4f2ec] group-hover:text-[#c8ff00] transition-colors">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#a3a098]">
            {project.description}
          </p>

          <div className="mt-4 rounded-xl border border-[rgba(244,242,236,0.08)] bg-[#0a0a0b]/60 p-3.5">
            <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-widest text-[#6e6b64]">
              My Contribution
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#f4f2ec]/90">
              {project.contribution}
            </p>
          </div>
        </div>

        {/* Tech Stack & Links */}
        <div className="mt-6">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[rgba(244,242,236,0.1)] bg-[#161619] px-2.5 py-1 font-[family-name:var(--font-jetbrains)] text-[11px] text-[#a3a098]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[rgba(244,242,236,0.08)] pt-4">
            <button
              type="button"
              onClick={() => onOpenPreview(projectIdx, selectedViewIdx)}
              className="font-[family-name:var(--font-jetbrains)] text-[11px] text-[#a3a098] hover:text-[#c8ff00] transition-colors"
            >
              Inspect Screenshot →
            </button>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-[rgba(244,242,236,0.2)] bg-[#161619] px-3.5 py-1.5 text-xs font-medium text-[#f4f2ec] hover:border-[#c8ff00] hover:bg-[#c8ff00] hover:text-[#0a0a0b] transition-colors"
              >
                <span>Visit Live Site</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="ml-auto inline-flex items-center gap-1.5 font-[family-name:var(--font-jetbrains)] text-[11px] text-[#6e6b64]">
                <Lock className="h-3 w-3" />
                <span>Private SaaS Portal</span>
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
  const [reelPointer, setReelPointer] = useState({
    x: 0.5,
    y: 0.5,
    active: false,
  });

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
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 92%",
            once: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".project-cover-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(6% 0% 6% 0%)", opacity: 0.7 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 94%",
              once: true,
            },
          }
        );
      });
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
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: "power3.out",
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
      className="relative border-t border-[rgba(244,242,236,0.1)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Services / What I Build Strip */}
        <div className="work-header-reveal mb-14 rounded-2xl border border-[rgba(244,242,236,0.12)] bg-[#111113]/85 px-5 py-4 sm:px-6 sm:py-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <span className="shrink-0 font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-widest text-[#c8ff00]">
              Services // What I Build
            </span>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-2 text-sm text-[#f4f2ec]">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c8ff00]" />
                Clinic &amp; Consultant Slot-Booking + Patient/Student CRM ($0/mo SaaS fees)
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c8ff00]" />
                White-Label ASP.NET Core + SQL Builds for Marketing Agencies (5–7 day delivery)
              </span>
            </div>
          </div>
        </div>

        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="work-header-reveal font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-widest text-[#c8ff00]">
              01 // SELECTED WORK
            </p>
            <h2 className="work-header-reveal mt-3 font-[family-name:var(--font-syne)] text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f2ec]">
              Live Platforms &amp; SaaS Systems
            </h2>
          </div>
          <p className="work-header-reveal max-w-md text-sm leading-relaxed text-[#a3a098]">
            Production websites, multi-tenant SaaS command centers, e-commerce
            OMS dashboards, and institutional portals — inspect screenshots or
            visit live deployments.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="work-header-reveal mt-8 flex flex-wrap gap-2">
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
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-150 ${
                  isActive
                    ? "border-[#c8ff00] bg-[#c8ff00] font-semibold text-[#0a0a0b]"
                    : "border-[rgba(244,242,236,0.14)] bg-[#111113] text-[#a3a098] hover:border-[rgba(244,242,236,0.3)] hover:text-[#f4f2ec]"
                }`}
              >
                {filter.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Responsive Project Grid (First 6 + Smooth Expand) */}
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
              className="group inline-flex items-center gap-2.5 rounded-full border border-[rgba(244,242,236,0.2)] bg-[#111113] px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#f4f2ec] transition-colors duration-200 hover:border-[#c8ff00] hover:bg-[#c8ff00] hover:text-[#0a0a0b]"
            >
              <span>
                {showAll
                  ? "Show Less Projects"
                  : `Show ${remainingCount} More Projects`}
              </span>
              <span className="font-[family-name:var(--font-jetbrains)] text-[11px] opacity-75">
                {showAll ? "↑" : `+${remainingCount}`}
              </span>
            </button>
          </div>
        )}

        {/* Compact Visual-First Horizontal Filmstrip Reel with Hover-Reactive DFD & Code-Wave Backdrop */}
        <div
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setReelPointer({
              x: (e.clientX - rect.left) / rect.width,
              y: (e.clientY - rect.top) / rect.height,
              active: true,
            });
          }}
          onMouseLeave={() =>
            setReelPointer((prev) => ({ ...prev, active: false }))
          }
          className="relative mt-16 overflow-hidden rounded-2xl border border-[rgba(244,242,236,0.12)] bg-[#0b0b0d] p-5 sm:p-7"
        >
          <FilmstripWaveBackdrop pointer={reelPointer} />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <MoveHorizontal className="h-4 w-4 text-[#c8ff00]" />
              <span className="font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-widest text-[#f4f2ec]">
                Visual Index Filmstrip — Drag or Hover ({activeIndex + 1}/
                {portfolioConfig.projects.length})
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Previous filmstrip slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(244,242,236,0.16)] bg-[#111113]/90 text-[#f4f2ec] transition-colors hover:border-[#c8ff00] hover:text-[#c8ff00]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Next filmstrip slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(244,242,236,0.16)] bg-[#111113]/90 text-[#f4f2ec] transition-colors hover:border-[#c8ff00] hover:text-[#c8ff00]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            data-cursor="DRAG"
            onScroll={handleTrackScroll}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUpOrLeave}
            onPointerLeave={handlePointerUpOrLeave}
            className={`relative z-10 mt-6 flex gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            {portfolioConfig.projects.map((project, idx) => (
              <div
                key={`reel-${project.id}`}
                className="group w-[78vw] sm:w-[340px] lg:w-[380px] shrink-0 select-none overflow-hidden rounded-xl border border-[rgba(244,242,236,0.14)] bg-[#111113]/90 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8ff00]/60"
              >
                <div className="relative h-48 overflow-hidden border-b border-[rgba(244,242,236,0.08)]">
                  <ProjectCover
                    project={project}
                    onExpand={() => setModalState({ projectIdx: idx, viewIdx: 0 })}
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-4 py-3">
                  <div className="min-w-0">
                    <p className="font-[family-name:var(--font-jetbrains)] text-[10px] text-[#c8ff00]">
                      {project.index} {"//"} {project.accentLabel}
                    </p>
                    <p className="truncate font-[family-name:var(--font-syne)] text-base font-bold text-[#f4f2ec]">
                      {project.title}
                    </p>
                  </div>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(244,242,236,0.18)] text-[#f4f2ec] transition-colors hover:border-[#c8ff00] hover:bg-[#c8ff00] hover:text-[#0a0a0b]"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setModalState({ projectIdx: idx, viewIdx: 0 })}
                      aria-label={`Inspect ${project.title}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(244,242,236,0.18)] text-[#a3a098] transition-colors hover:border-[#c8ff00] hover:text-[#c8ff00]"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Filmstrip Scrub Progress Track */}
          <div className="relative z-10 mt-2 h-[2px] w-full overflow-hidden rounded-full bg-[rgba(244,242,236,0.1)]">
            <div
              className="h-full bg-[#c8ff00] transition-[width] duration-150"
              style={{ width: `${Math.max(10, reelProgress)}%` }}
            />
          </div>
        </div>
      </div>

      {/* High-Res Interactive Lightbox Modal */}
      {modalProject && modalState && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${modalProject.title} preview`}
          onClick={() => setModalState(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0a0a0b]/92 backdrop-blur-md p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[rgba(244,242,236,0.18)] bg-[#111113] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(244,242,236,0.1)] px-5 py-3.5">
              <div>
                <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-widest text-[#c8ff00]">
                  {modalProject.index} {"//"} {modalViewLabel}
                </p>
                <p className="font-[family-name:var(--font-syne)] text-base sm:text-lg font-semibold text-[#f4f2ec]">
                  {modalProject.title}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepModalProject(-1)}
                  aria-label="Previous project in lightbox"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(244,242,236,0.16)] text-[#f4f2ec] hover:border-[#c8ff00] hover:text-[#c8ff00]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepModalProject(1)}
                  aria-label="Next project in lightbox"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(244,242,236,0.16)] text-[#f4f2ec] hover:border-[#c8ff00] hover:text-[#c8ff00]"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                {modalProject.liveUrl && (
                  <a
                    href={modalProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-[#c8ff00] px-3.5 py-1.5 text-xs font-semibold text-[#0a0a0b]"
                  >
                    <span>Open Live Site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setModalState(null)}
                  aria-label="Close preview"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(244,242,236,0.16)] text-[#f4f2ec] hover:border-[#c8ff00] hover:text-[#c8ff00]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* In-Modal View Switcher for Multi-View Projects */}
            {modalProject.gallery && modalProject.gallery.length > 1 && (
              <div className="flex flex-wrap items-center gap-2 border-b border-[rgba(244,242,236,0.08)] bg-[#0a0a0b]/70 px-5 py-2.5">
                {modalProject.gallery.map((view, idx) => (
                  <button
                    key={view.label}
                    type="button"
                    onClick={() =>
                      setModalState((prev) =>
                        prev ? { ...prev, viewIdx: idx } : null
                      )
                    }
                    className={`rounded-full px-3 py-1 font-[family-name:var(--font-jetbrains)] text-[11px] transition-colors ${
                      idx === modalState.viewIdx
                        ? "bg-[#c8ff00] font-semibold text-[#0a0a0b]"
                        : "border border-[rgba(244,242,236,0.14)] bg-[#111113] text-[#a3a098] hover:text-[#f4f2ec]"
                    }`}
                  >
                    {view.label}
                  </button>
                ))}
              </div>
            )}

            <div className="relative aspect-[16/10] w-full bg-[#0a0a0b]">
              <Image
                src={modalImage}
                alt={`${modalProject.title} — ${modalViewLabel}`}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
