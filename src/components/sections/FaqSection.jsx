"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqData = [
  {
    question: "How is Egostix Media different from a traditional agency?",
    answer:
      "Traditional agencies rely on billable hours and manual cycles that stretch simple projects across months. Egostix Media works in fixed-scope weekly sprints using modular Next.js and Supabase architecture to ship production websites, internal admin tools, and automations in 2 to 4 weeks.",
  },
  {
    question:
      "What is an AI-powered business website and how does it help operations?",
    answer:
      "Instead of a static brochure site, we build a fast web engine that handles customer intake 24/7. It pairs sub-second Next.js page delivery with context-aware inquiry flows, booking calendars, technical SEO schemas, and direct CRM webhook synchronization.",
  },
  {
    question: "What does your delivery process look like week by week?",
    answer:
      "Every build runs in four checkpoints: Discover (Days 1–3 audit and KPI scoping), Prototype (Days 4–10 interactive preview), Integrate (Days 11–18 database, WhatsApp, and payment connections), and Scale (Day 19+ production cutover and 30-day warranty).",
  },
  {
    question: "What technology stack do you use to engineer systems?",
    answer:
      "We standardize on Next.js, React, TypeScript, and Tailwind CSS on the frontend, Supabase PostgreSQL with Row-Level Security on the backend, and OpenAI or Anthropic models where workflow intelligence is required.",
  },
  {
    question: "Do we own the source code and do you support it post-launch?",
    answer:
      "Yes. Upon final milestone handover you own 100% of your GitHub repository, database instance, and API credentials. Every launch includes a 30-day stability warranty, with optional ongoing SLA retainers.",
  },
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="w-full border-t border-[var(--color-rule)] bg-[var(--color-paper)] py-20 lg:py-28"
      aria-labelledby="faq-heading"
    >
      <div className="cobalt-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-4 lg:col-span-4">
            <h2
              id="faq-heading"
              className="font-display text-[clamp(2rem,1.45rem+1.7vw,3rem)] font-semibold leading-[1.08] tracking-[var(--tracking-display)] text-[var(--color-ink)]"
            >
              Common questions on scope and delivery.
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-ink-2)]">
              Direct answers on timelines, codebase ownership, and technology
              standards.
            </p>
          </div>

          <div className="divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)] lg:col-span-8">
            {faqData.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <article key={item.question} className="py-2">
                  <button
                    type="button"
                    onClick={() => toggleAccordion(index)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left font-display text-base font-medium text-[var(--color-ink)] transition-colors duration-150 hover:text-[var(--color-accent)] sm:text-lg"
                    aria-expanded={isOpen}
                  >
                    <span className="flex items-baseline gap-3.5">
                      <span className="font-mono text-xs text-[var(--color-muted)] tabular shrink-0">
                        0{index + 1}
                      </span>
                      <span>{item.question}</span>
                    </span>
                    <ChevronDown
                      className={`size-4 shrink-0 text-[var(--color-muted)] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[var(--color-accent)]" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 pb-4"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden pl-8 pr-6">
                      <p className="text-base leading-relaxed text-[var(--color-ink-2)]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
