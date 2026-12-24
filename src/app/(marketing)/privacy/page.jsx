import React from "react";
import JsonLd from "@/components/global/JsonLd";

export const metadata = {
  title: "Privacy Policy | Egostix Media",
  description:
    "Data governance practices and engagement terms of Egostix Media, an Egostix Engineering company.",
  alternates: {
    canonical: "https://media.egostix.com/privacy",
  },
  openGraph: {
    title: "Privacy Policy | Egostix Media",
    description:
      "Data governance practices and engagement terms of Egostix Media, an Egostix Engineering company.",
    url: "https://media.egostix.com/privacy",
    type: "website",
  },
};

const privacySchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Privacy Policy | Egostix Media",
  description:
    "Data governance practices and engagement terms of Egostix Media, an Egostix Engineering company.",
  url: "https://media.egostix.com/privacy",
};

const PrivacyPage = () => {
  return (
    <main className="w-full py-24 bg-[var(--color-paper)] text-[var(--color-ink)]">
      <JsonLd data={privacySchema} />
      <div className="mx-auto max-w-4xl px-6 space-y-12">
        <section className="space-y-3 border-b border-[var(--color-rule)] pb-8 pt-8">
          <h1 className="font-display text-3xl font-semibold tracking-[var(--tracking-display)] sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="font-mono text-xs text-[var(--color-muted)] tabular">
            Last updated: June 19, 2026
          </p>
        </section>

        {/* Introduction */}
        <section className="space-y-4 text-sm leading-relaxed text-[var(--color-ink-2)]">
          <p>
            Egostix Media (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is an AI-native media and software studio operating under <strong className="text-[var(--color-ink)]">Egostix Engineering Pvt. Ltd.</strong> We build, deploy, and scale digital products, automation engines, creator infrastructure, and business websites.
          </p>
          <p>
            This Privacy Policy outlines how we collect, process, and protect information when you engage our services, visit our website (media.egostix.com), or use the custom applications, automation workflows, and websites we engineer for your business.
          </p>
        </section>

        {/* Section 1 */}
        <section className="space-y-4 text-sm text-[var(--color-ink-2)]">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
            1. Information We Collect
          </h2>
          <p className="leading-relaxed">
            Depending on how you interact with our studio and systems, we may collect the following categories of data:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong className="text-[var(--color-ink)]">Client Information:</strong> Contact details (names, business emails, phone numbers), billing credentials, and company profiles necessary to deliver development and automation services.
            </li>
            <li>
              <strong className="text-[var(--color-ink)]">Integration &amp; API Keys:</strong> Temporary developer access to third-party accounts (e.g., Supabase, WhatsApp Business API, CRM endpoints, OpenAI/Anthropic developers dashboard) during the setup, testing, and deployment phases.
            </li>
            <li>
              <strong className="text-[var(--color-ink)]">Analytics &amp; Deployed Metadata:</strong> Event metrics and interaction logs generated on websites or apps built by Egostix Media to measure system optimization, lead capture reliability, and pipeline status.
            </li>
          </ul>
        </section>

        {/* Section 2 */}
        <section className="space-y-4 text-sm text-[var(--color-ink-2)]">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
            2. How We Use Your Data
          </h2>
          <p className="leading-relaxed">
            We use collected data strictly to build, operate, and maintain dependable digital systems:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong className="text-[var(--color-ink)]">To Build &amp; Deploy Systems:</strong> Designing, prototyping, and integrating custom databases, internal dashboards, and customer acquisition platforms.
            </li>
            <li>
              <strong className="text-[var(--color-ink)]">Automation Optimization:</strong> Orchestrating and auditing automatic workflow integrations, email triggers, and chat sequences to ensure zero failure rates.
            </li>
            <li>
              <strong className="text-[var(--color-ink)]">Diagnostics and Security:</strong> Analyzing server logs and system exceptions to diagnose crashes, maintain high availability, and prevent security vulnerabilities.
            </li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="space-y-4 text-sm text-[var(--color-ink-2)]">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
            3. Data Sharing &amp; Third-Party Processors
          </h2>
          <p className="leading-relaxed">
            As an AI-native studio, our engineered systems interface with premium external subprocessors. We do not sell your data. We share data only to the extent required to execute our automation workflows:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong className="text-[var(--color-ink)]">AI Services &amp; Large Language Models:</strong> Deployed applications route prompt and contextual metadata through secure enterprise APIs (e.g., Anthropic Claude API, OpenAI API). We configure these integrations to prevent data from being used to train foundation models.
            </li>
            <li>
              <strong className="text-[var(--color-ink)]">Database &amp; Hosting Providers:</strong> We primarily utilize Supabase, Vercel, and other cloud providers to host client software and media systems, secured under industry-standard encryption protocols.
            </li>
            <li>
              <strong className="text-[var(--color-ink)]">Operational Automation:</strong> We coordinate webhook integrations with communications platforms (e.g., Twilio, WhatsApp Business) to run real-time messaging sequences.
            </li>
          </ul>
        </section>

        {/* Section 4 */}
        <section className="space-y-4 text-sm text-[var(--color-ink-2)]">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
            4. Security Standards
          </h2>
          <p className="leading-relaxed">
            We implement strict operational security controls to prevent unauthorized access or disclosure:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Secure credential management and database credential rotation.</li>
            <li>Use of industry-approved HTTPS standards for data transmission and SSL encryption.</li>
            <li>Encouraged sandbox environments for prototype workflows to isolate sensitive client systems.</li>
          </ul>
        </section>

        {/* Section 5 */}
        <section className="space-y-4 text-sm text-[var(--color-ink-2)]">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
            5. Your Governance Rights
          </h2>
          <p className="leading-relaxed">
            You maintain full ownership of your data parameters. At any time, you can request access to, correction of, or deletion of any client accounts, system logs, or technical configurations stored in our development registries by contacting us.
          </p>
        </section>

        {/* Section 6 */}
        <section className="space-y-4 border-t border-[var(--color-rule)] pt-8 text-sm text-[var(--color-ink-2)]">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
            Contact &amp; Coordination
          </h2>
          <p className="leading-relaxed">
            If you have questions regarding this Privacy Policy or wish to review data handling logs, please reach out to us:
          </p>
          <div className="font-mono text-sm mt-2 space-y-2">
            <p><strong className="text-[var(--color-ink)]">Email:</strong> <a href="mailto:contact@egostix.com" className="text-[var(--color-accent)] hover:underline">contact@egostix.com</a></p>
            <p><strong className="text-[var(--color-ink)]">Studio URI:</strong> <a href="https://media.egostix.com" target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent)] hover:underline">media.egostix.com</a></p>
            <p><strong className="text-[var(--color-ink)]">Corporate:</strong> Egostix Engineering Pvt. Ltd., Badkulla, West Bengal, India</p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default PrivacyPage;
