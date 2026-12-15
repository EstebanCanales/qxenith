"use client";

import { COLORS } from "./color-bars/types";
import SectionHeader from "./ui/SectionHeader";
import GridBackdrop from "./ui/GridBackdrop";
import CountUp from "./ui/CountUp";

const STATS = [
  { value: "50+", label: "Projects", labelKr: "프로젝트", colorIdx: 0 },
  { value: "30+", label: "Clients", labelKr: "고객사", colorIdx: 1 },
  { value: "5", label: "Years", labelKr: "경력", colorIdx: 2 },
  { value: "99%", label: "Satisfaction", labelKr: "만족도", colorIdx: 3 },
];

export default function ThirdSection({ connected }: { connected?: boolean }) {
  const inner = (
    <div
      id="about"
      className={`w-full min-h-[70vh] sm:h-screen overflow-hidden relative flex flex-col ${connected ? "" : "rounded-xl sm:rounded-2xl lg:rounded-3xl"}`}
      style={{
        backgroundColor: "var(--surface)",
        border: connected ? "none" : "1px solid rgba(255,255,255,0.084)",
        boxShadow: connected ? "none" : "0 1px 3px rgba(0,0,0,0.32)",
      }}
    >
        <GridBackdrop at="85% 85%" glow={[1, 3]} />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-start sm:items-end justify-end h-full" style={{ padding: "clamp(24px, 4vw, 80px) clamp(16px, 3vw, 64px) clamp(24px, 4vw, 80px) calc(var(--tube, 0px) + clamp(20px, 3vw, 64px))" }}>
          <SectionHeader
            eyebrow="Our track record"
            title="By the numbers"
            kr="숫자로 보는 우리"
            color={COLORS[1].color}
            align="left-right"
            style={{ marginBottom: "clamp(20px, 3vw, 48px)" }}
          />

          {/* Stats row: ink numbers, each with its colour as a thin rule */}
          <div className="grid grid-cols-2 sm:grid-cols-4 w-full max-w-3xl" style={{ gap: "clamp(16px, 2vw, 32px)" }}>
            {STATS.map((s, i) => (
              <div key={s.label} data-reveal style={{ ["--i" as string]: i + 2 }} className="glass rounded-2xl p-4 sm:p-5 flex flex-col items-start sm:items-end text-left sm:text-right">
                <span
                  aria-hidden="true"
                  data-reveal="draw"
                  className="mb-3 h-[3px] w-8 rounded-full"
                  style={{ backgroundColor: COLORS[s.colorIdx].color, ["--i" as string]: i + 3 }}
                />
                <span
                  className="font-semibold text-ink tracking-[-0.05em] leading-none tabular-nums"
                  style={{ fontSize: "clamp(36px, 5.5vw, 72px)" }}
                >
                  <CountUp value={s.value} />
                </span>
                <span className="text-ink/60 font-medium text-sm sm:text-base mt-2">
                  {s.label}
                </span>
                <span
                  className="text-ink/45 text-xs sm:text-sm"
                  style={{ fontFamily: "var(--font-nanum-brush-script)" }}
                >
                  {s.labelKr}
                </span>
              </div>
            ))}
          </div>

          {/* Description */}
          <p data-reveal style={{ ["--d" as string]: "500ms" }} className="text-ink/55 text-sm sm:text-base leading-relaxed mt-8 sm:mt-10 max-w-lg text-left sm:text-right [text-wrap:pretty]">
            We craft digital experiences that merge cutting-edge technology
            with purposeful design. Every pixel, every interaction, every line
            of code is intentional.
          </p>
          <p
            data-reveal
            style={{ fontFamily: "var(--font-nanum-brush-script)", ["--d" as string]: "600ms" }}
            className="text-ink/45 text-sm sm:text-base mt-2 max-w-lg text-left sm:text-right"
          >
            최첨단 기술과 의도적인 디자인이 만나는 디지털 경험을 만듭니다.
          </p>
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
