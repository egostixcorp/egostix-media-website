"use client";

import React, { useState } from "react";
import { useDashboard } from "@/components/Dashboard/DashboardContext";
import { Layers, Database, Navigation } from "lucide-react";

const ServiceToolsTab = () => {
  const { activeClient } = useDashboard();
  const [dbEngine, setDbEngine] = useState(
    activeClient?.config?.dbEngine || "PostgreSQL"
  );

  const connectedNodes = activeClient?.config?.fleetNodes || "0 (awaiting endpoint setup)";

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="hm-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Layers className="size-5 text-[var(--color-accent)] shrink-0" />
          <span className="text-sm font-display font-semibold text-[var(--color-ink)]">
            Internal tools workspace: {activeClient?.name || "Organization"}
          </span>
        </div>
        <span className="text-xs font-sans font-semibold bg-[var(--color-accent-wash)] text-[var(--color-accent)] border border-[var(--color-accent-2)]/40 px-3 py-1 rounded-[var(--radius-input)] self-start sm:self-auto">
          Supabase RLS enabled
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="hm-card p-6 space-y-4">
          <h2 className="text-sm font-display font-semibold text-[var(--color-ink)] border-b border-[var(--color-rule)] pb-3 flex items-center gap-2">
            <Database className="size-4 text-[var(--color-accent)]" />
            <span>Database architecture</span>
          </h2>
          <div className="space-y-3 text-xs">
            <div>
              <label
                htmlFor="db-engine-select"
                className="block text-xs font-medium text-[var(--color-ink-2)] mb-1.5"
              >
                Active database engine
              </label>
              <select
                id="db-engine-select"
                value={dbEngine}
                onChange={(e) => setDbEngine(e.target.value)}
                className="hm-input w-full px-3 py-2 font-sans text-xs"
              >
                <option value="PostgreSQL">PostgreSQL Cloud (Primary)</option>
                <option value="MySQL">MySQL Enterprise Cluster</option>
                <option value="MongoDB">MongoDB Atlas Cluster</option>
                <option value="Custom SQL">Custom Relational / Cloud DB</option>
              </select>
            </div>
            <div className="hm-well p-3 font-mono text-xs text-[var(--color-ink-2)] space-y-1">
              <p>Selected engine: <strong className="text-[var(--color-ink)]">{dbEngine}</strong></p>
              <p>Isolation mode: Row-Level Security (RLS)</p>
            </div>
          </div>
        </div>

        <div className="hm-card p-6 space-y-4">
          <h2 className="text-sm font-display font-semibold text-[var(--color-ink)] border-b border-[var(--color-rule)] pb-3 flex items-center gap-2">
            <Navigation className="size-4 text-[var(--color-accent)]" />
            <span>Fleet &amp; logistics endpoints</span>
          </h2>
          <dl className="space-y-2.5 text-xs">
            <div className="flex justify-between gap-2 text-[var(--color-ink-2)]">
              <dt className="text-[var(--color-muted)]">Connected trackers</dt>
              <dd className="font-mono font-medium text-[var(--color-accent)]">
                {connectedNodes}
              </dd>
            </div>
            <div className="flex justify-between gap-2 text-[var(--color-ink-2)]">
              <dt className="text-[var(--color-muted)]">Webhook status</dt>
              <dd className="font-mono font-medium text-[var(--color-ink)]">Managed per tenant</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};

export default ServiceToolsTab;
