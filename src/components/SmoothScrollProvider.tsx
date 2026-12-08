"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

type ScrollListener = (progress: number, scrollY: number) => void;

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement) => void;
  subscribeScroll: (listener: ScrollListener) => () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  subscribeScroll: () => () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

/**
 * Ensures any section at or above the current scroll position (or matching target)
 * never stays trapped at opacity: 0 when jumping via navbar anchors.
 */
function revealVisibleSections(targetSelector?: string) {
  ScrollTrigger.refresh();
  const triggers = ScrollTrigger.getAll();
  const viewportBottom = window.scrollY + window.innerHeight * 0.96;

  triggers.forEach((st) => {
    const triggerEl = st.trigger as HTMLElement | undefined;
    if (!triggerEl) return;
    const rectTop = triggerEl.getBoundingClientRect().top + window.scrollY;
    const matchesTarget =
      targetSelector &&
      typeof targetSelector === "string" &&
      targetSelector.startsWith("#") &&
      triggerEl.closest(targetSelector);

    if (rectTop <= viewportBottom || matchesTarget) {
      st.animation?.progress(1);
    }
  });
}

function getNativeProgress(): { progress: number; scrollY: number } {
  const scrollY = window.scrollY;
  const maxScroll =
    document.documentElement.scrollHeight - window.innerHeight;
  const progress =
    maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
  return { progress, scrollY };
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const listenersRef = useRef<Set<ScrollListener>>(new Set());

  const notifyListeners = useCallback((progress: number, scrollY: number) => {
    listenersRef.current.forEach((cb) => cb(progress, scrollY));
  }, []);

  const subscribeScroll = useCallback((listener: ScrollListener) => {
    listenersRef.current.add(listener);
    const { progress, scrollY } = getNativeProgress();
    listener(progress, scrollY);
    return () => {
      listenersRef.current.delete(listener);
    };
  }, []);

  useEffect(() => {
    let resizeRaf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        if (lenisRef.current) {
          lenisRef.current.resize();
          const p = Math.min(1, Math.max(0, lenisRef.current.progress || 0));
          notifyListeners(p, lenisRef.current.scroll);
        } else {
          const { progress, scrollY } = getNativeProgress();
          notifyListeners(progress, scrollY);
        }
      });
    });

    ro.observe(document.body);

    if (prefersReducedMotion()) {
      const onNativeScroll = () => {
        const { progress, scrollY } = getNativeProgress();
        notifyListeners(progress, scrollY);
      };
      window.addEventListener("scroll", onNativeScroll, { passive: true });
      return () => {
        cancelAnimationFrame(resizeRaf);
        ro.disconnect();
        window.removeEventListener("scroll", onNativeScroll);
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      autoResize: true,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", ({ scroll, limit }) => {
      ScrollTrigger.update();
      const progress =
        limit > 0 ? Math.min(1, Math.max(0, scroll / limit)) : 0;
      notifyListeners(progress, scroll);
    });

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      cancelAnimationFrame(resizeRaf);
      ro.disconnect();
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [notifyListeners]);

  const scrollTo = useCallback((target: string | number | HTMLElement) => {
    const selector = typeof target === "string" ? target : undefined;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: -72,
        duration: 1.05,
        onComplete: () => revealVisibleSections(selector),
      });
      setTimeout(() => revealVisibleSections(selector), 350);
      return;
    }

    if (typeof target === "string") {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: "auto" });
    } else if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "auto" });
    } else {
      target.scrollIntoView({ behavior: "auto" });
    }
    requestAnimationFrame(() => revealVisibleSections(selector));
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, subscribeScroll }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
