"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Home, Layers, Briefcase, Mail, ArrowRight, Search } from "lucide-react";

const quickLinks = [
  {
    title: "Home",
    description: "Return to the main Egostix Media overview.",
    href: "/",
    icon: Home,
  },
  {
    title: "Services & Systems",
    description: "Explore websites, internal tools, creator platforms, and automation.",
    href: "/service",
    icon: Layers,
  },
  {
    title: "Client Work & Portfolio",
    description: "Review shipped web platforms and production case studies.",
    href: "/work",
    icon: Briefcase,
  },
  {
    title: "Contact Engineers",
    description: "Scope a new build or reach our team directly.",
    href: "/contact",
    icon: Mail,
  },
];

export default function NotFoundContent() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredLinks = quickLinks.filter(
    (link) =>
      link.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      link.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="w-full bg-[var(--color-paper)] py-20 lg:py-28">
      <div className="cobalt-container max-w-4xl space-y-10">
        <div className="space-y-4 border-b border-[var(--color-rule)] pb-8">
          <div className="font-mono text-sm font-medium text-[var(--color-accent)] tabular">
            Error 404
          </div>
          <h1 className="font-display text-[clamp(2.25rem,1.6rem+2.4vw,3.5rem)] font-semibold leading-[1.06] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            That page could not be found.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-[var(--color-ink-2)]">
            The link you followed may have moved or no longer exists. Use the
            destinations below to return to the right section.
          </p>
        </div>

        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-3.5 size-4 text-[var(--color-muted)]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter site destinations"
            aria-label="Filter site destinations"
            className="min-h-[44px] w-full rounded-[var(--radius-input)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] pl-10 pr-4 text-sm text-[var(--color-ink)]"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {filteredLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="cut flex items-start justify-between gap-4 p-5 transition-colors duration-150 hover:border-[var(--color-accent)]"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <Icon className="mt-0.5 size-5 shrink-0 text-[var(--color-accent)]" />
                  <div className="space-y-1 min-w-0">
                    <h2 className="font-display text-base font-semibold text-[var(--color-ink)]">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[var(--color-ink-2)]">
                      {item.description}
                    </p>
                  </div>
                </div>
                <ArrowRight className="mt-1 size-4 shrink-0 text-[var(--color-muted)]" />
              </Link>
            );
          })}
        </div>

        <div>
          <Link href="/" className="key key--primary">
            <span>Return to homepage</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
