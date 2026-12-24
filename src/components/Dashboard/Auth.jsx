"use client";

import React, { useState, useEffect } from "react";
import { useDashboard } from "./DashboardContext";
import { loginAction, signupAction } from "@/actions/auth";
import {
  Lock,
  Mail,
  User,
  Building2,
  ArrowRight,
  Loader2,
  AlertCircle
} from "lucide-react";
import Image from "next/image";

const Auth = () => {
  const { refreshSession } = useDashboard();
  const [isLoginView, setIsLoginView] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    companyName: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const initialTab = sessionStorage.getItem("egostix_auth_tab");
      if (initialTab === "signup") {
        setIsLoginView(false);
      } else {
        setIsLoginView(true);
      }
      sessionStorage.removeItem("egostix_auth_tab");
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      if (isLoginView) {
        if (!formData.email || !formData.password) {
          setError("Please enter both email and password.");
          setIsLoading(false);
          return;
        }
        const res = await loginAction(formData.email, formData.password);
        if (!res.success) {
          setError(res.error || "Failed to sign in. Please check your credentials.");
        } else if (refreshSession) {
          await refreshSession();
        }
      } else {
        if (
          !formData.name ||
          !formData.email ||
          !formData.password ||
          !formData.companyName
        ) {
          setError("All fields are required to register.");
          setIsLoading(false);
          return;
        }
        const res = await signupAction(
          formData.name,
          formData.email,
          formData.password,
          formData.companyName
        );
        if (!res.success) {
          setError(res.error || "Failed to register account.");
        } else if (refreshSession) {
          await refreshSession();
        }
      }
    } catch (err) {
      setError(err?.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[var(--color-paper-2)] flex flex-col items-center justify-center p-6">
      {/* Container */}
      <div className="hm-card w-full max-w-md p-8 space-y-6">
        {/* Logo and Header */}
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="h-12 w-32 relative overflow-hidden flex items-center justify-center">
            <Image
              src="/egostix-media-trans.png"
              alt="Egostix Logo"
              width={140}
              height={42}
              className="object-contain"
            />
          </div>
          <h2 className="text-xl font-display tracking-[var(--tracking-display)] font-bold text-[var(--color-ink)] mt-2">
            Operations &amp; Analytics Portal
          </h2>
          <p className="text-xs text-[var(--color-ink-2)] font-sans max-w-xs leading-normal">
            Qualify demand, review transcripts, sync files, and manage
            development pipelines.
          </p>
        </div>

        {/* View Switcher Pills */}
        <div className="flex bg-[var(--color-paper-2)] p-1 rounded-[var(--radius-input)] border border-[var(--color-rule)]">
          <button
            onClick={() => {
              setIsLoginView(true);
              setError("");
            }}
            className={`flex-1 py-1.5 text-xs font-sans font-medium rounded-[var(--radius-input)] transition-colors ${
              isLoginView
                ? "bg-[var(--color-paper)] text-[var(--color-ink)] shadow-sm"
                : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
            }`}
          >
            Login Portal
          </button>
          <button
            onClick={() => {
              setIsLoginView(false);
              setError("");
            }}
            className={`flex-1 py-1.5 text-xs font-sans font-medium rounded-[var(--radius-input)] transition-colors ${
              !isLoginView
                ? "bg-[var(--color-paper)] text-[var(--color-ink)] shadow-sm"
                : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
            }`}
          >
            Register Client
          </button>
        </div>

        {/* Error message */}
        {error && (
          <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-300 text-xs font-sans p-3 rounded-[var(--radius-input)] flex items-start gap-2.5">
            <AlertCircle className="size-4 shrink-0 text-red-500 dark:text-red-400 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Main Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLoginView && (
            <>
              <div className="space-y-1">
                <label className="block text-xs font-medium text-[var(--color-ink-2)]">
                  Full name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="hm-input w-full pl-9 pr-3 py-2 text-sm font-sans"
                  />
                  <User className="absolute left-3 top-2.5 size-4 text-[var(--color-muted)]" />
                </div>
              </div>

              {/* Company / Brand Name */}
              <div className="space-y-1">
                <label className="block text-xs font-medium text-[var(--color-ink-2)]">
                  Company or brand name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Company, clinic, or brand name"
                    value={formData.companyName}
                    onChange={(e) =>
                      setFormData({ ...formData, companyName: e.target.value })
                    }
                    className="hm-input w-full pl-9 pr-3 py-2 text-sm font-sans"
                  />
                  <Building2 className="absolute left-3 top-2.5 size-4 text-[var(--color-muted)]" />
                </div>
              </div>
            </>
          )}

          <div className="space-y-1">
            <label className="block text-xs font-medium text-[var(--color-ink-2)]">
              Work email address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="name@company.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="hm-input w-full pl-9 pr-3 py-2 text-sm font-sans"
              />
              <Mail className="absolute left-3 top-2.5 size-4 text-[var(--color-muted)]" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-medium text-[var(--color-ink-2)]">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="hm-input w-full pl-9 pr-3 py-2 text-sm font-sans"
              />
              <Lock className="absolute left-3 top-2.5 size-4 text-[var(--color-muted)]" />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="hm-btn-primary w-full px-4 py-2.5 font-mono text-xs font-semibold disabled:opacity-50 flex items-center justify-center gap-1.5 min-h-[42px]"
          >
            {isLoading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <span>{isLoginView ? "Sign In to Console" : "Register and Log In"}</span>
                <ArrowRight className="size-3.5" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Auth;
