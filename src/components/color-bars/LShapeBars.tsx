"use client";

import { useEffect, useRef, useState } from "react";
import { COLORS, SPEEDS } from "./types";
import { useMarquee } from "./useMarquee";
import { useBarThickness } from "./useBarThickness";
import { BadgeOnPath, EDGE_STROKE, badgeCount, badgeLabel, badgePositions, badgeSize, pathLength } from "./badge";

type Corner = "bottom-left" | "bottom-right" | "top-left" | "top-right";

interface LShapeBarsProps {
  corner?: Corner;
  scale?: number;
  vLen?: number;
  /** Length of the horizontal leg. Leave it out to fill the parent's width. */
  hLen?: number;
  /** Radius of the innermost bend. Shrinks on wide screens so the bend fits in vLen. */
  baseR?: number;
  reverseColors?: boolean;
  className?: string;
}

/** Shortest straight piece kept before the bend. */
const MIN_LEG = 24;

/* ------------------------------------------------------------------ */
/*  Path builders — every bend shares one center, so bars stay        */
/*  concentric. `line(r)` is the open path at radius r (edges, center */
/*  lines, badge tracks); `fill(rI, rO)` is the band between two radii. */
/* ------------------------------------------------------------------ */

interface LPaths {
  fill: (rInner: number, rOuter: number) => string;
  line: (r: number) => string;
}

function bottomLeft(vLen: number, hLen: number, maxR: number): LPaths {
  const cX = maxR;
  const cY = vLen - maxR;
  const xEnd = maxR + hLen;
  return {
    fill: (rInner, rOuter) => [
      `M ${cX - rOuter} 0`,
      `L ${cX - rOuter} ${cY}`,
      `A ${rOuter} ${rOuter} 0 0 0 ${cX} ${cY + rOuter}`,
      `L ${xEnd} ${cY + rOuter}`,
      `L ${xEnd} ${cY + rInner}`,
      `L ${cX} ${cY + rInner}`,
      rInner > 0 ? `A ${rInner} ${rInner} 0 0 1 ${cX - rInner} ${cY}` : `L ${cX} ${cY}`,
      `L ${cX - rInner} 0`,
      `Z`,
    ].join(" "),
    line: (r) => [
      `M ${cX - r} 0`,
      `L ${cX - r} ${cY}`,
      r > 0 ? `A ${r} ${r} 0 0 0 ${cX} ${cY + r}` : "",
      `L ${xEnd} ${cY + r}`,
    ].join(" "),
  };
}

function bottomRight(vLen: number, hLen: number, maxR: number): LPaths {
  const cX = hLen;
  const cY = vLen - maxR;
  const xStart = 0;
  return {
    fill: (rInner, rOuter) => [
      `M ${cX + rOuter} 0`,
      `L ${cX + rOuter} ${cY}`,
      `A ${rOuter} ${rOuter} 0 0 1 ${cX} ${cY + rOuter}`,
      `L ${xStart} ${cY + rOuter}`,
      `L ${xStart} ${cY + rInner}`,
      `L ${cX} ${cY + rInner}`,
      rInner > 0 ? `A ${rInner} ${rInner} 0 0 0 ${cX + rInner} ${cY}` : `L ${cX} ${cY}`,
      `L ${cX + rInner} 0`,
      `Z`,
    ].join(" "),
    line: (r) => [
      `M ${cX + r} 0`,
      `L ${cX + r} ${cY}`,
      r > 0 ? `A ${r} ${r} 0 0 1 ${cX} ${cY + r}` : "",
      `L ${xStart} ${cY + r}`,
    ].join(" "),
  };
}

function topLeft(vLen: number, hLen: number, maxR: number): LPaths {
  const cX = maxR;
  const cY = maxR;
  const xEnd = maxR + hLen;
  return {
    fill: (rInner, rOuter) => [
      `M ${cX - rOuter} ${vLen}`,
      `L ${cX - rOuter} ${cY}`,
      `A ${rOuter} ${rOuter} 0 0 1 ${cX} ${cY - rOuter}`,
      `L ${xEnd} ${cY - rOuter}`,
      `L ${xEnd} ${cY - rInner}`,
      `L ${cX} ${cY - rInner}`,
      rInner > 0 ? `A ${rInner} ${rInner} 0 0 0 ${cX - rInner} ${cY}` : `L ${cX} ${cY}`,
      `L ${cX - rInner} ${vLen}`,
      `Z`,
    ].join(" "),
    line: (r) => [
      `M ${xEnd} ${cY - r}`,
      `L ${cX} ${cY - r}`,
      r > 0 ? `A ${r} ${r} 0 0 0 ${cX - r} ${cY}` : "",
      `L ${cX - r} ${vLen}`,
    ].join(" "),
  };
}

function topRight(vLen: number, hLen: number, maxR: number): LPaths {
  const cX = hLen;
  const cY = maxR;
  const xStart = 0;
  return {
    fill: (rInner, rOuter) => [
      `M ${cX + rOuter} ${vLen}`,
      `L ${cX + rOuter} ${cY}`,
      `A ${rOuter} ${rOuter} 0 0 0 ${cX} ${cY - rOuter}`,
      `L ${xStart} ${cY - rOuter}`,
      `L ${xStart} ${cY - rInner}`,
      `L ${cX} ${cY - rInner}`,
      rInner > 0 ? `A ${rInner} ${rInner} 0 0 1 ${cX + rInner} ${cY}` : `L ${cX} ${cY}`,
      `L ${cX + rInner} ${vLen}`,
      `Z`,
    ].join(" "),
    line: (r) => [
      `M ${xStart} ${cY - r}`,
      `L ${cX} ${cY - r}`,
      r > 0 ? `A ${r} ${r} 0 0 1 ${cX + r} ${cY}` : "",
      `L ${cX + r} ${vLen}`,
    ].join(" "),
  };
}

const PATH_FNS = {
  "bottom-left": bottomLeft,
  "bottom-right": bottomRight,
  "top-left": topLeft,
  "top-right": topRight,
} as const;

/* ------------------------------------------------------------------ */

export default function LShapeBars({
  corner = "bottom-left",
  scale = 1,
  vLen = 520,
  hLen,
  baseR = 60,
  reverseColors = true,
  className = "absolute hidden sm:block",
}: LShapeBarsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const offset = useMarquee();
  const rawThickness = useBarThickness();
  const t = Math.round(rawThickness * scale);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setDims({ w: el.clientWidth, h: el.clientHeight });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const count = COLORS.length;
  // Keep the whole bend inside vLen: on wide screens bars get thicker,
  // so the inner radius gives way instead of the bend leaving the box.
  const innerR = Math.max(0, Math.min(baseR, vLen - count * t - MIN_LEG));
  const maxR = innerR + count * t;

  const fillWidth = hLen == null;
  const legH = fillWidth ? Math.max(0, dims.w - maxR) : hLen;
  const svgW = maxR + legH;
  const svgH = vLen;

  const boxStyle = {
    [corner.includes("bottom") ? "bottom" : "top"]: 0,
    [corner.includes("left") ? "left" : "right"]: 0,
    width: fillWidth ? "100%" : svgW,
    height: svgH,
    overflow: "visible" as const,
  };

  if (dims.w === 0 || dims.h === 0) {
    return <div ref={containerRef} className={className} style={boxStyle} />;
  }

  const paths = PATH_FNS[corner](vLen, legH, maxR);
  const colors = reverseColors ? COLORS.slice().reverse() : COLORS;
  const size = badgeSize(t);
  const half = EDGE_STROKE / 2;

  return (
    <div ref={containerRef} className={className} style={boxStyle}>
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${svgW} ${svgH}`}
        fill="none"
        style={{ overflow: "visible" }}
      >
        {colors.map((c, i) => (
          <path key={`f${i}`} d={paths.fill(innerR + i * t, innerR + (i + 1) * t)} fill={c.color} opacity={0.9} />
        ))}

        {/* Solid edges: one line per seam, the outermost pulled in by half a stroke */}
        {innerR > 0 && (
          <path d={paths.line(innerR)} stroke={colors[0].contrast} strokeWidth={EDGE_STROKE} opacity={0.5} />
        )}
        {colors.map((c, i) => {
          const r = innerR + (i + 1) * t;
          return (
            <path key={`e${i}`} d={paths.line(i === count - 1 ? r - half : r)}
              stroke={c.contrast} strokeWidth={EDGE_STROKE} opacity={0.5} />
          );
        })}

        {colors.map((c, i) => {
          const center = paths.line(innerR + i * t + t / 2);
          const ri = COLORS.length - 1 - i;
          const raw = (offset * SPEEDS[ri]) % 1;
          const positions = badgePositions(raw, badgeCount(pathLength(center)));

          return (
            <g key={i}>
              <path d={center} stroke={c.contrast} strokeWidth={1} fill="none" opacity={0.3} strokeDasharray="4 6" />
              {positions.map((p, j) => (
                <BadgeOnPath
                  key={j}
                  d={center}
                  t={p}
                  label={badgeLabel(ri * 2 + 1, j)}
                  contrast={c.contrast}
                  size={size}
                />
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
