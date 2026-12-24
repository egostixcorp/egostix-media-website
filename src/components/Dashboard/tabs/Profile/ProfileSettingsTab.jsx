"use client";

import React, { useState, useEffect } from "react";
import { useDashboard } from "@/components/Dashboard/DashboardContext";
import { useTheme } from "next-themes";
import { User, Mail, Building2, Phone, ShieldCheck, CheckCircle2, Save, Sun, Moon, Laptop, Palette, Check } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import AvatarUpload from "@/components/global/AvatarUpload";

const ProfileSettingsTab = () => {
  const { currentUser, role } = useDashboard();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const [profileForm, setProfileForm] = useState({
    name: "",
    email: currentUser?.email || "",
    company: "",
    phone: "",
    avatarUrl: ""
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    if (currentUser) {
      setProfileForm((prev) => ({
        ...prev,
        email: currentUser.email || "",
        name: currentUser.user_metadata?.full_name || currentUser.user_metadata?.name || "",
        company: currentUser.user_metadata?.company || "",
        phone: currentUser.phone || currentUser.user_metadata?.phone || "",
        avatarUrl: currentUser.user_metadata?.avatar_url || ""
      }));

      // Fetch profile row from DB if available
      const fetchProfile = async () => {
        try {
          const supabase = createClient();
          const { data } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", currentUser.id)
            .maybeSingle();

          if (data) {
            setProfileForm((prev) => ({
              ...prev,
              name: data.full_name || prev.name,
              company: data.company_name || prev.company,
              phone: data.phone || prev.phone,
              avatarUrl: data.avatar_url || prev.avatarUrl
            }));
          }
        } catch (err) {
          console.error("Error loading user profile row:", err);
        }
      };

      fetchProfile();
    }
  }, [currentUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveError("");
    setSaveSuccess(false);

    try {
      const supabase = createClient();
      if (currentUser?.id) {
        // 1. Update Supabase Auth metadata
        await supabase.auth.updateUser({
          data: {
            full_name: profileForm.name,
            company: profileForm.company,
            phone: profileForm.phone,
            avatar_url: profileForm.avatarUrl
          }
        });

        // 2. Upsert profile table row
        await supabase.from("profiles").upsert({
          id: currentUser.id,
          full_name: profileForm.name,
          email: profileForm.email,
          company_name: profileForm.company,
          phone: profileForm.phone,
          avatar_url: profileForm.avatarUrl,
          updated_at: new Date().toISOString()
        });
      }

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3500);
    } catch (err) {
      setSaveError(err?.message || "Failed to update profile settings.");
    } finally {
      setIsSaving(false);
    }
  };

  const themeOptions = [
    {
      id: "light",
      label: "Light Theme",
      description: "Crisp paper interface tailored to your active Hallmark style",
      icon: Sun,
      previewBg: "bg-white border-neutral-200 text-slate-900"
    },
    {
      id: "dark",
      label: "Dark Theme",
      description: "Deep obsidian dark theme preserving your Hallmark blue accents",
      icon: Moon,
      previewBg: "bg-slate-950 border-slate-800 text-white"
    },
    {
      id: "system",
      label: "System Preference",
      description: "Automatically syncs with your operating system theme",
      icon: Laptop,
      previewBg: "bg-gradient-to-r from-white to-slate-950 border-neutral-300 text-slate-800"
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-200 font-sans">
      {/* Context Banner */}
      <div className="hm-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-[var(--radius-input)] bg-[var(--color-accent-wash)] border border-[var(--color-accent-2)]/40 text-[var(--color-accent)]">
              <User className="size-5" />
            </span>
            <h3 className="text-xl font-display text-[var(--color-ink)] font-bold">
              Active User Account &amp; Profile Settings
            </h3>
          </div>
          <p className="text-xs text-[var(--color-ink-2)] max-w-2xl leading-relaxed">
            Manage your personal account profile, contact credentials, organization details, and theme appearance preferences.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold bg-[var(--color-accent-wash)] text-[var(--color-accent)] border border-[var(--color-accent-2)]/40 px-3 py-1.5 rounded-[var(--radius-input)] uppercase">
            Role: {role}
          </span>
        </div>
      </div>

      {saveSuccess && (
        <div className="bg-[var(--color-accent-wash)] border border-[var(--color-accent-2)]/50 rounded-[var(--radius-card)] p-4 flex items-center gap-3 text-[var(--color-accent)] text-xs font-mono">
          <CheckCircle2 className="size-5 text-[var(--color-accent)] shrink-0" />
          <span>Profile details updated successfully! Changes saved to database.</span>
        </div>
      )}

      {saveError && (
        <div className="bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800/80 rounded-[var(--radius-card)] p-4 flex items-center gap-3 text-red-800 dark:text-red-300 text-xs font-mono">
          <ShieldCheck className="size-5 text-red-500 dark:text-red-400 shrink-0" />
          <span>{saveError}</span>
        </div>
      )}

      {/* SECTION 1: Appearance & Theme Preferences */}
      <div className="hm-card p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--color-rule)] pb-4">
          <div className="space-y-0.5">
            <h4 className="text-xs font-display font-bold text-[var(--color-ink)] uppercase tracking-wider flex items-center gap-2">
              <Palette className="size-4 text-[var(--color-accent)]" />
              Appearance &amp; Theme Preferences
            </h4>
            <p className="text-xs text-[var(--color-ink-2)]">
              Select your interface color mode. Changes take effect instantly alongside your Hallmark switcher theme.
            </p>
          </div>
          {mounted && (
            <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-[var(--radius-input)] bg-[var(--color-paper-2)] text-[var(--color-ink-2)] border border-[var(--color-rule)]">
              Active: {theme}
            </span>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-3 pt-2">
          {themeOptions.map((opt) => {
            const Icon = opt.icon;
            const isSelected = mounted && theme === opt.id;

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTheme(opt.id)}
                className={`p-4 rounded-[var(--radius-card)] border text-left transition relative flex flex-col justify-between gap-3 ${
                  isSelected
                    ? "border-[var(--color-accent)] bg-[var(--color-accent-wash)] ring-1 ring-[var(--color-accent)]/30"
                    : "border-[var(--color-rule)] bg-[var(--color-paper-2)]/60 hover:border-[var(--color-rule-2)]"
                }`}
              >
                <div className="flex items-start justify-between w-full">
                  <div className="flex items-center gap-2.5">
                    <span className={`p-2 rounded-[var(--radius-input)] border ${
                      isSelected
                        ? "bg-[var(--color-accent)] text-[var(--color-accent-ink)] border-[var(--color-accent-edge)]"
                        : "bg-[var(--color-paper)] text-[var(--color-ink-2)] border-[var(--color-rule)]"
                    }`}>
                      <Icon className="size-4" />
                    </span>
                    <div>
                      <h5 className="text-xs font-display font-bold text-[var(--color-ink)]">
                        {opt.label}
                      </h5>
                    </div>
                  </div>
                  {isSelected && (
                    <span className="size-5 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-ink)] flex items-center justify-center shrink-0">
                      <Check className="size-3 stroke-[3]" />
                    </span>
                  )}
                </div>

                <p className="text-[11px] text-[var(--color-ink-2)] leading-relaxed">
                  {opt.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: Main Profile Form Card */}
      <div className="hm-card p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-[var(--color-rule)] pb-4">
          <h4 className="text-xs font-display font-bold text-[var(--color-ink)] uppercase tracking-wider flex items-center gap-2">
            <User className="size-4 text-[var(--color-accent)]" />
            Personal Profile Parameters
          </h4>
          <span className="text-[11px] font-mono text-[var(--color-muted)]">
            {currentUser?.email || "Account Settings"}
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 text-xs max-w-xl">
          {/* Avatar Upload (Drag & Drop + Storage Bucket Integration) */}
          <AvatarUpload
            value={profileForm.avatarUrl}
            onChange={(url) => setProfileForm((prev) => ({ ...prev, avatarUrl: url }))}
            userName={profileForm.name || currentUser?.email || "User"}
          />

          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
              Full Name *
            </label>
            <div className="relative">
              <input
                type="text"
                required
                placeholder="Enter your full name"
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                className="hm-input w-full pl-9 pr-3.5 py-2.5 text-xs focus:border-[var(--color-accent)] focus:outline-none min-h-[44px]"
              />
              <User className="absolute left-3 top-3 size-4 text-[var(--color-muted)]" />
            </div>
          </div>

          {/* Email Address (Readonly / Primary Auth) */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
              Work Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                disabled
                value={profileForm.email}
                className="w-full rounded-[var(--radius-input)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] pl-9 pr-3.5 py-2.5 text-xs font-mono text-[var(--color-muted)] cursor-not-allowed min-h-[44px]"
              />
              <Mail className="absolute left-3 top-3 size-4 text-[var(--color-muted)]" />
            </div>
          </div>

          {/* Company / Brand Name */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
              Organization / Company Name
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="e.g. Egostix Media"
                value={profileForm.company}
                onChange={(e) => setProfileForm({ ...profileForm, company: e.target.value })}
                className="hm-input w-full pl-9 pr-3.5 py-2.5 text-xs focus:border-[var(--color-accent)] focus:outline-none min-h-[44px]"
              />
              <Building2 className="absolute left-3 top-3 size-4 text-[var(--color-muted)]" />
            </div>
          </div>

          {/* Direct Phone Number */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-mono uppercase text-[var(--color-ink-2)] font-bold">
              Contact Phone Number
            </label>
            <div className="relative">
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={profileForm.phone}
                onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                className="hm-input w-full pl-9 pr-3.5 py-2.5 text-xs focus:border-[var(--color-accent)] focus:outline-none min-h-[44px]"
              />
              <Phone className="absolute left-3 top-3 size-4 text-[var(--color-muted)]" />
            </div>
          </div>

          {/* Submit Action Button */}
          <div className="pt-4 border-t border-[var(--color-rule)] flex items-center justify-between">
            <button
              type="submit"
              disabled={isSaving}
              className="hm-btn-primary py-3 px-6 font-mono font-semibold text-xs inline-flex items-center gap-2 min-h-[44px]"
            >
              <Save className="size-4" />
              <span>{isSaving ? "Saving Profile..." : "Save Profile Details"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileSettingsTab;
