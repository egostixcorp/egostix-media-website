"use client";

import React, { useState } from "react";
import { useDashboard } from "@/components/Dashboard/DashboardContext";
import { Briefcase, CreditCard, Video } from "lucide-react";

const ServiceCreatorTab = () => {
  const { activeClient } = useDashboard();
  const [billingGateway, setBillingGateway] = useState(
    activeClient?.config?.billingGateway || "Razorpay"
  );
  const [cdnProvider, setCdnProvider] = useState(
    activeClient?.config?.cdnProvider || "Mux CDN"
  );

  const mrrValue = activeClient?.config?.creatorMrr || "Not connected — attach billing webhook";
  const bandwidthValue = activeClient?.config?.cdnBandwidth || "Awaiting live stream telemetry";

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="hm-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Briefcase className="size-5 text-[var(--color-accent)] shrink-0" />
          <span className="text-sm font-display font-semibold text-[var(--color-ink)]">
            Active workspace: {activeClient?.name || "Organization"}
          </span>
        </div>
        <span className="text-xs font-sans font-semibold bg-[var(--color-accent-wash)] text-[var(--color-accent)] border border-[var(--color-accent-2)]/40 px-3 py-1 rounded-[var(--radius-input)] self-start sm:self-auto">
          Creator infrastructure active
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="hm-card p-6 space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-[var(--color-rule)] pb-3">
            <h2 className="text-sm font-display font-semibold text-[var(--color-ink)] flex items-center gap-2">
              <CreditCard className="size-4 text-[var(--color-accent)]" />
              <span>Membership billing gateway</span>
            </h2>
            <select
              value={billingGateway}
              onChange={(e) => setBillingGateway(e.target.value)}
              aria-label="Select billing gateway"
              className="hm-input px-2.5 py-1.5 text-xs font-sans"
            >
              <option value="Razorpay">Razorpay</option>
              <option value="Stripe">Stripe Connect</option>
              <option value="LemonSqueezy">Lemon Squeezy</option>
              <option value="Custom Gateway">Custom Payment API</option>
            </select>
          </div>
          <dl className="space-y-2 text-xs text-[var(--color-ink-2)]">
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--color-muted)]">Selected gateway</dt>
              <dd className="font-mono font-medium text-[var(--color-ink)]">{billingGateway}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--color-muted)]">Verified MRR</dt>
              <dd className="font-mono font-medium text-[var(--color-ink)]">{mrrValue}</dd>
            </div>
          </dl>
        </div>

        <div className="hm-card p-6 space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-[var(--color-rule)] pb-3">
            <h2 className="text-sm font-display font-semibold text-[var(--color-ink)] flex items-center gap-2">
              <Video className="size-4 text-[var(--color-accent)]" />
              <span>Video streaming CDN</span>
            </h2>
            <select
              value={cdnProvider}
              onChange={(e) => setCdnProvider(e.target.value)}
              aria-label="Select video CDN provider"
              className="hm-input px-2.5 py-1.5 text-xs font-sans"
            >
              <option value="Mux CDN">Mux Video CDN</option>
              <option value="Cloudflare Stream">Cloudflare Stream</option>
              <option value="AWS CloudFront">AWS CloudFront OTT</option>
              <option value="Vimeo OTT">Vimeo Enterprise</option>
            </select>
          </div>
          <dl className="space-y-2 text-xs text-[var(--color-ink-2)]">
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--color-muted)]">Active CDN node</dt>
              <dd className="font-mono font-medium text-[var(--color-ink)]">{cdnProvider}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--color-muted)]">Bandwidth telemetry</dt>
              <dd className="font-mono font-medium text-[var(--color-ink)]">{bandwidthValue}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};

export default ServiceCreatorTab;
