"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { ActionButton } from "@/components/ActionButton";
import { ThemeToggle } from "@/components/ThemeToggle";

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
            ? "bg-[var(--bg-primary)]/95 backdrop-blur-md border-b border-[var(--border-subtle)]"
            : "bg-[var(--bg-primary)]/90 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Left: Clean Wordmark */}
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, "#top")}
            className="font-[family-name:var(--font-manrope)] text-lg font-bold tracking-[-0.025em] text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
            aria-label="Back to top"
          >
            {portfolioConfig.person.fullName}
          </a>

          {/* Center/Right: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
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

          {/* Right: Theme Toggle + Resume CTA (Resume hidden below 640px) + Mobile Trigger */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <ThemeToggle />

            <ActionButton
              href={portfolioConfig.person.cvUrl}
              download
              className="hidden sm:inline-flex gap-1.5 whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </ActionButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Hairline Scroll Progress Indicator */}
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

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[var(--bg-primary)] px-6 pt-24 pb-10 lg:hidden"
        >
          <div className="flex flex-col gap-4">
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              {portfolioConfig.person.location}
            </p>

            <nav className="flex flex-col border-t border-[var(--border-subtle)]">
              {portfolioConfig.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`flex items-center justify-between border-b border-[var(--border-subtle)] py-4 font-[family-name:var(--font-manrope)] text-2xl font-semibold transition-colors ${
                    activeHref === link.href
                      ? "text-[var(--accent)]"
                      : "text-[var(--text-primary)] hover:text-[var(--accent)]"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-50" />
                </a>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={portfolioConfig.person.cvUrl}
              download
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-5 py-3.5 text-sm font-medium text-[var(--on-accent)] hover:bg-[var(--accent-hover)]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume (PDF)</span>
            </a>

            <a
              href={`mailto:${portfolioConfig.person.email}`}
              className="inline-flex w-full items-center justify-center gap-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--accent)]"
            >
              <span>{portfolioConfig.person.email}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
