"use client";

import { DiagonalBars } from "./color-bars";
import { COLORS } from "./color-bars/types";
import ArrowIcon from "./icons/ArrowIcon";
import { Eyebrow } from "./ui/SectionHeader";
import GridBackdrop from "./ui/GridBackdrop";

const LINKS = [
  { label: "Instagram", href: "#", colorIdx: 1 },
  { label: "LinkedIn", href: "#", colorIdx: 2 },
  { label: "GitHub", href: "#", colorIdx: 0 },
  { label: "Dribbble", href: "#", colorIdx: 3 },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="h-screen flex flex-col justify-center px-1.5 py-1.5"
      style={{
        backgroundColor: "var(--page)",
      }}
    >
      <div
        className="w-full flex-1 rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden relative flex flex-col justify-center items-center"
        style={{
          backgroundColor: "var(--surface)",
          border: "1px solid rgba(255,255,255,0.084)",
          boxShadow: "0 1px 3px rgba(0,0,0,0.32)",
        }}
      >
        <DiagonalBars
          bottom="-20%"
          right="-10%"
          rotation={-30}
          width="70%"
          height="60%"
          reverseColors={false}
        />

        <GridBackdrop at="50% 45%" glow={[3, 0]} />

        {/* Content */}
        <div className="glass relative z-10 mx-4 flex flex-col items-center text-center max-w-3xl rounded-3xl sm:rounded-[2rem]" style={{ padding: "clamp(28px, 5vw, 64px) clamp(20px, 4vw, 72px)" }}>
          <Eyebrow color={COLORS[3].color}>Get in touch</Eyebrow>

          <h2
            data-reveal
            style={{ fontSize: "clamp(40px, 8vw, 112px)", ["--d" as string]: "100ms" }}
            className="mt-6 font-semibold text-gradient leading-[0.95] tracking-[-0.04em] [text-wrap:balance] pb-[0.06em]"
          >
            Let&apos;s build
            <br />
            <span className="relative inline-block">
              <span className="relative z-10">something</span>
              {/* Highlighter stroke behind the word */}
              <span
                aria-hidden="true"
                data-reveal="draw"
                className="absolute inset-x-[-0.06em] bottom-[0.08em] h-[0.32em] rounded-sm"
                style={{ backgroundColor: `${COLORS[0].color}66`, ["--d" as string]: "700ms" }}
              />
            </span>
            <br />
            together
          </h2>

          <span
            data-reveal
            className="text-ink/45 mt-4"
            style={{
              ["--d" as string]: "300ms",
              fontSize: "clamp(16px, 2.5vw, 28px)",
              fontFamily: "var(--font-nanum-brush-script)",
            }}
          >
            함께 만들어 봅시다
          </span>

          {/* CTA */}
          <a
            href="mailto:hello@qxenith.com"
            data-reveal
            style={{ ["--d" as string]: "450ms" }}
            className="press group mt-8 sm:mt-12 inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-6 pr-2 text-sm sm:text-base font-medium text-surface shadow-[0_10px_30px_-10px_rgba(0,0,0,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.7)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            hello@qxenith.com
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition-transform duration-300 group-hover:rotate-45"
              style={{ backgroundColor: COLORS[0].color }}
            >
              <ArrowIcon className="h-3 w-3" />
            </span>
          </a>

          {/* Social links */}
          <div className="flex flex-wrap justify-center gap-2 mt-8 sm:mt-12">
            {LINKS.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                data-reveal
                style={{ ["--i" as string]: i, ["--d" as string]: "550ms" }}
                className="glass-pill press rounded-full px-4 py-2 text-sm text-ink/60 transition-colors duration-300 hover:border-ink/25 hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
