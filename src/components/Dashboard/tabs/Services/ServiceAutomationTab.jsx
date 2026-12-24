"use client";

import React, { useState } from "react";
import { useDashboard } from "@/components/Dashboard/DashboardContext";
import { TrendingUp, MessageSquare, Activity } from "lucide-react";

const ServiceAutomationTab = () => {
  const { activeClient } = useDashboard();
  const [messagingChannel, setMessagingChannel] = useState(
    activeClient?.config?.messagingChannel || "WhatsApp Cloud API"
  );
  const [syncTarget, setSyncTarget] = useState(
    activeClient?.config?.syncTarget || "External CRM / Database"
  );

  const activeThreads = activeClient?.metrics?.activeChats || "0";

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="hm-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <TrendingUp className="size-5 text-[var(--color-accent)] shrink-0" />
          <span className="text-sm font-display font-semibold text-[var(--color-ink)]">
            Automation workspace: {activeClient?.name || "Organization"}
          </span>
        </div>
        <span className="text-xs font-sans font-semibold bg-[var(--color-accent-wash)] text-[var(--color-accent)] border border-[var(--color-accent-2)]/40 px-3 py-1 rounded-[var(--radius-input)] self-start sm:self-auto">
          Webhook routing ready
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="hm-card p-6 space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-[var(--color-rule)] pb-3">
            <h2 className="text-sm font-display font-semibold text-[var(--color-ink)] flex items-center gap-2">
              <MessageSquare className="size-4 text-[var(--color-accent)]" />
              <span>Messaging channel</span>
            </h2>
            <select
              value={messagingChannel}
              onChange={(e) => setMessagingChannel(e.target.value)}
              aria-label="Select messaging channel"
              className="hm-input px-2.5 py-1.5 text-xs font-sans"
            >
              <option value="WhatsApp Cloud API">WhatsApp API</option>
              <option value="Telegram Bot API">Telegram Bot</option>
              <option value="Slack Webhook">Slack Webhook</option>
              <option value="SMS / Twilio Gateway">SMS / Twilio</option>
            </select>
          </div>
          <dl className="space-y-2 text-xs text-[var(--color-ink-2)]">
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--color-muted)]">Active channel</dt>
              <dd className="font-mono font-medium text-[var(--color-ink)]">{messagingChannel}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--color-muted)]">Active sessions</dt>
              <dd className="font-mono font-medium text-[var(--color-ink)] tabular">{activeThreads} live</dd>
            </div>
          </dl>
        </div>

        <div className="hm-card p-6 space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-[var(--color-rule)] pb-3">
            <h2 className="text-sm font-display font-semibold text-[var(--color-ink)] flex items-center gap-2">
              <Activity className="size-4 text-[var(--color-accent)]" />
              <span>External database sync</span>
            </h2>
            <select
              value={syncTarget}
              onChange={(e) => setSyncTarget(e.target.value)}
              aria-label="Select database sync target"
              className="hm-input px-2.5 py-1.5 text-xs font-sans"
            >
              <option value="External CRM / Database">CRM / Cloud Database</option>
              <option value="EHR / Health Records">EHR / Medical Records</option>
              <option value="ERP / Inventory Systems">ERP / Inventory Ops</option>
              <option value="Custom REST Webhook">Custom REST Gateway</option>
            </select>
          </div>
          <dl className="space-y-2 text-xs text-[var(--color-ink-2)]">
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--color-muted)]">Sync target</dt>
              <dd className="font-mono font-medium text-[var(--color-ink)]">{syncTarget}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--color-muted)]">Transport security</dt>
              <dd className="font-mono font-medium text-[var(--color-ink)]">TLS 1.3 / AES-256</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};

export default ServiceAutomationTab;
