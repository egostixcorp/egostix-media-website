# Design: Egostix Media

The locked Hallmark v2.0.0 system for `media.egostix.com` and the client/operations dashboard. Every route and component reads this system and shares one token contract.

## System
- **Genre:** `modern-minimal`
- **Shape:** Split Stage / Studio Index (public site) + Hairline Operational Workspace (dashboard)
- **Theme:** `cobalt` (restrained posture, adapted with graphite dark mode for the authenticated workspace)
- **Axes:** light paper (98.6% L, hue 250) / grotesk-sans (Familjen Grotesk 600 display, IBM Plex Sans 400–500 body) / cool cobalt signal (hue 258) · posture: restrained

## Tokens
[`src/app/tokens.css`](./src/app/tokens.css) is the source of truth:
- **Paper & Ink:** `--color-paper`, `--color-paper-2`, `--color-paper-3`, `--color-ink`, `--color-ink-2`, `--color-muted`, `--color-rule`, `--color-rule-2`
- **Graphite (dark panels & workspace):** `--color-graphite`, `--color-graphite-2`, `--color-graphite-ink`, `--color-graphite-muted`
- **Signal:** `--color-accent`, `--color-accent-2`, `--color-accent-wash`, `--color-accent-ink`, `--color-accent-deep`, `--color-accent-edge`, `--color-focus`
- **Type:** `--font-display` (Familjen Grotesk), `--font-body` (IBM Plex Sans), `--font-outlier` (JetBrains Mono — strictly for code, measurements, telemetry, and URLs)
- **Shape & Motion:** `--radius-card: 8px`, `--radius-input: 6px`, `--cut: 8px`, `--cut-l: 16px`, `--rule-hair: 1px`, `--ease-out`, `--dur-micro: 120ms`, `--dur-short: 220ms`, `--dur-long: 420ms`

## Controls
- **Primary (`.key--primary`):** Solid cobalt keycap with a 3px architectural bottom edge (`--shadow-key-accent`), height `44px–48px` on marketing, `36px–40px` in dashboard.
- **Secondary (`.key`):** Crisp key-face outline (`--color-key-face`, `--color-rule-2`, `--shadow-key`), lifts `1px` on hover, depresses on press.
- **Instant Focus:** High-contrast `2px solid var(--color-focus)` `:focus-visible` outline appearing at `0ms` across every interactive element.

## Typography & Copy Rules
- Sentence case for section headings, labels, navigation, tags, and table heads — never uppercase tracked micro-eyebrows.
- Zero italic mixed into roman headings, zero middle-dot/arrow copy decorations (`->` glued to text), zero fabricated sample telemetry.
- Minimum `12px` functional text; `tabular-nums` on all figures and SLA metrics.

## Motion
- Character: brisk and exact. Only `transform` and `opacity` animate (never `transition: all`).
- Every canvas/animation pauses off-screen and resolves statically under `prefers-reduced-motion: reduce`.
