"use client";

import React, { useCallback, useState } from "react";
import { portfolioConfig, ProjectItem } from "@/data/portfolio";
import { FlagshipShowcase } from "@/components/FlagshipShowcase";
import { AdditionalProjectCard } from "@/components/AdditionalProjectCard";
import { ProjectLightbox } from "@/components/ProjectLightbox";

const CATEGORY_FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "saas", label: "SaaS & Admin" },
  { id: "ecommerce", label: "E-Commerce" },
  { id: "web", label: "Web Platforms" },
  { id: "healthcare", label: "Healthcare Portals" },
] as const;

type FilterId = (typeof CATEGORY_FILTERS)[number]["id"];

const ALL_PROJECTS: ProjectItem[] = [...portfolioConfig.projects];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [lightbox, setLightbox] = useState<{
    projectId: string;
    viewIdx: number;
  } | null>(null);

  const filteredProjects =
    activeFilter === "all"
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.category === activeFilter);

  const flagships = filteredProjects.filter((p) => p.flagship);
  const additional = filteredProjects.filter((p) => !p.flagship);

  const hasLeadAdditional = additional.length % 2 === 1;
  const leadProject = hasLeadAdditional ? additional[0] : null;
  const gridProjects = hasLeadAdditional ? additional.slice(1) : additional;

  const openLightbox = useCallback((projectId: string, viewIdx: number) => {
    setLightbox({ projectId, viewIdx });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  const stepModalProject = useCallback(
    (dir: -1 | 1) => {
      setLightbox((prev) => {
        if (!prev) return null;
        const pool = (
          activeFilter === "all"
            ? ALL_PROJECTS
            : ALL_PROJECTS.filter((p) => p.category === activeFilter)
        ).filter((p) => Boolean(p.coverImage || p.gallery?.length));
        const targetPool =
          pool.length > 0
            ? pool
            : ALL_PROJECTS.filter((p) => Boolean(p.coverImage || p.gallery?.length));
        if (targetPool.length === 0) return null;
        const idx = targetPool.findIndex((p) => p.id === prev.projectId);
        const safeIdx = idx === -1 ? 0 : idx;
        const nextProject =
          targetPool[(safeIdx + dir + targetPool.length) % targetPool.length];
        return { projectId: nextProject.id, viewIdx: 0 };
      });
    },
    [activeFilter]
  );

  const activeLightboxProject = lightbox
    ? ALL_PROJECTS.find((p) => p.id === lightbox.projectId) ?? null
    : null;

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="scroll-mt-20 border-t border-[var(--border-subtle)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        {/* Unified Section Header & Filter Bar */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-[0.08em] text-[var(--accent)]">
              Selected Projects
            </p>
            <h2
              id="selected-work-heading"
              className="mt-2 font-[family-name:var(--font-manrope)] text-[clamp(1.9rem,3vw,2.5rem)] font-bold leading-[1.14] tracking-[-0.025em] text-[var(--text-primary)]"
            >
              Production platforms &amp; shipped systems
            </h2>
          </div>

          <p className="max-w-md text-sm leading-[1.65] text-[var(--text-secondary)]">
            Filter across all 10 live and private builds. The default view
            highlights three flagship applications followed by additional client
            and web platforms.
          </p>
        </div>

        {/* Unified Filter Bar (across ALL 10 projects) */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-5"
        >
          {CATEGORY_FILTERS.map((filter) => {
            const count =
              filter.id === "all"
                ? ALL_PROJECTS.length
                : ALL_PROJECTS.filter((p) => p.category === filter.id).length;
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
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

        {/* Flagship Showcases (TentSaaS, Edigitronix, Eduluiza) */}
        {flagships.length > 0 && (
          <div className="space-y-16 lg:space-y-20">
            {flagships.map((project, idx) => (
              <FlagshipShowcase
                key={project.id}
                project={project}
                priority={idx === 0}
                onOpenLightbox={openLightbox}
              />
            ))}
          </div>
        )}

        {/* Additional Projects (Wide Lead Row + Symmetrical 2x3 Grid) */}
        {additional.length > 0 && (
          <div
            id="additional-projects"
            className={
              flagships.length > 0
                ? "scroll-mt-20 mt-20 border-t border-[var(--border-subtle)] pt-16 lg:mt-24 lg:pt-20"
                : "scroll-mt-20 mt-12"
            }
          >
            <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  Additional Projects
                </p>
                <h3 className="mt-1.5 font-[family-name:var(--font-manrope)] text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                  Client websites &amp; healthcare portals
                </h3>
              </div>
              <p className="font-[family-name:var(--font-jetbrains)] text-xs text-[var(--text-muted)]">
                {additional.length}{" "}
                {additional.length === 1 ? "project" : "projects"}
              </p>
            </div>

            {leadProject && (
              <div className="mb-8">
                <AdditionalProjectCard
                  project={leadProject}
                  lead
                  onOpenLightbox={openLightbox}
                />
              </div>
            )}

            {gridProjects.length > 0 && (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {gridProjects.map((project) => (
                  <AdditionalProjectCard
                    key={project.id}
                    project={project}
                    onOpenLightbox={openLightbox}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Portaled Full-Resolution Lightbox Modal (z-[80]) */}
      <ProjectLightbox
        project={activeLightboxProject}
        viewIndex={lightbox?.viewIdx ?? 0}
        onChangeView={(idx) =>
          setLightbox((prev) => (prev ? { ...prev, viewIdx: idx } : null))
        }
        onStepProject={stepModalProject}
        onClose={closeLightbox}
      />
    </section>
  );
}
