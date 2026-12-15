"use client";

import { useEffect, useRef, useState } from "react";
import { COLORS, SPEEDS } from "./types";
import { edgePositions } from "./badge";
import { Bands, Band } from "./Bands";
import { useInView, useMarquee } from "./useMarquee";
import { useBarThickness } from "./useBarThickness";

interface DiagonalBarsProps {
  bottom?: string;
  right?: string;
  rotation?: number;
  width?: string;
  height?: string;
  reverseColors?: boolean;
}

export default function DiagonalBars({
  bottom = "-12%", right = "0%",
  rotation = -45, width = "50%", height = "55%",
  reverseColors = false,
}: DiagonalBarsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerW, setContainerW] = useState(0);
  const inView = useInView(containerRef);
  const offset = useMarquee(inView);
  const t = useBarThickness();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setContainerW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const order = COLORS.map((c, i) => ({ ...c, i }));
  if (reverseColors) order.reverse();
  // The SVG is twice the box wide (pulled left by half) so the ends stay off screen when rotated
  const svgW = containerW > 0 ? containerW * 2 : 2000;
  const svgH = order.length * t;

  const bands: Band[] = order.map((c, k) => {
    const cy = k * t + t / 2;
    const d = `M 0 ${cy} L ${svgW} ${cy}`;
    return {
      id: k, color: c.color, contrast: c.contrast,
      track: d, body: { d, width: t },
      speed: SPEEDS[c.i], labelFirst: c.i * 2 + 1,
    };
  });
  const seams = edgePositions(order.length, t).map((y, k) => ({
    d: `M 0 ${y} L ${svgW} ${y}`,
    color: order[Math.max(0, k - 1)].contrast,
  }));

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute pointer-events-none"
      style={{ bottom, right, width, height, transform: `rotate(${rotation}deg)`, transformOrigin: "bottom right" }}
    >
      <svg
        width="200%" height={svgH}
        viewBox={`0 0 ${svgW} ${svgH}`}
        preserveAspectRatio="none" fill="none"
        style={{ display: "block", marginLeft: "-50%" }}
      >
        <Bands bands={bands} seams={seams} thickness={t} offset={offset} />
      </svg>
    </div>
  );
}
