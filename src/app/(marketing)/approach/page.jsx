import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import JsonLd from "@/components/global/JsonLd";
import CobaltDotBackdrop from "@/components/ui/CobaltDotBackdrop";

export const metadata = {
  title: "Our Approach — Discover, Prototype, Integrate, Scale | Egostix Media",
  description:
    "How we turn complex business problems into reliable operational software in weeks without burying execution under agency process.",
  alternates: {
    canonical: "https://media.egostix.com/approach",
  },
  openGraph: {
    title: "Our Approach — Discover, Prototype, Integrate, Scale | Egostix Media",
    description:
      "How we turn complex business problems into reliable operational software in weeks without burying execution under agency process.",
    url: "https://media.egostix.com/approach",
    type: "website",
  },
};

const steps = [
  {
    step: "01",
    title: "Discover",
    timeframe: "Days 1–3",
    deliverable: "System Architecture Scope & User Journey Map",
    body: "We audit your operational bottlenecks, manual workloads, and data pipelines. Rather than writing a 40-page theoretical document, we isolate the highest-impact problem and define clear targets before writing code.",
    checklist: [
      "Process friction and manual workload audit",
      "Data schema and API integration inventory",
      "Quantifiable KPI targets and sprint milestone schedule",
    ],
  },
  {
    step: "02",
    title: "Prototype",
    timeframe: "Days 4–10",
    deliverable: "Clickable Interactive System Demo",
    body: "Our engineers build a functional proof-of-concept system within 7 to 10 days. Assumptions are validated against real screen flows and business data so you can inspect the interface before full deployment.",
    checklist: [
      "Next.js responsive interactive application",
      "Conversational AI prompts and database schema setup",
      "Stakeholder feedback review and scope lock",
    ],
  },
  {
    step: "03",
    title: "Integrate",
    timeframe: "Days 11–18",
    deliverable: "Live Staging Deployment & Webhook Sync",
    body: "We wire the software into your live business environment. Webhooks connect to CRMs (HubSpot, Supabase), messaging platforms (WhatsApp Cloud API), and payment gateways (Stripe, Razorpay).",
    checklist: [
      "Row-Level Security (RLS) data isolation",
      "Bidirectional calendar, email, and CRM synchronization",
      "Staging environment validation and latency checks",
    ],
  },
  {
    step: "04",
    title: "Scale",
    timeframe: "Days 19+",
    deliverable: "Production Handover & 30-Day Telemetry Warranty",
    body: "We roll out to production cleanly. Automated error monitoring tracks conversion drop-offs and server latency so the system improves with live usage feedback.",
    checklist: [
      "Custom domain, SSL, and edge CDN DNS cutover",
      "Full GitHub repository and database ownership handover",
      "30-day post-launch monitoring and stability warranty",
    ],
  },
];

const guarantees = [
  {
    title: "Fixed Scope & Pricing Guarantee",
    body: "No surprise invoices or ballooning hourly fees. We quote fixed sprint investments based on written deliverables.",
  },
  {
    title: "100% Code & Data Ownership",
    body: "You own all code repositories, database instances, and API credentials without proprietary lock-in.",
  },
  {
    title: "Rapid 7-Day First Checkpoint",
    body: "You inspect and test running software within the first 7 to 10 business days, eliminating speculative risk.",
  },
];

const approachSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Egostix Media Engineering & Delivery Model",
  description:
    "A repeatable four-stage software operating model: Discover, Prototype, Integrate, and Scale.",
  step: steps.map((s, idx) => ({
    "@type": "HowToStep",
    position: idx + 1,
    name: s.title,
    text: s.body,
  })),
};

const ApproachPage = () => {
  return (
    <main className="w-full py-24 bg-[var(--color-paper)] text-[var(--color-ink)]">
      <JsonLd data={approachSchema} />
      <div className="cobalt-container space-y-20">
        {/* Header */}
        <section className="space-y-5 border-b border-[var(--color-rule)] pb-10 pt-6">
          <h1 className="max-w-4xl font-display text-[clamp(2.25rem,1.6rem+2.5vw,4rem)] font-semibold leading-[1.04] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            Engineering outcomes, not output.
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-[var(--color-ink-2)]">
            We do not sell billable hours or disconnected decks. We execute
            through a four-stage model that turns operational bottlenecks into
            reliable production software.
          </p>
        </section>

        {/* 4-Step Operating Model */}
        <section className="space-y-8">
          <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
            Four-stage operating model
          </h2>

          <ol className="grid gap-6 md:grid-cols-2">
            {steps.map((step) => (
              <li
                key={step.title}
                className="cut flex flex-col justify-between p-6 sm:p-8 space-y-5 transition-colors duration-150 hover:border-[var(--color-accent)]"
              >
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between border-b border-[var(--color-rule)] pb-3">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-sm font-medium text-[var(--color-accent)] tabular">
                        {step.step}
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                        {step.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[var(--color-muted)] tabular">
                      {step.timeframe}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--color-ink-2)] sm:text-base">
                    {step.body}
                  </p>

                  <div className="space-y-2 border-t border-[var(--color-rule)] pt-4">
                    <h4 className="font-display text-xs font-semibold text-[var(--color-muted)]">
                      Phase checkpoints
                    </h4>
                    <ul className="space-y-2 text-sm text-[var(--color-ink-2)]">
                      {step.checklist.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--color-accent)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-[var(--color-rule)] pt-4 text-xs text-[var(--color-muted)]">
                  <span className="font-semibold text-[var(--color-ink)]">
                    Milestone deliverable:
                  </span>{" "}
                  {step.deliverable}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Guarantees */}
        <section className="space-y-8 border-t border-[var(--color-rule)] pt-14">
          <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
            Commitments on every project
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {guarantees.map((g, idx) => (
              <div key={idx} className="cut-well p-6 space-y-2.5">
                <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
                  {g.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-ink-2)]">
                  {g.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="cut-well relative overflow-hidden p-6 sm:p-8">
          <CobaltDotBackdrop shape="spiral" opacity={0.28} />
          <div className="relative z-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
                Ready to review your system requirements?
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-[var(--color-ink-2)]">
                Share your operational workflow or project brief. We return with
                an architecture plan and prototype timeline within 24–48 hours.
              </p>
            </div>

            <Link href="/contact" className="key key--primary shrink-0">
              <span>Start discovery</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
};

export default ApproachPage;
