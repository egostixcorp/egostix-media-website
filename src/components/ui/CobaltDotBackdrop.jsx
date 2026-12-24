"use client";

import React, { useEffect, useState } from "react";
import PixelDotMatrix from "./PixelDotMatrix";

/**
 * Renders an animated, mouse-interactive PixelDotMatrix backdrop strictly
 * when the active Hallmark theme is "cobalt" (always true in production).
 */
export default function CobaltDotBackdrop({
  shape = "ring",
  pitch = 7,
  opacity = 0.28,
  className = "",
}) {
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

  if (activeProposal !== "cobalt") return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <PixelDotMatrix
        shape={shape}
        pitch={pitch}
        opacity={opacity}
        interactive
        className="h-full w-full"
      />
    </div>
  );
}
