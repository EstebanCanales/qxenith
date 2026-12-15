"use client";

import { useEffect, useRef, useState } from "react";
import { Bands, Band } from "./Bands";
import { COLORS, SPEEDS } from "./types";
import { pathLength } from "./badge";
import { tubeGeometry, Box } from "./tube";
import { useBarThickness } from "./useBarThickness";
import { useInView, useMarquee } from "./useMarquee";

/** The tube's width in CSS, matching useBarThickness × 5 bands, so text can make room before any JS runs. */
export const TUBE_WIDTH = `calc(${COLORS.length} * max(6px, 1.8vw))`;

/** Section ids the tube passes through, in order. */
const SECTIONS = ["services", "about", "projects", "process"] as const;
const PHASES = [0, 0.13, 0.06, 0.19, 0.09];
/** Badges travel about this many px per second per unit of SPEEDS. */
const PX_PER_SPEED = 1000;
/** Below this width the bends get tighter (Tailwind's sm breakpoint). */
const SM = 640;

interface Layout { w: number; h: number; boxes: Box[] }

/**
 * One SVG for the whole colour tube. It sits on top of the connected
 * sections (under their text) and measures where each section is, so
 * the ribbon stays continuous at every screen size. Its width is also
 * available to the sections as the CSS variable --tube (see TUBE_WIDTH),
 * so they can keep their text clear of it.
 */
export default function ColorTube() {
  const ref = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const t = useBarThickness();
  const inView = useInView(ref);
  const offset = useMarquee(inView);

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const measure = () => {
      const boxes = SECTIONS.map((id) => {
        const el = parent.querySelector<HTMLElement>(`#${id}`);
        return { top: el?.offsetTop ?? 0, height: el?.offsetHeight ?? 0 };
      });
      setLayout({ w: parent.clientWidth, h: parent.clientHeight, boxes });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(parent);
    SECTIONS.forEach((id) => {
      const el = parent.querySelector(`#${id}`);
      if (el) ro.observe(el);
    });
    return () => ro.disconnect();
  }, []);

  const n = COLORS.length;
  if (!layout || layout.w === 0) return <div ref={ref} className="absolute inset-0 pointer-events-none" />;

  const mobile = layout.w < SM;
  const [services, about, , process] = layout.boxes;
  const geo = tubeGeometry({
    width: layout.w,
    thickness: t,
    bands: n,
    services, about, process,
    coneFraction: 0.3,
    zDrop: 50,
    zRadius: mobile ? 40 : 59,
    lDrop: mobile ? 150 : 250,
    lRadius: mobile ? 50 : 80,
  });

  const bands: Band[] = geo.bands.map((g, i) => {
    const len = pathLength(g.track);
    return {
      id: i,
      color: COLORS[i].color,
      contrast: COLORS[i].contrast,
      track: g.track,
      body: { d: g.body, width: t },
      shapes: [g.cone],
      speed: (SPEEDS[i] * PX_PER_SPEED) / Math.max(1, len),
      phase: PHASES[i],
      labelFirst: 11 + i * 2,
      maxBadges: 40,
    };
  });
  const seams = geo.seams.map((d, k) => ({ d, color: COLORS[Math.min(k, n - 1)].contrast }));

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 z-[3] pointer-events-none">
      <svg width={layout.w} height={layout.h} viewBox={`0 0 ${layout.w} ${layout.h}`} fill="none" style={{ display: "block" }}>
        <Bands bands={bands} seams={seams} thickness={t} offset={offset} fade={0.02} />
      </svg>
    </div>
  );
}
