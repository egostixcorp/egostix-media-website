import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getProjects } from "@/data/work";

const HomeWorkSection = ({
  projects: customProjects,
  showWorkKpis = false,
  showWorkTechTags = false,
}) => {
  const publicProjects =
    customProjects && customProjects.length > 0
      ? customProjects.filter((p) => !p.isPrivate)
      : getProjects();

  const featuredProjects = publicProjects.slice(0, 3);

  return (
    <section
      id="work"
      className="w-full border-t border-[var(--color-rule)] bg-[var(--color-paper-2)] py-20 lg:py-28"
      aria-labelledby="work-heading"
    >
      <div className="cobalt-container space-y-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="work-heading"
              className="font-display text-[clamp(2rem,1.45rem+1.7vw,3rem)] font-semibold leading-[1.08] tracking-[var(--tracking-display)] text-[var(--color-ink)]"
            >
              Shipped client systems in production.
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col items-start gap-3 lg:items-end lg:text-right">
            <p className="max-w-md text-base leading-relaxed text-[var(--color-ink-2)]">
              Real production deployments engineered to improve acquisition,
              inventory visibility, and client onboarding.
            </p>
            <Link
              href="/work"
              className="font-display text-sm font-medium text-[var(--color-ink)] cobalt-link"
            >
              Browse full portfolio
            </Link>
          </div>
        </div>

        {featuredProjects.length > 0 ? (
          <div
            className={`grid gap-6 ${
              featuredProjects.length === 1
                ? "grid-cols-1 max-w-2xl"
                : featuredProjects.length === 2
                ? "grid-cols-1 md:grid-cols-2"
                : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {featuredProjects.map((project) => (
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
                      <span>{project.service}</span>
                      <span className="font-mono tabular">{project.year}</span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--color-ink-2)] line-clamp-3">
                        {project.summary}
                      </p>
                    </div>

                    {showWorkKpis &&
                      project.metrics &&
                      project.metrics.length > 0 && (
                        <div className="grid grid-cols-3 gap-2 border-y border-[var(--color-rule)] py-3 text-center">
                          {project.metrics.slice(0, 3).map((metric, idx) => (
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

                    {showWorkTechTags &&
                      project.tags &&
                      project.tags.length > 0 && (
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
                    <span>Read case study</span>
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="cut p-10 text-center">
            <p className="text-sm text-[var(--color-ink-2)]">
              New client case studies are currently being published.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default HomeWorkSection;
