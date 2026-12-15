"use client";

import { COLORS } from "./color-bars/types";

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
  return (
    <div
      className="shrink-0 rounded-full flex items-center justify-center"
      style={{
        width: 44,
        height: 44,
        border: `2px solid ${COLORS[colorIdx].color}`,
        backgroundColor: "var(--surface)",
        boxShadow: `0 2px 10px ${COLORS[colorIdx].color}26`,
      }}
    >
      <span
        className="font-mono font-extrabold text-xs"
        style={{ color: COLORS[colorIdx].contrast }}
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
        {/* Dot grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(10,10,10,0.03) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Corner accent */}
        <div
          className="absolute bottom-3 left-3 w-8 h-8 sm:bottom-4 sm:left-4 sm:w-10 sm:h-10 lg:bottom-6 lg:left-6 lg:w-16 lg:h-16"
          style={{
            borderLeft: "1px solid rgba(34,184,207,0.2)",
            borderBottom: "1px solid rgba(34,184,207,0.2)",
            borderRadius: "0 0 0 8px",
          }}
        />

        {/* Content — positioned bottom-left, opposite to bars */}
        <div className="relative z-10 flex flex-col justify-end h-full" style={{ padding: "clamp(24px, 4vw, 80px) clamp(16px, 3vw, 64px)" }}>
          {/* Header */}
          <div className="shrink-0" style={{ marginBottom: "clamp(16px, 2vw, 32px)" }}>
            <span className="text-ink/50 font-mono text-xs sm:text-sm tracking-widest uppercase">
              How we work
            </span>
            <h2
              className="font-extrabold tracking-tight text-ink mt-2"
              style={{ fontSize: "clamp(28px, 5vw, 64px)" }}
            >
              Our Process
            </h2>
            <span
              className="text-ink/55 block mt-1"
              style={{
                fontSize: "clamp(14px, 2.5vw, 28px)",
                fontFamily: "var(--font-nanum-brush-script)",
              }}
            >
              우리의 프로세스
            </span>
          </div>

          {/* Steps grid — bottom-left area */}
          <div className="grid grid-cols-2 sm:grid-cols-4 max-w-3xl" style={{ gap: "clamp(8px, 1.5vw, 24px)" }}>
            {STEPS.map((s) => (
              <div key={s.num} className="flex items-start gap-3">
                <StepCircle num={s.num} colorIdx={s.colorIdx} />
                <div>
                  <h3 className="text-ink font-bold text-sm sm:text-base lg:text-lg">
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
              </div>
            ))}
          </div>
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
