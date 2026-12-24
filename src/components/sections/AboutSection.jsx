import React from "react";
import Link from "next/link";

const principles = [
  {
    title: "Systems, Not Campaigns",
    body: "Static brochures and one-off campaigns decay after launch. We build integrated Next.js applications, Supabase schemas, and automated routing that scale with daily business use.",
  },
  {
    title: "Outcomes Over Output",
    body: "Lines of code and design artifacts only matter when inquiries convert, manual admin hours drop, and response times improve across your operations.",
  },
  {
    title: "Full Ownership From Day One",
    body: "You keep 100% ownership of your codebase, PostgreSQL database, and third-party API credentials without recurring per-seat SaaS lock-in.",
  },
];

const AboutSection = () => {
  return (
    <section
      aria-labelledby="about-heading"
      className="w-full py-20 lg:py-28 bg-[var(--color-paper)]"
    >
      <div className="cobalt-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-5">
            <h2
              id="about-heading"
              className="font-display text-[clamp(2rem,1.45rem+1.7vw,3rem)] font-semibold leading-[1.08] tracking-[var(--tracking-display)] text-[var(--color-ink)]"
            >
              Egostix Media builds software that survives daily operations.
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-[var(--color-ink-2)]">
              Operating under Egostix Engineering Pvt. Ltd., we pair modern web
              engineering with practical AI workflows for clinics, local brands,
              creators, and growing B2B teams.
            </p>

            <p className="max-w-xl text-base leading-relaxed text-[var(--color-ink-2)]">
              Instead of stretching simple builds into multi-month retainers, we
              scope fixed deliverables and ship working software in weekly
              checkpoints.
            </p>

            <div className="pt-1">
              <Link
                href="/about"
                className="font-display text-sm font-medium text-[var(--color-ink)] cobalt-link"
              >
                Read company foundations
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)]">
              {principles.map((principle, index) => (
                <article
                  key={principle.title}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[var(--color-muted)] tabular">
                      0{index + 1}
                    </span>
                    <h3 className="font-display text-lg font-medium text-[var(--color-ink)]">
                      {principle.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-7 text-base leading-relaxed text-[var(--color-ink-2)]">
                    {principle.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
