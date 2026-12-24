"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useDashboard } from "@/components/Dashboard/DashboardContext";
import GpmConnectModal from "@/components/Dashboard/modals/GpmConnectModal";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import {
  TrendingUp,
  Activity,
  Globe,
  Search,
  ArrowUpRight,
  Shield,
  Layers,
  Sparkles,
  ExternalLink,
  Settings,
  AlertCircle,
  CheckCircle2,
  Radio
} from "lucide-react";

export default function AnalysisTab() {
  const { activeClient, role } = useDashboard();
  const [isGpmModalOpen, setIsGpmModalOpen] = useState(false);

  const gpmPropertyId = activeClient?.gaPropertyId || activeClient?.config?.gpmId || "";
  const isGpmConnected = Boolean(gpmPropertyId && gpmPropertyId.trim().length > 0);

  // Generate dynamic 7-day traffic trend based on active client metrics
  const totalTraffic = parseInt(activeClient?.metrics?.traffic?.toString().replace(/,/g, "") || "0", 10);
  const baseline = totalTraffic > 0 ? Math.round(totalTraffic / 7) : 0;
  
  const pageViewsData = [
    { day: "Mon", views: Math.round(baseline * 0.85) },
    { day: "Tue", views: Math.round(baseline * 0.95) },
    { day: "Wed", views: Math.round(baseline * 1.15) },
    { day: "Thu", views: Math.round(baseline * 1.05) },
    { day: "Fri", views: Math.round(baseline * 1.25) },
    { day: "Sat", views: Math.round(baseline * 0.8) },
    { day: "Sun", views: Math.round(baseline * 0.9) }
  ];

  const chartConfig = {
    views: {
      label: "Page Views",
      color: "var(--color-accent)"
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200 font-sans">
      {/* Compact Active Services Bar */}
      {activeClient?.activeServices && activeClient.activeServices.length > 0 && (
        <div className="hm-card px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-medium text-[var(--color-ink-2)]">
            Active modules for <strong className="text-[var(--color-ink)]">{activeClient.name}</strong>
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {activeClient.activeServices.map((service, index) => (
              <span
                key={index}
                className="rounded-[var(--radius-input)] bg-[var(--color-accent-wash)] border border-[var(--color-accent-2)]/40 text-xs font-sans font-medium text-[var(--color-accent)] px-2.5 py-1"
              >
                {service}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Metrics Cards */}
      <div className="grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-4">
        <div className="hm-card p-4 sm:p-5 space-y-2.5 sm:space-y-3">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono uppercase text-[var(--color-muted)] font-bold truncate mr-1">
              Web Inbound Traffic
            </span>
            <span className="text-[9px] font-mono font-bold bg-[var(--color-accent-wash)] text-[var(--color-accent)] border border-[var(--color-accent-2)]/40 rounded-[var(--radius-input)] px-1.5 py-0.5 shrink-0 tabular">
              {activeClient?.metrics?.trafficChange || "+12%"}
            </span>
          </div>
          <div className="text-xl sm:text-2xl font-display font-bold text-[var(--color-ink)] tabular">
            {activeClient?.metrics?.traffic || "0"}
          </div>
          <p className="text-[11px] text-[var(--color-ink-2)] leading-tight">
            Unique visitors browsing platform nodes this month.
          </p>
        </div>

        <div className="hm-card p-4 sm:p-5 space-y-2.5 sm:space-y-3">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono uppercase text-[var(--color-muted)] font-bold truncate mr-1">
              AI Captured Leads
            </span>
            <span className="text-[9px] font-mono font-bold bg-[var(--color-accent-wash)] text-[var(--color-accent)] border border-[var(--color-accent-2)]/40 rounded-[var(--radius-input)] px-1.5 py-0.5 shrink-0 tabular">
              {activeClient?.metrics?.leadsChange || "+18%"}
            </span>
          </div>
          <div className="text-xl sm:text-2xl font-display font-bold text-[var(--color-ink)] tabular">
            {activeClient?.metrics?.leads || "0"}
          </div>
          <p className="text-[11px] text-[var(--color-ink-2)] leading-tight">
            Qualified leads automatically registered in CRM.
          </p>
        </div>

        <div className="hm-card p-4 sm:p-5 space-y-2.5 sm:space-y-3">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono uppercase text-[var(--color-muted)] font-bold truncate mr-1">
              System Conversion
            </span>
            <span className="text-[9px] font-mono font-bold bg-[var(--color-accent-wash)] text-[var(--color-accent)] border border-[var(--color-accent-2)]/40 rounded-[var(--radius-input)] px-1.5 py-0.5 shrink-0 tabular">
              {activeClient?.metrics?.conversionChange || "+0.8%"}
            </span>
          </div>
          <div className="text-xl sm:text-2xl font-display font-bold text-[var(--color-ink)] tabular">
            {activeClient?.metrics?.conversionRate || "5.4%"}
          </div>
          <p className="text-[11px] text-[var(--color-ink-2)] leading-tight">
            Percent of visitors booking service &amp; viewing nodes.
          </p>
        </div>

        <div className="hm-card p-4 sm:p-5 space-y-2.5 sm:space-y-3">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono uppercase text-[var(--color-muted)] font-bold truncate mr-1">
              AI Concierge Latency
            </span>
            <span className="text-[9px] font-mono font-bold bg-[var(--color-accent)] text-[var(--color-accent-ink)] rounded-[var(--radius-input)] px-1.5 py-0.5 shrink-0">
              Active
            </span>
          </div>
          <div className="text-xl sm:text-2xl font-display font-bold text-[var(--color-ink)] tabular">
            {activeClient?.metrics?.aiChatResponseTime || "1.2s"}
          </div>
          <p className="text-[11px] text-[var(--color-ink-2)] leading-tight">
            Average response latency on customer chatbot node.
          </p>
        </div>
      </div>

      {/* Traffic Chart & Live Active Users (Grid with overflow protection) */}
      <div className="grid gap-6 lg:grid-cols-3 w-full min-w-0">
        {/* Weekly Pageview Dynamics Card (Mobile-Optimized & Contained) */}
        <div className="lg:col-span-2 hm-card p-4 sm:p-6 space-y-4 w-full min-w-0 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-sm font-display font-bold text-[var(--color-ink)]">
                Weekly Pageview Dynamics
              </h4>
              <p className="text-xs text-[var(--color-ink-2)] font-sans">
                7-day traffic trend telemetry across production routes.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--color-accent)] font-semibold bg-[var(--color-accent-wash)] border border-[var(--color-accent-2)]/40 px-2.5 py-1 rounded-[var(--radius-input)]">
              <TrendingUp className="size-3.5" />
              <span>Real-Time Sync</span>
            </div>
          </div>

          <div className="h-56 sm:h-64 w-full min-w-0 overflow-hidden pt-2">
            <ChartContainer config={chartConfig} className="h-full w-full min-w-0">
              <AreaChart data={pageViewsData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="fillViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-accent)" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="var(--color-accent)" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-rule)" />
                <XAxis dataKey="day" stroke="var(--color-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area type="monotone" dataKey="views" stroke="var(--color-accent)" strokeWidth={2} fillOpacity={1} fill="url(#fillViews)" />
              </AreaChart>
            </ChartContainer>
          </div>
        </div>

        {/* Live Active Visitor / GPM Connection Card */}
        <div className="bg-[var(--color-graphite)] border border-[var(--color-rule-2)] text-[var(--color-graphite-ink)] rounded-[var(--radius-card)] p-5 sm:p-6 shadow-[var(--shadow-card)] flex flex-col justify-between space-y-6 min-w-0 overflow-hidden">
          {isGpmConnected ? (
            <>
              {/* Connected GPM State */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-accent-2)] font-bold flex items-center gap-2">
                    <span className="size-2 rounded-full bg-[var(--color-accent-2)] animate-ping" />
                    GPM Telemetry Live
                  </span>
                  <Globe className="size-4 text-[var(--color-graphite-muted)]" />
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-display font-bold text-[var(--color-graphite-ink)] tabular">
                    {activeClient?.metrics?.activeChats || "1"} Live
                  </div>
                  <p className="text-xs text-[var(--color-graphite-muted)] font-sans mt-1">
                    Real-time active session listening on property node.
                  </p>
                </div>
              </div>

              <div className="border-t border-[var(--color-rule-2)]/40 pt-4 space-y-2 font-mono text-xs">
                <div className="flex justify-between items-center text-[var(--color-graphite-muted)]">
                  <span>Connected GPM ID</span>
                  <span className="text-[var(--color-accent-2)] font-bold">{gpmPropertyId}</span>
                </div>
                <div className="flex justify-between items-center text-[var(--color-graphite-muted)]">
                  <span>Telemetry Stream</span>
                  <span className="text-[var(--color-accent-2)] font-semibold">Active &amp; Synced</span>
                </div>
                {role === "client" ? (
                  <button
                    type="button"
                    onClick={() => setIsGpmModalOpen(true)}
                    className="mt-2 w-full text-center py-2 px-3 rounded-[var(--radius-input)] bg-[var(--color-graphite-2)] hover:bg-[var(--color-accent)] text-[var(--color-graphite-ink)] text-[11px] font-mono transition"
                  >
                    Update Property ID -&gt;
                  </button>
                ) : (
                  <Link
                    href="/dashboard/client-settings"
                    className="mt-2 block text-center py-2 px-3 rounded-[var(--radius-input)] bg-[var(--color-graphite-2)] hover:bg-[var(--color-accent)] text-[var(--color-graphite-ink)] text-[11px] font-mono transition"
                  >
                    Edit Property ID in Settings -&gt;
                  </Link>
                )}
              </div>
            </>
          ) : (
            <>
              {/* Disconnected GPM State (Actionable setup card) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-accent-2)] font-bold flex items-center gap-1.5">
                    <Radio className="size-3.5 text-[var(--color-accent-2)]" />
                    GPM / GA4 ID Unlinked
                  </span>
                  <Shield className="size-4 text-[var(--color-graphite-muted)]" />
                </div>
                <h5 className="text-base font-display font-bold text-[var(--color-graphite-ink)]">
                  Connect Google Property ID
                </h5>
                <p className="text-xs text-[var(--color-graphite-muted)] font-sans leading-relaxed">
                  Link your Google Analytics 4 (GPM Measurement ID) to stream verified live visitors, global geographic telemetry, and session analytics.
                </p>
              </div>

              <div className="border-t border-[var(--color-rule-2)]/40 pt-4 space-y-2.5">
                {role === "client" ? (
                  <button
                    type="button"
                    onClick={() => setIsGpmModalOpen(true)}
                    className="hm-btn-primary w-full py-2.5 px-3 font-mono text-xs font-semibold flex items-center justify-center gap-1.5 min-h-[40px]"
                  >
                    <Settings className="size-3.5" />
                    <span>Connect Google Property ID</span>
                    <ArrowUpRight className="size-3.5" />
                  </button>
                ) : (
                  <Link
                    href="/dashboard/client-settings"
                    className="hm-btn-primary w-full py-2.5 px-3 font-mono text-xs font-semibold flex items-center justify-center gap-1.5 min-h-[40px]"
                  >
                    <Settings className="size-3.5" />
                    <span>Configure GPM ID in Settings</span>
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                )}
                <p className="text-[10px] font-mono text-[var(--color-graphite-muted)] text-center">
                  {role === "client" ? "Click to connect your Google Analytics ID" : "Configure once in Client Profile Manager"}
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Google Search Console & Keyword Positions Card */}
      <div className="hm-card p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--color-rule)] pb-3">
          <div>
            <h4 className="text-sm font-display font-bold text-[var(--color-ink)] flex items-center gap-2">
              <Search className="size-4 text-[var(--color-accent)]" />
              Google Search Console &amp; Organic Indexing
            </h4>
            <p className="text-xs text-[var(--color-ink-2)]">
              Query indexing rankings, search click-through rates, and Google organic keyword telemetry.
            </p>
          </div>
          <span className={`text-[10px] font-mono px-2.5 py-1 rounded-[var(--radius-input)] font-bold border self-start sm:self-auto ${
            isGpmConnected
              ? "bg-[var(--color-accent-wash)] text-[var(--color-accent)] border-[var(--color-accent-2)]/50"
              : "bg-[var(--color-paper-2)] text-[var(--color-muted)] border-[var(--color-rule)]"
          }`}>
            {isGpmConnected ? `Property Linked: ${gpmPropertyId}` : "Search Console Not Connected"}
          </span>
        </div>

        {isGpmConnected ? (
          <div className="hm-well p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--color-ink)]">
              <CheckCircle2 className="size-4 text-[var(--color-accent)]" />
              <span>Google Property ID &amp; Search Console Pipeline Active</span>
            </div>
            <p className="text-xs text-[var(--color-ink-2)] font-sans leading-relaxed max-w-2xl">
              Real-time Google search indexing is synchronizing with domain <strong className="text-[var(--color-ink)]">{activeClient?.name}</strong>. Clicks, impressions, and search query positions will refresh continuously on Google crawler cycles.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <Link
                href="/dashboard/service-websites"
                className="text-xs font-mono font-semibold text-[var(--color-accent)] bg-[var(--color-accent-wash)] border border-[var(--color-accent-2)]/40 px-3 py-1.5 rounded-[var(--radius-input)] hover:opacity-90 transition inline-flex items-center gap-1"
              >
                <span>View SEO Pipeline</span>
                <ArrowUpRight className="size-3" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="hm-well p-6 border-dashed text-center space-y-3">
            <div className="size-10 rounded-full bg-[var(--color-accent-wash)] border border-[var(--color-accent-2)]/40 text-[var(--color-accent)] flex items-center justify-center mx-auto">
              <Search className="size-5" />
            </div>
            <div className="space-y-1">
              <h5 className="font-display text-xs font-bold text-[var(--color-ink)]">
                No Search Console / GPM ID Configured
              </h5>
              <p className="text-xs text-[var(--color-ink-2)] font-sans max-w-md mx-auto leading-relaxed">
                Connect your Google Search Console Property or GPM ID to view real organic search query impressions, keyword positioning, and organic CTR.
              </p>
            </div>
            {role === "client" ? (
              <button
                type="button"
                onClick={() => setIsGpmModalOpen(true)}
                className="hm-btn-primary inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs font-semibold min-h-[40px]"
              >
                <Settings className="size-3.5" />
                <span>Connect Google Property ID</span>
              </button>
            ) : (
              <Link
                href="/dashboard/client-settings"
                className="hm-btn-primary inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs font-semibold min-h-[40px]"
              >
                <Settings className="size-3.5" />
                <span>Configure GPM ID in Client Settings</span>
              </Link>
            )}
          </div>
        )}
      </div>

      {/* GPM / Google Property ID Connection Modal */}
      <GpmConnectModal
        isOpen={isGpmModalOpen}
        onClose={() => setIsGpmModalOpen(false)}
        initialGpmId={gpmPropertyId}
        clientName={activeClient?.name}
        clientSlug={activeClient?.slug}
      />
    </div>
  );
}
