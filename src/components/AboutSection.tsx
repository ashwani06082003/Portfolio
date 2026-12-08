"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Download } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-reveal",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 92%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".about-portrait-frame",
        { clipPath: "inset(10% 0% 10% 0%)", opacity: 0.5 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-portrait-frame",
            start: "top 92%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-[rgba(244,242,236,0.1)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left: Seamless Portrait Composition */}
          <div className="lg:col-span-5">
            <p className="about-reveal font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-widest text-[#c8ff00]">
              02 // ABOUT ME
            </p>

            <div className="about-portrait-frame relative mt-6 aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#0a0a0b]">
              {portfolioConfig.person.portraitImage ? (
                <>
                  <Image
                    src={portfolioConfig.person.portraitImage}
                    alt={portfolioConfig.person.fullName}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                  {/* Soft vignette to blend pure black portrait seamlessly into #0a0a0b */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 42%, transparent 52%, #0a0a0b 100%), linear-gradient(to top, #0a0a0b 0%, transparent 28%)",
                    }}
                  />
                  <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-[rgba(244,242,236,0.1)] bg-[#0a0a0b]/80 backdrop-blur-sm px-4 py-2.5 font-[family-name:var(--font-jetbrains)] text-[11px] text-[#a3a098]">
                    <span className="text-[#f4f2ec]">
                      {portfolioConfig.person.fullName}
                    </span>
                    <span className="text-[#c8ff00]">
                      {portfolioConfig.person.location}
                    </span>
                  </div>
                </>
              ) : (
                <div className="relative flex h-full w-full flex-col justify-between rounded-2xl border border-[rgba(244,242,236,0.12)] bg-[#111113] p-7">
                  <span className="font-[family-name:var(--font-syne)] text-3xl font-bold text-[#c8ff00]">
                    {portfolioConfig.person.brandMark}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right: Editorial Narrative & Philosophy */}
          <div className="lg:col-span-7 lg:pt-8">
            <h2 className="about-reveal font-[family-name:var(--font-syne)] text-3xl sm:text-5xl font-bold leading-[1.08] tracking-tight text-[#f4f2ec]">
              Building cohesive systems from interface to infrastructure.
            </h2>

            <p className="about-reveal mt-7 text-base sm:text-lg leading-relaxed text-[#f4f2ec]/90">
              {portfolioConfig.person.aboutIntro}
            </p>

            <p className="about-reveal mt-5 text-base leading-relaxed text-[#a3a098]">
              {portfolioConfig.person.aboutPhilosophy}
            </p>

            {/* Professional Interests */}
            <div className="about-reveal mt-10 border-t border-[rgba(244,242,236,0.1)] pt-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-widest text-[#6e6b64]">
                  Core Focus &amp; Interests
                </h3>
                {portfolioConfig.person.cvUrl && (
                  <a
                    href={portfolioConfig.person.cvUrl}
                    download
                    className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(244,242,236,0.14)] bg-[#111113] px-3 py-1 font-[family-name:var(--font-jetbrains)] text-[11px] text-[#a3a098] transition-colors hover:border-[#c8ff00] hover:text-[#c8ff00]"
                  >
                    <Download className="h-3 w-3" />
                    <span>Resume PDF</span>
                  </a>
                )}
              </div>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {portfolioConfig.person.aboutInterests.map((interest, idx) => (
                  <li
                    key={interest}
                    className="flex items-center gap-3 rounded-xl border border-[rgba(244,242,236,0.08)] bg-[#111113] px-4 py-3 text-sm text-[#f4f2ec]"
                  >
                    <span className="font-[family-name:var(--font-jetbrains)] text-xs text-[#c8ff00]">
                      0{idx + 1}
                    </span>
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
