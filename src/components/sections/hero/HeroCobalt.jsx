import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, LayoutDashboard, MessageSquare } from "lucide-react";
import { COBALT_PORTAL_PREVIEW, COBALT_STUDIO_COPY } from "./heroData";

export default function HeroCobalt() {
  const [activeFocus, setActiveFocus] = useState("portal");

  return (
    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
      {/* Left 6 Columns: Outcome Headline, Crisp Description & Keycap Actions */}
      <div className="space-y-6 lg:col-span-6">
        <h1 className="font-display text-[clamp(2.35rem,1.6rem+2.75vw,4.25rem)] font-semibold leading-[1.04] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
          {COBALT_STUDIO_COPY.headline}
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-[var(--color-ink-2)] sm:text-lg">
          {COBALT_STUDIO_COPY.lead}
        </p>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
          <Link href="/contact" className="key key--primary">
            <span>{COBALT_STUDIO_COPY.primaryCta}</span>
            <ArrowRight className="size-4" />
          </Link>
          <Link href="/work" className="key">
            <span>{COBALT_STUDIO_COPY.secondaryCta}</span>
          </Link>
        </div>
      </div>

      {/* Right 6 Columns: Layered Cobalt Outcome Mockups (Tablet Portal + Phone WhatsApp + 2 Outcome Callouts) */}
      <div className="lg:col-span-6">
        <div className="relative mx-auto max-w-[580px] pt-4 pb-6 lg:pt-8 lg:pb-12">
          {/* Top-Right Outcome Callout Card */}
          <button
            type="button"
            onClick={() => setActiveFocus("portal")}
            className={`cut relative z-20 mb-4 w-full text-left p-3.5 transition-transform duration-200 lg:absolute lg:right-0 lg:top-0 lg:mb-0 lg:w-64 ${
              activeFocus === "portal"
                ? "border-[var(--color-accent)] ring-2 ring-[var(--color-accent)]/25"
                : "hover:-translate-y-0.5"
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-display text-xs font-semibold text-[var(--color-ink)]">
                Operations Workspace
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-input)] bg-[var(--color-accent-wash)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-accent)]">
                <span className="size-1.5 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
                Live
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 text-xs text-[var(--color-ink-2)]">
              <span>Client Portal &amp; Order Tracking</span>
              <span className="font-mono font-semibold text-[var(--color-accent)] tabular">18d</span>
            </div>
          </button>

          {/* Back Layer: Angled Graphite Operations Portal Tablet */}
          <div
            onClick={() => setActiveFocus("portal")}
            className={`cut relative z-10 overflow-hidden bg-[var(--color-graphite)] text-[var(--color-graphite-ink)] border border-[var(--color-rule-2)] transition-transform duration-300 lg:ml-12 lg:rotate-[-1.5deg] cursor-pointer ${
              activeFocus === "portal" ? "ring-2 ring-[var(--color-accent-2)]/40" : ""
            }`}
          >
            {/* Tablet Chrome Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 bg-[var(--color-graphite-2)]">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--color-graphite-ink)]">
                <LayoutDashboard className="size-3.5 text-[var(--color-accent-2)]" />
                <span>{COBALT_PORTAL_PREVIEW.title}</span>
              </div>
              <span className="font-mono text-[11px] text-[var(--color-accent-2)] tabular">
                portal.egostix
              </span>
            </div>

            {/* Tablet Dashboard Body */}
            <div className="p-4 sm:p-5 space-y-4">
              {/* Mini Metrics Row */}
              <div className="grid grid-cols-3 gap-2.5">
                {COBALT_PORTAL_PREVIEW.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[var(--radius-input)] bg-[var(--color-graphite-2)] border border-white/10 p-2.5"
                  >
                    <div className="text-[10px] text-[var(--color-graphite-muted)]">
                      {stat.label}
                    </div>
                    <div className="font-display text-sm font-semibold text-[var(--color-graphite-ink)] tabular mt-0.5">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Activity Bar Chart */}
              <div className="rounded-[var(--radius-input)] bg-[var(--color-graphite-2)] border border-white/10 p-3 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[var(--color-graphite-muted)]">Weekly Bookings &amp; Orders</span>
                  <span className="font-mono font-medium text-[var(--color-accent-2)]">+38%</span>
                </div>
                <div className="flex items-end gap-2 h-16 pt-1">
                  {COBALT_PORTAL_PREVIEW.bars.map((height, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-t-sm bg-[var(--color-accent)] transition-all"
                      style={{ height: `${height}%`, opacity: idx >= 5 ? 1 : 0.65 }}
                    />
                  ))}
                </div>
              </div>

              {/* Live Order Rows */}
              <div className="space-y-1.5 pb-4 sm:pb-6 lg:pl-48">
                {COBALT_PORTAL_PREVIEW.rows.map((row) => (
                  <div
                    key={row.title}
                    className="flex items-center justify-between rounded-[var(--radius-input)] bg-[var(--color-graphite-2)] border border-white/10 px-3 py-2 text-xs"
                  >
                    <span className="font-medium text-[var(--color-graphite-ink)] truncate">
                      {row.title}
                    </span>
                    <span className="text-[11px] text-[var(--color-accent-2)] shrink-0">
                      {row.meta}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Front-Left Layer: Smartphone WhatsApp Workflow Mockup + Outcome Callout */}
          <div className="mt-4 flex flex-col sm:flex-row lg:block items-stretch gap-3 lg:mt-0">
            <div
              onClick={() => setActiveFocus("whatsapp")}
              className={`relative z-20 rounded-[14px] border-2 border-[var(--color-ink)] bg-[var(--color-paper)] shadow-[var(--shadow-card)] overflow-hidden transition-transform duration-300 cursor-pointer lg:absolute lg:bottom-4 lg:left-0 lg:w-[228px] lg:rotate-[2deg] ${
                activeFocus === "whatsapp" ? "ring-2 ring-[var(--color-accent)]" : ""
              }`}
            >
              <div className="flex items-center justify-between bg-[var(--color-accent)] px-3 py-2 text-[var(--color-accent-ink)]">
                <div className="flex items-center gap-1.5 text-[11px] font-medium">
                  <MessageSquare className="size-3.5" />
                  <span>WhatsApp Flow</span>
                </div>
                <span className="text-[10px] opacity-90">24/7</span>
              </div>

              <div className="p-3 space-y-2 text-[11px] leading-snug bg-[var(--color-paper-2)]">
                <div className="rounded-[var(--radius-input)] bg-[var(--color-paper)] border border-[var(--color-rule)] p-2 text-[var(--color-ink)]">
                  Hi, looking to book a consultation for our clinic.
                </div>
                <div className="rounded-[var(--radius-input)] bg-[var(--color-accent-wash)] border border-[var(--color-accent-2)]/40 p-2 text-[var(--color-ink)]">
                  Confirmed for Thu 4:00 PM. Calendar invite sent.
                </div>
              </div>
            </div>

            {/* Bottom-Left / Foreground Outcome Callout */}
            <button
              type="button"
              onClick={() => setActiveFocus("whatsapp")}
              className={`cut relative z-30 flex-1 text-left p-3.5 transition-transform duration-200 lg:absolute lg:-bottom-2 lg:left-40 lg:w-[260px] ${
                activeFocus === "whatsapp"
                  ? "border-[var(--color-accent)] ring-2 ring-[var(--color-accent)]/25"
                  : "hover:-translate-y-0.5"
              }`}
            >
              <div className="flex items-center gap-1.5 font-display text-xs font-semibold text-[var(--color-ink)] mb-1">
                <CheckCircle2 className="size-3.5 text-[var(--color-accent)] shrink-0" />
                <span>WhatsApp Workflow Engine</span>
              </div>
              <p className="text-xs text-[var(--color-ink-2)] leading-snug">
                Inquiry received, auto-replied, and calendar slot booked automatically.
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
