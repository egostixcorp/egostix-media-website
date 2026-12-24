import Link from "next/link";
import React from "react";
import { services } from "@/data/servicesData";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/global/JsonLd";
import CobaltDotBackdrop from "@/components/ui/CobaltDotBackdrop";

export const metadata = {
  title: "Services & Systems Architecture | Egostix Media",
  description:
    "Explore our 4 production systems: AI Business Websites, Custom Internal Tools, Creator Infrastructure, and Workflow Automation. Shipped in 2–4 weeks.",
  alternates: {
    canonical: "https://media.egostix.com/service",
  },
  openGraph: {
    title: "Services & Systems Architecture | Egostix Media",
    description:
      "Explore our 4 production systems: AI Business Websites, Custom Internal Tools, Creator Infrastructure, and Workflow Automation. Shipped in 2–4 weeks.",
    url: "https://media.egostix.com/service",
    type: "website",
  },
};

const methodologySteps = [
  {
    step: "01",
    title: "Discover",
    body: "Audit real operational bottlenecks, manual spreadsheets, and API integrations before writing application code.",
  },
  {
    step: "02",
    title: "Prototype",
    body: "Ship a functional Next.js and database proof of concept within 7–14 days for immediate stakeholder testing.",
  },
  {
    step: "03",
    title: "Integrate",
    body: "Connect the software directly into live CRMs, WhatsApp Cloud API, payment gateways, and team workflows.",
  },
  {
    step: "04",
    title: "Scale",
    body: "Hand over full codebase ownership and monitor live production telemetry across your first 30 days.",
  },
];

const serviceCatalogSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: services.map((s, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: s.title,
    url: `https://media.egostix.com/services/${s.slug}`,
    description: s.description,
  })),
};

const ServicePage = () => {
  return (
    <main className="w-full py-24 bg-[var(--color-paper)] text-[var(--color-ink)]">
      <JsonLd data={serviceCatalogSchema} />
      <div className="cobalt-container space-y-20">
        {/* Header Section */}
        <section className="space-y-5 border-b border-[var(--color-rule)] pb-10 pt-6">
          <h1 className="max-w-4xl font-display text-[clamp(2.25rem,1.6rem+2.5vw,4rem)] font-semibold leading-[1.04] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            AI-native business systems engineered for teams that need to ship faster.
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-[var(--color-ink-2)]">
            Egostix Media builds websites, internal operational dashboards,
            creator storefronts, and automated workflows with predictable timelines
            and complete code ownership.
          </p>
        </section>

        {/* Service Cards Grid */}
        <section className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.id}
              id={service.contactAnchor}
              className="cut flex flex-col justify-between p-6 sm:p-8 transition-colors duration-150 hover:border-[var(--color-accent)]"
            >
              <div className="space-y-5">
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-rule)] pb-4">
                  <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
                    <Link
                      href={`/services/${service.slug}`}
                      className="hover:text-[var(--color-accent)] transition-colors duration-150"
                    >
                      {service.title}
                    </Link>
                  </h2>
                  <span className="font-mono text-xs text-[var(--color-muted)] tabular shrink-0">
                    System {service.index}
                  </span>
                </div>

                <p className="text-base leading-relaxed text-[var(--color-ink-2)]">
                  {service.description}
                </p>

                <div className="space-y-2.5 pt-1">
                  <h3 className="font-display text-sm font-semibold text-[var(--color-ink)]">
                    Key outcomes
                  </h3>
                  <ul className="space-y-2 text-sm text-[var(--color-ink-2)]">
                    {service.outcomes.slice(0, 3).map((outcome, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {service.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[var(--color-rule)] bg-[var(--color-paper-2)] px-2.5 py-1 text-xs font-medium text-[var(--color-ink-2)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <dl className="grid grid-cols-1 gap-2 border-t border-[var(--color-rule)] pt-4 text-sm">
                  <div>
                    <dt className="text-xs text-[var(--color-muted)]">Turnaround</dt>
                    <dd className="font-mono font-medium text-[var(--color-ink)] tabular">
                      {service.timeline}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-rule)] pt-4">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 font-display text-sm font-medium text-[var(--color-accent)] hover:underline whitespace-nowrap"
                >
                  <span>Explore specifications</span>
                  <ArrowRight className="size-4" />
                </Link>

                <Link
                  href={`/contact?system=${service.contactAnchor}`}
                  className="key key--primary key--sm"
                >
                  <span>Scope system</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </section>

        {/* Methodology Deployment Process */}
        <section className="space-y-8 border-t border-[var(--color-rule)] pt-14">
          <div className="max-w-3xl space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
              Four-stage delivery model
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-ink-2)]">
              Every build starts from operational constraints, ships functional
              proof in Week 1–2, connects to live tools, and transitions cleanly
              to your organization.
            </p>
          </div>

          <ol className="grid gap-6 md:grid-cols-4">
            {methodologySteps.map((step) => (
              <li key={step.title} className="cut-well p-6 space-y-3">
                <div className="font-mono text-sm font-medium text-[var(--color-accent)] tabular">
                  Stage {step.step}
                </div>
                <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-ink-2)]">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Bottom CTA */}
        <section className="cut-well relative overflow-hidden p-6 sm:p-8">
          <CobaltDotBackdrop shape="ring" opacity={0.28} />
          <div className="relative z-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
                Ready to scope your business system?
              </h2>
              <p className="max-w-3xl text-base leading-relaxed text-[var(--color-ink-2)]">
                Whether you need a customer-converting storefront, internal ops
                console, creator portal, or WhatsApp workflow, we ship working
                prototypes in weeks.
              </p>
            </div>

            <Link href="/contact" className="key key--primary shrink-0">
              <span>Contact us to begin</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
};

export default ServicePage;
