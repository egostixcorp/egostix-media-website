"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PixelDotMatrix, { DOT_MATRIX_SHAPES } from "./PixelDotMatrix";

/**
 * Cobalt-only interactive dot-matrix showcase card matching the reference
 * layout: top-left title + action pill, interactive center dot-matrix canvas
 * with 6 selectable shapes, and bottom-right metric readout.
 */
export default function CobaltPixelCard() {
  const isDev = process.env.NODE_ENV === "development";
  const [activeProposal, setActiveProposal] = useState("cobalt");
  const [shape, setShape] = useState("ring");

  useEffect(() => {
    if (!isDev) return;

    const syncProposal = () => {
      const current =
        document.documentElement.getAttribute("data-hallmark") || "cobalt";
      setActiveProposal(current);
    };
    syncProposal();

    const handleEvent = (e) => {
      if (e?.detail) setActiveProposal(e.detail);
    };
    window.addEventListener("hallmark-proposal-change", handleEvent);
    return () => {
      window.removeEventListener("hallmark-proposal-change", handleEvent);
    };
  }, [isDev]);

  if (!isDev || activeProposal !== "cobalt") return null;

  return (
    <div className="cut relative overflow-hidden bg-[var(--color-paper)] min-h-[380px] sm:min-h-[420px] flex flex-col justify-between">
      {/* Interactive Pixelated Dot-Matrix Canvas */}
      <PixelDotMatrix
        shape={shape}
        pitch={7}
        interactive
        className="absolute inset-0 h-full w-full"
      />

      {/* Top Overlay: Title + CTA on Left, Shape Selector on Right */}
      <div className="relative z-10 flex flex-wrap items-start justify-between gap-4 p-6 sm:p-8 pointer-events-none">
        <div className="space-y-3 pointer-events-auto">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            Systems
            <br />
            Engine
          </h3>
          <Link href="/service" className="key key--graphite key--sm">
            <span>Explore specs</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div
          className="flex flex-wrap items-center gap-1 rounded-[var(--radius-input)] border border-[var(--color-rule)] bg-[var(--color-paper)]/90 p-1 backdrop-blur-sm pointer-events-auto"
          role="group"
          aria-label="Dot matrix shape selector"
        >
          {DOT_MATRIX_SHAPES.map((item) => {
            const active = item.id === shape;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setShape(item.id)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-[calc(var(--radius-input)-2px)] transition-colors ${
                  active
                    ? "bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                    : "text-[var(--color-ink-2)] hover:text-[var(--color-ink)] hover:bg-[var(--color-paper-2)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom-Right Inset Metric Readout */}
      <div className="relative z-10 flex justify-end pointer-events-none">
        <div className="border-t border-l border-[var(--color-rule)] bg-[var(--color-paper)]/95 px-6 py-5 backdrop-blur-sm pointer-events-auto min-w-[210px]">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-muted)]">
            Production SLA
          </p>
          <p className="font-display text-3xl sm:text-4xl font-semibold text-[var(--color-ink)] tabular mt-1">
            2–4 Wks
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-muted)] mt-1">
            Fixed Sprint Handover
          </p>
        </div>
      </div>
    </div>
  );
}
