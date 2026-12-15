"use client";

import { RefObject, useEffect, useRef } from "react";
import { COLORS } from "../color-bars/types";

/** Thin bar at the top that fills as the page scrolls, in the five brand colours. */
export default function ScrollProgress({
  scrollRef,
  visible,
}: {
  scrollRef: RefObject<HTMLDivElement | null>;
  visible: boolean;
}) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    const bar = barRef.current;
    if (!el || !bar) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = el.scrollHeight - el.clientHeight;
      bar.style.transform = `scaleX(${max > 0 ? el.scrollTop / max : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [scrollRef]);

  const gradient = `linear-gradient(90deg, ${COLORS.map((c) => c.color).join(", ")})`;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[2px] pointer-events-none transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        ref={barRef}
        className="h-full origin-left"
        style={{ background: gradient, transform: "scaleX(0)" }}
      />
    </div>
  );
}
