import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HERO_COPY, SHIPPED_SHOWCASE } from "./heroData";

export default function HeroEditorial() {
  const featured = SHIPPED_SHOWCASE[1]; // Susmita Nursery plate

  return (
    <div className="space-y-8">
      {/* Full-Width Monumental Editorial Headline (Columns 1–10) */}
      <div className="max-w-5xl">
        <h1 className="font-display text-[clamp(2.75rem,1.9rem+3.5vw,5.15rem)] font-extrabold leading-[0.98] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
          {HERO_COPY.headline}
        </h1>
      </div>

      {/* Heavy 4px Magazine Opening Rule separating Headline & Spread */}
      <div className="border-t-4 border-[var(--color-ink)] pt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
        {/* Left Spread Columns 1–6: Standfirst Serif Prose & Actions */}
        <div className="lg:col-span-6 space-y-6">
          <p className="max-w-xl text-lg leading-relaxed text-[var(--color-ink-2)] sm:text-xl">
            {HERO_COPY.lead}
          </p>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
            <Link href="/contact" className="key key--primary">
              <span>{HERO_COPY.primaryCta}</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/work" className="key">
              <span>{HERO_COPY.secondaryCta}</span>
            </Link>
          </div>
        </div>

        {/* Right Spread Columns 7–12: Clean Monograph Plate of Shipped Work */}
        <div className="lg:col-span-6">
          <Link
            href={featured.route}
            className="group block border-t border-b border-[var(--color-rule)] py-4 transition-colors hover:border-[var(--color-accent)]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-7 relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-paper-2)]">
                <Image
                  src={featured.image}
                  alt={`${featured.title} — ${featured.summary}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="sm:col-span-5 space-y-2">
                <div className="text-xs font-medium text-[var(--color-accent)]">
                  Featured delivery
                </div>
                <h2 className="font-display text-2xl font-extrabold text-[var(--color-ink)] leading-tight group-hover:text-[var(--color-accent)] transition-colors">
                  {featured.title}
                </h2>
                <p className="text-sm text-[var(--color-ink-2)] leading-relaxed">
                  {featured.summary}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent)] pt-1">
                  <span>Read case study</span>
                  <ArrowRight className="size-3.5" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
