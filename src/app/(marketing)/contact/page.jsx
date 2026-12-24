import React from "react";
import ContactSection from "@/components/sections/ContactSection";
import JsonLd from "@/components/global/JsonLd";

export const metadata = {
  title: "Contact Us & Scope Your System | Egostix Media",
  description:
    "Connect with Egostix Media engineers to outline workflow bottlenecks, scope custom tools, and map out a fixed-timeline prototype.",
  alternates: {
    canonical: "https://media.egostix.com/contact",
  },
  openGraph: {
    title: "Contact Us & Scope Your System | Egostix Media",
    description:
      "Connect with Egostix Media engineers to outline workflow bottlenecks, scope custom tools, and map out a fixed-timeline prototype.",
    url: "https://media.egostix.com/contact",
    type: "website",
  },
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Egostix Media",
  description:
    "Contact engineering coordinates for Egostix Media to scope AI business websites, internal tools, creator infrastructure, and workflow automations.",
  url: "https://media.egostix.com/contact",
  mainEntity: {
    "@type": "Organization",
    name: "Egostix Media",
    telephone: "+91-73192-74817",
    email: "contact@egostix.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Badkulla",
      addressLocality: "Nadia",
      addressRegion: "West Bengal",
      postalCode: "741121",
      addressCountry: "IN",
    },
  },
};

const ContactPage = () => {
  return (
    <main className="w-full py-24 bg-[var(--color-paper)] text-[var(--color-ink)]">
      <JsonLd data={contactPageSchema} />
      <div className="cobalt-container space-y-12">
        <section className="space-y-5 border-b border-[var(--color-rule)] pb-10 pt-6">
          <h1 className="max-w-4xl font-display text-[clamp(2.25rem,1.6rem+2.5vw,4rem)] font-semibold leading-[1.04] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            Contact us to scope your system.
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-[var(--color-ink-2)]">
            Share the operational bottleneck, storefront upgrade, or internal tool
            you want built. Our engineers respond within 24 to 48 hours with a
            clear timeline and fixed quote.
          </p>
        </section>

        <ContactSection />
      </div>
    </main>
  );
};

export default ContactPage;
