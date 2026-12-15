"use client";

import { useEffect, useRef, useState } from "react";
import { COLORS, SPEEDS } from "./types";
import { useMarquee } from "./useMarquee";
import { useBarThickness } from "./useBarThickness";
import { BadgeOnPath, EDGE_STROKE, badgeCount, badgeLabel, badgePositions, badgeSize, pathLength } from "./badge";

interface ZShapeBarsProps {
  scale?: number;
  vLen1?: number;
  vLen2?: number;
  baseR?: number;
  reverseColors?: boolean;
  className?: string;
}

export default function ZShapeBars({
  scale = 1,
  vLen1 = 300,
  vLen2 = 300,
  baseR = 80,
  reverseColors = true,
  className,
}: ZShapeBarsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerW, setContainerW] = useState(0);
  const offset = useMarquee();
  const rawThickness = useBarThickness();
  const t = Math.round(rawThickness * scale);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setContainerW(el.clientWidth);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const count = COLORS.length;
  const maxR = baseR + count * t;

  // hGap fills the full container width automatically
  const hGap = Math.max(0, containerW - 2 * maxR);

  const svgW = 2 * maxR + hGap;
  const svgH = vLen1 + 2 * maxR + vLen2;

  const c1x = maxR + hGap;
  const c2x = maxR;
  // The second bend turns the other way, so for the bands to stay
  // concentric its radius runs backwards: K - r around one shared center.
  const K = baseR + maxR;
  const bend2Y = vLen1 + K;

  const arc = (r: number, x: number, y: number, sweep: 0 | 1) =>
    r > 0 ? `A ${r} ${r} 0 0 ${sweep} ${x} ${y}` : `L ${x} ${y}`;

  const line = (r: number) => {
    const r2 = K - r;
    return [
      `M ${c1x + r} 0`,
      `L ${c1x + r} ${vLen1}`,
      arc(r, c1x, vLen1 + r, 1),
      `L ${c2x} ${vLen1 + r}`,
      arc(r2, c2x - r2, bend2Y, 0),
      `L ${c2x - r2} ${svgH}`,
    ].join(" ");
  };

  const fill = (rI: number, rO: number) => {
    const r2O = K - rO;
    const r2I = K - rI;
    return [
      `M ${c1x + rO} 0`,
      `L ${c1x + rO} ${vLen1}`,
      arc(rO, c1x, vLen1 + rO, 1),
      `L ${c2x} ${vLen1 + rO}`,
      arc(r2O, c2x - r2O, bend2Y, 0),
      `L ${c2x - r2O} ${svgH}`,
      `L ${c2x - r2I} ${svgH}`,
      `L ${c2x - r2I} ${bend2Y}`,
      arc(r2I, c2x, vLen1 + rI, 1),
      `L ${c1x} ${vLen1 + rI}`,
      arc(rI, c1x + rI, vLen1, 0),
      `L ${c1x + rI} 0`,
      `Z`,
    ].join(" ");
  };

  const colors = reverseColors ? COLORS.slice().reverse() : COLORS;
  const size = badgeSize(t);

  return (
    <div
      ref={containerRef}
      className={className ?? "absolute"}
      style={{ top: 0, left: 0, right: 0, height: svgH, overflow: "visible" }}
    >
      {containerW > 0 && (
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${svgW} ${svgH}`}
          fill="none"
          style={{ overflow: "visible" }}
        >
          {colors.map((c, i) => (
            <path key={`f${i}`} d={fill(baseR + i * t, baseR + (i + 1) * t)} fill={c.color} opacity={0.9} />
          ))}

          {/* Solid edges: one line per seam, the outermost pulled in by half a stroke */}
          {baseR > 0 && (
            <path d={line(baseR)} stroke={colors[0].contrast} strokeWidth={EDGE_STROKE} opacity={0.5} />
          )}
          {colors.map((c, i) => {
            const r = baseR + (i + 1) * t;
            return (
              <path key={`e${i}`} d={line(i === count - 1 ? r - EDGE_STROKE / 2 : r)}
                stroke={c.contrast} strokeWidth={EDGE_STROKE} opacity={0.5} />
            );
          })}

          {colors.map((c, i) => {
            const center = line(baseR + i * t + t / 2);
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
      )}
    </div>
  );
}
