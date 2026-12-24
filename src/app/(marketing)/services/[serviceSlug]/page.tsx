import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Target,
  AlertCircle,
  Cpu,
  Layers,
  HelpCircle,
  Sparkles,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import { services, getServiceBySlug } from "@/data/servicesData";
import { getProjectBySlug } from "@/data/work";
import { getSiteConfig } from "@/data/siteConfig";
import JsonLd from "@/components/global/JsonLd";
import CobaltDotBackdrop from "@/components/ui/CobaltDotBackdrop";

export const dynamic = "force-dynamic";

interface ServicePageProps {
  params: {
    serviceSlug: string;
  };
}

export async function generateStaticParams() {
  const paths: { serviceSlug: string }[] = [];
  services.forEach((s) => {
    paths.push({ serviceSlug: s.slug });
    if (s.aliases) {
      s.aliases.forEach((alias) => paths.push({ serviceSlug: alias }));
    }
  });
  return paths;
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const service = getServiceBySlug(params.serviceSlug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  const canonicalUrl = `https://media.egostix.com/services/${service.slug}`;

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: canonicalUrl,
      type: "website",
      siteName: "Egostix Media",
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.seoDescription,
      creator: "@egostix",
    },
  };
}

export default function DedicatedServicePage({ params }: ServicePageProps) {
  const service = getServiceBySlug(params.serviceSlug);
  const siteConfig = getSiteConfig();

  if (!service) {
    notFound();
  }

  const canonicalUrl = `https://media.egostix.com/services/${service.slug}`;

  // Structured Data (Service + FAQPage + BreadcrumbList)
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl}#service`,
    name: service.title,
    serviceType: service.shortTitle,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: "Egostix Media",
      url: "https://media.egostix.com",
    },
    areaServed: "Global",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.title,
      itemListElement: service.deliverables.map((item: string, idx: number) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item,
        },
        position: idx + 1,
      })),
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq: { question: string; answer: string }) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://media.egostix.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: "https://media.egostix.com/service",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `https://media.egostix.com/services/${service.slug}`,
      },
    ],
  };

  // Load related case studies
  const relatedProjects = (service.relatedCaseStudies || [])
    .map((slug: string) => getProjectBySlug(slug))
    .filter(Boolean);

  return (
    <main className="w-full py-24 bg-[var(--color-paper)] text-[var(--color-ink)]">
      <JsonLd data={serviceSchema} />
      {service.faqs?.length > 0 && <JsonLd data={faqSchema} />}
      <JsonLd data={breadcrumbSchema} />

      <div className="cobalt-container space-y-16 pt-6">
        {/* Navigation Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-sm text-[var(--color-muted)]"
        >
          <Link href="/" className="cobalt-link">
            Home
          </Link>
          <ChevronRight className="size-3.5 text-[var(--color-muted)]" />
          <Link href="/service" className="cobalt-link">
            Services
          </Link>
          <ChevronRight className="size-3.5 text-[var(--color-muted)]" />
          <span className="font-medium text-[var(--color-ink)]">{service.title}</span>
        </nav>

        {/* Hero Section */}
        <section className="space-y-6 border-b border-[var(--color-rule)] pb-12">
          <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--color-muted)]">
            <span className="font-mono font-medium text-[var(--color-accent)] tabular">
              System {service.index}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4 text-[var(--color-accent)]" />
              <span>Typical delivery: {service.timeline}</span>
            </span>
          </div>

          <h1 className="max-w-4xl font-display text-[clamp(2.25rem,1.6rem+2.5vw,3.75rem)] font-semibold leading-[1.04] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            {service.title}
          </h1>

          <p className="max-w-3xl text-lg text-[var(--color-ink)] leading-relaxed">
            {service.tagline}
          </p>

          <p className="max-w-3xl text-base text-[var(--color-ink-2)] leading-relaxed">
            {service.description}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <Link
              href={`/contact?system=${service.contactAnchor}`}
              className="key key--primary"
            >
              <span>Scope this system</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link href="#scope" className="key">
              View scope &amp; turnaround
            </Link>
          </div>
        </section>

        {/* Key Measurable Outcomes */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
            Outcomes engineered into the system
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {service.outcomes.map((outcome: string, idx: number) => (
              <div
                key={idx}
                className="cut-well flex items-start gap-3 p-5"
              >
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[var(--color-accent)]" />
                <span className="text-sm font-medium text-[var(--color-ink)] sm:text-base">
                  {outcome}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Problems Solved */}
        <section className="cut p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2">
            <AlertCircle className="size-5 text-[var(--color-error)]" />
            <h2 className="font-display text-xl font-semibold text-[var(--color-ink)] sm:text-2xl">
              Why manual workarounds stall growth
            </h2>
          </div>

          <ul className="space-y-3">
            {service.coreProblemsSolved.map((prob: string, idx: number) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-base text-[var(--color-ink-2)]"
              >
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[var(--color-error)]" />
                <span>{prob}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Target Audience */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
            Who this system serves
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {service.targetAudience.map(
              (target: { profile: string; need: string }, idx: number) => (
                <div
                  key={idx}
                  className="cut p-6 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2">
                      <Target className="size-4 text-[var(--color-accent)] shrink-0" />
                      <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
                        {target.profile}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--color-ink-2)]">
                      {target.need}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        </section>

        {/* Deliverables & Architecture */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
            Production deliverables and architecture
          </h2>

          <div className="cut p-6 sm:p-8 space-y-5">
            <ol className="space-y-3">
              {service.deliverables.map((del: string, idx: number) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-[var(--color-ink)]"
                >
                  <span className="font-mono text-xs font-medium text-[var(--color-accent)] tabular mt-1 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{del}</span>
                </li>
              ))}
            </ol>

            <div className="pt-4 border-t border-[var(--color-rule)] flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-[var(--color-muted)] mr-2">
                Core stack:
              </span>
              {service.techStack.map((tech: string) => (
                <span
                  key={tech}
                  className="rounded border border-[var(--color-rule)] bg-[var(--color-paper-2)] px-2.5 py-1 text-xs font-medium text-[var(--color-ink-2)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Scope & Turnaround */}
        <section id="scope" className="cut-well relative overflow-hidden space-y-6 p-6 sm:p-8">
          <CobaltDotBackdrop shape="plus" opacity={0.26} />
          <div className="relative z-10 space-y-1.5">
            <div className="flex items-center gap-2 text-[var(--color-ink)]">
              <Clock className="size-5 text-[var(--color-accent)]" />
              <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                Project scope &amp; turnaround
              </h2>
            </div>
            <p className="text-sm text-[var(--color-ink-2)]">
              Fixed-timeline delivery scoped around your written deliverables and operational requirements.
            </p>
          </div>

          <div className="relative z-10 rounded-[var(--radius-input)] border border-[var(--color-rule)] bg-[var(--color-paper)]/95 p-4 text-sm text-[var(--color-ink-2)]">
            <strong className="text-[var(--color-ink)]">Scope parameters:</strong>{" "}
            {service.pricing.scope} Typical turnaround is{" "}
            <strong className="text-[var(--color-ink)]">{service.timeline}</strong>{" "}
            with functional review prototypes by the end of Week 1.
          </div>
        </section>

        {/* Relevant Case Studies */}
        {relatedProjects.length > 0 && (
          <section className="space-y-6">
            <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
              Related systems shipped
            </h2>

            <div className="grid gap-6 sm:grid-cols-2">
              {relatedProjects.map((proj: any) => (
                <article
                  key={proj.slug}
                  className="cut p-6 space-y-4 flex flex-col justify-between transition-colors duration-150 hover:border-[var(--color-accent)]"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-[var(--color-muted)]">
                      <span>{proj.client}</span>
                      <span className="font-mono tabular">{proj.year}</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-[var(--color-ink-2)] leading-relaxed line-clamp-3">
                      {proj.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--color-rule)] flex items-center justify-between">
                    {siteConfig.showWorkKpis && proj.metrics && proj.metrics[0] ? (
                      <div className="font-mono text-xs font-semibold text-[var(--color-ink)] tabular">
                        {proj.metrics[0].value}{" "}
                        <span className="font-sans text-xs font-normal text-[var(--color-muted)]">
                          {proj.metrics[0].label}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-[var(--color-muted)]">
                        {proj.service}
                      </span>
                    )}
                    <Link
                      href={`/work/${proj.slug}`}
                      className="inline-flex items-center gap-1.5 font-display text-sm font-medium text-[var(--color-accent)] hover:underline"
                    >
                      <span>Case study</span>
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Service FAQs */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
            Frequently asked questions
          </h2>

          <div className="divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)]">
            {service.faqs.map(
              (faq: { question: string; answer: string }, idx: number) => (
                <div key={idx} className="py-5 space-y-2">
                  <h3 className="font-display text-base font-semibold text-[var(--color-ink)] sm:text-lg">
                    {faq.question}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--color-ink-2)]">
                    {faq.answer}
                  </p>
                </div>
              )
            )}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="graphite-band cut p-8 sm:p-10">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-semibold text-[var(--color-graphite-ink)] sm:text-3xl">
                Ready to build {service.shortTitle}?
              </h2>
              <p className="max-w-2xl text-base text-[var(--color-graphite-muted)] leading-relaxed">
                Send us your operational bottleneck or desired system
                requirements. We return with an architecture proposal and
                prototype schedule within 48 hours.
              </p>
            </div>

            <Link
              href={`/contact?system=${service.contactAnchor}`}
              className="key key--primary whitespace-nowrap shrink-0"
            >
              <span>Contact an engineer</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

