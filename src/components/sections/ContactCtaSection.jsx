import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const ContactCtaSection = () => {
  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="w-full graphite-band border-t border-[var(--color-rule)] py-20 lg:py-24"
    >
      <div className="cobalt-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-8">
            <h2
              id="contact-cta-heading"
              className="font-display text-[clamp(2rem,1.45rem+1.7vw,3rem)] font-semibold leading-[1.08] tracking-[var(--tracking-display)] text-[var(--color-graphite-ink)]"
            >
              Scope a working prototype in 24 hours.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-graphite-muted)]">
              Share the manual workflow, outdated website, or internal tool
              bottleneck slowing down your team. Our engineers respond directly
              with a fixed sprint timeline and quote.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-[var(--color-graphite-muted)]">
              <span className="font-mono text-[13px] text-[var(--color-accent-2)]">
                contact@egostix.com
              </span>
              <span className="font-mono text-[13px]">+91 73192 74817</span>
              <span>Response within 24 hours</span>
            </div>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <Link href="/contact" className="key key--primary w-full sm:w-auto">
              <span>Discuss your project</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCtaSection;
