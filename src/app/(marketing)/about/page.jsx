import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/global/JsonLd";
import CobaltDotBackdrop from "@/components/ui/CobaltDotBackdrop";

export const metadata = {
  title: "About Us & Engineering Foundations | Egostix Media",
  description:
    "Egostix Media is an AI-native productized software studio operating under Egostix Engineering. Discover our philosophy, standards, and delivery model.",
  alternates: {
    canonical: "https://media.egostix.com/about",
  },
  openGraph: {
    title: "About Us & Engineering Foundations | Egostix Media",
    description:
      "Egostix Media is an AI-native productized software studio operating under Egostix Engineering. Discover our philosophy, standards, and delivery model.",
    url: "https://media.egostix.com/about",
    type: "website",
  },
};

const principles = [
  {
    title: "Systems, Not Campaigns",
    body: "We do not build static digital brochures or one-off marketing stunts that decay after launch. We engineer integrated Next.js frontends, Supabase schemas, and automated routing that scale with your business.",
  },
  {
    title: "Outcomes Over Output",
    body: "Lines of code and design deliverables only matter when real operational metrics move: inquiries converted, repetitive admin hours automated, sub-second edge loads, and measurable sales growth.",
  },
  {
    title: "Intelligence Compounds",
    body: "Well-architected systems become faster with use. We design structured analytics, CRM webhook sync, and automated follow-up loops into every build from day one.",
  },
];

const capabilities = [
  {
    code: "01",
    title: "Productized Sprint Execution",
    description:
      "Instead of billing vague hourly retainers, we work in disciplined weekly sprints with functional prototypes in Week 1 and production deployment in 2 to 4 weeks.",
  },
  {
    code: "02",
    title: "Full-Stack System Ownership",
    description:
      "You own 100% of your codebase, database schemas, and API credentials. We build on open standards (Next.js, Supabase, PostgreSQL) with zero proprietary lock-in.",
  },
  {
    code: "03",
    title: "AI-Native Engineering Workflows",
    description:
      "We pair AI-assisted development workflows with strict TypeScript verification and modular architecture to compress build cycles without sacrificing code quality.",
  },
];

const teamMembers = [
  {
    name: "Titas",
    focus: "Product Architecture & Engineering",
    image: "/team/titas.png",
  },
  {
    name: "Arun",
    focus: "Systems & Operations Delivery",
    image: "/team/arun.png",
  },
];

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Egostix Media",
  description:
    "Company overview, engineering principles, and operating model of Egostix Media, an Egostix Engineering Pvt. Ltd. studio.",
  url: "https://media.egostix.com/about",
  mainEntity: {
    "@type": "Organization",
    name: "Egostix Media",
    legalName: "Egostix Engineering Pvt. Ltd.",
    parentOrganization: {
      "@type": "Organization",
      name: "Egostix Engineering Pvt. Ltd.",
    },
    foundingDate: "2026",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Badkulla",
      addressLocality: "Nadia",
      addressRegion: "West Bengal",
      postalCode: "741121",
      addressCountry: "IN",
    },
  },
};

const AboutPage = () => {
  return (
    <main className="w-full py-24 bg-[var(--color-paper)] text-[var(--color-ink)]">
      <JsonLd data={aboutPageSchema} />
      <div className="cobalt-container space-y-20">
        {/* Header */}
        <section className="relative overflow-hidden space-y-5 border-b border-[var(--color-rule)] pb-10 pt-6">
          <CobaltDotBackdrop shape="star" opacity={0.26} />
          <h1 className="relative z-10 max-w-4xl font-display text-[clamp(2.25rem,1.6rem+2.5vw,4rem)] font-semibold leading-[1.04] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            Egostix Media builds software where creativity, engineering, and intelligence meet.
          </h1>
          <p className="relative z-10 max-w-3xl text-base leading-relaxed text-[var(--color-ink-2)]">
            Operating under <strong>Egostix Engineering Pvt. Ltd. (2026)</strong>,
            we help businesses, clinics, creators, and growing teams move faster
            through rapid web engineering, internal tooling, and workflow
            automation.
          </p>
        </section>

        {/* Why Egostix Media Exists */}
        <section className="grid gap-10 md:grid-cols-12">
          <div className="space-y-2 md:col-span-5">
            <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
              Why Egostix Media exists
            </h2>
            <p className="text-sm text-[var(--color-muted)]">
              Replacing manual bottlenecks and slow agency cycles.
            </p>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-[var(--color-ink-2)] md:col-span-7">
            <p>
              Most growing businesses still operate on disconnected tools, manual
              spreadsheets, and slow legacy websites. At the same time, modern
              frameworks and AI workflows have changed how quickly reliable
              software can be built.
            </p>
            <p>
              Traditional agencies stretch straightforward websites and internal
              portals into multi-month projects billed by the hour. Egostix Media
              replaces that cycle with fixed-scope sprints that deliver working
              production systems in 2 to 4 weeks.
            </p>
          </div>
        </section>

        {/* Three Core Principles */}
        <section className="space-y-8 border-t border-[var(--color-rule)] pt-14">
          <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
            Three pillars of our engineering
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {principles.map((principle) => (
              <article key={principle.title} className="cut p-6 space-y-3">
                <h3 className="font-display text-lg font-semibold text-[var(--color-accent)]">
                  {principle.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-ink-2)]">
                  {principle.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Studio Delivery Capabilities */}
        <section className="space-y-8 border-t border-[var(--color-rule)] pt-14">
          <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
            How we execute differently
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {capabilities.map((cap) => (
              <div key={cap.code} className="cut-well p-6 space-y-3">
                <span className="font-mono text-sm font-medium text-[var(--color-accent)] tabular">
                  {cap.code}
                </span>
                <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
                  {cap.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-ink-2)]">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Studio Leadership */}
        <section className="space-y-8 border-t border-[var(--color-rule)] pt-14">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
              Direct engineering leadership
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-ink-2)]">
              Every engagement is led directly by our core engineering studio
              without account-manager handoffs.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 max-w-2xl">
            {teamMembers.map((member) => (
              <article key={member.name} className="cut overflow-hidden">
                <div className="relative aspect-[4/3] w-full bg-[var(--color-paper-2)] border-b border-[var(--color-rule)]">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.focus}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 320px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-5 space-y-1">
                  <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
                    {member.name}
                  </h3>
                  <p className="text-sm text-[var(--color-ink-2)]">
                    {member.focus}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Corporate Coordinates */}
        <section className="cut-well p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
              Egostix Engineering Pvt. Ltd.
            </h2>
            <p className="text-sm text-[var(--color-muted)]">
              Parent corporate entity and verified studio coordinates.
            </p>
          </div>

          <dl className="grid gap-6 border-t border-[var(--color-rule)] pt-5 text-sm md:grid-cols-3">
            <div>
              <dt className="text-xs text-[var(--color-muted)] mb-1">
                Corporate HQ
              </dt>
              <dd className="font-medium text-[var(--color-ink)]">
                Badkulla, Nadia
              </dd>
              <dd className="text-[var(--color-ink-2)]">
                West Bengal, India - 741121
              </dd>
            </div>

            <div>
              <dt className="text-xs text-[var(--color-muted)] mb-1">
                Direct Communication
              </dt>
              <dd>
                <a
                  href="mailto:contact@egostix.com"
                  className="font-mono text-[13px] text-[var(--color-accent)] cobalt-link block"
                >
                  contact@egostix.com
                </a>
                <a
                  href="tel:+917319274817"
                  className="font-mono text-[13px] text-[var(--color-accent)] cobalt-link block mt-1"
                >
                  +91 73192 74817
                </a>
              </dd>
            </div>

            <div>
              <dt className="text-xs text-[var(--color-muted)] mb-1">
                Delivery Coverage
              </dt>
              <dd className="font-medium text-[var(--color-ink)]">
                Remote &amp; Distributed
              </dd>
              <dd className="text-[var(--color-ink-2)]">
                Serving clients across India, US, UK, and EU
              </dd>
            </div>
          </dl>
        </section>

        {/* CTA */}
        <section className="flex flex-col items-start justify-between gap-6 border-t border-[var(--color-rule)] pt-10 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
              Let&apos;s build your next system.
            </h2>
            <p className="text-base text-[var(--color-ink-2)]">
              Explore our services or schedule a technical scoping call with an
              engineer.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/service" className="key">
              Explore services
            </Link>
            <Link href="/contact" className="key key--primary">
              <span>Contact engineers</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
};

export default AboutPage;
