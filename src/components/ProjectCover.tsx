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
      data-cursor="INSPECT"
      onClick={onExpand}
      className="flex h-full w-full flex-col overflow-hidden bg-[#151518] cursor-pointer"
    >
      {/* Sleek Studio Browser Chrome */}
      <div className="flex h-7 shrink-0 items-center justify-between border-b border-[rgba(244,242,236,0.08)] bg-[#18181c] px-3.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[rgba(244,242,236,0.2)]" />
          <span className="h-2 w-2 rounded-full bg-[rgba(244,242,236,0.2)]" />
          <span className="h-2 w-2 rounded-full bg-[rgba(244,242,236,0.2)]" />
        </div>

        <span className="font-[family-name:var(--font-jetbrains)] text-[10px] tracking-wide text-[#a3a098] truncate max-w-[60%]">
          {displayDomain}
        </span>

        <span className="font-[family-name:var(--font-jetbrains)] text-[9px] uppercase tracking-widest text-[#c8ff00]">
          {project.accentLabel}
        </span>
      </div>

      {/* Framed Viewport */}
      <div className="relative flex-1 overflow-hidden bg-[#0e0e11]">
        <Image
          src={src}
          alt={`${project.title} — ${project.subtitle}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0b]/50 via-transparent to-transparent"
        />

        {onExpand && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExpand();
            }}
            aria-label={`Preview ${project.title} screenshot`}
            className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(244,242,236,0.22)] bg-[#0a0a0b]/85 backdrop-blur-sm text-[#f4f2ec] transition-all hover:border-[#c8ff00] hover:text-[#c8ff00]"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
