"use client";

import { BadgeOnPath, badgeCount, badgeLabel, badgePositions, badgeSize, pathLength } from "./badge";

/* ------------------------------------------------------------------ */
/*  The one renderer behind every coloured bar on the site.           */
/*  A shape (the tube, the diagonal, a thread) only describes its     */
/*  bands and seams as paths; this draws them all the same way, in    */
/*  the same order: flat fills, thin white gaps between bands, and    */
/*  small white badges that travel along each band.                   */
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
  /** Cut a thin white gap around the band, so crossing bands stay separate. */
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
  /** Kept for callers; seams are always drawn as white gaps now. */
  color?: string;
}

export type BadgeLook = "plain" | "glow";

/** Width of the white gap between two bands. */
const GAP = 1.5;
/** Same white as the sections, so a gap reads as space, not a line. */
const GAP_COLOR = "var(--surface)";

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
            <path d={b.body.d} stroke={GAP_COLOR} strokeWidth={b.body.width + GAP * 2}
              fill="none" strokeLinejoin="round" />
          )}
          {b.shapes?.map((d, k) => (
            <path key={k} d={d} fill={b.color} />
          ))}
          {b.body && (
            <path d={b.body.d} stroke={b.color} strokeWidth={b.body.width}
              fill="none" strokeLinejoin="round" />
          )}
        </g>
      ))}

      {seams.map((s, k) => (
        <path key={`e${k}`} d={s.d} stroke={GAP_COLOR} strokeWidth={GAP} fill="none" />
      ))}

      {bands.map((b) => {
        const raw = (((offset * b.speed + (b.phase ?? 0)) % 1) + 1) % 1;
        const positions = badgePositions(raw, badgeCount(pathLength(b.track), b.maxBadges));
        return (
          <g key={`b${b.id}`}>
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
