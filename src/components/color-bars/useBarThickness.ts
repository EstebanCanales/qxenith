"use client";

import { useEffect, useState } from "react";

// Thickness as ~1.8% of viewport width — scales with zoom
const FACTOR = 0.018;
// Mobile first: on a 375px phone this gives 7px bars instead of a forced 8px
const MIN = 6;

export function useBarThickness() {
  const [thickness, setThickness] = useState(
    Math.round(1440 * FACTOR),
  );

  useEffect(() => {
    const update = () => {
      setThickness(Math.max(MIN, Math.round(window.innerWidth * FACTOR)));
    };
    update();

    // ResizeObserver on documentElement catches zoom changes
    const ro = new ResizeObserver(update);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, []);

  return thickness;
}
