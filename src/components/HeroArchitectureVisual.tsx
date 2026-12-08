"use client";

import React, { useEffect, useRef, useState } from "react";
import { Cpu, Database, Globe, Server } from "lucide-react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const LAYERS = [
  {
    id: "client",
    code: "01",
    label: "FRONTEND UI",
    title: "Next.js, React, Tailwind & Bootstrap 5",
    detail: "Responsive UIs, Razor Views, jQuery/AJAX & GSAP Motion",
    icon: Globe,
    coords: "UI // 60FPS",
  },
  {
    id: "api",
    code: "02",
    label: "BACKEND ENGINE",
    title: ".NET Core (4.8–10), ASP.NET MVC & C#",
    detail: "C# Business Logic, Razor Pages, ADO.NET & Node.js",
    icon: Server,
    coords: ".NET // MVC",
  },
  {
    id: "data",
    code: "03",
    label: "SQL PERSISTENCE",
    title: "MSSQL, PostgreSQL & MySQL",
    detail: "Stored Procedures, Query Tuning (~60% Faster) & SSMS",
    icon: Database,
    coords: "SQL // ACID",
  },
  {
    id: "saas",
    code: "04",
    label: "SAAS & INTEGRATIONS",
    title: "Admin Panels, Razorpay & OAuth",
    detail: "Multi-Tenant Command Centers, OMS & Automated Cron Jobs",
    icon: Cpu,
    coords: "SAAS // PROD",
  },
] as const;

export function HeroArchitectureVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>("client");

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const rotateXTo = gsap.quickTo(el, "rotationX", {
      duration: 0.6,
      ease: "power3.out",
    });
    const rotateYTo = gsap.quickTo(el, "rotationY", {
      duration: 0.6,
      ease: "power3.out",
    });

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      rotateYTo(x * 7);
      rotateXTo(-y * 7);
    };

    const handleLeave = () => {
      rotateXTo(0);
      rotateYTo(0);
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  const activeLayer =
    LAYERS.find((layer) => layer.id === activeId) ?? LAYERS[0];

  return (
    <div style={{ perspective: "1000px" }} className="w-full">
      <div
        ref={containerRef}
        className="relative rounded-2xl border border-[rgba(244,242,236,0.14)] bg-[#111113]/95 p-5 sm:p-6 shadow-2xl will-change-transform"
      >
        <div className="flex items-center justify-between border-b border-[rgba(244,242,236,0.1)] pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#c8ff00]" />
            <span className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-widest text-[#a3a098]">
              SYSTEM ARCHITECTURE // INTERACTIVE
            </span>
          </div>
          <span className="font-[family-name:var(--font-jetbrains)] text-[11px] text-[#6e6b64]">
            FULL-STACK
          </span>
        </div>

        <div className="relative mt-5 flex flex-col gap-3">
          {LAYERS.map((layer, index) => {
            const Icon = layer.icon;
            const isActive = layer.id === activeId;
            return (
              <button
                key={layer.id}
                type="button"
                onMouseEnter={() => setActiveId(layer.id)}
                onFocus={() => setActiveId(layer.id)}
                onClick={() => setActiveId(layer.id)}
                className={`group relative flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all duration-300 ${
                  isActive
                    ? "border-[#c8ff00]/60 bg-[#161619]"
                    : "border-[rgba(244,242,236,0.08)] bg-[#0a0a0b]/60 hover:border-[rgba(244,242,236,0.2)]"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isActive
                        ? "border-[#c8ff00]/50 bg-[#c8ff00]/10 text-[#c8ff00]"
                        : "border-[rgba(244,242,236,0.1)] bg-[#111113] text-[#a3a098]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-[family-name:var(--font-jetbrains)] text-[10px] text-[#6e6b64]">
                        {layer.code}
                      </span>
                      <span className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-wider text-[#a3a098]">
                        {layer.label}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-semibold text-[#f4f2ec]">
                      {layer.title}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline font-[family-name:var(--font-jetbrains)] text-[10px] text-[#6e6b64]">
                    {layer.coords}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full transition-colors ${
                      isActive
                        ? "bg-[#c8ff00]"
                        : "bg-[rgba(244,242,236,0.16)]"
                    }`}
                  />
                </div>

                {index < LAYERS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-3 left-8 h-3 w-[1px] bg-[rgba(244,242,236,0.14)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between rounded-xl border border-[rgba(244,242,236,0.08)] bg-[#0a0a0b] px-4 py-3">
          <div>
            <span className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-widest text-[#c8ff00]">
              ACTIVE LAYER // {activeLayer.code}
            </span>
            <p className="mt-0.5 text-xs text-[#a3a098]">
              {activeLayer.detail}
            </p>
          </div>
          <span className="font-[family-name:var(--font-jetbrains)] text-[11px] text-[#6e6b64]">
            Hover / Tap
          </span>
        </div>
      </div>
    </div>
  );
}
