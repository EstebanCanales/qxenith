"use client";

import { RefObject, useEffect, useState, useSyncExternalStore } from "react";

/* ------------------------------------------------------------------ */
/*  One animation clock for the whole page.                           */
/*  Every bar used to run its own requestAnimationFrame and setState, */
/*  so each frame paid for several loops. Now one loop drives all of  */
/*  them, it stops when nothing listens or the tab is hidden, and it  */
/*  stays still for people who ask for reduced motion.                */
/* ------------------------------------------------------------------ */

const listeners = new Set<() => void>();
let now = 0;
let raf = 0;

function reducedMotion() {
  return typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

function tick() {
  now = performance.now() * 0.001;
  listeners.forEach((l) => l());
  raf = requestAnimationFrame(tick);
}

function start() {
  if (raf || reducedMotion() || document.hidden) return;
  raf = requestAnimationFrame(tick);
}

function stop() {
  cancelAnimationFrame(raf);
  raf = 0;
}

if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else if (listeners.size) start();
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  start();
  return () => {
    listeners.delete(listener);
    if (!listeners.size) stop();
  };
}

const noop = () => () => {};
const getNow = () => now;
const getServer = () => 0;

/** True while the element is on screen (or near it). */
export function useInView(ref: RefObject<Element | null>, margin = "200px") {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return inView;
}

/**
 * Seconds from the shared clock. Pass `active = false` (for example
 * when the bars are off screen) and the component stops re-rendering.
 */
export function useMarquee(active = true) {
  return useSyncExternalStore(active ? subscribe : noop, getNow, getServer);
}
