"use client";

import React, { useState, useEffect } from "react";
import { useDashboard } from "@/components/Dashboard/DashboardContext";
import {
  Radio,
  Globe,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
  Sparkles,
  HelpCircle,
  ArrowRight,
  Shield
} from "lucide-react";

export default function GpmConnectModal({
  isOpen = false,
  onClose,
  initialGpmId = "",
  clientName = "Client Organization",
  clientSlug = ""
}) {
  const { activeClient, updateClientDetails, requestUpgrade } = useDashboard();

  const [gpmId, setGpmId] = useState(initialGpmId);
  const [needAssistance, setNeedAssistance] = useState(false);
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setGpmId(initialGpmId || activeClient?.gaPropertyId || "");
      setNeedAssistance(false);
      setNotes("");
      setError("");
      setSuccess(false);
    }
  }, [isOpen, initialGpmId, activeClient]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedId = gpmId.trim();

    if (!trimmedId && !needAssistance) {
      setError("Please enter a Google Property ID or request engineering setup assistance.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const targetSlug = clientSlug || activeClient?.slug;

      if (targetSlug) {
        // Persist the GPM / GA4 ID to Supabase
        await updateClientDetails(targetSlug, {
          ...(activeClient || {}),
          gaPropertyId: trimmedId
        });

        // If client requested engineering assistance, log a service request
        if (needAssistance) {
          await requestUpgrade(
            "Google Analytics 4 & GPM Setup Assistance",
            `Client requested engineering assistance for domain: ${clientName}. Notes: ${notes || "None provided"}`
          );
        }
      }

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        if (onClose) onClose();
      }, 1500);
    } catch (err) {
      setError(err?.message || "Failed to update Google Property ID. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 font-inter animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity"
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div className="hm-card relative w-full max-w-lg shadow-2xl overflow-hidden z-10 space-y-0">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-[var(--color-graphite)] text-[var(--color-graphite-ink)] flex items-start justify-between gap-4 border-b border-[var(--color-rule)]">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-[var(--radius-input)] bg-[var(--color-accent)]/25 border border-[var(--color-accent-2)]/40 text-[var(--color-accent-2)] flex items-center justify-center shrink-0">
              <Radio className="size-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-[var(--color-graphite-ink)]">
                Connect Google Property ID
              </h3>
              <p className="text-xs text-[var(--color-graphite-muted)] font-sans mt-0.5">
                Link GA4 / GPM measurement telemetry to your dashboard.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-[var(--radius-input)] text-[var(--color-graphite-muted)] hover:text-white hover:bg-white/10 transition min-h-[36px] min-w-[36px] flex items-center justify-center"
            aria-label="Close modal"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Content & Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5 bg-[var(--color-paper)] text-xs">
          {/* Client Organization Pill */}
          <div className="hm-well flex items-center justify-between p-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-[var(--color-muted)] font-bold block">
                Target Organization
              </span>
              <p className="font-display font-bold text-[var(--color-ink)] text-xs">
                {clientName}
              </p>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-[var(--radius-input)] bg-[var(--color-accent-wash)] text-[var(--color-accent)] border border-[var(--color-accent-2)]/40 font-semibold">
              Live Domain Context
            </span>
          </div>

          {/* Property ID Input */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-[11px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
                Google Property ID / GA4 Measurement ID
              </label>
              <span className="text-[10px] text-[var(--color-muted)] font-mono">
                e.g. G-8R8XK08XKZ
              </span>
            </div>
            <input
              type="text"
              placeholder="e.g. G-XXXXXXXXXX or 432890123"
              value={gpmId}
              onChange={(e) => setGpmId(e.target.value)}
              className="hm-input w-full px-3.5 py-2.5 text-xs font-mono focus:border-[var(--color-accent)] focus:outline-none min-h-[44px]"
            />
            <p className="text-[11px] text-[var(--color-ink-2)] font-sans">
              Found in Google Analytics under <strong>Admin &gt; Data Streams &gt; Measurement ID</strong>.
            </p>
          </div>

          {/* Assistance Option */}
          <div className="hm-well p-3.5 space-y-3">
            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={needAssistance}
                onChange={(e) => setNeedAssistance(e.target.checked)}
                className="mt-0.5 size-4 rounded border-[var(--color-rule-2)] text-[var(--color-accent)] focus:ring-[var(--color-accent)] bg-[var(--color-paper)]"
              />
              <div className="space-y-0.5">
                <span className="font-mono font-semibold text-xs text-[var(--color-ink)] flex items-center gap-1.5">
                  <Sparkles className="size-3.5 text-[var(--color-accent)]" />
                  Request Egostix Engineering Tag Setup
                </span>
                <p className="text-[11px] text-[var(--color-ink-2)] font-sans leading-relaxed">
                  Check this if you need our engineering team to install Google Tag Manager / GA4 tracking tags on your domain.
                </p>
              </div>
            </label>

            {needAssistance && (
              <div className="space-y-1.5 pt-2 border-t border-[var(--color-rule)] animate-in fade-in duration-150">
                <label className="block text-[10px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
                  Additional Notes / Access Instructions (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g., Domain is hosted on Cloudflare; please verify DNS records."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="hm-input w-full px-3 py-2 text-xs font-sans focus:border-[var(--color-accent)] focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* Success Banner */}
          {success && (
            <div className="flex items-center gap-2 text-xs font-mono text-[var(--color-accent)] bg-[var(--color-accent-wash)] border border-[var(--color-accent-2)]/50 p-3 rounded-[var(--radius-input)]">
              <CheckCircle2 className="size-4 text-[var(--color-accent)] shrink-0" />
              <span>Google Property linked successfully! Streaming telemetry...</span>
            </div>
          )}

          {/* Error Banner */}
          {error && (
            <div className="flex items-center gap-2 text-xs font-mono text-red-800 dark:text-red-300 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 p-3 rounded-[var(--radius-input)]">
              <AlertCircle className="size-4 text-red-500 dark:text-red-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[var(--color-rule)]">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="hm-btn-secondary px-4 py-2.5 font-mono text-xs font-semibold min-h-[40px]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || success}
              className="hm-btn-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 disabled:opacity-50 font-mono text-xs font-semibold min-h-[40px]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="size-3.5 animate-spin" />
                  <span>Linking Property...</span>
                </>
              ) : (
                <>
                  <Radio className="size-3.5" />
                  <span>Submit &amp; Link Property</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
