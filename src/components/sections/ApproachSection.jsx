import React from "react";
import Link from "next/link";

const steps = [
  {
    id: "01",
    title: "Discover",
    window: "Days 1–3",
    line: "Audit operational bottlenecks, manual spreadsheets, and API constraints before writing application code.",
  },
  {
    id: "02",
    title: "Prototype",
    window: "Days 4–10",
    line: "Ship a clickable Next.js interface and initial database schema so you validate real flows early.",
  },
  {
    id: "03",
    title: "Integrate",
    window: "Days 11–18",
    line: "Connect live payments, WhatsApp Cloud API triggers, email workflows, and CRM webhooks with RLS isolation.",
  },
  {
    id: "04",
    title: "Scale",
    window: "Days 19+",
    line: "Cut over custom domains, hand over repository ownership, and monitor production health for 30 days.",
  },
];

const ApproachSection = () => {
  return (
    <section
      aria-labelledby="approach-heading"
      className="w-full border-y border-[var(--color-rule)] bg-[var(--color-paper-2)] py-20 lg:py-28"
    >
      <div className="cobalt-container space-y-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="approach-heading"
              className="font-display text-[clamp(2rem,1.45rem+1.7vw,3rem)] font-semibold leading-[1.08] tracking-[var(--tracking-display)] text-[var(--color-ink)]"
            >
              Four fixed stages from audit to production handover.
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col items-start gap-3 lg:items-end lg:text-right">
            <p className="max-w-md text-base leading-relaxed text-[var(--color-ink-2)]">
              Predictable weekly milestones without vague hourly billing or
              runaway scope.
            </p>
            <Link
              href="/approach"
              className="font-display text-sm font-medium text-[var(--color-ink)] cobalt-link"
            >
              Inspect full delivery schedule
            </Link>
          </div>
        </div>

        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li
              key={step.id}
              className="cut flex flex-col justify-between p-6 space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[var(--color-rule)] pb-3">
                  <span className="font-mono text-sm font-medium text-[var(--color-accent)] tabular">
                    Stage {step.id}
                  </span>
                  <span className="font-mono text-xs text-[var(--color-muted)] tabular">
                    {step.window}
                  </span>
                </div>
                <h3 className="font-display text-xl font-medium text-[var(--color-ink)]">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-ink-2)]">
                  {step.line}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ApproachSection;
