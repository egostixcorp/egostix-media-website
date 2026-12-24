"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Send, Loader2, AlertCircle, MailCheck } from "lucide-react";
import InteractiveInquiryButton from "@/components/ui/InteractiveInquiryButton";
import { sendContactAction } from "@/actions/contact";

const serviceOptions = [
  { id: "websites", label: "AI Business Website", tag: "Websites & Intake" },
  { id: "tools", label: "Custom Internal Tool", tag: "Dashboards & ERP" },
  { id: "creator", label: "Creator Infrastructure", tag: "Stripe & Membership" },
  { id: "automation", label: "Workflow Automation", tag: "WhatsApp & CRM Sync" },
  { id: "other", label: "Custom Engineering", tag: "Bespoke Software" },
];

const ContactFormContent = () => {
  const searchParams = useSearchParams();
  const initialSystem = searchParams ? searchParams.get("system") : null;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    org: "",
    systemType: "websites",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (initialSystem && serviceOptions.some((opt) => opt.id === initialSystem)) {
      setFormData((prev) => ({ ...prev, systemType: initialSystem }));
    }
  }, [initialSystem]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await sendContactAction(formData);

      if (res.success) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          org: "",
          systemType: "websites",
          message: "",
        });
      } else {
        setStatus("error");
        setErrorMsg(res.error || "Failed to send message. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("An unexpected network error occurred.");
    }
  };

  const handleInquiryClick = () => {
    const nameInput = document.getElementById("name");
    if (nameInput) {
      nameInput.focus();
      nameInput.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-stretch">
      {/* Left Column: Studio Contact & Location Info */}
      <div className="cut-well flex h-full flex-col justify-between space-y-8 p-6 sm:p-8">
        <div className="space-y-6">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
              Direct engineering desk
            </h2>
            <p className="text-sm leading-relaxed text-[var(--color-ink-2)] sm:text-base">
              Talk directly with the team that builds and maintains your
              software.
            </p>
          </div>

          <dl className="space-y-4 border-t border-[var(--color-rule)] pt-6 text-sm">
            <div>
              <dt className="text-xs font-medium text-[var(--color-muted)] mb-1">
                Direct email
              </dt>
              <dd>
                <a
                  href="mailto:contact@egostix.com"
                  className="font-mono text-[13px] font-medium text-[var(--color-accent)] cobalt-link"
                >
                  contact@egostix.com
                </a>
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-[var(--color-muted)] mb-1">
                Studio phone
              </dt>
              <dd>
                <a
                  href="tel:+917319274817"
                  className="font-mono text-[13px] font-medium text-[var(--color-accent)] cobalt-link"
                >
                  +91 73192 74817
                </a>
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-[var(--color-muted)] mb-1">
                Registered office
              </dt>
              <dd className="text-[var(--color-ink)]">
                Badkulla, Nadia, West Bengal, India - 741121
              </dd>
              <div className="pt-3">
                <InteractiveInquiryButton
                  label="Jump to inquiry form"
                  onClick={handleInquiryClick}
                />
              </div>
            </div>
          </dl>
        </div>

        <div className="rounded-[var(--radius-input)] border border-[var(--color-rule)] bg-[var(--color-paper)] p-4 text-sm text-[var(--color-ink-2)]">
          <strong className="font-semibold text-[var(--color-ink)]">
            Response time:
          </strong>{" "}
          All inquiries receive a direct reply within 24 hours.
        </div>
      </div>

      {/* Right Column: Interactive Contact Form */}
      <div className="cut flex h-full flex-col justify-between p-6 sm:p-8">
        {status === "success" ? (
          <div className="my-auto space-y-6 py-12 text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700">
              <MailCheck className="size-7" />
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                Your inquiry has been received
              </h3>
              <p className="mx-auto max-w-md text-sm leading-relaxed text-[var(--color-ink-2)]">
                We sent a confirmation copy to your email address. Our
                engineers will review your project scope and respond within 24
                hours.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStatus("")}
              className="key key--primary"
            >
              Send another inquiry
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex h-full flex-col justify-between space-y-5"
          >
            <div className="space-y-5">
              {errorMsg && (
                <div className="flex items-start gap-2.5 rounded-[var(--radius-input)] border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
                  <AlertCircle className="mt-0.5 size-4 shrink-0 text-red-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-[var(--color-ink)]"
                  >
                    Your name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Full name"
                    className="min-h-[46px] w-full rounded-[var(--radius-input)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3.5 py-2.5 text-base text-[var(--color-ink)] sm:text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="org"
                    className="block text-sm font-medium text-[var(--color-ink)]"
                  >
                    Organization or business
                  </label>
                  <input
                    type="text"
                    id="org"
                    value={formData.org}
                    onChange={(e) =>
                      setFormData({ ...formData, org: e.target.value })
                    }
                    placeholder="Company, clinic, or brand"
                    className="min-h-[46px] w-full rounded-[var(--radius-input)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3.5 py-2.5 text-base text-[var(--color-ink)] sm:text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[var(--color-ink)]"
                >
                  Work email address *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="name@company.com"
                  className="min-h-[46px] w-full rounded-[var(--radius-input)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3.5 py-2.5 text-base text-[var(--color-ink)] sm:text-sm"
                />
              </div>

              <div className="space-y-2 pt-1">
                <span className="block text-sm font-medium text-[var(--color-ink)]">
                  Service category *
                </span>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {serviceOptions.map((option) => {
                    const isSelected = formData.systemType === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, systemType: option.id })
                        }
                        className={`flex items-center justify-between rounded-[var(--radius-input)] border px-3.5 py-2.5 text-left transition-colors duration-150 ${
                          isSelected
                            ? "border-[var(--color-accent-edge)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                            : "border-[var(--color-rule)] bg-[var(--color-paper-2)] text-[var(--color-ink)] hover:border-[var(--color-accent)]"
                        }`}
                      >
                        <div className="min-w-0 pr-2">
                          <div className="text-sm font-medium truncate">
                            {option.label}
                          </div>
                          <div
                            className={`text-xs truncate ${
                              isSelected
                                ? "text-[var(--color-accent-ink)]/80"
                                : "text-[var(--color-muted)]"
                            }`}
                          >
                            {option.tag}
                          </div>
                        </div>
                        <div
                          className={`flex size-4 shrink-0 items-center justify-center rounded-full border ${
                            isSelected
                              ? "border-white bg-white text-[var(--color-accent)]"
                              : "border-[var(--color-rule-2)] bg-[var(--color-paper)]"
                          }`}
                        >
                          {isSelected && <Check className="size-3 stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-[var(--color-ink)]"
                >
                  Project details and requirements *
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Describe your workflow bottleneck, target launch date, or integrations needed"
                  className="min-h-[120px] w-full resize-y rounded-[var(--radius-input)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3.5 py-2.5 text-base text-[var(--color-ink)] sm:text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="key key--primary w-full mt-4"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  <span>Sending inquiry...</span>
                </>
              ) : (
                <>
                  <span>Submit inquiry</span>
                  <Send className="size-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

const ContactFallback = () => {
  return (
    <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-stretch">
      <div className="cut-well flex h-full flex-col justify-between space-y-6 p-6 sm:p-8">
        <div className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
            Direct engineering desk
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-ink-2)]">
            Reach us directly at contact@egostix.com or +91 73192 74817.
          </p>
        </div>
        <div className="text-xs text-[var(--color-muted)]">
          Badkulla, Nadia, West Bengal, India - 741121
        </div>
      </div>

      <div className="cut p-6 sm:p-8 space-y-4">
        <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
          Loading inquiry form...
        </h3>
        <div className="h-40 rounded-[var(--radius-input)] bg-[var(--color-paper-2)]" />
      </div>
    </div>
  );
};

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="w-full"
      aria-label="Project inquiry"
    >
      <Suspense fallback={<ContactFallback />}>
        <ContactFormContent />
      </Suspense>
    </section>
  );
};

export default ContactSection;
