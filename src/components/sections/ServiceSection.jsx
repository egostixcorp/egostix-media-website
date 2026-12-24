import React from "react";
import Link from "next/link";
import { services } from "@/data/servicesData";
import { ArrowRight } from "lucide-react";
import CobaltPixelCard from "../ui/CobaltPixelCard";

const ServiceSection = () => {
  return (
    <section
      id="services"
      className="w-full py-20 lg:py-28 bg-[var(--color-paper)]"
      aria-labelledby="services-heading"
    >
      <div className="cobalt-container space-y-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="services-heading"
              className="font-display text-[clamp(2rem,1.45rem+1.7vw,3rem)] font-semibold leading-[1.08] tracking-[var(--tracking-display)] text-[var(--color-ink)]"
            >
              Four systems we build for growing businesses.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[var(--color-ink-2)]">
              Modular Next.js, Supabase, and automation systems scoped cleanly
              for clinics, retailers, creators, and B2B teams.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.id}
              className="cut flex flex-col justify-between p-6 sm:p-8 transition-colors duration-150 hover:border-[var(--color-accent)]"
            >
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-rule)] pb-3">
                  <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                    {service.title}
                  </h3>
                  <span className="font-mono text-xs text-[var(--color-muted)] tabular shrink-0">
                    {service.timeline}
                  </span>
                </div>

                <p className="text-base leading-relaxed text-[var(--color-ink-2)]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-end gap-4 border-t border-[var(--color-rule)] pt-4">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 font-display text-sm font-medium text-[var(--color-accent)] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>View specifications</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <CobaltPixelCard />

        <div className="cut-well flex flex-col items-start justify-between gap-6 p-6 sm:p-8 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">
              Compare deliverables, timelines, and tech stacks
            </h3>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-ink-2)]">
              Review all four service blueprints, deployment SLAs, and
              deliverable checklists on our services overview page.
            </p>
          </div>

          <Link href="/service" className="key key--primary shrink-0">
            <span>Compare all services</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
