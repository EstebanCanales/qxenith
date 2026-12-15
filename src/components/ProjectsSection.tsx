"use client";

import { COLORS } from "./color-bars/types";
import ArrowIcon from "./icons/ArrowIcon";
import SectionHeader from "./ui/SectionHeader";
import GridBackdrop from "./ui/GridBackdrop";

const PROJECTS = [
  {
    title: "Nebula Platform",
    titleKr: "네뷸라 플랫폼",
    category: "Web App",
    year: "2026",
    colorIdx: 0,
  },
  {
    title: "Kaze Commerce",
    titleKr: "카제 커머스",
    category: "E-commerce",
    year: "2025",
    colorIdx: 1,
  },
  {
    title: "Pulse Dashboard",
    titleKr: "펄스 대시보드",
    category: "SaaS",
    year: "2025",
    colorIdx: 2,
  },
  {
    title: "Orion Mobile",
    titleKr: "오리온 모바일",
    category: "Mobile App",
    year: "2025",
    colorIdx: 3,
  },
  {
    title: "Flux Brand System",
    titleKr: "플럭스 브랜드",
    category: "Branding",
    year: "2024",
    colorIdx: 4,
  },
];

export default function ProjectsSection({ connected }: { connected?: boolean }) {
  const inner = (
    <div
      id="projects"
      className={`w-full min-h-[70vh] sm:h-screen overflow-hidden relative flex flex-col ${connected ? "" : "rounded-xl sm:rounded-2xl lg:rounded-3xl"}`}
      style={{
        backgroundColor: "var(--surface)",
        border: connected ? "none" : "1px solid rgba(255,255,255,0.084)",
        boxShadow: connected ? "none" : "0 1px 3px rgba(0,0,0,0.32)",
      }}
    >
        <GridBackdrop at="80% 20%" glow={[2, 4]} />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center h-full" style={{ padding: "clamp(24px, 4vw, 80px) clamp(16px, 3vw, 64px) clamp(24px, 4vw, 80px) calc(var(--tube, 0px) + clamp(20px, 3vw, 64px))" }}>
          <SectionHeader
            eyebrow="Selected work"
            title="Projects"
            kr="선택된 작업"
            color={COLORS[2].color}
            style={{ marginBottom: "clamp(16px, 2.5vw, 48px)" }}
          />

          {/* Project list */}
          <ul className="glass relative flex flex-col max-w-4xl rounded-2xl sm:rounded-3xl px-4 sm:px-6 py-1">
            <li aria-hidden="true" data-reveal="draw" className="h-px bg-ink/[0.08] list-none" style={{ ["--d" as string]: "200ms" }} />
            {PROJECTS.map((p, i) => {
              const c = COLORS[p.colorIdx];
              return (
                <li
                  key={p.title}
                  data-reveal
                  className="group relative flex items-center justify-between cursor-pointer border-b border-ink/[0.08] transition-[padding] duration-300 ease-out hover:pl-2 sm:hover:pl-4"
                  style={{ padding: "clamp(12px, 1.5vw, 22px) 0", ["--accent" as string]: c.contrast, ["--i" as string]: i + 2 }}
                >
                  {/* Row highlight */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 -left-2 -right-2 sm:-left-4 sm:-right-4 -z-10 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ backgroundColor: `${c.color}1F` }}
                  />
                  <div className="flex items-baseline gap-3 sm:gap-5">
                    <span className="font-mono text-xs font-medium text-ink/35 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <span className="block font-semibold tracking-[-0.03em] text-ink/85 text-lg sm:text-2xl lg:text-3xl transition-colors duration-200 group-hover:text-[var(--accent)]">
                        {p.title}
                      </span>
                      <span
                        className="text-ink/40 text-xs sm:text-sm block"
                        style={{ fontFamily: "var(--font-nanum-brush-script)" }}
                      >
                        {p.titleKr}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-5">
                    <span className="hidden sm:inline-flex rounded-full border border-ink/10 px-2.5 py-0.5 text-xs font-mono text-ink/55">
                      {p.category}
                    </span>
                    <span className="text-ink/40 text-xs font-mono tabular-nums">
                      {p.year}
                    </span>
                    <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-ink/10 text-ink/40 transition-all duration-300 group-hover:border-transparent group-hover:bg-ink group-hover:text-surface">
                      <ArrowIcon className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
    </div>
  );

  if (connected) return inner;

  return (
    <section
      className="min-h-screen flex flex-col justify-center px-1.5 py-1.5"
      style={{ backgroundColor: "var(--page)" }}
    >
      {inner}
    </section>
  );
}
