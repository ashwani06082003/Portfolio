"use client";

import React, { useEffect, useRef } from "react";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { prefersReducedMotion } from "@/lib/gsap";

interface ParticleNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  label?: string;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

const DFD_LABELS = ["CLIENT", "API", "MVC", "MSSQL", "SAAS", "AUTH"];
const CODE_SYMBOLS = ["</>", "{ }", "=>", "::", "SQL", ".NET", "API", "0x1"];

export function InteractiveTechBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { subscribeScroll } = useSmoothScroll();
  const scrollYRef = useRef(0);

  useEffect(() => {
    return subscribeScroll((_progress, scrollY) => {
      scrollYRef.current = scrollY;
    });
  }, [subscribeScroll]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let time = 0;

    const pointer = {
      x: width * 0.5,
      y: height * 0.45,
      active: false,
      lastRippleAt: 0,
    };

    const ripples: Ripple[] = [];
    let nodes: ParticleNode[] = [];

    const initNodes = (w: number, h: number) => {
      const count = w < 768 ? 16 : 34;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: ((i * 193) % Math.max(1, w)) + (i % 3) * 24,
        y: ((i * 137) % Math.max(1, h)) + (i % 5) * 18,
        vx: ((i % 2 === 0 ? 1 : -1) * (0.16 + (i % 4) * 0.05)),
        vy: ((i % 3 === 0 ? 1 : -1) * (0.14 + (i % 3) * 0.05)),
        radius: i < DFD_LABELS.length ? 2.4 : 1.5,
        label: i < DFD_LABELS.length ? DFD_LABELS[i] : undefined,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes(width, height);
    };

    resize();

    const onMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      const now = performance.now();
      if (now - pointer.lastRippleAt > 260) {
        pointer.lastRippleAt = now;
        if (ripples.length < 5) {
          ripples.push({ x: e.clientX, y: e.clientY, radius: 8, alpha: 0.2 });
        }
      }
    };

    const onMouseLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reduced) return;
      if (ripples.length < 7) {
        ripples.push({ x: e.clientX, y: e.clientY, radius: 10, alpha: 0.34 });
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const gridPitch = 72;
      const parallaxY = (scrollYRef.current * 0.14) % gridPitch;

      // 1. Animated Architectural Grid & Cursor-Illuminated Intersections
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(244, 242, 236, 0.026)";
      ctx.beginPath();
      for (let x = 0; x <= width; x += gridPitch) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = -parallaxY; y <= height; y += gridPitch) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Glowing grid intersections near cursor + subtle ambient pulse
      for (let x = 0; x <= width; x += gridPitch) {
        for (let y = -parallaxY; y <= height; y += gridPitch) {
          const dist = pointer.active
            ? Math.hypot(x - pointer.x, y - pointer.y)
            : 9999;
          if (dist < 210) {
            const strength = 1 - dist / 210;
            ctx.strokeStyle = `rgba(200, 255, 0, ${0.42 * strength})`;
            ctx.beginPath();
            ctx.moveTo(x - 4, y);
            ctx.lineTo(x + 4, y);
            ctx.moveTo(x, y - 4);
            ctx.lineTo(x, y + 4);
            ctx.stroke();
          }
        }
      }

      // 2. Subtle Flowing Code-Symbol Wave
      const waveBaseY = height * 0.78;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 12) {
        const distCursor = pointer.active
          ? Math.abs(x - pointer.x)
          : 9999;
        const bend =
          pointer.active && distCursor < 220
            ? (1 - distCursor / 220) *
              Math.sin(x * 0.03 - time * 2.4) *
              14
            : 0;
        const y =
          waveBaseY + Math.sin(x * 0.0055 + time * 0.7) * 18 + bend;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = pointer.active
        ? "rgba(200, 255, 0, 0.11)"
        : "rgba(244, 242, 236, 0.045)";
      ctx.stroke();

      ctx.font = "500 10px monospace";
      CODE_SYMBOLS.forEach((sym, idx) => {
        const sx =
          ((time * 22 + idx * (width / CODE_SYMBOLS.length)) % (width + 120)) -
          60;
        const distCursor = pointer.active
          ? Math.hypot(sx - pointer.x, waveBaseY - pointer.y)
          : 9999;
        const boost = distCursor < 220 ? (1 - distCursor / 220) * 0.25 : 0;
        const sy =
          waveBaseY + Math.sin(sx * 0.0055 + time * 0.7) * 18 - 8;
        ctx.fillStyle =
          boost > 0.04
            ? `rgba(200, 255, 0, ${0.14 + boost})`
            : "rgba(163, 160, 152, 0.09)";
        ctx.fillText(sym, sx, sy);
      });

      // 3. Interactive Particle & DFD Node Network
      if (!reduced) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 16 || n.x > width - 16) n.vx *= -1;
          if (n.y < 16 || n.y > height - 16) n.vy *= -1;

          // Subtle cursor magnetic pull
          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 28 && dist < 190) {
              n.x += (dx / dist) * 0.25;
              n.y += (dy / dist) * 0.25;
            }
          }
        }
      }

      // Connect nearby DFD / particle nodes + animate data packets
      const linkDist = width < 768 ? 120 : 165;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDist) {
            const midX = (a.x + b.x) * 0.5;
            const midY = (a.y + b.y) * 0.5;
            const cursorDist = pointer.active
              ? Math.hypot(midX - pointer.x, midY - pointer.y)
              : 9999;
            const cursorGlow =
              cursorDist < 200 ? (1 - cursorDist / 200) * 0.24 : 0;
            const baseAlpha = (1 - d / linkDist) * 0.075;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              cursorGlow > 0.03
                ? `rgba(200, 255, 0, ${baseAlpha + cursorGlow})`
                : `rgba(244, 242, 236, ${baseAlpha})`;
            ctx.stroke();

            // Traveling data packet on labeled DFD links
            if (!reduced && (a.label || b.label) && (i + j) % 2 === 0) {
              const t = (time * 0.35 + i * 0.19) % 1;
              const px = a.x + (b.x - a.x) * t;
              const py = a.y + (b.y - a.y) * t;
              ctx.beginPath();
              ctx.arc(px, py, 1.5, 0, Math.PI * 2);
              ctx.fillStyle = "rgba(200, 255, 0, 0.55)";
              ctx.fill();
            }
          }
        }

        // Connect cursor directly to nearest nodes
        if (pointer.active) {
          const dCursor = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (dCursor < 185) {
            const alpha = (1 - dCursor / 185) * 0.24;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(200, 255, 0, ${alpha})`;
            ctx.stroke();
          }
        }

        // Draw node dot & optional DFD label
        const dNode = pointer.active
          ? Math.hypot(a.x - pointer.x, a.y - pointer.y)
          : 9999;
        const nearCursor = dNode < 190 ? 1 - dNode / 190 : 0;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius + nearCursor * 1.4, 0, Math.PI * 2);
        ctx.fillStyle =
          nearCursor > 0.15
            ? `rgba(200, 255, 0, ${0.4 + nearCursor * 0.55})`
            : a.label
            ? "rgba(200, 255, 0, 0.28)"
            : "rgba(244, 242, 236, 0.16)";
        ctx.fill();

        if (a.label) {
          ctx.font = "500 9px monospace";
          ctx.fillStyle =
            nearCursor > 0.15
              ? `rgba(200, 255, 0, ${0.45 + nearCursor * 0.45})`
              : "rgba(163, 160, 152, 0.18)";
          ctx.fillText(a.label, a.x + 7, a.y + 3);
        }
      }

      // 4. Cursor Ripple Rings
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 2.2;
        r.alpha *= 0.94;
        if (r.alpha < 0.01) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(200, 255, 0, ${r.alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const tick = () => {
      if (!document.hidden) {
        time += 0.016;
        drawFrame();
      }
      if (!reduced) {
        rafId = requestAnimationFrame(tick);
      }
    };

    drawFrame();
    if (!reduced) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
