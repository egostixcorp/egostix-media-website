"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, LayoutGrid, List } from "lucide-react";

const WorkSection = ({
  projects,
  showWorkKpis = false,
  showWorkTechTags = false,
}) => {
  const [viewMode, setViewMode] = useState("grid");
  const [allProjects, setAllProjects] = useState(projects);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedCustom = sessionStorage.getItem("egostix_session_custom_projects");
      if (savedCustom) {
        try {
          const parsedCustom = JSON.parse(savedCustom);
          const merged = [...projects];
          parsedCustom.forEach((customProj) => {
            if (!merged.some((p) => p.slug === customProj.slug)) {
              merged.unshift(customProj);
            }
          });
          setAllProjects(merged);
        } catch {
          setAllProjects(projects);
        }
      }
    }
  }, [projects]);

  const visibleProjects = (allProjects || []).filter((p) => !p.isPrivate);
  const realWorldProjects = visibleProjects.filter((p) => p.category === "real-world");
  const skillProjects = visibleProjects.filter((p) => p.category === "skill-display");

  const renderGridCard = (project) => (
    <article
      key={project.slug}
      className="cut flex flex-col justify-between overflow-hidden transition-colors duration-150 hover:border-[var(--color-accent)]"
    >
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-rule)] bg-[var(--color-graphite)]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-w-768px) 100vw, 50vw"
            className="object-cover object-top"
          />
        </div>

        <div className="space-y-4 p-6">
          <div className="flex items-center justify-between gap-2 text-sm text-[var(--color-muted)]">
            <span className="truncate">{project.service}</span>
            <span className="font-mono tabular shrink-0">{project.year}</span>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">
              {project.title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--color-ink-2)] line-clamp-3">
              {project.summary}
            </p>
          </div>

          {showWorkKpis && project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-3 gap-2 border-y border-[var(--color-rule)] py-3 text-center">
              {project.metrics.map((metric, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="font-mono text-base font-medium text-[var(--color-ink)] tabular">
                    {metric.value}
                  </div>
                  <div className="text-xs text-[var(--color-muted)] leading-tight">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {showWorkTechTags && project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-[var(--color-rule)] bg-[var(--color-paper-2)] px-2.5 py-1 text-xs font-medium text-[var(--color-ink-2)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--color-rule)] px-6 py-4">
        <span className="text-sm text-[var(--color-muted)]">
          Client: {project.client}
        </span>
        <Link
          href={`/work/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-display text-sm font-medium text-[var(--color-accent)] hover:underline whitespace-nowrap"
        >
          <span>View case study</span>
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );

  const renderListCard = (project) => (
    <article
      key={project.slug}
      className="cut grid grid-cols-1 overflow-hidden transition-colors duration-150 hover:border-[var(--color-accent)] md:grid-cols-[280px_minmax(0,1fr)]"
    >
      <div className="relative aspect-[16/10] w-full min-h-[190px] overflow-hidden border-b border-[var(--color-rule)] bg-[var(--color-graphite)] md:aspect-auto md:border-b-0 md:border-r">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-w-768px) 100vw, 25vw"
          className="object-cover object-top"
        />
      </div>

      <div className="flex flex-col justify-between gap-4 p-6">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[var(--color-muted)]">
            <span>
              {project.client} ({project.year})
            </span>
            <span className="font-medium text-[var(--color-ink-2)]">
              {project.service}
            </span>
          </div>
          <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--color-ink-2)]">
            {project.summary}
          </p>
        </div>

        <div
          className={`grid grid-cols-1 items-center gap-4 border-t border-[var(--color-rule)] pt-4 ${
            showWorkKpis && showWorkTechTags
              ? "sm:grid-cols-[auto_1fr_auto]"
              : showWorkKpis || showWorkTechTags
              ? "sm:grid-cols-[1fr_auto]"
              : "sm:grid-cols-1"
          }`}
        >
          {showWorkKpis && project.metrics && project.metrics.length > 0 && (
            <div className="flex items-center gap-5">
              {project.metrics.slice(0, 2).map((metric, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="font-mono text-sm font-semibold text-[var(--color-ink)] tabular">
                    {metric.value}
                  </div>
                  <div className="text-xs text-[var(--color-muted)]">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {showWorkTechTags && project.tags && project.tags.length > 0 && (
            <div
              className={`flex flex-wrap justify-start gap-1.5 ${
                showWorkKpis ? "sm:justify-center" : ""
              }`}
            >
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-[var(--color-rule)] bg-[var(--color-paper-2)] px-2.5 py-1 text-xs font-medium text-[var(--color-ink-2)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className={!showWorkKpis && !showWorkTechTags ? "flex justify-end" : ""}>
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1.5 font-display text-sm font-medium text-[var(--color-accent)] hover:underline whitespace-nowrap"
            >
              <span>View case study</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );

  return (
    <div className="space-y-14">
      {/* Header Section with Layout Switcher */}
      <section className="flex flex-col gap-6 border-b border-[var(--color-rule)] pb-8 pt-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl space-y-4">
          <h1 className="font-display text-[clamp(2.25rem,1.6rem+2.5vw,4rem)] font-semibold leading-[1.04] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            Systems we have built.
          </h1>
          <p className="text-base leading-relaxed text-[var(--color-ink-2)]">
            Production websites, custom operational tools, and automated client
            infrastructure shipped for real businesses.
          </p>
        </div>

        <div className="inline-flex shrink-0 self-start rounded-[var(--radius-input)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-1">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`flex items-center gap-1.5 rounded px-3 py-2 text-sm font-medium transition-colors duration-150 ${
              viewMode === "grid"
                ? "bg-[var(--color-paper)] text-[var(--color-ink)] shadow-sm"
                : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
            }`}
            aria-label="Grid View"
          >
            <LayoutGrid className="size-4" />
            <span>Grid</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("list")}
            className={`flex items-center gap-1.5 rounded px-3 py-2 text-sm font-medium transition-colors duration-150 ${
              viewMode === "list"
                ? "bg-[var(--color-paper)] text-[var(--color-ink)] shadow-sm"
                : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
            }`}
            aria-label="List View"
          >
            <List className="size-4" />
            <span>List</span>
          </button>
        </div>
      </section>

      {/* Real-World Deliveries */}
      <section className="space-y-8">
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
            Client deliveries
          </h2>
          <p className="text-sm text-[var(--color-ink-2)] sm:text-base">
            Production web platforms, inventory systems, and lead automation
            built for active businesses.
          </p>
        </div>

        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 gap-6 md:grid-cols-2"
              : "flex flex-col gap-6"
          }
        >
          {realWorldProjects.map((project) =>
            viewMode === "grid"
              ? renderGridCard(project)
              : renderListCard(project)
          )}
        </div>
      </section>

      {/* Skill Showcase Prototypes (rendered only when public prototype entries exist) */}
      {skillProjects.length > 0 && (
        <section className="space-y-8 border-t border-[var(--color-rule)] pt-10">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
              Architecture prototypes
            </h2>
            <p className="text-sm text-[var(--color-ink-2)] sm:text-base">
              Reference implementations demonstrating capabilities across our four
              core systems.
            </p>
          </div>

          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 gap-6 md:grid-cols-2"
                : "flex flex-col gap-6"
            }
          >
            {skillProjects.map((project) =>
              viewMode === "grid"
                ? renderGridCard(project)
                : renderListCard(project)
            )}
          </div>
        </section>
      )}
    </div>
  );
};

export default WorkSection;
