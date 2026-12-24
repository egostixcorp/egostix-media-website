"use client";

import React, { useEffect, useState } from "react";

const STORAGE_KEY = "egostix_hallmark_proposal";
const PROPOSALS = [
  { id: "cobalt", label: "A: Cobalt" },
  { id: "studio", label: "B: Studio" },
  { id: "newsprint", label: "C: Newsprint" },
  { id: "editorial", label: "D: Editorial" },
  { id: "grid", label: "E: Grid" },
];

export function ProposalSwitcher() {
  const isDev = process.env.NODE_ENV === "development";
  const [proposal, setProposal] = useState("cobalt");

  useEffect(() => {
    if (!isDev) {
      document.documentElement.setAttribute("data-hallmark", "cobalt");
      return;
    }

    try {
      const params = new URLSearchParams(window.location.search);
      const urlProp = params.get("proposal");
      const validIds = PROPOSALS.map((p) => p.id);
      const stored = localStorage.getItem(STORAGE_KEY) || "cobalt";
      const initial =
        urlProp && validIds.includes(urlProp)
          ? urlProp
          : validIds.includes(stored)
          ? stored
          : "cobalt";

      setProposal(initial);
      document.documentElement.setAttribute("data-hallmark", initial);
      window.dispatchEvent(
        new CustomEvent("hallmark-proposal-change", { detail: initial })
      );
    } catch {
      document.documentElement.setAttribute("data-hallmark", "cobalt");
    }
  }, [isDev]);

  if (!isDev) return null;

  const handleSelect = (next) => {
    setProposal(next);
    document.documentElement.setAttribute("data-hallmark", next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(
      new CustomEvent("hallmark-proposal-change", { detail: next })
    );
  };

  return (
    <>
      <style>{`@import url("https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;700;800&family=Libre+Franklin:wght@400;500&family=Newsreader:wght@400;500&family=Radio+Canada:wght@400;500;700&family=Source+Serif+4:wght@400;500&family=Spectral:wght@400;500&family=Zilla+Slab:wght@400;700&display=swap");:root{--font-newsreader:"Newsreader",serif;--font-zilla:"Zilla Slab",serif;--font-spectral:"Spectral",serif;--font-libre-franklin:"Libre Franklin",sans-serif;--font-bricolage:"Bricolage Grotesque",sans-serif;--font-source-serif:"Source Serif 4",serif;--font-radio-canada:"Radio Canada",sans-serif;}`}</style>
      <div
        role="group"
        aria-label="Design proposal preview switcher"
        className="fixed bottom-4 right-4 z-[350] inline-flex max-w-[calc(100vw-24px)] items-center gap-1 overflow-x-auto rounded-[var(--radius-input)] border border-[var(--color-rule-2)] bg-[var(--color-paper)]/95 p-1 shadow-[var(--shadow-card)] backdrop-blur-sm"
      >
        {PROPOSALS.map((item) => {
          const active = proposal === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`rounded-[var(--radius-input)] px-2.5 py-1.5 font-display text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                active
                  ? "bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                  : "text-[var(--color-ink-2)] hover:text-[var(--color-ink)] hover:bg-[var(--color-paper-2)]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </>
  );
}
