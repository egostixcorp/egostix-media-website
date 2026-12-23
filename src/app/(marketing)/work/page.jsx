import React from "react";
import Link from "next/link";
import WorkSection from "@/components/sections/WorkSection";
import { getProjects } from "@/data/work";
import { getSiteConfig } from "@/data/siteConfig";
import JsonLd from "@/components/global/JsonLd";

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
    <main className="w-full px-6 py-24">
      <JsonLd data={workCollectionSchema} />
      <div className="mx-auto max-w-6xl space-y-16">
        {/* Render the Interactive Client Component */}
        <WorkSection
          projects={publicProjects}
          showWorkKpis={siteConfig.showWorkKpis}
          showWorkTechTags={siteConfig.showWorkTechTags}
        />

        {/* Bottom Call to Action (Shared Server-side Component) */}
        <section className="border-t border-neutral-200 pt-12">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div className="space-y-3">
              <h2 className="text-2xl font-mono tracking-tight tablet:text-3xl">
                Ready to build your system?
              </h2>
              <p className="max-w-3xl text-sm font-inter text-neutral-600 leading-relaxed">
                Let&apos;s discuss how we can automate your operations, launch your custom creator platform, 
                or build internal intelligence tooling. We deliver functional prototypes in weeks.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded bg-blue-600 px-6 py-3 text-sm font-mono text-white transition hover:bg-blue-700"
            >
              Start a project
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
};

export default WorkPage;
