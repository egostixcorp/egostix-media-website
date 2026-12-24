"use client";

import React, { useEffect, useState } from "react";
import { BarChart3, Code2, Eye, EyeOff, RefreshCw } from "lucide-react";
import { getSiteConfigAction, updateSiteConfigAction } from "@/actions/siteConfig";

/**
 * Global Agency Toggle for controlling whether Work Card KPIs and
 * Technical Stack Badges are displayed on public portfolio cards.
 */
export default function WorkDisplayToggleCard({ onConfigChange }) {
  const [config, setConfig] = useState({
    showWorkKpis: false,
    showWorkTechTags: false,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSavingKey, setIsSavingKey] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    let active = true;
    const loadConfig = async () => {
      setIsLoading(true);
      const res = await getSiteConfigAction();
      if (active) {
        if (res.success && res.config) {
          setConfig(res.config);
        }
        setIsLoading(false);
      }
    };
    loadConfig();
    return () => {
      active = false;
    };
  }, []);

  const handleToggle = async (key) => {
    if (isSavingKey) return;
    setErrorMsg("");
    setIsSavingKey(key);

    const nextValue = !config[key];
    const res = await updateSiteConfigAction({ [key]: nextValue });

    if (res.success && res.config) {
      setConfig(res.config);
      if (onConfigChange) {
        onConfigChange(res.config);
      }
    } else {
      setErrorMsg(res.error || "Failed to update global agency display setting.");
    }
    setIsSavingKey(null);
  };

  return (
    <div className="hm-card p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--color-rule)] pb-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-display font-bold uppercase tracking-wider text-[var(--color-ink)]">
              Global Agency Work Display
            </span>
            <span
              className={`px-2 py-0.5 rounded-[var(--radius-input)] text-[10px] font-mono font-bold border ${
                config.showWorkKpis || config.showWorkTechTags
                  ? "bg-[var(--color-accent-wash)] text-[var(--color-accent)] border-[var(--color-accent-2)]/50"
                  : "bg-[var(--color-paper-2)] text-[var(--color-muted)] border-[var(--color-rule)]"
              }`}
            >
              {config.showWorkKpis || config.showWorkTechTags
                ? "Partially / Fully ON"
                : "Public Cards OFF"}
            </span>
          </div>
          <p className="text-xs font-sans text-[var(--color-ink-2)]">
            Controls visibility of KPI metrics (on Work cards and Key Metrics &amp; Impact on case study pages) and technical stack badges on public Work cards across mobile and desktop. Data is preserved in JSON/DB.
          </p>
        </div>

        {isLoading && (
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-[var(--color-muted)]">
            <RefreshCw className="size-3.5 animate-spin" />
            <span>Syncing...</span>
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="p-2.5 rounded-[var(--radius-input)] bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 text-xs font-mono text-red-700 dark:text-red-300">
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Toggle 1: Public Work KPIs */}
        <div className="hm-well flex items-center justify-between gap-4 p-3.5">
          <div className="flex items-start gap-3">
            <span className="p-2 rounded-[var(--radius-input)] bg-[var(--color-accent-wash)] text-[var(--color-accent)] border border-[var(--color-accent-2)]/40 shrink-0">
              <BarChart3 className="size-4" />
            </span>
            <div className="space-y-0.5">
              <div className="text-xs font-display font-bold text-[var(--color-ink)]">
                Public Work KPIs
              </div>
              <p className="text-xs font-sans text-[var(--color-ink-2)]">
                {config.showWorkKpis
                  ? "ON — Metric banners shown on public work cards."
                  : "OFF — Metric banners hidden on public work cards."}
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={config.showWorkKpis}
            disabled={isLoading || isSavingKey === "showWorkKpis"}
            onClick={() => handleToggle("showWorkKpis")}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus:outline-none disabled:opacity-50 ${
              config.showWorkKpis
                ? "bg-[var(--color-accent)]"
                : "bg-[var(--color-rule-2)]"
            }`}
            title={config.showWorkKpis ? "Turn OFF public Work KPIs" : "Turn ON public Work KPIs"}
          >
            <span
              className={`pointer-events-none inline-flex h-5 w-5 transform items-center justify-center rounded-full bg-[var(--color-paper)] shadow-sm transition duration-200 ${
                config.showWorkKpis ? "translate-x-5" : "translate-x-0"
              }`}
            >
              {config.showWorkKpis ? (
                <Eye className="size-3 text-[var(--color-accent)]" />
              ) : (
                <EyeOff className="size-3 text-[var(--color-muted)]" />
              )}
            </span>
          </button>
        </div>

        {/* Toggle 2: Technical Stack Badges */}
        <div className="hm-well flex items-center justify-between gap-4 p-3.5">
          <div className="flex items-start gap-3">
            <span className="p-2 rounded-[var(--radius-input)] bg-[var(--color-accent-wash)] text-[var(--color-accent)] border border-[var(--color-accent-2)]/40 shrink-0">
              <Code2 className="size-4" />
            </span>
            <div className="space-y-0.5">
              <div className="text-xs font-display font-bold text-[var(--color-ink)]">
                Technical Stack Badges
              </div>
              <p className="text-xs font-sans text-[var(--color-ink-2)]">
                {config.showWorkTechTags
                  ? "ON — Tech tags shown on public work cards."
                  : "OFF — Tech tags hidden on public work cards."}
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={config.showWorkTechTags}
            disabled={isLoading || isSavingKey === "showWorkTechTags"}
            onClick={() => handleToggle("showWorkTechTags")}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus:outline-none disabled:opacity-50 ${
              config.showWorkTechTags
                ? "bg-[var(--color-accent)]"
                : "bg-[var(--color-rule-2)]"
            }`}
            title={
              config.showWorkTechTags
                ? "Turn OFF public technical stack badges"
                : "Turn ON public technical stack badges"
            }
          >
            <span
              className={`pointer-events-none inline-flex h-5 w-5 transform items-center justify-center rounded-full bg-[var(--color-paper)] shadow-sm transition duration-200 ${
                config.showWorkTechTags ? "translate-x-5" : "translate-x-0"
              }`}
            >
              {config.showWorkTechTags ? (
                <Eye className="size-3 text-[var(--color-accent)]" />
              ) : (
                <EyeOff className="size-3 text-[var(--color-muted)]" />
              )}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
