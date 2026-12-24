import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HERO_COPY, SHIPPED_SHOWCASE } from "./heroData";

export default function HeroNewsprint() {
  return (
    <div className="space-y-8">
      {/* Top 12-Column Broadsheet Masthead Bar */}
      <div className="rule--double py-3 flex flex-wrap items-center justify-between gap-4">
        <span className="font-outlier text-xs font-medium text-[var(--color-ink)]">
          Egostix Media Dispatch
        </span>
        <span className="font-outlier text-xs text-[var(--color-ink-2)]">
          Custom software, websites, and automation studio
        </span>
      </div>

      {/* Main Front-Page Broadsheet Columns */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-0">
        {/* Columns 1–7: Primary Broadsheet Lead */}
        <div className="space-y-6 lg:col-span-7 lg:pr-10">
          <h1 className="font-display text-[clamp(2.6rem,1.8rem+3.2vw,4.75rem)] font-bold leading-[1.01] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            {HERO_COPY.headline}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[var(--color-ink-2)] sm:text-lg">
            {HERO_COPY.lead}
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <Link href="/contact" className="key key--primary">
              <span>{HERO_COPY.primaryCta}</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/work" className="key">
              <span>{HERO_COPY.secondaryCta}</span>
            </Link>
          </div>
        </div>

        {/* Columns 8–12: Vertical Ruled Print Index (No Rounded Boxes) */}
        <div className="lg:col-span-5 border-t border-[var(--color-rule-2)] pt-6 lg:border-t-0 lg:border-l lg:border-[var(--color-rule-2)] lg:pt-0 lg:pl-10 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="border-b border-[var(--color-rule)] pb-4 space-y-1.5">
              <h2 className="font-display text-lg font-bold text-[var(--color-ink)]">
                Built around real company tasks
              </h2>
              <p className="text-sm text-[var(--color-ink-2)] leading-relaxed">
                From online booking storefronts to automated WhatsApp follow-ups and team portals, every build goes live without agency bloat.
              </p>
            </div>

            <div className="space-y-3">
              <div className="font-outlier text-xs font-medium text-[var(--color-muted)]">
                Recent launches
              </div>
              <div className="divide-y divide-[var(--color-rule)] border-t border-b border-[var(--color-rule)]">
                {SHIPPED_SHOWCASE.map((item) => (
                  <Link
                    key={item.route}
                    href={item.route}
                    className="py-3 flex items-center justify-between gap-4 group"
                  >
                    <div className="min-w-0">
                      <div className="font-display text-base font-bold text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors">
                        {item.title}
                      </div>
                      <p className="text-xs text-[var(--color-ink-2)] truncate">
                        {item.summary}
                      </p>
                    </div>
                    <ArrowRight className="size-4 shrink-0 text-[var(--color-accent)]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[var(--color-ink-2)] pt-2">
            <span>Direct scoping with the build team</span>
            <Link
              href="/service"
              className="font-outlier font-medium text-[var(--color-accent)] underline underline-offset-4 hover:text-[var(--color-accent-deep)]"
            >
              View all services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
