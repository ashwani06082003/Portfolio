"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const SHOWCASE_ITEMS = [
  {
    id: "eduluiza",
    label: "Eduluiza CRM",
    domain: "eduluiza.com",
    caption: "Live academy frontend paired with a custom role-based CMS & demo booking CRM.",
    stack: "ASP.NET Core · SQL Server",
    image: "/images/projects/eduluiza.png",
    liveUrl: "https://eduluiza.com/",
  },
  {
    id: "edigitronix",
    label: "Edigitronix OMS",
    domain: "edigitronix.com",
    caption: "Production electronics storefront with Razorpay checkout and live inventory ledger.",
    stack: "ASP.NET MVC · ADO.NET",
    image: "/images/projects/edigitronix.png",
    liveUrl: "https://edigitronix.com/",
  },
  {
    id: "tentsaas",
    label: "TentSaaS",
    domain: "tentsaas.app",
    caption: "Multi-tenant rental dashboard handling dispatch, returns, and multi-event bookings.",
    stack: "Next.js · PostgreSQL",
    image: "/images/projects/tentsaas-superadmin.jpg",
    liveUrl: null,
  },
] as const;

export function HeroProductShowcase() {
  const [activeId, setActiveId] = useState<(typeof SHOWCASE_ITEMS)[number]["id"]>("eduluiza");
  const active = SHOWCASE_ITEMS.find((item) => item.id === activeId) ?? SHOWCASE_ITEMS[0];

  return (
    <div className="flex flex-col gap-3">
      {/* Subtle Top Tabs */}
      <div
        role="tablist"
        aria-label="Featured live work previews"
        className="flex items-center gap-5 border-b border-[var(--border-subtle)]"
      >
        {SHOWCASE_ITEMS.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(item.id)}
              className={`relative pb-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? "text-[var(--text-primary)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {item.label}
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[var(--accent)]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Real Screenshot Browser Frame */}
      <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-[0_12px_40px_-20px_rgba(17,17,17,0.18)]">
        <div className="flex h-9 items-center justify-between border-b border-[var(--border-subtle)] bg-[#f2efe8] px-3.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#d6d0c4]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#d6d0c4]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#d6d0c4]" />
          </div>
          <span className="font-[family-name:var(--font-jetbrains)] text-[11px] text-[var(--text-secondary)]">
            {active.domain}
          </span>
          <span className="text-[11px] text-[var(--text-muted)] hidden sm:inline">
            {active.stack}
          </span>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-surface)]">
          <Image
            src={active.image}
            alt={`${active.label} — live product screenshot`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 46vw"
            className="object-cover object-top"
          />
        </div>
      </div>

      {/* Quiet Caption Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[var(--text-secondary)]">
        <p className="max-w-md leading-relaxed">{active.caption}</p>
        {active.liveUrl ? (
          <a
            href={active.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
          >
            <span>Open live</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : (
          <span className="font-[family-name:var(--font-jetbrains)] text-[11px] text-[var(--text-muted)]">
            Private portal
          </span>
        )}
      </div>
    </div>
  );
}
