"use client";

import React, { useEffect, useRef } from "react";

export const DOT_MATRIX_SHAPES = [
  { id: "ring", label: "Ring" },
  { id: "star", label: "Star" },
  { id: "plus", label: "Plus" },
  { id: "diamond", label: "Diamond" },
  { id: "orbit", label: "Orbit" },
  { id: "spiral", label: "Spiral" },
];

/**
 * Deterministic 2D hash for organic halftone sprinkle noise.
 */
function hash2d(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

/**
 * Computes normalized shape intensity [0..1] for a given grid point (nx, ny)
 * in [-1, 1] space, where 0 is outside and 1 is dense core.
 */
function sampleShapeField(shape, nx, ny, timePhase) {
  const dist = Math.hypot(nx, ny);
  const angle = Math.atan2(ny, nx);
  const directionalBias = 0.55 + 0.45 * Math.cos(angle - 0.35 - timePhase * 1.05);

  switch (shape) {
    case "star": {
      // Smoothly rotating 4-point astroid / sparkle SDF with gentle pulse
      const rot = timePhase * 0.45;
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);
      const rx = nx * cosR - ny * sinR;
      const ry = nx * sinR + ny * cosR;
      const pulse = 1 + 0.06 * Math.sin(timePhase * 1.6);
      const ax = Math.pow(Math.abs(rx), 0.62);
      const ay = Math.pow(Math.abs(ry), 0.62);
      const astroid = (ax + ay) / pulse;
      const core = Math.max(0, 1 - Math.abs(astroid - 0.52) / 0.26);
      const inner = astroid < 0.52 ? 0.35 * (1 - astroid / 0.52) : 0;
      const outerFade = Math.max(0, 1 - Math.max(0, astroid - 0.52) / 0.45) * 0.45;
      return Math.min(1, (core + inner + outerFade) * (0.62 + 0.38 * directionalBias));
    }

    case "plus": {
      // Smoothly rotating Swiss architectural plus (+) with traveling wave
      const rot = timePhase * 0.38;
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);
      const rx = nx * cosR - ny * sinR;
      const ry = nx * sinR + ny * cosR;
      const armW = 0.21;
      const armL = 0.84;
      const inH = Math.abs(ry) <= armW && Math.abs(rx) <= armL;
      const inV = Math.abs(rx) <= armW && Math.abs(ry) <= armL;
      const dxEdge = inH ? 1 - Math.abs(rx) / armL : 0;
      const dyEdge = inV ? 1 - Math.abs(ry) / armL : 0;
      const wave = 0.82 + 0.18 * Math.sin(dist * 8 - timePhase * 2.2);
      const onPlus = inH || inV ? (Math.max(dxEdge, dyEdge) * 0.85 + 0.25) * wave : 0;
      const halo = Math.max(0, 1 - dist / 0.98) * 0.22;
      return Math.min(1, (onPlus + halo) * (0.65 + 0.35 * directionalBias));
    }

    case "diamond": {
      // Smoothly rotating prism / diamond ring
      const rot = timePhase * 0.42;
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);
      const rx = nx * cosR - ny * sinR;
      const ry = nx * sinR + ny * cosR;
      const manhattan = Math.abs(rx) + Math.abs(ry);
      const band = Math.max(0, 1 - Math.abs(manhattan - 0.68) / 0.24);
      const inner = manhattan < 0.68 ? 0.18 * (manhattan / 0.68) : 0;
      return Math.min(1, (band + inner) * (0.52 + 0.48 * directionalBias));
    }

    case "orbit": {
      // Concentric dual orbital rings with crisp sweeping rotation & breathing radii
      const rPulse = 0.035 * Math.sin(timePhase * 1.6);
      const r1 = Math.max(0, 1 - Math.abs(dist - (0.42 + rPulse)) / 0.14);
      const r2 = Math.max(0, 1 - Math.abs(dist - (0.78 - rPulse)) / 0.15);
      const wave = 0.52 + 0.48 * Math.sin(angle * 2 - timePhase * 1.4);
      return Math.min(1, Math.max(r1, r2) * wave);
    }

    case "spiral": {
      // Two-arm logarithmic vortex arc
      if (dist > 0.94 || dist < 0.1) return dist < 0.1 ? 0.25 : 0;
      const spiralPhase = angle * 2 - dist * 9.5 + timePhase * 0.9;
      const arm = Math.pow(0.5 + 0.5 * Math.cos(spiralPhase), 2.2);
      const envelope = Math.sin(Math.min(1, dist / 0.94) * Math.PI);
      return Math.min(1, arm * envelope * 1.15);
    }

    case "ring":
    default: {
      // Halftone crescent torus/ring with sweeping highlight & radial shimmer
      const ringRadius = 0.58 + 0.025 * Math.sin(angle * 2 - timePhase * 1.2);
      const ringWidth = 0.25;
      const band = Math.max(0, 1 - Math.abs(dist - ringRadius) / ringWidth);
      const ripple = 0.88 + 0.12 * Math.sin(dist * 10 - timePhase * 2.0);
      return Math.min(1, Math.pow(band, 1.15) * ripple * (0.32 + 0.78 * directionalBias));
    }
  }
}

const COBALT_PALETTE = {
  deep: [15, 23, 42], // #0F172A
  cobalt: [29, 78, 216], // #1D4ED8
  sky: [96, 165, 250], // #60A5FA
  mist: [148, 163, 184], // #94A3B8
};

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function mixColor(t) {
  // t in [0..1]: mist -> sky -> cobalt -> deep
  let c1, c2, localT;
  if (t < 0.35) {
    c1 = COBALT_PALETTE.mist;
    c2 = COBALT_PALETTE.sky;
    localT = t / 0.35;
  } else if (t < 0.72) {
    c1 = COBALT_PALETTE.sky;
    c2 = COBALT_PALETTE.cobalt;
    localT = (t - 0.35) / 0.37;
  } else {
    c1 = COBALT_PALETTE.cobalt;
    c2 = COBALT_PALETTE.deep;
    localT = (t - 0.72) / 0.28;
  }
  return `${Math.round(lerp(c1[0], c2[0], localT))}, ${Math.round(
    lerp(c1[1], c2[1], localT)
  )}, ${Math.round(lerp(c1[2], c2[2], localT))}`;
}

/**
 * Interactive pixelated dot-matrix canvas supporting 6 geometric/organic shapes
 * with mouse hover scatter, sprinkle shimmer, and subtle ambient drift.
 */
export default function PixelDotMatrix({
  shape = "ring",
  className = "",
  pitch = 7,
  interactive = true,
  opacity = 1,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let isVisible = true;
    let dots = [];
    const mouse = { x: -1000, y: -1000, active: false };

    const buildDots = () => {
      dots = [];
      if (width <= 0 || height <= 0) return;

      const cols = Math.floor(width / pitch);
      const rows = Math.floor(height / pitch);
      const offsetX = (width - (cols - 1) * pitch) / 2;
      const offsetY = (height - (rows - 1) * pitch) / 2;
      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.min(width, height) * 0.44;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x0 = offsetX + c * pitch;
          const y0 = offsetY + r * pitch;
          const nx = (x0 - cx) / scale;
          const ny = (y0 - cy) / scale;
          const noise = hash2d(c, r);

          dots.push({
            x0,
            y0,
            x: x0,
            y: y0,
            vx: 0,
            vy: 0,
            nx,
            ny,
            noise,
          });
        }
      }
    };

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildDots();
      if (prefersReduced) {
        drawFrame(0);
      }
    };

    const drawFrame = (timeMs) => {
      ctx.clearRect(0, 0, width, height);
      const timePhase = prefersReduced ? 0 : timeMs * 0.001;
      const hoverRadius = 92;
      const maxDotRadius = pitch * 0.38;

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        const field = sampleShapeField(shape, dot.nx, dot.ny, timePhase);

        // Sprinkle threshold: outer edges thin out into pixelated speckles
        const sprinkleGate = field * 1.15 - dot.noise * 0.48;
        if (sprinkleGate <= 0.04) {
          dot.x += (dot.x0 - dot.x) * 0.2;
          dot.y += (dot.y0 - dot.y) * 0.2;
          continue;
        }

        let hoverBoost = 0;
        if (interactive && !prefersReduced && mouse.active) {
          const dx = dot.x - mouse.x;
          const dy = dot.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < hoverRadius && d > 0.001) {
            const norm = 1 - d / hoverRadius;
            const push = norm * norm * 5.2;
            dot.vx += (dx / d) * push + (-dy / d) * norm * 0.9;
            dot.vy += (dy / d) * push + (dx / d) * norm * 0.9;
            hoverBoost = norm;
          }
        }

        // Spring back to lattice anchor
        dot.vx += (dot.x0 - dot.x) * 0.09;
        dot.vy += (dot.y0 - dot.y) * 0.09;
        dot.vx *= 0.8;
        dot.vy *= 0.8;
        dot.x += dot.vx;
        dot.y += dot.vy;

        const sprinklePulse =
          hoverBoost > 0
            ? Math.sin(timePhase * 8 + dot.noise * 12) * 0.35 * hoverBoost
            : 0;

        const intensity = Math.min(1, Math.max(0.08, sprinkleGate + hoverBoost * 0.25));
        const radius = Math.max(
          0.65,
          maxDotRadius * (0.28 + 0.72 * intensity) + sprinklePulse * 1.2
        );
        const alpha = Math.min(1, (0.22 + 0.78 * intensity) * opacity);

        ctx.fillStyle = `rgba(${mixColor(intensity)}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (timeMs) => {
      if (isVisible) {
        drawFrame(timeMs);
      }
      animationFrameId = requestAnimationFrame(loop);
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        mouse.x = x;
        mouse.y = y;
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);

    if (interactive) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      canvas.addEventListener("mouseleave", handleMouseLeave);
    }

    handleResize();
    if (!prefersReduced) {
      animationFrameId = requestAnimationFrame(loop);
    }

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      if (interactive) {
        window.removeEventListener("mousemove", handleMouseMove);
        canvas.removeEventListener("mouseleave", handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [shape, pitch, interactive, opacity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
    />
  );
}
