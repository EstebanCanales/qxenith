"use client";

import { CIRCLE_SIZE } from "./types";

/* ------------------------------------------------------------------ */
/*  Shared pieces for every bar / thread that carries moving badges.  */
/*  Keeping them in one place means spacing rules change in one spot. */
/* ------------------------------------------------------------------ */

/** Target distance, in px, between two badges on the same path. */
export const BADGE_SPACING = 240;
const MIN_BADGES = 2;
const MAX_BADGES = 8;

/** Below this size the number is unreadable, so only the square shows. */
const MIN_LABEL_SIZE = 12;

/** Stroke used for the solid edges between bars. */
export const EDGE_STROKE = 1.5;

/**
 * Where to draw the solid edge lines for `count` straight bars of
 * `thickness`: once per seam (not twice), and the two outer edges pulled
 * in by half a stroke so the SVG box does not cut them in half.
 */
export function edgePositions(count: number, thickness: number): number[] {
  const inset = EDGE_STROKE / 2;
  return Array.from({ length: count + 1 }, (_, k) => {
    if (k === 0) return inset;
    if (k === count) return count * thickness - inset;
    return k * thickness;
  });
}

/** Fade a badge in and out near the ends of its path (t in 0..1). */
export function edgeOpacity(t: number, fade = 0.05): number {
  if (t < fade) return t / fade;
  if (t > 1 - fade) return (1 - t) / fade;
  return 1;
}

/**
 * Badge size follows the bar thickness so a badge never spills over the
 * edges of its bar. At the default 1440px viewport (thickness 26) this
 * gives the original 18px.
 */
export function badgeSize(thickness: number): number {
  return Math.max(4, Math.min(CIRCLE_SIZE, Math.round(thickness * 0.7)));
}

/** How many badges fit on a path of this length at BADGE_SPACING. */
export function badgeCount(length: number, max = MAX_BADGES): number {
  if (!Number.isFinite(length) || length <= 0) return MIN_BADGES;
  return Math.min(max, Math.max(MIN_BADGES, Math.round(length / BADGE_SPACING)));
}

/** Evenly spread `count` positions (0..1) along a path, shifted by `raw`. */
export function badgePositions(raw: number, count: number): number[] {
  return Array.from({ length: count }, (_, k) => (raw + k / count) % 1);
}

/** Each bar owns two numbers that alternate, so no number repeats across bars. */
export function badgeLabel(first: number, j: number): string {
  return String(first + (j % 2)).padStart(2, "0");
}

/* ------------------------------------------------------------------ */
/*  Path length for the absolute M / L / A / C paths used in this app. */
/*  Pure math, so it gives the same answer on the server and client.   */
/* ------------------------------------------------------------------ */

export function pathLength(d: string): number {
  const tokens = d.match(/[MLACZ]|-?\d*\.?\d+(?:e[-+]?\d+)?/gi) ?? [];
  let i = 0;
  let x = 0;
  let y = 0;
  let sx = 0;
  let sy = 0;
  let total = 0;
  const num = () => parseFloat(tokens[i++]);

  while (i < tokens.length) {
    const cmd = tokens[i++].toUpperCase();
    if (cmd === "M") {
      x = num(); y = num(); sx = x; sy = y;
    } else if (cmd === "L") {
      const nx = num(); const ny = num();
      total += Math.hypot(nx - x, ny - y);
      x = nx; y = ny;
    } else if (cmd === "A") {
      const rx = num(); num(); num(); // ry and rotation: our arcs are circular
      const large = num(); num(); // sweep does not change the length
      const nx = num(); const ny = num();
      const chord = Math.hypot(nx - x, ny - y);
      if (rx > 0 && chord > 0) {
        const r = Math.max(rx, chord / 2);
        let angle = 2 * Math.asin(Math.min(1, chord / (2 * r)));
        if (large) angle = 2 * Math.PI - angle;
        total += r * angle;
      } else {
        total += chord;
      }
      x = nx; y = ny;
    } else if (cmd === "C") {
      const x1 = num(); const y1 = num();
      const x2 = num(); const y2 = num();
      const nx = num(); const ny = num();
      let px = x; let py = y;
      const steps = 24;
      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        const mt = 1 - t;
        const bx = mt * mt * mt * x + 3 * mt * mt * t * x1 + 3 * mt * t * t * x2 + t * t * t * nx;
        const by = mt * mt * mt * y + 3 * mt * mt * t * y1 + 3 * mt * t * t * y2 + t * t * t * ny;
        total += Math.hypot(bx - px, by - py);
        px = bx; py = by;
      }
      x = nx; y = ny;
    } else if (cmd === "Z") {
      total += Math.hypot(sx - x, sy - y);
      x = sx; y = sy;
    }
  }
  return total;
}

/* ------------------------------------------------------------------ */

export function BadgeOnPath({
  d, t, label, contrast, size, opacity = 1, scale = 1, glow, fade = 0.05, labelAlpha = 0.6,
}: {
  d: string;
  t: number;
  label: string;
  contrast: string;
  size: number;
  /** Peak opacity; multiplied by the edge fade. */
  opacity?: number;
  scale?: number;
  glow?: string;
  /** Fraction of the path at each end where the badge fades. */
  fade?: number;
  labelAlpha?: number;
}) {
  const half = size / 2;
  const showLabel = size >= MIN_LABEL_SIZE;
  return (
    <foreignObject
      width={size}
      height={size}
      opacity={edgeOpacity(t, fade) * opacity}
      style={{
        offsetPath: `path("${d}")`,
        offsetDistance: `${t * 100}%`,
        offsetRotate: "0deg",
        overflow: "visible",
      }}
      x={-half}
      y={-half}
    >
      <div
        className="flex items-center justify-center"
        style={{
          width: size,
          height: size,
          backgroundColor: "#ffffff",
          borderRadius: Math.min(4, size / 4),
          boxShadow: glow ?? "0 1px 3px rgba(0,0,0,0.5)",
          transform: scale !== 1 ? `scale(${scale})` : undefined,
        }}
      >
        {showLabel && (
          <span
            className="font-mono font-semibold leading-none tabular-nums"
            style={{ fontSize: size * 0.4, color: contrast, opacity: Math.min(1, labelAlpha + 0.3) }}
          >
            {label}
          </span>
        )}
      </div>
    </foreignObject>
  );
}
