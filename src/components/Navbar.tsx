"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { MagneticButton } from "@/components/MagneticButton";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function Navbar() {
  const { scrollTo, subscribeScroll } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lastScrolled = false;
    let lastActive = "";

    const sectionIds = portfolioConfig.navLinks.map((l) => l.href.slice(1));

    const unsubscribe = subscribeScroll((progress, scrollY) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      const isScrolled = scrollY > 12;
      if (isScrolled !== lastScrolled) {
        lastScrolled = isScrolled;
        setScrolled(isScrolled);
      }

      // Determine active section cleanly without triggering redundant re-renders
      const probeY = scrollY + 140;
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = `#${id}`;
        }
      }

      if (current !== lastActive) {
        lastActive = current;
        setActiveHref(current);
      }
    });

    return unsubscribe;
  }, [subscribeScroll]);

  useEffect(() => {
    if (!navRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.15 }
      );
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileDrawerRef.current) return;
    if (mobileOpen && !prefersReducedMotion()) {
      const items = mobileDrawerRef.current.querySelectorAll(".mobile-nav-item");
      gsap.fromTo(
        items,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: "power3.out",
        }
      );
    }
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setMobileOpen(false);
      scrollTo(href);
    }
  };

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 py-3.5 ${
          scrolled
            ? "bg-[#0a0a0b]/92 backdrop-blur-md border-b border-[rgba(244,242,236,0.1)]"
            : "bg-[#0a0a0b]/60 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Brand & Availability */}
          <div className="flex items-center gap-4">
            <a
              href="#top"
              onClick={(e) => handleNavClick(e, "#top")}
              className="font-[family-name:var(--font-syne)] text-xl font-bold tracking-tight text-[#f4f2ec] hover:text-[#c8ff00] transition-colors"
              aria-label="Back to top"
            >
              {portfolioConfig.person.brandMark}
            </a>

            {portfolioConfig.person.availability.available && (
              <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[rgba(244,242,236,0.12)] bg-[#111113]/90 px-3 py-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c8ff00] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#c8ff00]" />
                </span>
                <span className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-wider text-[#a3a098]">
                  {portfolioConfig.person.availability.label}
                </span>
              </div>
            )}
          </div>

          {/* Center/Right: Desktop Navigation with Scroll-Synced Active Indicator */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {portfolioConfig.navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`group relative py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#f4f2ec]"
                      : "text-[#a3a098] hover:text-[#f4f2ec]"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-[#c8ff00] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Download CV + Mobile Trigger */}
          <div className="flex items-center gap-3">
            {portfolioConfig.person.cvUrl ? (
              <MagneticButton
                href={portfolioConfig.person.cvUrl}
                download
                className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[rgba(244,242,236,0.22)] bg-[#111113] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#f4f2ec] transition-colors hover:border-[#c8ff00] hover:bg-[#c8ff00] hover:text-[#0a0a0b]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download CV</span>
              </MagneticButton>
            ) : (
              <MagneticButton
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[rgba(244,242,236,0.22)] bg-[#111113] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#f4f2ec] transition-colors hover:border-[#c8ff00] hover:bg-[#c8ff00] hover:text-[#0a0a0b]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Request CV</span>
              </MagneticButton>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-[rgba(244,242,236,0.16)] bg-[#111113] text-[#f4f2ec] transition-colors hover:border-[#c8ff00]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Frame-Synced Hairline Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[rgba(244,242,236,0.06)] overflow-hidden"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[#c8ff00] will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      {mobileOpen && (
        <div
          ref={mobileDrawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0a0a0b]/98 backdrop-blur-lg px-6 pt-24 pb-10 md:hidden"
        >
          <div className="flex flex-col gap-5">
            {portfolioConfig.person.availability.available && (
              <div className="mobile-nav-item inline-flex w-fit items-center gap-2 rounded-full border border-[rgba(244,242,236,0.12)] bg-[#111113] px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#c8ff00]" />
                <span className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-wider text-[#a3a098]">
                  {portfolioConfig.person.availability.label}
                </span>
              </div>
            )}

            <nav className="flex flex-col gap-3 mt-4">
              {portfolioConfig.navLinks.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`mobile-nav-item flex items-baseline justify-between border-b border-[rgba(244,242,236,0.1)] py-3 font-[family-name:var(--font-syne)] text-3xl font-semibold hover:text-[#c8ff00] ${
                    activeHref === link.href
                      ? "text-[#c8ff00]"
                      : "text-[#f4f2ec]"
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-[family-name:var(--font-jetbrains)] text-xs text-[#6e6b64]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="mobile-nav-item flex flex-col gap-4">
            {portfolioConfig.person.cvUrl ? (
              <a
                href={portfolioConfig.person.cvUrl}
                download
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#c8ff00] px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#0a0a0b]"
              >
                <Download className="h-4 w-4" />
                <span>Download CV</span>
              </a>
            ) : (
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#c8ff00] px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#0a0a0b]"
              >
                <Download className="h-4 w-4" />
                <span>Request CV</span>
              </a>
            )}

            <div className="flex items-center justify-between text-xs text-[#a3a098]">
              <span>{portfolioConfig.person.location}</span>
              <a
                href={`mailto:${portfolioConfig.person.email}`}
                className="inline-flex items-center gap-1 hover:text-[#c8ff00]"
              >
                <span>{portfolioConfig.person.email}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
