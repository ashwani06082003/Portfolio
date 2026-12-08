"use client";

import React, { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const MARQUEE_ITEMS = [
  ".NET CORE (4.8–10)",
  "ASP.NET MVC",
  "NEXT.JS 16",
  "REACT & TYPESCRIPT",
  "MSSQL & POSTGRESQL",
  "SAAS COMMAND CENTERS",
  "RAZORPAY & OAUTH",
  "GSAP & LENIS",
];

export function KineticMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        xPercent: -50,
        repeat: -1,
        duration: 28,
        ease: "none",
      });

      gsap.to(tween, {
        timeScale: 1,
        scrollTrigger: {
          trigger: track,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const vel = Math.min(2.6, Math.max(0.8, 1 + Math.abs(self.getVelocity()) / 900));
            gsap.to(tween, {
              timeScale: vel,
              duration: 0.3,
              overwrite: true,
              onComplete: () => {
                gsap.to(tween, { timeScale: 1, duration: 0.8 });
              },
            });
          },
        },
      });
    }, track);

    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-[rgba(244,242,236,0.1)] bg-[#0d0d0f] py-4 select-none"
    >
      <div ref={trackRef} className="flex w-max items-center gap-8">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-[family-name:var(--font-syne)] text-sm sm:text-base font-semibold uppercase tracking-[0.14em] text-[#a3a098]">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#c8ff00]" />
          </div>
        ))}
      </div>
    </div>
  );
}
