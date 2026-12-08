"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function StudioCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const finePointer = window.matchMedia(
      "(pointer: fine) and (hover: hover)"
    ).matches;
    if (!finePointer) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xDot = gsap.quickTo(dot, "x", { duration: 0.14, ease: "power3.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.14, ease: "power3.out" });
    const xRing = gsap.quickTo(ring, "x", {
      duration: 0.38,
      ease: "power3.out",
    });
    const yRing = gsap.quickTo(ring, "y", {
      duration: 0.38,
      ease: "power3.out",
    });

    let visible = false;

    const onMove = (e: MouseEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.25 });
      }
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = (e.target as HTMLElement | null)?.closest(
        "[data-cursor]"
      ) as HTMLElement | null;
      setLabel(target?.getAttribute("data-cursor") ?? "");
    };

    const onLeaveWindow = () => {
      visible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeaveWindow);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeaveWindow);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-[#c8ff00] opacity-0 mix-blend-difference hidden md:block"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[89] -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center rounded-full border opacity-0 transition-[width,height,background-color,border-color] duration-200 ${
          label
            ? "h-16 w-16 border-[#c8ff00] bg-[#c8ff00]/90 text-[#0a0a0b] shadow-lg"
            : "h-8 w-8 border-[rgba(244,242,236,0.35)] bg-transparent"
        }`}
      >
        {label && (
          <span className="font-[family-name:var(--font-jetbrains)] text-[9px] font-semibold uppercase tracking-widest">
            {label}
          </span>
        )}
      </div>
    </>
  );
}
