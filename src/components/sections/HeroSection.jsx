"use client";

import React, { useEffect, useState } from "react";
import HeroCobalt from "./hero/HeroCobalt";
import HeroStudio from "./hero/HeroStudio";
import HeroNewsprint from "./hero/HeroNewsprint";
import HeroEditorial from "./hero/HeroEditorial";
import HeroGrid from "./hero/HeroGrid";
import PixelDotMatrix from "../ui/PixelDotMatrix";

const HeroSection = () => {
  const [activeProposal, setActiveProposal] = useState("cobalt");

  useEffect(() => {
    const syncProposal = () => {
      const current =
        document.documentElement.getAttribute("data-hallmark") || "cobalt";
      setActiveProposal(current);
    };
    syncProposal();

    const handleEvent = (e) => {
      if (e?.detail) setActiveProposal(e.detail);
    };
    window.addEventListener("hallmark-proposal-change", handleEvent);
    return () => {
      window.removeEventListener("hallmark-proposal-change", handleEvent);
    };
  }, []);

  return (
    <section
      className={`relative w-full min-h-[calc(100dvh-4rem)] flex items-center border-b border-[var(--color-rule)] bg-[var(--color-paper)] py-12 lg:py-16 overflow-x-clip ${
        activeProposal === "studio" ? "studio-proof-bg" : ""
      }`}
    >
      {/* Subtle Cobalt Pixelated Dot-Matrix Ground Canvas (Cobalt proposal only) */}
      {activeProposal === "cobalt" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 80% at 58% 50%, rgba(0,0,0,0.92) 42%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 80% at 58% 50%, rgba(0,0,0,0.92) 42%, transparent 100%)",
          }}
        >
          <PixelDotMatrix
            shape="orbit"
            pitch={8}
            opacity={0.55}
            interactive
            className="h-full w-full"
          />
        </div>
      )}

      <div className="cobalt-container relative z-10">
        {activeProposal === "studio" ? (
          <HeroStudio />
        ) : activeProposal === "newsprint" ? (
          <HeroNewsprint />
        ) : activeProposal === "editorial" ? (
          <HeroEditorial />
        ) : activeProposal === "grid" ? (
          <HeroGrid />
        ) : (
          <HeroCobalt />
        )}
      </div>
    </section>
  );
};

export default HeroSection;
