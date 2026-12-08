"use client";

import React, { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

interface FilmstripWaveBackdropProps {
  pointer: {
    x: number;
    y: number;
    active: boolean;
  };
}

const CODE_TOKENS = [
  "GET /api/v1/orders",
  "EXEC sp_SyncInventory",
  "ADO.NET // Transaction",
  "Next.js -> AppRouter",
  "AUTH // OAuth2 + JWT",
  "SELECT * FROM Tenants",
  "Razorpay.Webhook()",
];

const DFD_NODES = [
  { rx: 0.1, ry: 0.28, label: "01 CLIENT UI" },
  { rx: 0.3, ry: 0.68, label: "02 API GATEWAY" },
  { rx: 0.52, ry: 0.24, label: "03 .NET ENGINE" },
  { rx: 0.72, ry: 0.66, label: "04 SQL SERVER" },
  { rx: 0.9, ry: 0.32, label: "05 ADMIN OMS" },
];

export function FilmstripWaveBackdrop({ pointer }: FilmstripWaveBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef(pointer);

  useEffect(() => {
    pointerRef.current = pointer;
  }, [pointer]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let rafId = 0;
    let isVisible = true;
    let time = 0;
    let smoothHover = 0;
    let smoothX = 0.5;
    let smoothY = 0.5;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    window.addEventListener("resize", resize);

    const drawFrame = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;

      const p = pointerRef.current;
      const targetHover = p.active ? 1 : 0;
      smoothHover += (targetHover - smoothHover) * 0.08;
      if (p.active) {
        smoothX += (p.x - smoothX) * 0.1;
        smoothY += (p.y - smoothY) * 0.1;
      }

      ctx.clearRect(0, 0, w, h);

      // 1. Subtle radial hover glow beneath cursor
      if (smoothHover > 0.01) {
        const gx = smoothX * w;
        const gy = smoothY * h;
        const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, 240);
        grad.addColorStop(0, `rgba(200, 255, 0, ${0.12 * smoothHover})`);
        grad.addColorStop(1, "rgba(200, 255, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // 2. Flowing Code-Waves (3 sinusoidal streams that ripple on hover)
      const waveConfigs = [
        { amp: 16, freq: 0.0085, speed: 1.0, yRatio: 0.34, alpha: 0.22 },
        { amp: 22, freq: 0.0065, speed: -0.75, yRatio: 0.52, alpha: 0.32 },
        { amp: 14, freq: 0.0105, speed: 1.3, yRatio: 0.72, alpha: 0.18 },
      ];

      waveConfigs.forEach((cfg, waveIdx) => {
        ctx.beginPath();
        const baseY = h * cfg.yRatio;
        const hoverBoost = 1 + smoothHover * 0.65;

        for (let x = 0; x <= w; x += 8) {
          const distFromCursor = Math.abs(x / w - smoothX);
          const cursorRipple =
            smoothHover *
            Math.exp(-distFromCursor * 6) *
            Math.sin(x * 0.035 - time * 3.5) *
            14;

          const y =
            baseY +
            Math.sin(x * cfg.freq + time * cfg.speed + waveIdx * 1.4) *
              cfg.amp *
              hoverBoost +
            cursorRipple;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle =
          waveIdx === 1
            ? `rgba(200, 255, 0, ${cfg.alpha + smoothHover * 0.18})`
            : `rgba(244, 242, 236, ${cfg.alpha * 0.45 + smoothHover * 0.08})`;
        ctx.lineWidth = waveIdx === 1 ? 1.4 : 1;
        ctx.stroke();

        // Floating code-stream tokens riding the middle & outer waves
        const token = CODE_TOKENS[(waveIdx * 2 + 1) % CODE_TOKENS.length];
        const tx = (((time * 38 * (waveIdx % 2 === 0 ? 1 : 0.7) + waveIdx * 280) % (w + 220)) - 110);
        const ty =
          baseY +
          Math.sin(tx * cfg.freq + time * cfg.speed + waveIdx * 1.4) *
            cfg.amp *
            hoverBoost -
          8;

        ctx.font = "500 10px monospace";
        ctx.fillStyle =
          waveIdx === 1
            ? `rgba(200, 255, 0, ${0.42 + smoothHover * 0.35})`
            : `rgba(163, 160, 152, ${0.32 + smoothHover * 0.25})`;
        ctx.fillText(token, tx, ty);
      });

      // 3. DFD (Data Flow Diagram) Connected Nodes & Animated Data Packets
      const pts = DFD_NODES.map((n) => ({
        x: n.rx * w,
        y: n.ry * h,
        label: n.label,
      }));

      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const cx = (a.x + b.x) / 2;
        const cy = (a.y + b.y) / 2 + (i % 2 === 0 ? -24 : 24);

        ctx.beginPath();
        ctx.setLineDash([4, 5]);
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(cx, cy, b.x, b.y);
        ctx.strokeStyle = `rgba(244, 242, 236, ${0.12 + smoothHover * 0.18})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.setLineDash([]);

        // Animated packet travelling along the quadratic curve
        const t = (time * (0.28 + smoothHover * 0.18) + i * 0.23) % 1;
        const inv = 1 - t;
        const px = inv * inv * a.x + 2 * inv * t * cx + t * t * b.x;
        const py = inv * inv * a.y + 2 * inv * t * cy + t * t * b.y;

        ctx.beginPath();
        ctx.arc(px, py, 2.5 + smoothHover * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = "#c8ff00";
        ctx.fill();
      }

      // Draw DFD Nodes
      pts.forEach((pt) => {
        const dx = pt.x / w - smoothX;
        const dy = pt.y / h - smoothY;
        const proximity =
          smoothHover * Math.max(0, 1 - Math.hypot(dx, dy) * 2.8);

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4 + proximity * 3, 0, Math.PI * 2);
        ctx.fillStyle =
          proximity > 0.2
            ? "rgba(200, 255, 0, 0.9)"
            : "rgba(244, 242, 236, 0.25)";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 10 + proximity * 6, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(200, 255, 0, ${0.15 + proximity * 0.55})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.font = "600 9px monospace";
        ctx.fillStyle =
          proximity > 0.2
            ? "rgba(200, 255, 0, 0.95)"
            : "rgba(163, 160, 152, 0.45)";
        ctx.fillText(pt.label, pt.x - 28, pt.y - 14);
      });
    };

    const tick = () => {
      if (isVisible) {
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
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
