"use client";

import { useEffect } from "react";

/**
 * One observer for the whole page. Any element with `data-reveal` starts
 * hidden and gets `.is-shown` the first time it scrolls into view; the CSS
 * in globals.css does the motion. Content stays visible without JS and for
 * people who ask for reduced motion.
 */
export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("reveal-on");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-shown");
          e.target.dispatchEvent(new CustomEvent("reveal"));
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
    );

    const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll("[data-reveal]:not(.is-shown)").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };
    scan();

    // Sections mount after the intro grid opens, so watch for new nodes
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      root.classList.remove("reveal-on");
    };
  }, []);

  return null;
}
