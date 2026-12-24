import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { COBALT_STUDIO_COPY, SHIPPED_SHOWCASE } from "./heroData";

export default function HeroStudio() {
  const [selectedProject, setSelectedProject] = useState(0);
  const project = SHIPPED_SHOWCASE[selectedProject];

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Left 5 Columns: Editorial Serif Statement + Crisp Description */}
      <div className="space-y-6 lg:col-span-5">
        <h1 className="font-display text-[clamp(2.35rem,1.65rem+2.8vw,4.2rem)] font-normal leading-[1.04] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
          {COBALT_STUDIO_COPY.headline}
        </h1>

        <p className="max-w-lg text-base leading-relaxed text-[var(--color-ink-2)] sm:text-lg">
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

      {/* Right 7 Columns: Studio Proof Sheet Dual-Device Stage */}
      <div className="lg:col-span-7">
        <div className="relative pb-4 sm:pb-6">
          <figure className="cut overflow-hidden bg-[var(--color-paper)]">
            {/* Desktop Real Shipped Screenshot */}
            <Link
              href={project.route}
              className="block relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-rule)] bg-[var(--color-paper-2)]"
            >
              <Image
                src={project.image}
                alt={`${project.title} — ${project.summary}`}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
                priority
              />
            </Link>

            {/* Studio Proof Annotation & Project Switcher */}
            <figcaption className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:pl-44">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={project.route}
                    className="font-display text-base font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    {project.title}
                  </Link>
                  <span className="rounded-[var(--radius-input)] bg-[var(--color-accent-wash)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-accent)]">
                    {project.outcome}
                  </span>
                </div>
                <p className="text-xs text-[var(--color-ink-2)] truncate mt-0.5">
                  {project.summary}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {SHIPPED_SHOWCASE.map((item, idx) => {
                  const active = idx === selectedProject;
                  return (
                    <button
                      key={item.route}
                      type="button"
                      onClick={() => setSelectedProject(idx)}
                      className={`px-3 py-1.5 text-xs font-medium transition-colors rounded-[var(--radius-input)] border ${
                        active
                          ? item.accentButtonClass
                          : "bg-[var(--color-paper-2)] text-[var(--color-ink-2)] border-[var(--color-rule)] hover:text-[var(--color-ink)]"
                      }`}
                    >
                      {item.title}
                    </button>
                  );
                })}
              </div>
            </figcaption>
          </figure>

          {/* Foreground Mobile Proof Sheet Companion */}
          <Link
            href={project.route}
            aria-label={`${project.title} mobile view`}
            className="hidden sm:flex items-center justify-center absolute bottom-0 left-4 z-20 w-[144px] h-[272px] bg-transparent border-0 shadow-none transition-transform duration-200 hover:-translate-y-0.5"
          >
            <Image
              src={project.mobileImage}
              alt={`${project.title} mobile outcome`}
              fill
              sizes="144px"
              className={`object-contain drop-shadow-[0_14px_24px_rgba(15,23,42,0.22)] ${
                project.isEdgeToEdgeMobile ? "rounded-[18px]" : ""
              }`}
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
