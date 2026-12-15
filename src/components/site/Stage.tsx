"use client";

import { useEffect, useRef, useState } from "react";
import { PROJECTS, color } from "./data";
import ProjectArt from "./ProjectArt";

const SLIDE_MS = 5000;

/** Large showcase that rotates through the projects. Pauses on hover and off screen. */
export default function Stage() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = !paused && !reduced && visible;

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => setIdx((i) => (i + 1) % PROJECTS.length), SLIDE_MS);
    return () => clearTimeout(id);
  }, [running, idx]);

  const p = PROJECTS[idx];

  return (
    <section
      ref={ref}
      aria-label="Selected work"
      aria-roledescription="carousel"
      className="px-4 sm:px-6 lg:px-10 mt-8 sm:mt-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <a
        href={`#p-${p.slug}`}
        className="relative block overflow-hidden rounded-[6px] aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]"
        aria-label={`${p.name}, ${p.category}, ${p.year}`}
      >
        {PROJECTS.map((proj, i) => (
          <div
            key={proj.slug}
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: i === idx ? 1 : 0 }}
            aria-hidden={i !== idx}
          >
            <ProjectArt project={proj} big priority={i === 0} />
          </div>
        ))}
      </a>

      <div className="site-ui mt-3 grid grid-cols-[auto_1fr_auto] items-center gap-4">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ backgroundColor: color(p).color }} />
          <span className="text-ink">{p.name}</span>
          <span className="text-ink/45 hidden sm:inline">{p.line}</span>
        </span>

        <div className="flex gap-1" role="tablist" aria-label="Choose project">
          {PROJECTS.map((proj, i) => (
            <button
              key={proj.slug}
              role="tab"
              aria-selected={i === idx}
              aria-label={proj.name}
              onClick={() => setIdx(i)}
              className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-ink/10"
            >
              <span
                key={i === idx ? `on-${idx}` : "off"}
                className="absolute inset-y-0 left-0 rounded-full bg-ink"
                style={{
                  width: i < idx || (i === idx && !running) ? "100%" : "0%",
                  animation: i === idx && running ? `stage-fill ${SLIDE_MS}ms linear forwards` : undefined,
                }}
              />
            </button>
          ))}
        </div>

        <span className="tabular-nums text-ink/45">
          {p.category} · {p.year}
        </span>
      </div>
    </section>
  );
}
