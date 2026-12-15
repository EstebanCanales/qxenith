import { EDGE_STROKE } from "./badge";

/* ------------------------------------------------------------------ */
/*  Geometry of the colour tube that runs through the four connected  */
/*  sections as one ribbon:                                           */
/*                                                                    */
/*    Services  fans out from the top edge into a column on the right */
/*    About     drops a little, bends left, crosses, drops on the left*/
/*    Projects  keeps going straight down on the left                 */
/*    Process   bends right and leaves through the right edge         */
/*                                                                    */
/*  `u` is the distance across the ribbon (0 at the left side of the  */
/*  ribbon while it runs down the right column). Every bend shares    */
/*  its centre across bands, so the bands stay parallel all the way.  */
/* ------------------------------------------------------------------ */

export interface Box { top: number; height: number }

export interface TubeLayout {
  width: number;
  thickness: number;
  bands: number;
  services: Box;
  about: Box;
  process: Box;
  /** Part of the Services section the fan takes up. */
  coneFraction: number;
  /** How far into About the ribbon drops before it bends left. */
  zDrop: number;
  /** Inner radius of the two bends in About. */
  zRadius: number;
  /** Where in Process the ribbon has finished bending right. */
  lDrop: number;
  /** Inner radius of the bend in Process. */
  lRadius: number;
}

export interface TubeBand { track: string; body: string; cone: string }
export interface TubeGeometry { bands: TubeBand[]; seams: string[]; width: number }

/** Shortest straight piece kept before the Process bend. */
const MIN_LEG = 24;

export function tubeGeometry(l: TubeLayout): TubeGeometry {
  const { width: W, thickness: t, bands: n } = l;
  const B = n * t;

  // Fan at the top of Services
  const y0 = l.services.top;
  const coneH = Math.round(l.services.height * l.coneFraction);
  const yBars = y0 + coneH;
  const midY = y0 + coneH * 0.55;
  const weights = Array.from({ length: n }, (_, i) => n - i);
  const total = weights.reduce((a, b) => a + b, 0);
  const topW = weights.map((w) => (w / total) * W);
  const topL: number[] = [];
  let acc = 0;
  for (const w of topW) { topL.push(acc); acc += w; }

  // Two bends in About (second one runs backwards so both stay concentric)
  const Y1 = l.about.top + l.zDrop;
  const zr = l.zRadius;
  const c1x = W - B - zr;
  const c2x = zr + B;
  const K = 2 * zr + B;

  // One bend in Process
  const R3 = Math.max(0, Math.min(l.lRadius, l.lDrop - B - MIN_LEG));
  const cX3 = R3 + B;
  const cY3 = l.process.top + l.lDrop - R3 - B;

  const arc = (r: number, x: number, y: number, sweep: 0 | 1) =>
    r > 0 ? `A ${r} ${r} 0 0 ${sweep} ${x} ${y}` : `L ${x} ${y}`;

  const line = (u: number, start: "M" | "L" = "M") => {
    const r1 = zr + u;
    const r2 = zr + B - u;
    const r3 = cX3 - u;
    return [
      `${start} ${W - B + u} ${yBars}`,
      `L ${W - B + u} ${Y1}`,
      arc(r1, c1x, Y1 + r1, 1),
      `L ${c2x} ${Y1 + r1}`,
      arc(r2, u, Y1 + K, 0),
      `L ${u} ${cY3}`,
      arc(r3, cX3, cY3 + r3, 0),
      `L ${W} ${cY3 + r3}`,
    ].join(" ");
  };

  const fan = (top: number, bot: number) =>
    `M ${top} ${y0} C ${top} ${midY}, ${bot} ${midY}, ${bot} ${yBars}`;

  const bands: TubeBand[] = Array.from({ length: n }, (_, i) => {
    const botL = W - B + i * t;
    const botR = botL + t;
    const tl = topL[i];
    const tr = tl + topW[i];
    const u = i * t + t / 2;
    return {
      cone: [
        `M ${tl} ${y0}`,
        `C ${tl} ${midY}, ${botL} ${midY}, ${botL} ${yBars}`,
        `L ${botR} ${yBars}`,
        `C ${botR} ${midY}, ${tr} ${midY}, ${tr} ${y0}`,
        `Z`,
      ].join(" "),
      body: line(u),
      track: `${fan((tl + tr) / 2, W - B + u)} ${line(u, "L")}`,
    };
  });

  // One seam per border between bands; the two outer ones pulled in by half a stroke
  const half = EDGE_STROKE / 2;
  const clampX = (x: number) => Math.min(W - half, Math.max(half, x));
  const seams = Array.from({ length: n + 1 }, (_, k) => {
    const u = k === 0 ? half : k === n ? B - half : k * t;
    const top = clampX(k < n ? topL[k] : W);
    return `${fan(top, W - B + u)} ${line(u, "L")}`;
  });

  return { bands, seams, width: B };
}
