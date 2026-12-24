"use client";

import React, { useState, useEffect } from "react";
import { useDashboard } from "@/components/Dashboard/DashboardContext";
import { sendClientInviteAction } from "@/actions/clients";
import {
  Users,
  CheckCircle2,
  Shield,
  UserCheck,
  Mail,
  Send,
  Loader2,
  AlertCircle,
  Plus,
  Key,
  Layers,
  Building2,
  Sparkles,
  Check,
  RefreshCw
} from "lucide-react";

const AVAILABLE_SERVICES = [
  { id: "AI-Powered Business Website", category: "Websites", label: "AI-Powered Business Website" },
  { id: "SEO Pipeline & Automated Indexing", category: "Websites", label: "SEO Pipeline & Automated Indexing" },
  { id: "CRM Synchronization & Integration", category: "Websites", label: "CRM Synchronization & Integration" },
  
  { id: "Custom AI Internal Tools & ERP", category: "Internal Tools", label: "Custom AI Internal Tools & ERP" },
  { id: "Database Operations & Architecture", category: "Internal Tools", label: "Database Operations & Architecture" },
  { id: "Fleet & Logistics Analytics Routing", category: "Internal Tools", label: "Fleet & Logistics Analytics Routing" },

  { id: "AI Workflow & Task Automation", category: "Automation", label: "AI Workflow & Task Automation" },
  { id: "Omnichannel Messaging & API Integration", category: "Automation", label: "Omnichannel Messaging & API Integration" },
  { id: "External System & Database Synchronization", category: "Automation", label: "External System & Database Synchronization" },

  { id: "Creator & Community Infrastructure", category: "Creator", label: "Creator & Community Infrastructure" },
  { id: "Membership & Subscription Billing Gateway", category: "Creator", label: "Membership & Subscription Billing Gateway" },
  { id: "Adaptive Video Streaming & CDN Architecture", category: "Creator", label: "Adaptive Video Streaming & CDN Architecture" }
];

const ClientSettingsTab = () => {
  const { clients, activeClient, updateClientDetails, createClientAccount, setSelectedClientSlug } = useDashboard();

  const [activeTabSection, setActiveTabSection] = useState("provision");

  // Active Client Editing State
  const [clientForm, setClientForm] = useState({
    name: activeClient?.name || "",
    ownerName: activeClient?.ownerName || "",
    ownerEmail: activeClient?.ownerEmail || "",
    gaPropertyId: activeClient?.gaPropertyId || "",
    activeServices: activeClient?.activeServices || []
  });

  // Create New Client Credentials State
  const [newClient, setNewClient] = useState({
    name: "",
    shortName: "",
    ownerName: "",
    ownerEmail: "",
    password: "",
    gaPropertyId: "",
    activeServices: []
  });

  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isSendingInvite, setIsSendingInvite] = useState(false);
  const [inviteSuccess, setInviteSuccess] = useState(false);
  const [inviteError, setInviteError] = useState("");

  const [isCreatingAccount, setIsCreatingAccount] = useState(false);
  const [createSuccess, setCreateSuccess] = useState(false);
  const [createError, setCreateError] = useState("");

  useEffect(() => {
    if (activeClient) {
      setClientForm({
        name: activeClient.name || "",
        ownerName: activeClient.ownerName || "",
        ownerEmail: activeClient.ownerEmail || "",
        gaPropertyId: activeClient.gaPropertyId || activeClient.config?.gpmId || "",
        activeServices: activeClient.activeServices || []
      });
    }
  }, [activeClient]);

  const generateRandomPassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let pwd = "";
    for (let i = 0; i < 12; i++) {
      pwd += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setNewClient((prev) => ({ ...prev, password: pwd }));
  };

  const handleServiceToggle = (serviceId) => {
    setClientForm((prev) => {
      const exists = prev.activeServices.includes(serviceId);
      const updated = exists
        ? prev.activeServices.filter((s) => s !== serviceId)
        : [...prev.activeServices, serviceId];
      return { ...prev, activeServices: updated };
    });
  };

  const handleNewServiceToggle = (serviceId) => {
    setNewClient((prev) => {
      const exists = prev.activeServices.includes(serviceId);
      const updated = exists
        ? prev.activeServices.filter((s) => s !== serviceId)
        : [...prev.activeServices, serviceId];
      return { ...prev, activeServices: updated };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!activeClient) return;

    await updateClientDetails(activeClient.slug, clientForm);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleCreateAccount = async (e) => {
    e.preventDefault();
    setIsCreatingAccount(true);
    setCreateError("");
    setCreateSuccess(false);

    try {
      const res = await createClientAccount(newClient);
      if (res.success) {
        setCreateSuccess(true);
        if (res.slug) {
          setSelectedClientSlug(res.slug);
        }
        setNewClient({
          name: "",
          shortName: "",
          ownerName: "",
          ownerEmail: "",
          password: "",
          gaPropertyId: "",
          activeServices: []
        });
        setTimeout(() => setCreateSuccess(false), 4000);
      } else {
        setCreateError(res.error || "Failed to create client account.");
      }
    } catch (err) {
      setCreateError(err?.message || "Error creating client credentials.");
    } finally {
      setIsCreatingAccount(false);
    }
  };

  const handleSendInvite = async () => {
    if (!clientForm.ownerEmail) {
      setInviteError("Please enter a valid owner email address.");
      return;
    }

    setIsSendingInvite(true);
    setInviteError("");
    setInviteSuccess(false);

    try {
      const res = await sendClientInviteAction(
        activeClient?.slug || "egostix-internal",
        clientForm.name || "Client Portal",
        clientForm.ownerEmail,
        clientForm.ownerName
      );

      if (res.success) {
        setInviteSuccess(true);
        setTimeout(() => setInviteSuccess(false), 4000);
      } else {
        setInviteError(res.error || "Failed to send invite email.");
      }
    } catch (err) {
      setInviteError("An unexpected error occurred while sending email.");
    } finally {
      setIsSendingInvite(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Context Banner */}
      <div className="hm-card p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
        <div className="space-y-1 sm:space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="p-1.5 sm:p-2 rounded-[var(--radius-input)] bg-[var(--color-accent-wash)] border border-[var(--color-accent-2)]/40 text-[var(--color-accent)] shrink-0">
              <Users className="size-4 sm:size-5" />
            </span>
            <h3 className="text-lg sm:text-xl font-display text-[var(--color-ink)] font-bold">
              Client Profile &amp; Credentials Manager
            </h3>
          </div>
          <p className="text-xs text-[var(--color-ink-2)] max-w-2xl font-sans leading-relaxed">
            Provision internal client credentials, assign service subscriptions, configure Google Analytics/GPM property IDs, and manage client databases.
          </p>
        </div>

        {/* Action Toggle Navigation */}
        <div className="hm-well flex flex-wrap items-center p-1 shrink-0 self-start md:self-auto gap-1">
          <button
            onClick={() => setActiveTabSection("provision")}
            className={`px-3.5 py-2 rounded-[var(--radius-input)] text-xs font-mono font-semibold transition ${
              activeTabSection === "provision"
                ? "bg-[var(--color-accent)] text-[var(--color-accent-ink)] shadow-sm"
                : "text-[var(--color-ink-2)] hover:text-[var(--color-ink)]"
            }`}
          >
            Provision &amp; Services
          </button>
          <button
            onClick={() => setActiveTabSection("create")}
            className={`px-3.5 py-2 rounded-[var(--radius-input)] text-xs font-mono font-semibold transition inline-flex items-center gap-1.5 ${
              activeTabSection === "create"
                ? "bg-[var(--color-accent)] text-[var(--color-accent-ink)] shadow-sm"
                : "text-[var(--color-ink-2)] hover:text-[var(--color-ink)]"
            }`}
          >
            <Plus className="size-3.5" />
            New Client Account
          </button>
          <button
            onClick={() => setActiveTabSection("database")}
            className={`px-3.5 py-2 rounded-[var(--radius-input)] text-xs font-mono font-semibold transition ${
              activeTabSection === "database"
                ? "bg-[var(--color-accent)] text-[var(--color-accent-ink)] shadow-sm"
                : "text-[var(--color-ink-2)] hover:text-[var(--color-ink)]"
            }`}
          >
            Clients Database ({clients.length})
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div className="bg-[var(--color-accent-wash)] border border-[var(--color-accent-2)]/50 rounded-[var(--radius-card)] p-4 flex items-center gap-3 text-[var(--color-accent)] text-xs font-mono">
          <CheckCircle2 className="size-5 text-[var(--color-accent)] shrink-0" />
          <span>Client parameters, GPM Property ID &amp; active services updated successfully!</span>
        </div>
      )}

      {inviteSuccess && (
        <div className="bg-[var(--color-accent-wash)] border border-[var(--color-accent-2)]/50 rounded-[var(--radius-card)] p-4 flex items-center gap-3 text-[var(--color-accent)] text-xs font-mono">
          <CheckCircle2 className="size-5 text-[var(--color-accent)] shrink-0" />
          <span>Login &amp; registration invite email sent successfully to <strong>{clientForm.ownerEmail}</strong>!</span>
        </div>
      )}

      {inviteError && (
        <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 rounded-[var(--radius-card)] p-4 flex items-center gap-3 text-red-800 dark:text-red-300 text-xs font-mono">
          <AlertCircle className="size-5 text-red-500 dark:text-red-400 shrink-0" />
          <span>{inviteError}</span>
        </div>
      )}

      {/* SECTION 1: PROVISIONING & ACTIVE CLIENT SERVICES */}
      {activeTabSection === "provision" && (
        <div className="hm-card p-4 sm:p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--color-rule)] pb-4">
            <div className="space-y-1">
              <h4 className="text-xs font-display font-bold text-[var(--color-ink)] uppercase tracking-wider flex items-center gap-2">
                <UserCheck className="size-4 text-[var(--color-accent)]" />
                Active Editing Context: <span className="text-[var(--color-accent)]">{activeClient?.name || "Client Portal"}</span>
              </h4>
              <p className="text-xs font-sans text-[var(--color-ink-2)]">
                Update client credentials, Google Analytics (GPM) Property ID, and provisioned services.
              </p>
            </div>

            <button
              type="button"
              onClick={handleSendInvite}
              disabled={isSendingInvite}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[var(--radius-input)] bg-[var(--color-accent-wash)] text-[var(--color-accent)] border border-[var(--color-accent-2)]/40 hover:opacity-90 font-mono text-xs font-semibold transition disabled:opacity-50 min-h-[38px]"
            >
              {isSendingInvite ? (
                <>
                  <Loader2 className="size-3.5 animate-spin" />
                  <span>Sending Invite...</span>
                </>
              ) : (
                <>
                  <Send className="size-3.5" />
                  <span>Dispatch Access Email</span>
                </>
              )}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 text-xs font-sans">
            {/* Basic Client Credentials & Info */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
                  Client Organization Name *
                </label>
                <input
                  type="text"
                  required
                  value={clientForm.name}
                  onChange={(e) => setClientForm({ ...clientForm, name: e.target.value })}
                  className="hm-input w-full px-3.5 py-2.5 text-xs focus:border-[var(--color-accent)] focus:outline-none min-h-[44px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
                  Representative Name *
                </label>
                <input
                  type="text"
                  required
                  value={clientForm.ownerName}
                  onChange={(e) => setClientForm({ ...clientForm, ownerName: e.target.value })}
                  className="hm-input w-full px-3.5 py-2.5 text-xs focus:border-[var(--color-accent)] focus:outline-none min-h-[44px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
                  Account Owner Email *
                </label>
                <input
                  type="email"
                  required
                  value={clientForm.ownerEmail}
                  onChange={(e) => setClientForm({ ...clientForm, ownerEmail: e.target.value })}
                  className="hm-input w-full px-3.5 py-2.5 text-xs focus:border-[var(--color-accent)] focus:outline-none min-h-[44px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
                  Google Property / GPM ID
                </label>
                <input
                  type="text"
                  placeholder="e.g. G-8R8XK08XKZ or 432890123"
                  value={clientForm.gaPropertyId}
                  onChange={(e) => setClientForm({ ...clientForm, gaPropertyId: e.target.value })}
                  className="hm-input w-full px-3.5 py-2.5 text-xs font-mono focus:border-[var(--color-accent)] focus:outline-none min-h-[44px]"
                />
              </div>
            </div>

            {/* Service Provisioning Grid */}
            <div className="space-y-3 pt-4 border-t border-[var(--color-rule)]">
              <div className="flex items-center justify-between">
                <label className="block text-[11px] font-mono uppercase text-[var(--color-ink)] font-bold flex items-center gap-2">
                  <Layers className="size-4 text-[var(--color-accent)]" />
                  Provisioned Service Modules &amp; Subscriptions ({clientForm.activeServices.length} Active)
                </label>
                <span className="text-[10px] font-mono text-[var(--color-muted)]">
                  Select services to enable in sidebar
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {AVAILABLE_SERVICES.map((service) => {
                  const isChecked = clientForm.activeServices.includes(service.id);

                  return (
                    <label
                      key={service.id}
                      onClick={() => handleServiceToggle(service.id)}
                      className={`p-3.5 rounded-[var(--radius-card)] border cursor-pointer transition flex items-start gap-3 select-none ${
                        isChecked
                          ? "border-[var(--color-accent)] bg-[var(--color-accent-wash)] ring-1 ring-[var(--color-accent)]/30"
                          : "border-[var(--color-rule)] bg-[var(--color-paper-2)]/60 hover:border-[var(--color-rule-2)]"
                      }`}
                    >
                      <div
                        className={`size-4 rounded-[var(--radius-input)] border mt-0.5 flex items-center justify-center transition shrink-0 ${
                          isChecked
                            ? "border-[var(--color-accent-edge)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                            : "border-[var(--color-rule-2)] bg-[var(--color-paper)]"
                        }`}
                      >
                        {isChecked && <Check className="size-3 stroke-[3]" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-mono font-semibold text-[var(--color-ink)] leading-tight">
                          {service.label}
                        </p>
                        <span className="text-[10px] font-mono text-[var(--color-muted)] uppercase tracking-wide">
                          Category: {service.category}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-[var(--color-rule)]">
              <button
                type="submit"
                className="hm-btn-primary py-3 px-6 font-mono font-semibold text-xs inline-flex items-center gap-2 min-h-[44px]"
              >
                <CheckCircle2 className="size-4" />
                <span>Save Client &amp; Provision Services</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SECTION 2: CREATE INTERNAL CLIENT & CREDENTIALS */}
      {activeTabSection === "create" && (
        <div className="hm-card p-6 space-y-6">
          <div className="border-b border-[var(--color-rule)] pb-4">
            <h4 className="text-xs font-display font-bold text-[var(--color-ink)] uppercase tracking-wider flex items-center gap-2">
              <Plus className="size-4 text-[var(--color-accent)]" />
              Create Internal Client Credentials &amp; Account
            </h4>
            <p className="text-xs font-sans text-[var(--color-ink-2)] mt-1">
              Create a new client tenant record, generate secure login credentials, and dispatch invitation email.
            </p>
          </div>

          {createSuccess && (
            <div className="bg-[var(--color-accent-wash)] border border-[var(--color-accent-2)]/50 rounded-[var(--radius-card)] p-4 flex items-center gap-3 text-[var(--color-accent)] text-xs font-mono">
              <CheckCircle2 className="size-5 text-[var(--color-accent)] shrink-0" />
              <span>New client account created successfully! Credentials email dispatched.</span>
            </div>
          )}

          {createError && (
            <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 rounded-[var(--radius-card)] p-4 flex items-center gap-3 text-red-800 dark:text-red-300 text-xs font-mono">
              <AlertCircle className="size-5 text-red-500 dark:text-red-400 shrink-0" />
              <span>{createError}</span>
            </div>
          )}

          <form onSubmit={handleCreateAccount} className="space-y-6 text-xs font-sans max-w-2xl">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
                  Client Organization Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Apex Dynamics Ltd"
                  value={newClient.name}
                  onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                  className="hm-input w-full px-3.5 py-2.5 text-xs focus:border-[var(--color-accent)] focus:outline-none min-h-[44px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
                  Short Identifier Slug
                </label>
                <input
                  type="text"
                  placeholder="e.g. apex-dynamics"
                  value={newClient.shortName}
                  onChange={(e) => setNewClient({ ...newClient, shortName: e.target.value })}
                  className="hm-input w-full px-3.5 py-2.5 text-xs focus:border-[var(--color-accent)] focus:outline-none min-h-[44px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
                  Owner / Representative Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={newClient.ownerName}
                  onChange={(e) => setNewClient({ ...newClient, ownerName: e.target.value })}
                  className="hm-input w-full px-3.5 py-2.5 text-xs focus:border-[var(--color-accent)] focus:outline-none min-h-[44px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
                  Account Owner Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="sarah@apexdynamics.com"
                  value={newClient.ownerEmail}
                  onChange={(e) => setNewClient({ ...newClient, ownerEmail: e.target.value })}
                  className="hm-input w-full px-3.5 py-2.5 text-xs focus:border-[var(--color-accent)] focus:outline-none min-h-[44px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
                  Google Property / GPM ID
                </label>
                <input
                  type="text"
                  placeholder="e.g. G-8R8XK08XKZ"
                  value={newClient.gaPropertyId}
                  onChange={(e) => setNewClient({ ...newClient, gaPropertyId: e.target.value })}
                  className="hm-input w-full px-3.5 py-2.5 text-xs font-mono focus:border-[var(--color-accent)] focus:outline-none min-h-[44px]"
                />
              </div>
            </div>

            {/* Password Generator */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-[11px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
                  Access Password Credential
                </label>
                <button
                  type="button"
                  onClick={generateRandomPassword}
                  className="text-[10px] font-mono text-[var(--color-accent)] hover:underline flex items-center gap-1 font-semibold"
                >
                  <RefreshCw className="size-3" />
                  Auto-Generate Password
                </button>
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter or generate secure password"
                  value={newClient.password}
                  onChange={(e) => setNewClient({ ...newClient, password: e.target.value })}
                  className="hm-input w-full pl-9 pr-3.5 py-2.5 text-xs font-mono focus:border-[var(--color-accent)] focus:outline-none min-h-[44px]"
                />
                <Key className="absolute left-3 top-3 size-4 text-[var(--color-muted)]" />
              </div>
            </div>

            {/* Initial Service Subscriptions */}
            <div className="space-y-3 pt-3 border-t border-[var(--color-rule)]">
              <label className="block text-[11px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
                Assign Initial Service Modules
              </label>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {AVAILABLE_SERVICES.map((service) => {
                  const isChecked = newClient.activeServices.includes(service.id);
                  return (
                    <label
                      key={service.id}
                      onClick={() => handleNewServiceToggle(service.id)}
                      className={`p-3 rounded-[var(--radius-input)] border cursor-pointer transition flex items-center gap-2.5 select-none ${
                        isChecked
                          ? "border-[var(--color-accent)] bg-[var(--color-accent-wash)]"
                          : "border-[var(--color-rule)] bg-[var(--color-paper-2)]/60 hover:border-[var(--color-rule-2)]"
                      }`}
                    >
                      <div
                        className={`size-4 rounded-[var(--radius-input)] border flex items-center justify-center transition shrink-0 ${
                          isChecked
                            ? "border-[var(--color-accent-edge)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                            : "border-[var(--color-rule-2)] bg-[var(--color-paper)]"
                        }`}
                      >
                        {isChecked && <Check className="size-3 stroke-[3]" />}
                      </div>
                      <span className="text-xs font-mono font-medium text-[var(--color-ink)]">
                        {service.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isCreatingAccount}
                className="hm-btn-primary py-3 px-6 font-mono font-semibold text-xs inline-flex items-center gap-2 min-h-[44px]"
              >
                {isCreatingAccount ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    <span>Creating Client Account...</span>
                  </>
                ) : (
                  <>
                    <Plus className="size-4" />
                    <span>Create Account &amp; Send Email Credentials</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SECTION 3: CLIENTS DATABASE & PROFILES */}
      {activeTabSection === "database" && (
        <div className="hm-card p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-[var(--color-rule)] pb-4">
            <h4 className="text-xs font-display font-bold text-[var(--color-ink)] uppercase tracking-wider flex items-center gap-2">
              <Building2 className="size-4 text-[var(--color-accent)]" />
              Registered Client Database &amp; Tenant Accounts ({clients.length})
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs font-sans">
              <thead>
                <tr className="border-b border-[var(--color-rule)] bg-[var(--color-paper-2)] font-mono text-[10px] text-[var(--color-muted)] uppercase tracking-wider">
                  <th className="py-3 px-4">Organization</th>
                  <th className="py-3 px-4">Owner Contact</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Services Count</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-rule)]">
                {clients.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-[var(--color-muted)] font-mono">
                      No client tenant records found in database.
                    </td>
                  </tr>
                ) : (
                  clients.map((client) => {
                    const isSelected = activeClient?.slug === client.slug;

                    return (
                      <tr key={client.slug} className="hover:bg-[var(--color-paper-2)]/60 transition">
                        <td className="py-3 px-4 font-display font-bold text-[var(--color-ink)]">
                          {client.name}
                          <span className="block text-[10px] font-mono font-normal text-[var(--color-muted)]">
                            Slug: {client.slug}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-[var(--color-ink-2)]">
                          {client.ownerName || "Unassigned"}
                          <span className="block text-[10px] font-mono text-[var(--color-muted)]">
                            {client.ownerEmail || "No Email"}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-[var(--radius-input)] bg-[var(--color-accent-wash)] text-[var(--color-accent)] border border-[var(--color-accent-2)]/40">
                            {client.status || "Active"}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-mono text-[var(--color-accent)] font-semibold tabular">
                          {client.activeServices?.length || 0} Modules
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => {
                              setSelectedClientSlug(client.slug);
                              setActiveTabSection("provision");
                            }}
                            className={`text-xs font-mono font-bold px-3 py-1.5 transition ${
                              isSelected
                                ? "hm-btn-primary"
                                : "hm-btn-secondary"
                            }`}
                          >
                            {isSelected ? "Editing Active" : "Select Client"}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientSettingsTab;
