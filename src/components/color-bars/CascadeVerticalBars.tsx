"use client";

import { useEffect, useRef, useState } from "react";
import { COLORS, SPEEDS } from "./types";
import { BadgeOnPath, EDGE_STROKE, badgeCount, badgePositions, badgeSize, pathLength } from "./badge";
import { useMarquee } from "./useMarquee";
import { useBarThickness } from "./useBarThickness";

interface CascadeVerticalBarsProps {
  /** Scale factor for bar thickness (default 0.72) */
  scale?: number;
  /** Cone portion as fraction of total height (default 0.3) */
  coneFraction?: number;
  /** Position: "left" or "right" (default "right") */
  position?: "left" | "right";
  /** Whether to reverse color order (default false) */
  reverseColors?: boolean;
  /** Number of bars to show on mobile (default 3) */
  mobileCount?: number;
}

export default function CascadeVerticalBars({
  scale = 0.72,
  coneFraction = 0.3,
  position = "right",
  reverseColors = false,
  mobileCount = 3,
}: CascadeVerticalBarsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const rawThickness = useBarThickness();
  const thickness = Math.round(rawThickness * scale);
  const offset = useMarquee();

  // Measure actual container size with ResizeObserver (catches zoom too)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      setDims({ w: el.clientWidth, h: el.clientHeight });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const colors = reverseColors ? [...COLORS].reverse() : COLORS;
  const speeds = reverseColors ? [...SPEEDS].reverse() : SPEEDS;

  const vw = dims.w;
  const vh = dims.h;
  const coneH = Math.round(vh * coneFraction);
  const barsH = vh - coneH;

  const midY = coneH * 0.55;
  const size = badgeSize(thickness);

  const PHASE_OFFSETS = [0, 0.13, 0.06, 0.19, 0.09];

  const renderBars = (barColors: typeof colors, barSpeeds: number[]) => {
    if (vw === 0 || vh === 0) return null;

    // Lay out only the bars that are drawn, so mobile (fewer bars) keeps
    // the cone covering the full top and the bars flush with the edge.
    const n = barColors.length;
    const weights = Array.from({ length: n }, (_, i) => n - i);
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    const topWidths = weights.map((w) => (w / totalWeight) * vw);
    const topStarts: number[] = [];
    let acc = 0;
    if (position === "right") {
      for (const tw of topWidths) { topStarts.push(acc); acc += tw; }
    } else {
      const reversed = [...topWidths].reverse();
      for (const tw of reversed) { topStarts.push(acc); acc += tw; }
      topStarts.reverse();
    }

    const barsW = n * thickness;
    const barsX = position === "right" ? vw - barsW : 0;

    const bars = barColors.map((c, i) => {
      const topL = topStarts[i];
      const topR = topStarts[i] + topWidths[i];
      const botL = barsX + i * thickness;
      const botR = barsX + (i + 1) * thickness;
      return { c, i, topL, topR, botL, botR };
    });

    // Every seam once: the left edge of each bar, plus the right edge of
    // the bar that sits at the far right. Outer edges pulled in by half a stroke.
    const half = EDGE_STROKE / 2;
    const seams: { top: number; bot: number; contrast: string }[] = [];
    for (const b of bars) seams.push({ top: b.topL, bot: b.botL, contrast: b.c.contrast });
    const rightmost = bars.reduce((m, b) => (b.topR > m.topR ? b : m), bars[0]);
    seams.push({ top: rightmost.topR, bot: rightmost.botR, contrast: rightmost.c.contrast });
    for (const sm of seams) {
      if (sm.top <= 0) sm.top = half;
      if (sm.bot <= 0) sm.bot = half;
      if (sm.top >= vw) sm.top = vw - half;
      if (sm.bot >= vw) sm.bot = vw - half;
    }

    return (
      <svg
        className="absolute inset-0 w-full h-full z-[3] pointer-events-none"
        viewBox={`0 0 ${vw} ${vh}`}
        preserveAspectRatio="none"
        fill="none"
      >
        {bars.map(({ c, i, topL, topR, botL, botR }) => {
          const coneD = [
            `M ${topL} 0`,
            `C ${topL} ${midY}, ${botL} ${midY}, ${botL} ${coneH}`,
            `L ${botR} ${coneH}`,
            `C ${botR} ${midY}, ${topR} ${midY}, ${topR} 0`,
            `Z`,
          ].join(" ");
          return (
            <g key={`f${i}`}>
              <path d={coneD} fill={c.color} opacity={0.9} />
              <rect x={botL} y={coneH} width={thickness} height={barsH} fill={c.color} opacity={0.9} />
            </g>
          );
        })}

        {seams.map((sm, k) => (
          <path key={`e${k}`}
            d={`M ${sm.top} 0 C ${sm.top} ${midY}, ${sm.bot} ${midY}, ${sm.bot} ${coneH} L ${sm.bot} ${vh}`}
            stroke={sm.contrast} strokeWidth={EDGE_STROKE} opacity={0.5} fill="none" />
        ))}

        {bars.map(({ c, i, topL, topR, botL, botR }) => {
          const cTopX = (topL + topR) / 2;
          const cBotX = (botL + botR) / 2;
          const centerD = `M ${cTopX} 0 C ${cTopX} ${midY}, ${cBotX} ${midY}, ${cBotX} ${coneH} L ${cBotX} ${vh}`;

          const speed = barSpeeds[i] ?? 0.1;
          const phase = PHASE_OFFSETS[i] ?? 0;
          const raw = (offset * speed + phase) % 1;
          const positions = badgePositions(raw, badgeCount(pathLength(centerD)));

          return (
            <g key={i}>
              <path d={centerD} stroke={c.contrast} strokeWidth={1}
                opacity={0.3} strokeDasharray="4 6" fill="none" />

              {positions.map((p, j) => {
                const fade = Math.min(1, p / 0.08) * Math.min(1, (1 - p) / 0.08);
                return (
                  <BadgeOnPath
                    key={j}
                    d={centerD}
                    t={p}
                    label={String(11 + i * 2 + (j % 2)).padStart(2, "0")}
                    contrast={c.contrast}
                    size={size}
                    fade={0.08}
                    opacity={0.85}
                    labelAlpha={0.7}
                    scale={0.6 + fade * 0.4}
                    glow={`0 0 ${Math.round(fade * 8)}px ${c.color}66`}
                  />
                );
              })}
            </g>
          );
        })}
      </svg>
    );
  };

  const mobileColors = colors.slice(0, mobileCount);
  const mobileSpeeds = speeds.slice(0, mobileCount);

  return (
    <div ref={containerRef} className="absolute inset-0">
      <div className="absolute inset-0 sm:hidden">
        {renderBars(mobileColors, mobileSpeeds)}
      </div>
      <div className="absolute inset-0 hidden sm:block">
        {renderBars(colors, speeds)}
      </div>
    </div>
  );
}
