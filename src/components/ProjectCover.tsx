import React from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { ProjectItem } from "@/data/portfolio";

export function ProjectCover({
  project,
  activeImage,
  onExpand,
}: {
  project: ProjectItem;
  activeImage?: string;
  onExpand?: () => void;
}) {
  const src = activeImage || project.coverImage;
  const displayDomain = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `${project.id}.app`;

  return (
    <div
      onClick={onExpand}
      className="flex h-full w-full flex-col overflow-hidden bg-[var(--bg-elevated)] cursor-pointer"
    >
      {/* Clean Light Browser Chrome */}
      <div className="flex h-8 shrink-0 items-center justify-between border-b border-[var(--border-subtle)] bg-[#f2efe8] px-3.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#d6d0c4]" />
          <span className="h-2 w-2 rounded-full bg-[#d6d0c4]" />
          <span className="h-2 w-2 rounded-full bg-[#d6d0c4]" />
        </div>

        <span className="font-[family-name:var(--font-jetbrains)] text-[10px] tracking-wide text-[var(--text-secondary)] truncate max-w-[60%]">
          {displayDomain}
        </span>

        <span className="text-[10px] font-medium uppercase tracking-wider text-[var(--accent)]">
          {project.accentLabel}
        </span>
      </div>

      {/* Framed Viewport */}
      <div className="relative flex-1 overflow-hidden bg-[var(--bg-surface)]">
        <Image
          src={src}
          alt={`${project.title} — ${project.subtitle}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />

        {onExpand && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExpand();
            }}
            aria-label={`Preview ${project.title} screenshot`}
            className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)]/92 backdrop-blur-sm text-[var(--text-primary)] shadow-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
