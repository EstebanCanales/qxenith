"use client";

import { useEffect, useRef, useState } from "react";
import { BarConfig, COLORS, SPEEDS } from "./types";
import { BadgeOnPath, EDGE_STROKE, badgeCount, badgePositions, badgeSize, edgePositions } from "./badge";
import { useMarquee } from "./useMarquee";
import { useBarThickness } from "./useBarThickness";

const DEFAULT_BARS: BarConfig[] = COLORS.map((c, i) => ({
  ...c,
  labels: [String(i * 2 + 1).padStart(2, "0"), String(i * 2 + 2).padStart(2, "0")],
  speed: SPEEDS[i],
}));

interface DiagonalBarsProps {
  bars?: BarConfig[];
  bottom?: string;
  right?: string;
  rotation?: number;
  width?: string;
  height?: string;
  hiddenOnMobile?: boolean;
  reverseColors?: boolean;
}

export default function DiagonalBars({
  bars = DEFAULT_BARS, bottom = "-12%", right = "0%",
  rotation = -45, width = "50%", height = "55%", hiddenOnMobile = true,
  reverseColors = false,
}: DiagonalBarsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerW, setContainerW] = useState(0);
  const offset = useMarquee();
  const thickness = useBarThickness();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setContainerW(el.clientWidth);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const orderedBars = reverseColors ? [...bars].reverse() : bars;
  // Use measured width * 2 (since we use 200% width with -50% margin) or fallback
  const svgW = containerW > 0 ? containerW * 2 : 2000;
  const svgH = orderedBars.length * thickness;
  const size = badgeSize(thickness);
  const count = badgeCount(svgW);
  const edges = edgePositions(orderedBars.length, thickness);

  return (
    <div
      ref={containerRef}
      className={`absolute ${hiddenOnMobile ? "hidden sm:block" : "block"}`}
      style={{ bottom, right, width, height, transform: `rotate(${rotation}deg)`, transformOrigin: "bottom right" }}
    >
      <svg
        width="200%" height={svgH}
        viewBox={`0 0 ${svgW} ${svgH}`}
        preserveAspectRatio="none" fill="none"
        style={{ display: "block", marginLeft: "-50%" }}
      >
        {orderedBars.map((bar, i) => (
          <rect key={`f${i}`} x={0} y={i * thickness} width={svgW} height={thickness} fill={bar.color} opacity={0.9} />
        ))}
        {edges.map((y, k) => (
          <line key={`e${k}`} x1={0} y1={y} x2={svgW} y2={y}
            stroke={orderedBars[Math.max(0, k - 1)].contrast} strokeWidth={EDGE_STROKE} opacity={0.5} />
        ))}
        {orderedBars.map((bar, i) => {
          const cy = i * thickness + thickness / 2;
          const d = `M 0 ${cy} L ${svgW} ${cy}`;

          const raw = (offset * bar.speed) % 1;
          const positions = badgePositions(raw, count);

          return (
            <g key={i}>
              <line x1={0} y1={cy} x2={svgW} y2={cy} stroke={bar.contrast} strokeWidth={1} opacity={0.3} strokeDasharray="4 6" />
              {positions.map((p, j) => (
                <BadgeOnPath key={j} d={d} t={p} label={bar.labels[j % bar.labels.length]} contrast={bar.contrast} size={size} />
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
