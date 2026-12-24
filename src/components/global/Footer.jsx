import React from "react";
import Link from "next/link";
import Image from "next/image";
import InteractiveInquiryButton from "@/components/ui/InteractiveInquiryButton";

const navigationLinks = [
  { label: "About", route: "/about" },
  { label: "Services", route: "/service" },
  { label: "Work", route: "/work" },
  { label: "Approach", route: "/approach" },
  { label: "Blog", route: "/blog" },
  { label: "Contact", route: "/contact" },
];

const serviceLinks = [
  { label: "AI Business Websites", route: "/services/ai-business-websites" },
  { label: "Custom Internal Tools", route: "/services/custom-internal-tools" },
  { label: "Creator Infrastructure", route: "/services/creator-platforms" },
  { label: "Workflow Automation", route: "/services/workflow-automation" },
];

const Footer = () => {
  return (
    <footer className="w-full border-t border-[var(--color-rule)] bg-[var(--color-paper-2)] py-14">
      <div className="cobalt-container space-y-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="flex flex-col space-y-4">
            <Link
              href="/"
              aria-label="Egostix Media Home"
              className="inline-block w-32 overflow-hidden"
            >
              <Image
                src="/egostix-media-trans.png"
                alt="Egostix Media"
                width={150}
                height={50}
                className="h-auto w-full object-contain"
              />
            </Link>
            <p className="text-sm font-medium text-[var(--color-ink)]">
              Where imagination meets intelligence.
            </p>
            <p className="text-sm leading-relaxed text-[var(--color-ink-2)]">
              An AI-native productized software and media studio under Egostix
              Engineering Pvt. Ltd. We build operational systems that scale.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="flex flex-col space-y-3.5">
            <h2 className="font-display text-sm font-semibold text-[var(--color-ink)]">
              Navigation
            </h2>
            <nav aria-label="Footer navigation" className="flex flex-col space-y-2.5 text-sm">
              {navigationLinks.map((item) => (
                <Link
                  key={item.route}
                  href={item.route}
                  className="w-fit text-[var(--color-ink-2)] cobalt-link"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services Column */}
          <div className="flex flex-col space-y-3.5">
            <h2 className="font-display text-sm font-semibold text-[var(--color-ink)]">
              Systems &amp; Services
            </h2>
            <nav aria-label="Footer services navigation" className="flex flex-col space-y-2.5 text-sm">
              {serviceLinks.map((item) => (
                <Link
                  key={item.route}
                  href={item.route}
                  className="w-fit text-[var(--color-ink-2)] cobalt-link"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col space-y-3.5">
            <h2 className="font-display text-sm font-semibold text-[var(--color-ink)]">
              Direct Contact
            </h2>
            <div className="flex flex-col space-y-2.5 text-sm text-[var(--color-ink-2)]">
              <a
                href="mailto:contact@egostix.com"
                className="w-fit font-mono text-[13px] text-[var(--color-ink)] cobalt-link"
              >
                contact@egostix.com
              </a>
              <a
                href="tel:+917319274817"
                className="w-fit font-mono text-[13px] text-[var(--color-ink)] cobalt-link"
              >
                +91 73192 74817
              </a>
              <p className="pt-1 text-sm leading-relaxed text-[var(--color-muted)]">
                Badkulla, Nadia, West Bengal, India - 741121
              </p>
              <div className="pt-2">
                <InteractiveInquiryButton
                  label="Start a Project"
                  className="w-full sm:w-auto"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Colophon */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--color-rule)] pt-6 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Egostix Engineering Pvt. Ltd.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>Egostix Media Studio</span>
            <Link href="/privacy" className="text-[var(--color-ink-2)] cobalt-link">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-[var(--color-ink-2)] cobalt-link">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
