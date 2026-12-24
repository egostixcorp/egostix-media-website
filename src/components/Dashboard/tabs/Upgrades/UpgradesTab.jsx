"use client";

import React, { useState } from "react";
import { useDashboard } from "@/components/Dashboard/DashboardContext";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter
} from "@/components/ui/sheet";
import {
  Layers,
  Sparkles,
  Shield,
  Database,
  MessageSquare,
  Video,
  Activity,
  CheckCircle2,
  Clock,
  ArrowRight,
  ChevronRight
} from "lucide-react";

const availableModules = [
  {
    id: "ai-website",
    name: "AI Business Website & Growth Engine",
    category: "Marketing & Lead Engine",
    icon: Shield,
    badge: "99.9% SLA",
    color: "text-[var(--color-accent)] bg-[var(--color-accent-wash)] border-[var(--color-accent-2)]/40",
    description: "High-performance dynamic site with built-in Google Search Console indexing, automated sitemaps, and custom AI lead chat concierges."
  },
  {
    id: "pulse-erp",
    name: "Custom AI Internal Tools & ERP Platform",
    category: "Operations & Logistics",
    icon: Database,
    badge: "Scalable Cloud Architecture",
    color: "text-[var(--color-accent)] bg-[var(--color-accent-wash)] border-[var(--color-accent-2)]/40",
    description: "Custom internal ERP and operations dashboard with real-time stock control, high-availability database ops, and fleet logistics routing."
  },
  {
    id: "whatsapp-bot",
    name: "Omnichannel AI Messaging Concierge",
    category: "Workflow Automation",
    icon: MessageSquare,
    badge: "Multi-Platform API",
    color: "text-[var(--color-accent)] bg-[var(--color-accent-wash)] border-[var(--color-accent-2)]/40",
    description: "Automated messaging triggers across WhatsApp, Telegram, SMS, or custom webhooks with instant AI customer qualification and CRM sync."
  },
  {
    id: "mux-stripe",
    name: "Creator Infrastructure & Video Streaming CDN",
    category: "Media Streaming & Monetization",
    icon: Video,
    badge: "Adaptive Streaming CDN",
    color: "text-[var(--color-accent)] bg-[var(--color-accent-wash)] border-[var(--color-accent-2)]/40",
    description: "Custom membership subscription billing gateway paired with adaptive video streaming CDN architecture and member portals."
  },
  {
    id: "ehr-medical",
    name: "Enterprise Database & System Synchronization",
    category: "Enterprise Infrastructure",
    icon: Activity,
    badge: "Enterprise Security",
    color: "text-[var(--color-accent)] bg-[var(--color-accent-wash)] border-[var(--color-accent-2)]/40",
    description: "Secure real-time bidirectional synchronization between web endpoints and internal databases, CRM, EHR, ERP, or legacy systems."
  }
];

const UpgradesTab = () => {
  const { activeClient, role, serviceUpgrades, requestUpgrade } = useDashboard();
  const [activeModuleForSheet, setActiveModuleForSheet] = useState(null);
  const [description, setDescription] = useState("");
  const [slaTier, setSlaTier] = useState("Standard (48h Deployment)");

  const clientUpgrades = role === "client"
    ? serviceUpgrades.filter((u) => u.clientSlug === activeClient?.slug)
    : serviceUpgrades;

  const handleOpenSheet = (module) => {
    setActiveModuleForSheet(module);
    setDescription("");
  };

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    if (!description.trim() || !activeModuleForSheet) return;

    requestUpgrade(activeModuleForSheet.name, `${description} [SLA: ${slaTier}]`);
    setActiveModuleForSheet(null);
    setDescription("");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Available Infrastructure Catalog Grid */}
      <div className="space-y-4">
        <h2 className="text-sm font-display font-semibold text-[var(--color-ink)]">
          Available infrastructure service catalog
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {availableModules.map((module) => {
            const Icon = module.icon;

            return (
              <div
                key={module.id}
                className="hm-card p-6 flex flex-col justify-between space-y-4 hover:border-[var(--color-accent)] transition-colors duration-150"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <span className={`p-2 rounded-[var(--radius-input)] border ${module.color}`}>
                      <Icon className="size-5" />
                    </span>
                    <span className="text-[9px] font-mono font-bold bg-[var(--color-paper-2)] border border-[var(--color-rule)] text-[var(--color-ink-2)] rounded-[var(--radius-input)] px-2.5 py-0.5">
                      {module.badge}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-[var(--color-muted)] uppercase font-semibold">
                      {module.category}
                    </span>
                    <h5 className="text-sm font-display font-bold text-[var(--color-ink)] leading-snug mt-0.5">
                      {module.name}
                    </h5>
                  </div>

                  <p className="text-xs text-[var(--color-ink-2)] font-sans leading-relaxed">
                    {module.description}
                  </p>
                </div>

                <button
                  onClick={() => handleOpenSheet(module)}
                  className="hm-btn-primary w-full py-2.5 px-4 font-mono font-semibold text-xs flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <span>Provision Module</span>
                  <ChevronRight className="size-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Slide-Over Sheet Component for Provisioning Module */}
      <Sheet open={!!activeModuleForSheet} onOpenChange={(open) => !open && setActiveModuleForSheet(null)}>
        <SheetContent side="right" className="w-full sm:max-w-md bg-[var(--color-paper)] text-[var(--color-ink)] border-l border-[var(--color-rule)] p-6 overflow-y-auto space-y-6">
          {activeModuleForSheet && (
            <>
              <SheetHeader className="text-left space-y-2 border-b border-[var(--color-rule)] pb-4">
                <div className="flex items-center gap-2">
                  <span className={`p-1.5 rounded-[var(--radius-input)] border ${activeModuleForSheet.color}`}>
                    <Sparkles className="size-4" />
                  </span>
                  <SheetTitle className="text-base font-display font-bold text-[var(--color-ink)]">
                    Provision Infrastructure Request
                  </SheetTitle>
                </div>
                <SheetDescription className="text-xs text-[var(--color-ink-2)] font-sans">
                  Target Module: <strong className="text-[var(--color-ink)]">{activeModuleForSheet.name}</strong>
                </SheetDescription>
              </SheetHeader>

              <form onSubmit={handleRequestSubmit} className="space-y-4 text-xs font-sans">
                <div className="hm-well p-4 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-[var(--color-muted)] font-bold">Module Summary</span>
                  <p className="text-xs font-medium text-[var(--color-ink-2)]">{activeModuleForSheet.description}</p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[11px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
                    Target Deployment SLA Tier
                  </label>
                  <select
                    value={slaTier}
                    onChange={(e) => setSlaTier(e.target.value)}
                    className="hm-input w-full px-3 py-2.5 text-xs font-mono min-h-[44px]"
                  >
                    <option value="Standard (48h Deployment)">Standard Tier (48h Deployment)</option>
                    <option value="Priority (24h Express)">Priority Tier (24h Express Deploy)</option>
                    <option value="Custom Cluster (Dedicated)">Custom Dedicated Cluster</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[11px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
                    Business Requirements &amp; Technical Scope *
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Describe operational workflow bottlenecks or desired custom integrations..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="hm-input w-full px-3 py-2.5 text-xs"
                  />
                </div>

                <SheetFooter className="pt-4 border-t border-[var(--color-rule)] flex flex-row justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveModuleForSheet(null)}
                    className="hm-btn-secondary px-4 py-2.5 font-mono text-xs min-h-[44px]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="hm-btn-primary px-5 py-2.5 font-mono font-semibold text-xs min-h-[44px]"
                  >
                    Submit Provisioning Ticket
                  </button>
                </SheetFooter>
              </form>
            </>
          )}
        </SheetContent>
      </Sheet>

      {/* Active Upgrade Requests Section */}
      <div className="space-y-4">
        <h4 className="text-xs font-display font-bold text-[var(--color-ink)] uppercase tracking-wider">
          Active Upgrade Tickets ({clientUpgrades.length})
        </h4>

        {clientUpgrades.length === 0 ? (
          <div className="hm-card p-8 text-center text-[var(--color-muted)] font-mono text-xs">
            No upgrade requests recorded. Select a module above to submit a provisioning ticket.
          </div>
        ) : (
          <div className="space-y-3">
            {clientUpgrades.map((item) => (
              <div
                key={item.id}
                className="hm-card p-5 space-y-3 hover:border-[var(--color-rule-2)] transition"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h5 className="text-sm font-display font-bold text-[var(--color-ink)]">
                      {item.serviceName}
                    </h5>
                    <span className="text-[10px] font-mono text-[var(--color-muted)]">
                      Requested by: {item.clientSlug}
                    </span>
                  </div>
                  <span
                    className={`text-[9px] font-mono uppercase font-bold px-2.5 py-1 rounded-[var(--radius-input)] border ${
                      item.status === "Approved" || item.status === "Active"
                        ? "bg-[var(--color-accent)] text-[var(--color-accent-ink)] border-[var(--color-accent-edge)]"
                        : "bg-[var(--color-accent-wash)] text-[var(--color-accent)] border-[var(--color-accent-2)]/40"
                    }`}
                  >
                    {item.status || "In Assessment"}
                  </span>
                </div>

                <p className="text-xs text-[var(--color-ink-2)] font-sans leading-relaxed">
                  {item.description}
                </p>

                <div className="pt-2 border-t border-[var(--color-rule)] flex items-center justify-between text-[10px] font-mono text-[var(--color-muted)]">
                  <span>Submitted: {item.date || "Today"}</span>
                  <span>Egostix Engineering Assessment</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UpgradesTab;
