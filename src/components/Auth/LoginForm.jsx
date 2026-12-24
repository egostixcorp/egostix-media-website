"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loginAction } from "@/actions/auth";
import {
  Lock,
  Mail,
  ArrowRight,
  ArrowLeft,
  Loader2,
  AlertCircle,
} from "lucide-react";
import Image from "next/image";

const LoginForm = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await loginAction(email, password);
      if (!res.success) {
        setError(res.error || "Failed to sign in. Please check your credentials.");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err) {
      setError(err?.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[var(--color-paper-2)] px-4 py-10 flex flex-col items-center justify-center">
      <div className="w-full max-w-md space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-ink-2)] cobalt-link"
        >
          <ArrowLeft className="size-4" />
          <span>Back to Egostix Media</span>
        </Link>

        <div className="cut p-6 sm:p-8 space-y-6 bg-[var(--color-paper)]">
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="h-11 w-32 flex items-center justify-center overflow-hidden">
              <Image
                src="/egostix-media-trans.png"
                alt="Egostix Media"
                width={140}
                height={42}
                className="h-auto w-full object-contain"
              />
            </div>
            <h1 className="font-display text-2xl font-semibold text-[var(--color-ink)] pt-1">
              Client &amp; Operations Login
            </h1>
            <p className="text-sm text-[var(--color-ink-2)]">
              Access your project deliverables, leads, and shared files.
            </p>
          </div>

          <div className="grid grid-cols-2 rounded-[var(--radius-input)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-1">
            <Link
              href="/login"
              className="rounded py-2 text-center text-sm font-medium bg-[var(--color-paper)] text-[var(--color-ink)] shadow-sm"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="rounded py-2 text-center text-sm font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors duration-150"
            >
              Register client
            </Link>
          </div>

          {error && (
            <div className="flex items-start gap-2.5 rounded-[var(--radius-input)] border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-red-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="login-email"
                className="block text-sm font-medium text-[var(--color-ink)]"
              >
                Work email address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-3.5 size-4 text-[var(--color-muted)]" />
                <input
                  id="login-email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="min-h-[44px] w-full rounded-[var(--radius-input)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] pl-9 pr-3 py-2 text-sm text-[var(--color-ink)]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="login-password"
                className="block text-sm font-medium text-[var(--color-ink)]"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-3.5 size-4 text-[var(--color-muted)]" />
                <input
                  id="login-password"
                  type="password"
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="min-h-[44px] w-full rounded-[var(--radius-input)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] pl-9 pr-3 py-2 text-sm text-[var(--color-ink)]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="key key--primary w-full"
            >
              {isLoading ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign in to console</span>
                  <ArrowRight className="size-4" />
                </>
              )}
            </button>
          </form>

          <p className="pt-1 text-center text-sm text-[var(--color-ink-2)]">
            Need a client account?{" "}
            <Link
              href="/signup"
              className="font-medium text-[var(--color-accent)] cobalt-link"
            >
              Register your organization
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
