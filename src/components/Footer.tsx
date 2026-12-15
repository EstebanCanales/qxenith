"use client";

import { COLORS } from "./color-bars/types";
import CardSwap, { Card } from "./CardSwap";

const FOOTER_LINKS = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "GitHub", href: "#" },
  { label: "Dribbble", href: "#" },
];

const SERVICE_CARDS = [
  {
    title: "Web Development",
    subtitle: "웹 개발",
    description: "Full-stack applications built with modern frameworks",
    color: COLORS[0].color,
    icon: "⟨/⟩",
  },
  {
    title: "UI/UX Design",
    subtitle: "디자인",
    description: "Interfaces that feel intuitive and look stunning",
    color: COLORS[2].color,
    icon: "◈",
  },
  {
    title: "Brand Identity",
    subtitle: "브랜드",
    description: "Visual systems that communicate your essence",
    color: COLORS[1].color,
    icon: "◉",
  },
  {
    title: "Motion & 3D",
    subtitle: "모션",
    description: "Animations and immersive experiences that captivate",
    color: COLORS[3].color,
    icon: "△",
  },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="flex flex-col px-1.5 py-1.5"
      style={{ backgroundColor: "var(--page)" }}
    >
      <div
        className="w-full rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden relative"
        style={{
          backgroundColor: "var(--surface)",
          border: "1px solid rgba(255,255,255,0.084)",
          minHeight: "clamp(500px, 60vh, 700px)",
        }}
      >
        {/* Logo watermark — top-left */}
        <img
          src="/logos/logo-white.svg"
          alt=""
          aria-hidden="true"
          className="absolute pointer-events-none select-none z-[0]"
          style={{ top: "-15%", left: "-8%", width: "clamp(300px, 40vw, 600px)", opacity: 0.04 }}
        />

        {/* CardSwap — bottom-right corner with blur */}
        <div
          className="absolute bottom-0 right-0 z-[1] hidden sm:block"
          style={{
            width: "clamp(450px, 55%, 700px)",
            height: "100%",
            maskImage:
              "radial-gradient(ellipse at 80% 70%, black 35%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 80% 70%, black 35%, transparent 80%)",
          }}
        >
          <div className="absolute bottom-0 right-0 w-full h-full">
            <CardSwap
              width={580}
              height={520}
              cardDistance={60}
              verticalDistance={65}
              delay={4000}
              pauseOnHover
              skewAmount={5}
              easing="elastic"
            >
              {SERVICE_CARDS.map((card, i) => (
                <Card key={i}>
                  <div className="flex flex-col justify-between h-full p-8 sm:p-10">
                    <div className="flex flex-col gap-5">
                      <span
                        className="text-5xl"
                        style={{ color: card.color }}
                      >
                        {card.icon}
                      </span>
                      <div className="flex flex-col gap-1">
                        <span className="font-bold text-xl sm:text-2xl text-ink">
                          {card.title}
                        </span>
                        <span
                          className="text-ink/40 text-base"
                          style={{
                            fontFamily: "var(--font-nanum-brush-script)",
                          }}
                        >
                          {card.subtitle}
                        </span>
                      </div>
                    </div>
                    <p className="text-ink/50 text-sm sm:text-base leading-relaxed mt-5">
                      {card.description}
                    </p>
                    <div
                      className="mt-8 h-[2px] w-16 rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${card.color}, transparent)`,
                      }}
                    />
                  </div>
                </Card>
              ))}
            </CardSwap>
          </div>
        </div>

        {/* Main footer content — on top of cards */}
        <div className="relative z-[2]" style={{ padding: "clamp(24px, 4vw, 80px) clamp(16px, 3vw, 80px)" }}>
          <div className="flex flex-col gap-12 lg:gap-20 max-w-lg">
            {/* Brand */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-4">
                <img
                  src="/logos/logo-green.svg"
                  alt="QXENITH"
                  className="shrink-0"
                  style={{ width: "clamp(36px, 5vw, 56px)", height: "auto" }}
                />
                <span
                  className="font-bold tracking-[-0.05em] text-ink"
                  style={{ fontSize: "clamp(32px, 5vw, 56px)" }}
                >
                  QXENITH
                </span>
              </div>
              <span
                className="text-ink/40"
                style={{
                  fontSize: "clamp(12px, 1.8vw, 18px)",
                  fontFamily: "var(--font-nanum-brush-script)",
                }}
              >
                우리는 존재할 가치가 있는 아이디어를 만들어냅니다.
              </span>
              <p className="text-ink/40 text-xs sm:text-sm mt-2 leading-relaxed max-w-sm">
                We craft ideas worth existing — merging technology, design,
                and purpose into digital experiences that matter.
              </p>
            </div>

            {/* Nav + Social */}
            <div className="flex flex-col sm:flex-row gap-8 sm:gap-16">
              <div className="flex flex-col gap-2">
                <span className="text-ink/50 font-mono text-[10px] sm:text-xs tracking-widest uppercase mb-2">
                  Navigation
                </span>
                <div className="grid grid-cols-2 gap-x-8 sm:gap-x-12 gap-y-1.5">
                  {FOOTER_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="text-ink/55 text-sm sm:text-base font-medium transition-colors duration-200 hover:text-[#06D6A0]"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-ink/50 font-mono text-[10px] sm:text-xs tracking-widest uppercase mb-2">
                  Connect
                </span>
                <div className="flex flex-col gap-1.5">
                  {SOCIAL_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="text-ink/50 text-xs sm:text-sm font-mono transition-colors duration-200 hover:text-ink/70"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="relative z-[2] flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ padding: "clamp(12px, 1.5vw, 20px) clamp(16px, 3vw, 80px)", borderTop: "1px solid rgba(255,255,255,0.084)" }}
        >
          <span className="text-[11px] text-ink/40 font-mono">
            &copy; 2026 QXENITH. All rights reserved.
          </span>
          <div className="flex gap-6">
            {["Privacy", "Terms"].map((t) => (
              <a
                key={t}
                href="#"
                className="text-[11px] text-ink/40 font-mono transition-colors duration-200 hover:text-ink/55"
              >
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
