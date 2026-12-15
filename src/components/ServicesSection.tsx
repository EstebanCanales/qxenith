"use client";

import { COLORS } from "./color-bars/types";
import ArrowIcon from "./icons/ArrowIcon";
import SectionHeader from "./ui/SectionHeader";
import GridBackdrop from "./ui/GridBackdrop";

const SERVICES = [
  {
    num: "01",
    title: "Web Development",
    titleKr: "웹 개발",
    desc: "High-performance web applications built with modern frameworks and scalable architecture.",
    colorIdx: 0,
  },
  {
    num: "02",
    title: "UI/UX Design",
    titleKr: "UI/UX 디자인",
    desc: "Human-centered interfaces that balance aesthetics with intuitive functionality.",
    colorIdx: 1,
  },
  {
    num: "03",
    title: "Brand Identity",
    titleKr: "브랜드 아이덴티티",
    desc: "Visual systems that communicate your brand's core values across every touchpoint.",
    colorIdx: 2,
  },
  {
    num: "04",
    title: "Mobile Apps",
    titleKr: "모바일 앱",
    desc: "Native and cross-platform mobile experiences optimized for engagement and retention.",
    colorIdx: 3,
  },
];

export default function ServicesSection({ connected }: { connected?: boolean }) {
  const inner = (
    <div
      id="services"
      className={`w-full min-h-[70vh] sm:h-screen overflow-hidden relative flex flex-col ${connected ? "" : "rounded-xl sm:rounded-2xl lg:rounded-3xl"}`}
      style={{
        backgroundColor: "var(--surface)",
        border: connected ? "none" : "1px solid rgba(10,10,10,0.06)",
        boxShadow: connected ? "none" : "0 1px 3px rgba(10,10,10,0.04)",
      }}
    >
        {/* Intense top shadow — delimits the cut from above */}
        {connected && (
          <div
            className="absolute top-0 left-0 right-0 z-[4] pointer-events-none"
            style={{
              height: "clamp(80px, 15vh, 200px)",
              background: "linear-gradient(to bottom, rgba(10,10,10,0.05) 0%, rgba(10,10,10,0.015) 40%, transparent 100%)",
            }}
          />
        )}

        <GridBackdrop at="15% 20%" />

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full" style={{ padding: "clamp(24px, 4vw, 80px) calc(var(--tube, 0px) + clamp(20px, 3vw, 64px)) clamp(24px, 4vw, 80px) clamp(16px, 3vw, 64px)" }}>
          <SectionHeader
            eyebrow="What we do"
            title="Services"
            kr="우리가 하는 일"
            color={COLORS[0].color}
            style={{ marginBottom: "clamp(16px, 3vw, 56px)" }}
          />

          {/* Services grid */}
          <div className="grid grid-cols-2 flex-1 max-w-4xl" style={{ gap: "clamp(8px, 1vw, 16px)" }}>
            {SERVICES.map((s, i) => {
              const c = COLORS[s.colorIdx];
              return (
                <div
                  key={s.num}
                  data-reveal
                  className="group relative overflow-hidden flex flex-col justify-between rounded-xl sm:rounded-2xl border border-ink/[0.08] bg-surface transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-ink/15 hover:shadow-[0_18px_40px_-20px_rgba(10,10,10,0.25)]"
                  style={{ padding: "clamp(12px, 2vw, 28px)", ["--i" as string]: i + 2 }}
                >
                  {/* Soft colour glow that appears on hover */}
                  <div
                    aria-hidden="true"
                    className="absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                    style={{ backgroundColor: `${c.color}40` }}
                  />

                  <div className="relative flex items-start justify-between">
                    <span
                      className="inline-flex items-center rounded-full px-2 py-0.5 font-mono text-[10px] sm:text-xs font-semibold"
                      style={{ color: c.contrast, backgroundColor: `${c.color}1F` }}
                    >
                      {s.num}
                    </span>
                    <ArrowIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-ink/25 transition-all duration-300 group-hover:text-ink group-hover:rotate-45" />
                  </div>

                  <div className="relative">
                    <h3 className="text-ink font-semibold tracking-[-0.02em] text-sm sm:text-lg lg:text-2xl mt-3 sm:mt-6">
                      {s.title}
                    </h3>
                    <span
                      className="text-ink/45 text-[10px] sm:text-xs lg:text-sm block mt-0.5"
                      style={{ fontFamily: "var(--font-nanum-brush-script)" }}
                    >
                      {s.titleKr}
                    </span>
                    <p className="text-ink/55 text-[11px] sm:text-xs lg:text-sm mt-2 sm:mt-3 leading-relaxed max-w-[38ch]">
                      {s.desc}
                    </p>
                  </div>
                </div>
              );
            })}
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
