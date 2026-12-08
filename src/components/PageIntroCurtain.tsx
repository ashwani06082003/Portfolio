"use client";

import React, { useEffect, useRef, useState } from "react";
import { portfolioConfig } from "@/data/portfolio";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function PageIntroCurtain() {
  const curtainRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const curtain = curtainRef.current;
    const counter = counterRef.current;
    if (!curtain) return;

    if (prefersReducedMotion()) {
      curtain.style.display = "none";
      return;
    }

    const progress = { value: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      });

      tl.to(progress, {
        value: 100,
        duration: 0.3,
        ease: "power2.out",
        onUpdate: () => {
          if (counter) {
            counter.textContent = String(Math.round(progress.value)).padStart(
              2,
              "0"
            );
          }
        },
      })
        .to(
          ".curtain-brand",
          {
            y: -16,
            opacity: 0,
            duration: 0.2,
            ease: "power3.in",
          },
          "+=0.03"
        )
        .to(curtain, {
          yPercent: -100,
          duration: 0.4,
          ease: "power4.inOut",
        });
    }, curtain);

    return () => ctx.revert();
  }, []);

  if (done) return null;

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0a0a0b] px-6 py-8 sm:px-12 sm:py-10 pointer-events-none motion-reduce:hidden"
    >
      <div className="curtain-brand flex items-center justify-between font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-widest text-[#6e6b64]">
        <span>{portfolioConfig.person.fullName}</span>
        <span>{portfolioConfig.person.location}</span>
      </div>

      <div className="curtain-brand flex items-end justify-between">
        <div>
          <span className="font-[family-name:var(--font-syne)] text-5xl sm:text-7xl font-bold tracking-tight text-[#f4f2ec]">
            {portfolioConfig.person.brandMark}
          </span>
          <p className="mt-2 font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-widest text-[#c8ff00]">
            {portfolioConfig.person.role}
          </p>
        </div>

        <span
          ref={counterRef}
          className="font-[family-name:var(--font-jetbrains)] text-4xl sm:text-6xl font-medium tabular-nums text-[#c8ff00]"
        >
          00
        </span>
      </div>
    </div>
  );
}
