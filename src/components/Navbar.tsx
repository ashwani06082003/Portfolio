"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { MagneticButton } from "@/components/MagneticButton";

export function Navbar() {
  const { scrollTo, subscribeScroll } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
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
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 py-3.5 ${
          scrolled
            ? "bg-[var(--bg-primary)]/92 backdrop-blur-md border-b border-[var(--border-subtle)]"
            : "bg-[var(--bg-primary)]/85 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Brand & Quiet Availability */}
          <div className="flex items-center gap-4">
            <a
              href="#top"
              onClick={(e) => handleNavClick(e, "#top")}
              className="font-[family-name:var(--font-instrument-serif)] text-2xl tracking-tight text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
              aria-label="Back to top"
            >
              {portfolioConfig.person.brandMark}
            </a>

            {portfolioConfig.person.availability.available && (
              <div className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap text-xs text-[var(--text-secondary)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                <span>{portfolioConfig.person.availability.label}</span>
              </div>
            )}
          </div>

          {/* Center/Right: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {portfolioConfig.navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`group relative py-1 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-[var(--accent)] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Unified Book a Call CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <MagneticButton
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[var(--on-accent)] hover:bg-[var(--accent-hover)]"
            >
              <span>Book a Call</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Hairline Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent overflow-hidden"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[var(--accent)] will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[var(--bg-primary)] px-6 pt-24 pb-10 lg:hidden"
        >
          <div className="flex flex-col gap-5">
            {portfolioConfig.person.availability.available && (
              <div className="inline-flex w-fit items-center gap-2 text-xs text-[var(--text-secondary)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                <span>{portfolioConfig.person.availability.label}</span>
              </div>
            )}

            <nav className="flex flex-col mt-2 border-t border-[var(--border-subtle)]">
              {portfolioConfig.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`flex items-baseline justify-between border-b border-[var(--border-subtle)] py-4 font-[family-name:var(--font-instrument-serif)] text-4xl transition-colors ${
                    activeHref === link.href
                      ? "text-[var(--accent)] italic"
                      : "text-[var(--text-primary)] hover:text-[var(--accent)]"
                  }`}
                >
                  <span>{link.label}</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-6 py-3.5 text-sm font-medium text-[var(--on-accent)] hover:bg-[var(--accent-hover)]"
            >
              <span>Book a 15-Min Build Call</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
              <span>{portfolioConfig.person.location}</span>
              <a
                href={`mailto:${portfolioConfig.person.email}`}
                className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[var(--accent)]"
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
