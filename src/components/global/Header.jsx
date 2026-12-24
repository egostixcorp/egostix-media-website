"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu } from "lucide-react";
import { header } from "@/data/nav";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { createClient } from "@/utils/supabase/client";

const Header = () => {
  const path = usePathname();
  const basePath = path
    ? "/" + path.split("/").filter(Boolean).slice(0, 2).join("/")
    : "/";

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsLoggedIn(!!session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
    });

    return () => subscription.unsubscribe();
  }, [path]);

  return (
    <header
      id="wrapper"
      className="fixed top-0 z-[300] h-16 w-full border-b border-[var(--color-rule)] bg-[var(--color-paper)]/95 backdrop-blur-md"
    >
      <div className="cobalt-container flex h-full items-center justify-between gap-6">
        {/* Brand Wordmark */}
        <Link
          href="/"
          aria-label="Egostix Media Home"
          className="flex h-11 w-28 shrink-0 items-center overflow-hidden sm:w-32"
        >
          <Image
            src="/egostix-media-trans.png"
            alt="Egostix Media"
            width={140}
            height={44}
            className="h-auto w-full object-contain"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary desktop navigation"
          className="hidden md:flex items-center gap-6"
        >
          {header.map((item) => {
            const isActive =
              basePath === item.route ||
              (item.route === "/service" && basePath.startsWith("/services"));
            return (
              <Link
                key={item.route}
                href={item.route}
                className={cn(
                  "whitespace-nowrap text-sm font-sans transition-colors duration-150",
                  isActive
                    ? "font-semibold text-[var(--color-accent)]"
                    : "font-medium text-[var(--color-ink-2)] hover:text-[var(--color-ink)]"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Client Portal & Actions */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          {isLoggedIn ? (
            <Link href="/dashboard" className="key key--primary key--sm">
              Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="whitespace-nowrap px-3 py-2 text-sm font-medium text-[var(--color-ink-2)] hover:text-[var(--color-ink)] transition-colors duration-150"
              >
                Client Login
              </Link>
              <Link href="/contact" className="key key--primary key--sm">
                Start a Project
              </Link>
            </>
          )}
        </div>

        {/* Mobile Actions & Drawer */}
        <div className="flex md:hidden items-center gap-2">
          <Link
            href={isLoggedIn ? "/dashboard" : "/login"}
            className="key key--sm text-xs px-3 min-h-[38px]"
          >
            {isLoggedIn ? "Dashboard" : "Login"}
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="flex size-10 items-center justify-center rounded-[var(--radius-input)] border border-[var(--color-rule-2)] bg-[var(--color-key-face)] text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors duration-150"
                aria-label="Open mobile menu"
              >
                <Menu className="size-5" />
              </button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="z-[400] flex w-4/5 flex-col justify-between bg-[var(--color-paper)] p-6 text-[var(--color-ink)] sm:max-w-sm border-l border-[var(--color-rule)]"
            >
              <div>
                <SheetHeader className="border-b border-[var(--color-rule)] pb-4 text-left">
                  <SheetTitle className="font-display text-lg font-semibold text-[var(--color-ink)]">
                    Egostix Media
                  </SheetTitle>
                </SheetHeader>

                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col space-y-1.5 py-6"
                >
                  {header.map((item) => {
                    const isActive =
                      basePath === item.route ||
                      (item.route === "/service" &&
                        basePath.startsWith("/services"));
                    return (
                      <SheetClose asChild key={item.route}>
                        <Link
                          href={item.route}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "flex items-center justify-between rounded-[var(--radius-input)] px-3 py-2.5 text-sm font-sans transition-colors duration-150 min-h-[44px]",
                            isActive
                              ? "bg-[var(--color-accent-wash)] font-semibold text-[var(--color-accent)] border border-[var(--color-rule)]"
                              : "font-medium text-[var(--color-ink-2)] hover:bg-[var(--color-paper-2)] hover:text-[var(--color-ink)]"
                          )}
                          aria-current={isActive ? "page" : undefined}
                        >
                          <span>{item.label}</span>
                        </Link>
                      </SheetClose>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-3 border-t border-[var(--color-rule)] pt-5">
                {isLoggedIn ? (
                  <SheetClose asChild>
                    <Link
                      href="/dashboard"
                      onClick={() => setOpen(false)}
                      className="key key--primary w-full"
                    >
                      Open Dashboard
                    </Link>
                  </SheetClose>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5">
                    <SheetClose asChild>
                      <Link
                        href="/login"
                        onClick={() => setOpen(false)}
                        className="key w-full"
                      >
                        Login
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link
                        href="/signup"
                        onClick={() => setOpen(false)}
                        className="key w-full"
                      >
                        Sign Up
                      </Link>
                    </SheetClose>
                  </div>
                )}

                <SheetClose asChild>
                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className="key key--primary w-full"
                  >
                    Start a Project
                  </Link>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
