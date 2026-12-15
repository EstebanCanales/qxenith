"use client";

import { useEffect, useRef, useState } from "react";
import { BarConfig, COLORS, SPEEDS } from "./types";
import { BadgeOnPath, EDGE_STROKE, badgeCount, badgePositions, badgeSize, edgePositions } from "./badge";
import { useMarquee } from "./useMarquee";
import { useBarThickness } from "./useBarThickness";

function buildBars(startLabel: number, speeds: number[]): BarConfig[] {
  return COLORS.map((c, i) => ({
    ...c,
    labels: [String(startLabel + i * 2).padStart(2, "0"), String(startLabel + i * 2 + 1).padStart(2, "0")],
    speed: speeds[i] ?? SPEEDS[i],
  }));
}

interface VerticalBarsProps {
  bars?: BarConfig[];
  position?: "left" | "right";
  left?: string;
  right?: string;
  top?: string;
  bottom?: string;
  height?: string;
  mobileCount?: number;
  scale?: number;
  startLabel?: number;
  direction?: "down" | "up";
  speeds?: number[];
  reverseColors?: boolean;
  hideOnMobile?: boolean;
}

function VerticalBarsSVG({
  bars, offset, thickness, direction, containerH,
}: {
  bars: BarConfig[]; offset: number; thickness: number; direction: "down" | "up"; containerH: number;
}) {
  const svgW = bars.length * thickness;
  const svgH = containerH || 1000;
  const size = badgeSize(thickness);
  const count = badgeCount(svgH);
  const edges = edgePositions(bars.length, thickness);

  return (
    <svg
      width={svgW} height="100%"
      viewBox={`0 0 ${svgW} ${svgH}`}
      preserveAspectRatio="none" fill="none"
      style={{ display: "block", width: svgW, height: "100%" }}
    >
      {bars.map((bar, i) => (
        <rect key={`f${i}`} x={i * thickness} y={0} width={thickness} height={svgH} fill={bar.color} opacity={0.9} />
      ))}
      {/* One solid line per seam, coloured by the bar on its left (or the first bar) */}
      {edges.map((x, k) => (
        <line key={`e${k}`} x1={x} y1={0} x2={x} y2={svgH}
          stroke={bars[Math.max(0, k - 1)].contrast} strokeWidth={EDGE_STROKE} opacity={0.5} />
      ))}
      {bars.map((bar, i) => {
        const cx = i * thickness + thickness / 2;
        const d = direction === "down"
          ? `M ${cx} 0 L ${cx} ${svgH}`
          : `M ${cx} ${svgH} L ${cx} 0`;

        const raw = (offset * bar.speed) % 1;
        const positions = badgePositions(raw, count).map((p) => (direction === "up" ? 1 - p : p));

        return (
          <g key={i}>
            <line x1={cx} y1={0} x2={cx} y2={svgH} stroke={bar.contrast} strokeWidth={1} opacity={0.3} strokeDasharray="4 6" />
            {positions.map((p, j) => (
              <BadgeOnPath key={j} d={d} t={p} label={bar.labels[j % bar.labels.length]} contrast={bar.contrast} size={size} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

export default function VerticalBars({
  bars, position = "right", left, right: rightProp, top, bottom = "0",
  height = "100%", mobileCount = 3, scale = 1, startLabel = 11, direction = "down", speeds,
  reverseColors = false, hideOnMobile = false,
}: VerticalBarsProps) {
  const builtBars = bars ?? buildBars(startLabel, speeds ?? SPEEDS);
  const resolvedBars = reverseColors ? [...builtBars].reverse() : builtBars;
  const offset = useMarquee();
  const rawThickness = useBarThickness();
  const thickness = Math.round(rawThickness * scale);

  const mobileRef = useRef<HTMLDivElement>(null);
  const desktopRef = useRef<HTMLDivElement>(null);
  const [mobileH, setMobileH] = useState(0);
  const [desktopH, setDesktopH] = useState(0);

  useEffect(() => {
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const target = entry.target as HTMLElement;
        const h = target.clientHeight;
        if (target === mobileRef.current) setMobileH(h);
        if (target === desktopRef.current) setDesktopH(h);
      }
    });
    if (mobileRef.current) ro.observe(mobileRef.current);
    if (desktopRef.current) ro.observe(desktopRef.current);
    return () => ro.disconnect();
  }, []);

  const posStyle = left != null ? { left }
    : rightProp != null ? { right: rightProp }
    : position === "right" ? { right: "0" } : { left: "0" };

  const mobileW = resolvedBars.slice(0, mobileCount).length * thickness;
  const desktopW = resolvedBars.length * thickness;

  return (
    <>
      <div ref={mobileRef} className={`absolute flex flex-row ${hideOnMobile ? "hidden" : "sm:hidden"}`} style={{ top, bottom, height, width: mobileW, ...posStyle }}>
        <VerticalBarsSVG bars={resolvedBars.slice(0, mobileCount)} offset={offset} thickness={thickness} direction={direction} containerH={mobileH} />
      </div>
      <div ref={desktopRef} className="absolute hidden sm:flex flex-row" style={{ top, bottom, height, width: desktopW, ...posStyle }}>
        <VerticalBarsSVG bars={resolvedBars} offset={offset} thickness={thickness} direction={direction} containerH={desktopH} />
      </div>
    </>
  );
}
