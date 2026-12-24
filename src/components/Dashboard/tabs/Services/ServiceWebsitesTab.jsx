"use client";

import React, { useState } from "react";
import { useDashboard } from "@/components/Dashboard/DashboardContext";
import { Shield } from "lucide-react";

const ServiceWebsitesTab = () => {
  const { activeClient } = useDashboard();
  const [crmProvider, setCrmProvider] = useState(
    activeClient?.config?.crmProvider || "HubSpot"
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="hm-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Shield className="size-5 text-[var(--color-accent)] shrink-0" />
          <span className="text-sm font-display font-semibold text-[var(--color-ink)]">
            Web node: {activeClient?.name || "Organization"}
          </span>
        </div>
        <span className="text-xs font-sans font-semibold bg-[var(--color-accent-wash)] text-[var(--color-accent)] border border-[var(--color-accent-2)]/40 px-3 py-1 rounded-[var(--radius-input)] self-start sm:self-auto">
          Edge deployment active
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="hm-card p-6 space-y-4">
          <h2 className="text-sm font-display font-semibold text-[var(--color-ink)] border-b border-[var(--color-rule)] pb-3">
            CRM synchronization
          </h2>
          <div className="space-y-3 text-xs">
            <div>
              <label
                htmlFor="crm-provider-select"
                className="block text-xs font-medium text-[var(--color-ink-2)] mb-1.5"
              >
                Active CRM provider
              </label>
              <select
                id="crm-provider-select"
                value={crmProvider}
                onChange={(e) => setCrmProvider(e.target.value)}
                className="hm-input w-full px-3 py-2 font-sans text-xs"
              >
                <option value="HubSpot">HubSpot CRM</option>
                <option value="Salesforce">Salesforce Cloud</option>
                <option value="Zoho">Zoho CRM</option>
                <option value="Custom CRM Webhook">Custom CRM / REST Webhook</option>
              </select>
            </div>
            <div className="hm-well p-3 font-mono text-xs text-[var(--color-ink-2)] space-y-1">
              <p>Selected gateway: <strong className="text-[var(--color-ink)]">{crmProvider}</strong></p>
              <p>Webhook pipeline: Active on form submission</p>
            </div>
          </div>
        </div>

        <div className="hm-card p-6 space-y-4">
          <h2 className="text-sm font-display font-semibold text-[var(--color-ink)] border-b border-[var(--color-rule)] pb-3">
            SEO &amp; indexing pipeline
          </h2>
          <dl className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between text-[var(--color-ink-2)]">
              <dt>Dynamic XML sitemap</dt>
              <dd className="font-mono font-medium text-[var(--color-accent)]">
                /sitemap.xml active
              </dd>
            </div>
            <div className="flex items-center justify-between text-[var(--color-ink-2)]">
              <dt>Robots.txt policy</dt>
              <dd className="font-mono font-medium text-[var(--color-accent)]">
                /robots.txt active
              </dd>
            </div>
            <div className="flex items-center justify-between text-[var(--color-ink-2)]">
              <dt>GA4 property ID</dt>
              <dd className="font-mono font-medium text-[var(--color-muted)]">
                {activeClient?.gaPropertyId || "Not configured"}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};

export default ServiceWebsitesTab;
