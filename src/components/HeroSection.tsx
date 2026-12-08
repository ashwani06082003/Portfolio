"use client";

import React, { useEffect, useRef } from "react";
import { ArrowDownRight, MapPin } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { MagneticButton } from "@/components/MagneticButton";
import { HeroArchitectureVisual } from "@/components/HeroArchitectureVisual";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
        delay: 0.45,
      });

      tl.fromTo(
        ".hero-eyebrow",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65 }
      )
        .fromTo(
          ".hero-split-line",
          { yPercent: 115, rotateX: -10 },
          {
            yPercent: 0,
            rotateX: 0,
            duration: 0.9,
            stagger: 0.1,
          },
          "-=0.45"
        )
        .fromTo(
          ".hero-fade-up",
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
          },
          "-=0.55"
        )
        .fromTo(
          ".hero-visual",
          { y: 28, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            ease: "power3.out",
          },
          "-=0.65"
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[calc(100vh-4rem)] flex items-center pt-24 pb-14 lg:pt-28 lg:pb-16 overflow-hidden"
    >
      {/* Subtle radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[#c8ff00]/[0.04] blur-[140px]"
      />

      <div className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            {/* Eyebrow Metadata */}
            <div className="hero-eyebrow flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(244,242,236,0.14)] bg-[#111113] px-3 py-1 font-[family-name:var(--font-jetbrains)] uppercase tracking-wider text-[#f4f2ec]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c8ff00]" />
                {portfolioConfig.person.role}
              </span>
              <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-jetbrains)] text-[#a3a098]">
                <MapPin className="h-3.5 w-3.5 text-[#c8ff00]" />
                {portfolioConfig.person.location} —{" "}
                {portfolioConfig.person.timezone}
              </span>
            </div>

            {/* Expressive Split-Text Headline */}
            <h1 className="mt-6 font-[family-name:var(--font-syne)] text-[clamp(3.25rem,7vw,6.25rem)] font-bold leading-[0.96] tracking-[-0.035em] text-[#f4f2ec]">
              {portfolioConfig.person.headline.map((line, idx) => (
                <span key={idx} className="split-line-mask">
                  <span
                    className={`hero-split-line block ${
                      idx === portfolioConfig.person.headline.length - 1
                        ? "text-[#c8ff00]"
                        : ""
                    }`}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            {/* Introduction */}
            <p className="hero-fade-up mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#a3a098]">
              {portfolioConfig.person.tagline}
            </p>

            {/* CTA Buttons */}
            <div
              data-cursor="OPEN"
              className="hero-fade-up mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#work");
                }}
                className="group gap-2.5 rounded-full bg-[#c8ff00] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#0a0a0b] transition-colors hover:bg-[#d8ff4d]"
              >
                <span>View Selected Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#contact");
                }}
                className="gap-2 rounded-full border border-[rgba(244,242,236,0.2)] bg-[#111113] px-7 py-3.5 text-sm font-medium text-[#f4f2ec] transition-colors hover:border-[#f4f2ec]"
              >
                <span>Get in Touch</span>
              </MagneticButton>
            </div>

            {/* Verified Engineering Proof Strip */}
            <div className="hero-fade-up mt-10 grid grid-cols-3 gap-4 sm:gap-6 border-t border-[rgba(244,242,236,0.1)] pt-5 max-w-xl">
              <div>
                <p className="font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-bold text-[#f4f2ec]">
                  10+
                </p>
                <p className="mt-0.5 font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-wider text-[#6e6b64]">
                  Live Platforms
                </p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-bold text-[#c8ff00]">
                  ~60%
                </p>
                <p className="mt-0.5 font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-wider text-[#6e6b64]">
                  Faster SQL Queries
                </p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-bold text-[#f4f2ec]">
                  2
                </p>
                <p className="mt-0.5 font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-wider text-[#6e6b64]">
                  Published Papers
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive Visual Column */}
          <div className="hero-visual lg:col-span-5">
            <HeroArchitectureVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
