"use client";

import React from "react";
import { useDashboard } from "@/components/Dashboard/DashboardContext";
import { Users, Shield, ArrowUpRight, CheckCircle2, UserCheck, Layers, Settings, ExternalLink } from "lucide-react";
import Link from "next/link";

const ClientsTab = () => {
  const { clients, setSelectedClientSlug, selectedClientSlug, kanbanTasks, setActiveTab } = useDashboard();

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Compact Actions Toolbar */}
      <div className="hm-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <span className="text-xs font-sans font-semibold text-[var(--color-ink-2)]">
          Provisioned tenants: <span className="font-mono text-[var(--color-accent)] tabular">{clients.length}</span>
        </span>
        <Link
          href="/dashboard/client-settings"
          className="hm-btn-primary text-xs font-sans font-semibold px-4 py-2.5 inline-flex items-center justify-center gap-1.5 min-h-[40px]"
        >
          <Settings className="size-3.5" />
          <span>Manage profiles &amp; credentials</span>
        </Link>
      </div>

      {/* Clients Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {clients.length === 0 ? (
          <div className="hm-card col-span-full p-12 text-center space-y-3">
            <div className="mx-auto size-12 rounded-full bg-[var(--color-paper-2)] flex items-center justify-center text-[var(--color-muted)]">
              <Users className="size-6" />
            </div>
            <h4 className="font-display text-base font-bold text-[var(--color-ink)]">
              No Registered Clients
            </h4>
            <p className="text-xs font-sans text-[var(--color-ink-2)] max-w-md mx-auto leading-relaxed">
              No client tenant records found in your Supabase database. Create client accounts using the Client Profile Manager.
            </p>
          </div>
        ) : (
          clients.map((client) => {
            const isSelected = selectedClientSlug === client.slug;
            const clientTasks = kanbanTasks.filter((t) => t.clientSlug === client.slug);

            return (
              <div
                key={client.slug}
                className={`hm-card p-6 flex flex-col justify-between space-y-5 transition ${
                  isSelected
                    ? "border-[var(--color-accent)] ring-2 ring-[var(--color-accent)]/25"
                    : "hover:border-[var(--color-rule-2)]"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="size-11 rounded-[var(--radius-input)] border border-[var(--color-rule)] p-1 flex items-center justify-center bg-[var(--color-accent-wash)] overflow-hidden">
                      <span className="font-display font-bold text-sm text-[var(--color-accent)]">
                        {client.shortName ? client.shortName.slice(0, 2).toUpperCase() : "CL"}
                      </span>
                    </div>
                    <span
                      className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-[var(--radius-input)] border ${
                        client.slug === "egostix-internal"
                          ? "bg-[var(--color-accent)] text-[var(--color-accent-ink)] border-[var(--color-accent-edge)]"
                          : "bg-[var(--color-accent-wash)] text-[var(--color-accent)] border-[var(--color-accent-2)]/40"
                      }`}
                    >
                      {client.status || "Active"}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-base font-display font-bold text-[var(--color-ink)] leading-snug">
                      {client.name}
                    </h4>
                    <p className="text-xs text-[var(--color-ink-2)] font-sans mt-1">
                      Owner: <strong className="text-[var(--color-ink)]">{client.ownerName || "Unassigned"}</strong>
                    </p>
                    <p className="text-[11px] font-mono text-[var(--color-muted)] truncate">
                      {client.ownerEmail || "No email provisioned"}
                    </p>
                  </div>

                  {/* Active Services Badges */}
                  <div className="space-y-1.5 pt-1 border-t border-[var(--color-rule)]">
                    <span className="text-[9px] font-mono text-[var(--color-muted)] uppercase font-bold tracking-wider">
                      Active Services ({client.activeServices?.length || 0})
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {!client.activeServices || client.activeServices.length === 0 ? (
                        <span className="text-[10px] font-mono text-[var(--color-muted)] italic">No services provisioned</span>
                      ) : (
                        client.activeServices.map((s, idx) => (
                          <span
                            key={idx}
                            className="text-[9px] font-mono bg-[var(--color-accent-wash)] text-[var(--color-accent)] border border-[var(--color-accent-2)]/40 px-2 py-0.5 rounded-[var(--radius-input)] font-semibold"
                          >
                            {s}
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--color-rule)] flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono text-[var(--color-muted)] font-medium tabular">
                    Tasks: {clientTasks.length} Pipeline
                  </span>
                  <button
                    onClick={() => setSelectedClientSlug(client.slug)}
                    className={`text-xs font-sans font-semibold px-3.5 py-2 transition-colors ${
                      isSelected
                        ? "hm-btn-primary"
                        : "hm-btn-secondary"
                    }`}
                  >
                    {isSelected ? "Active Context" : "Switch Context"}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ClientsTab;
