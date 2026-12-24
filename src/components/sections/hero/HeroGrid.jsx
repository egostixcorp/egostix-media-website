import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HERO_COPY, SHIPPED_SHOWCASE } from "./heroData";

export default function HeroGrid() {
  const leadWork = SHIPPED_SHOWCASE[0]; // YourMaker

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
      {/* Left 7 Columns: Solid Ultramarine / Cobalt Poster Monolith */}
      <div className="lg:col-span-7 bg-[var(--color-accent)] text-[var(--color-accent-ink)] p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
        <div className="space-y-5">
          <h1 className="font-display text-[clamp(2.35rem,1.65rem+2.7vw,4.25rem)] font-bold leading-[1.03] tracking-[var(--tracking-display)] text-[var(--color-accent-ink)]">
            {HERO_COPY.headline}
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-[var(--color-accent-ink)]/90 sm:text-lg">
            {HERO_COPY.lead}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-[var(--color-paper)] text-[var(--color-ink)] px-6 min-h-[46px] font-display text-sm font-bold hover:bg-[var(--color-paper-2)] transition-colors"
          >
            <span>{HERO_COPY.primaryCta}</span>
            <ArrowRight className="size-4 text-[var(--color-accent)]" />
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center justify-center px-5 min-h-[46px] bg-[var(--color-accent-deep)] text-[var(--color-accent-ink)] font-display text-sm font-medium hover:opacity-90 transition-opacity"
          >
            {HERO_COPY.secondaryCta}
          </Link>
        </div>
      </div>

      {/* Right 5 Columns: Two Flat Stroke-Free Swiss Proof Tiles */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        {/* Top Flat Block: Real Client Launch */}
        <Link
          href={leadWork.route}
          className="group flex-1 bg-[var(--color-paper-2)] hover:bg-[var(--color-paper-3)] transition-colors p-5 flex flex-col justify-between gap-4"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--color-paper-3)]">
            <Image
              src={leadWork.image}
              alt={`${leadWork.title} — ${leadWork.summary}`}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="flex items-end justify-between gap-4">
            <div className="min-w-0">
              <div className="font-display text-lg font-bold text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors">
                {leadWork.title}
              </div>
              <p className="text-xs text-[var(--color-ink-2)] truncate">
                {leadWork.summary}
              </p>
            </div>
            <ArrowRight className="size-4 shrink-0 text-[var(--color-accent)]" />
          </div>
        </Link>

        {/* Bottom Flat Block: Delivery Clarity Anchor */}
        <div className="bg-[var(--color-paper-2)] p-5 flex items-center justify-between gap-4">
          <div className="space-y-0.5 min-w-0">
            <div className="font-display text-base font-bold text-[var(--color-ink)]">
              2 to 4 week launch
            </div>
            <p className="text-xs text-[var(--color-ink-2)]">
              Websites, customer portals, and automated follow-ups
            </p>
          </div>
          <Link
            href="/service"
            className="inline-flex items-center gap-1.5 bg-[var(--color-accent)] text-[var(--color-accent-ink)] px-3.5 py-2 font-display text-xs font-bold hover:bg-[var(--color-accent-deep)] transition-colors shrink-0"
          >
            <span>Services</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
