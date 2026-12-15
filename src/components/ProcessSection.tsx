"use client";

import { COLORS } from "./color-bars/types";
import SectionHeader from "./ui/SectionHeader";
import GridBackdrop from "./ui/GridBackdrop";

const STEPS = [
  {
    num: "01",
    title: "Discovery",
    titleKr: "발견",
    desc: "We dive deep into your vision, audience, and goals.",
    colorIdx: 0,
  },
  {
    num: "02",
    title: "Strategy",
    titleKr: "전략",
    desc: "Architecture, wireframes, and a clear roadmap.",
    colorIdx: 1,
  },
  {
    num: "03",
    title: "Execution",
    titleKr: "실행",
    desc: "Design and development in tight sprints.",
    colorIdx: 2,
  },
  {
    num: "04",
    title: "Launch",
    titleKr: "출시",
    desc: "Performance-tuned deployment and support.",
    colorIdx: 3,
  },
];

function StepCircle({ num, colorIdx }: { num: string; colorIdx: number }) {
  const c = COLORS[colorIdx];
  return (
    <div
      className="shrink-0 rounded-full flex items-center justify-center h-9 w-9 sm:h-11 sm:w-11 bg-surface shadow-[0_1px_2px_rgba(10,10,10,0.06)]"
      style={{ border: `1.5px solid ${c.color}` }}
    >
      <span
        className="font-mono font-semibold text-[11px] sm:text-xs tabular-nums"
        style={{ color: c.contrast }}
      >
        {num}
      </span>
    </div>
  );
}

export default function ProcessSection({ connected }: { connected?: boolean }) {
  const inner = (
    <div
      id="process"
      className={`w-full min-h-[70vh] sm:h-screen overflow-hidden relative flex flex-col ${connected ? "" : "rounded-xl sm:rounded-2xl lg:rounded-3xl"}`}
      style={{
        backgroundColor: "var(--surface)",
        border: connected ? "none" : "1px solid rgba(10,10,10,0.06)",
        boxShadow: connected ? "none" : "0 1px 3px rgba(10,10,10,0.04)",
      }}
    >
        <GridBackdrop at="15% 85%" />

        {/* Content — positioned bottom-left, opposite to bars */}
        <div className="relative z-10 flex flex-col justify-end h-full" style={{ padding: "clamp(24px, 4vw, 80px) clamp(16px, 3vw, 64px)" }}>
          <SectionHeader
            eyebrow="How we work"
            title="Our process"
            kr="우리의 프로세스"
            color={COLORS[4].color}
            style={{ marginBottom: "clamp(20px, 2.5vw, 40px)" }}
          />

          {/* Steps: a hairline joins them from sm up */}
          <ol className="relative grid grid-cols-2 sm:grid-cols-4 max-w-3xl" style={{ gap: "clamp(16px, 1.5vw, 24px)" }}>
            <span
              aria-hidden="true"
              data-reveal="draw"
              className="hidden sm:block absolute left-[22px] right-[22px] top-[22px] h-px bg-ink/10"
              style={{ ["--d" as string]: "250ms" }}
            />
            {STEPS.map((s, i) => (
              <li key={s.num} data-reveal style={{ ["--i" as string]: i + 2 }} className="relative flex flex-col items-start gap-3">
                <div className="relative flex items-center justify-center">
                  <StepCircle num={s.num} colorIdx={s.colorIdx} />
                </div>
                <div>
                  <h3 className="text-ink font-semibold tracking-[-0.02em] text-sm sm:text-base lg:text-lg">
                    {s.title}
                  </h3>
                  <span
                    className="text-ink/45 text-xs sm:text-sm"
                    style={{ fontFamily: "var(--font-nanum-brush-script)" }}
                  >
                    {s.titleKr}
                  </span>
                  <p className="text-ink/55 text-xs sm:text-sm mt-1 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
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
