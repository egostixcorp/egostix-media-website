import React from "react";
import Header from "@/components/global/Header";
import Footer from "@/components/global/Footer";
import NotFoundContent from "@/components/sections/NotFoundContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found — Egostix Media",
  description:
    "The requested page could not be found on Egostix Media. Explore our AI business systems, client work, or contact our engineering team.",
};

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)] flex flex-col justify-between">
      <Header />
      <main className="flex-1 pt-16">
        <NotFoundContent />
      </main>
      <Footer />
    </div>
  );
}
