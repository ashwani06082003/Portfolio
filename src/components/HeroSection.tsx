"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { MagneticButton } from "@/components/MagneticButton";
import { HeroProductShowcase } from "@/components/HeroProductShowcase";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-reveal",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex items-center pt-28 pb-16 lg:pt-36 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <p className="hero-reveal text-sm text-[var(--text-secondary)]">
              <span className="font-medium text-[var(--text-primary)]">
                {portfolioConfig.person.fullName}
              </span>
              {" · "}
              {portfolioConfig.person.role}
              {" · "}
              {portfolioConfig.person.location}
            </p>

            <h1 className="hero-reveal mt-5 font-[family-name:var(--font-instrument-serif)] text-[clamp(2.7rem,5.2vw,4.5rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[var(--text-primary)]">
              {portfolioConfig.person.headline.map((line, idx) => (
                <span
                  key={idx}
                  className={`block ${
                    idx === portfolioConfig.person.headline.length - 1
                      ? "italic text-[var(--accent)]"
                      : ""
                  }`}
                >
                  {line}
                </span>
              ))}
            </h1>

            <p className="hero-reveal mt-6 max-w-lg text-base sm:text-[17px] leading-relaxed text-[var(--text-secondary)]">
              {portfolioConfig.person.tagline}
            </p>

            {/* Primary & Secondary CTAs (exact conversion actions preserved) */}
            <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                href="https://eduluiza.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group gap-2 rounded-md bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--on-accent)] hover:bg-[var(--accent-hover)]"
              >
                <span>Try Live CRM Demo</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#contact");
                }}
                className="gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>Book a 15-Min Build Call</span>
              </MagneticButton>
            </div>

            {/* Quiet Proof Strip */}
            <dl className="hero-reveal mt-10 grid grid-cols-3 gap-6 border-t border-[var(--border-subtle)] pt-6 max-w-md">
              <div>
                <dt className="text-xs text-[var(--text-muted)]">
                  Live platforms
                </dt>
                <dd className="mt-1 font-[family-name:var(--font-instrument-serif)] text-3xl text-[var(--text-primary)] tabular-nums">
                  10+
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--text-muted)]">
                  Faster SQL queries
                </dt>
                <dd className="mt-1 font-[family-name:var(--font-instrument-serif)] text-3xl text-[var(--accent)] tabular-nums">
                  ~60%
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--text-muted)]">
                  Published papers
                </dt>
                <dd className="mt-1 font-[family-name:var(--font-instrument-serif)] text-3xl text-[var(--text-primary)] tabular-nums">
                  2
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Real Shipped Product Showcase */}
          <div className="hero-reveal lg:col-span-6">
            <HeroProductShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
