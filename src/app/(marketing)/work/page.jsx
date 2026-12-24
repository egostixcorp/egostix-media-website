import React from "react";
import Link from "next/link";
import WorkSection from "@/components/sections/WorkSection";
import { getProjects } from "@/data/work";
import { getSiteConfig } from "@/data/siteConfig";
import JsonLd from "@/components/global/JsonLd";
import CobaltDotBackdrop from "@/components/ui/CobaltDotBackdrop";
import { ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Our Work & Systems Portfolio | Egostix Media",
  description:
    "Explore production AI systems, custom internal tools, workflow automations, and botanical e-commerce platforms shipped by Egostix Media.",
  alternates: {
    canonical: "https://media.egostix.com/work",
  },
  openGraph: {
    title: "Our Work & Systems Portfolio | Egostix Media",
    description:
      "Explore production AI systems, custom internal tools, workflow automations, and botanical e-commerce platforms shipped by Egostix Media.",
    url: "https://media.egostix.com/work",
    type: "website",
  },
};

const workCollectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Our Work & Systems Portfolio | Egostix Media",
  description:
    "Explore production AI systems, custom internal tools, workflow automations, and botanical e-commerce platforms shipped by Egostix Media.",
  url: "https://media.egostix.com/work",
  provider: {
    "@type": "Organization",
    name: "Egostix Media",
    url: "https://media.egostix.com",
  },
};

const WorkPage = () => {
  const publicProjects = getProjects();
  const siteConfig = getSiteConfig();

  return (
    <main className="w-full py-24 bg-[var(--color-paper)]">
      <JsonLd data={workCollectionSchema} />
      <div className="cobalt-container space-y-16">
        <WorkSection
          projects={publicProjects}
          showWorkKpis={siteConfig.showWorkKpis}
          showWorkTechTags={siteConfig.showWorkTechTags}
        />

        <section className="cut-well relative overflow-hidden p-6 sm:p-8">
          <CobaltDotBackdrop shape="diamond" opacity={0.28} />
          <div className="relative z-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
                Ready to build your system?
              </h2>
              <p className="max-w-3xl text-base leading-relaxed text-[var(--color-ink-2)]">
                Share the operational workflow or storefront bottleneck you want
                to fix. We deliver functional prototypes within weeks.
              </p>
            </div>

            <Link href="/contact" className="key key--primary shrink-0">
              <span>Start a project</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
};

export default WorkPage;
