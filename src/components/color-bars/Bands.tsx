"use client";

import { BadgeOnPath, EDGE_STROKE, badgeCount, badgeLabel, badgePositions, badgeSize, pathLength } from "./badge";

/* ------------------------------------------------------------------ */
/*  The one renderer behind every coloured bar on the site.           */
/*  A shape (the tube, the diagonal, a thread) only describes its     */
/*  bands and seams as paths; this draws them all the same way, in    */
/*  the same order: fills, seams, dashed centre line, moving badges.  */
/* ------------------------------------------------------------------ */

export interface Band {
  id: string | number;
  color: string;
  contrast: string;
  /** Path the dashed centre line and the badges follow. */
  track: string;
  /** Straight or concentric part, drawn as a stroke of this path and width. */
  body?: { d: string; width: number };
  /** Closed paths filled with the band colour (for parts that change width, like a cone). */
  shapes?: string[];
  /** Outline the band with a slightly wider stroke underneath (single, free-standing bands). */
  halo?: boolean;
  /** Fraction of the track a badge travels per second. */
  speed: number;
  phase?: number;
  /** First of the two numbers the badges on this band alternate between. */
  labelFirst: number;
  /** Most badges allowed on the track. */
  maxBadges?: number;
}

export interface Seam {
  d: string;
  color: string;
}

export type BadgeLook = "plain" | "glow";

const FILL_OPACITY = 0.9;
const SEAM_OPACITY = 0.5;

export function Bands({
  bands, seams = [], thickness, offset, look = "plain", fade = 0.05,
}: {
  bands: Band[];
  seams?: Seam[];
  thickness: number;
  offset: number;
  look?: BadgeLook;
  /** Fraction of the track at each end where badges fade in and out. */
  fade?: number;
}) {
  const size = badgeSize(thickness);

  return (
    <>
      {bands.map((b) => (
        <g key={`f${b.id}`}>
          {b.halo && b.body && (
            <path d={b.body.d} stroke={b.contrast} strokeWidth={b.body.width + EDGE_STROKE}
              opacity={SEAM_OPACITY} fill="none" strokeLinejoin="round" />
          )}
          {b.shapes?.map((d, k) => (
            <path key={k} d={d} fill={b.color} opacity={FILL_OPACITY} />
          ))}
          {b.body && (
            <path d={b.body.d} stroke={b.color} strokeWidth={b.body.width}
              opacity={FILL_OPACITY} fill="none" strokeLinejoin="round" />
          )}
        </g>
      ))}

      {seams.map((s, k) => (
        <path key={`e${k}`} d={s.d} stroke={s.color} strokeWidth={EDGE_STROKE} opacity={SEAM_OPACITY} fill="none" />
      ))}

      {bands.map((b) => {
        const raw = (((offset * b.speed + (b.phase ?? 0)) % 1) + 1) % 1;
        const positions = badgePositions(raw, badgeCount(pathLength(b.track), b.maxBadges));
        return (
          <g key={`b${b.id}`}>
            <path d={b.track} stroke={b.contrast} strokeWidth={1} opacity={0.3} strokeDasharray="4 6" fill="none" />
            {positions.map((p, j) => {
              const edge = Math.min(1, p / fade, (1 - p) / fade);
              return look === "glow" ? (
                <BadgeOnPath key={j} d={b.track} t={p} label={badgeLabel(b.labelFirst, j)}
                  contrast={b.contrast} size={size} fade={fade} opacity={0.85} labelAlpha={0.7}
                  scale={0.6 + edge * 0.4} glow={`0 0 ${Math.round(edge * 8)}px ${b.color}66`} />
              ) : (
                <BadgeOnPath key={j} d={b.track} t={p} label={badgeLabel(b.labelFirst, j)}
                  contrast={b.contrast} size={size} fade={fade} />
              );
            })}
          </g>
        );
      })}
    </>
  );
}
