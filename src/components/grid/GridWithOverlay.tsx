"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import FlipCard from "./FlipCard";
import Overlay from "./Overlay";
import GapTable6x6 from "./GapTable6x6";
import SegmentedText from "./SegmentedText";
import ScrollCursor from "../ScrollCursor";
import ScrollProgress from "../ui/ScrollProgress";
import ServicesSection from "../ServicesSection";
import ThirdSection from "../ThirdSection";
import ProjectsSection from "../ProjectsSection";
import ProcessSection from "../ProcessSection";
import ContactSection from "../ContactSection";
import Footer from "../Footer";
import CompanyMarquee from "../CompanyMarquee";
import ThreadsSection from "../ThreadsSection";
import { ColorTube, TUBE_WIDTH } from "../color-bars";
import { useGridSize } from "./useGridSize";
type Origin = { r: number; c: number };
type TrailCell = { key: string; t: number };

const STEP_MS = 80;
const TRAIL_TTL_MS = 600;
const TRAIL_MAX = 30;

const BASE_R = 6;
const CORNER_R = 24;

function getCornerRadius(r: number, c: number, last: number, expanded: boolean): string {
  const tl = r === 0 && c === 0 ? CORNER_R : expanded ? 0 : BASE_R;
  const tr = r === 0 && c === last ? CORNER_R : expanded ? 0 : BASE_R;
  const bl = r === last && c === 0 ? CORNER_R : expanded ? 0 : BASE_R;
  const br = r === last && c === last ? CORNER_R : expanded ? 0 : BASE_R;
  return `${tl}px ${tr}px ${br}px ${bl}px`;
}

export default function GridWithOverlay() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { cols: COLS, rows: ROWS_GRID, total: TOTAL } = useGridSize();
  const LAST = COLS - 1;
  const [expanded, setExpanded] = useState(false);
  const [origin, setOrigin] = useState<Origin>({ r: 0, c: 0 });

  const [trail, setTrail] = useState<TrailCell[]>([]);
  // Time of the last trail update, kept in state so render stays pure
  const [trailNow, setTrailNow] = useState(0);

  const trailMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const { key, t } of trail) {
      const age = Math.max(0, trailNow - t);
      const raw = Math.max(0, 1 - age / TRAIL_TTL_MS);
      map.set(key, raw * raw);
    }
    return map;
  }, [trail, trailNow]);

  const [pulses, setPulses] = useState<number[]>(() =>
    Array.from({ length: TOTAL }, () => 0),
  );

  // Reset pulses when grid size changes (during render, not in an effect)
  const [pulsesTotal, setPulsesTotal] = useState(TOTAL);
  if (pulsesTotal !== TOTAL) {
    setPulsesTotal(TOTAL);
    setPulses(Array.from({ length: TOTAL }, () => 0));
  }

  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const cards = useMemo(
    () =>
      Array.from({ length: TOTAL }, (_, i) => ({
        i,
        r: Math.floor(i / COLS),
        c: i % COLS,
      })),
    [TOTAL, COLS],
  );

  const rippleDelay = (r: number, c: number): number => {
    const dr = r - origin.r;
    const dc = c - origin.c;
    return Math.round(Math.sqrt(dr * dr + dc * dc) * STEP_MS);
  };

  // Auto-expand on scroll down
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (!expanded && e.deltaY > 0) {
        setOrigin({ r: Math.floor(ROWS_GRID / 2), c: Math.floor(COLS / 2) });
        setExpanded(true);
      }
    };
    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [expanded, ROWS_GRID, COLS]);

  // Lock the page scroll while the grid is expanded
  useEffect(() => {
    document.body.style.overflow = expanded ? "hidden" : "";
  }, [expanded]);

  useEffect(() => {
    if (trail.length === 0) return;

    const interval = setInterval(() => {
      const now = Date.now();
      setTrailNow(now);
      setTrail((prev) => prev.filter((x) => now - x.t < TRAIL_TTL_MS));
    }, 60);

    return () => clearInterval(interval);
  }, [trail.length]);

  const mapToCard = (
    row: number,
    col: number,
    cellSize: number,
  ): { r6: number; c6: number } | null => {
    const PADDING = 6; // p-1.5
    const GAP = 3;
    const el = scrollRef.current;
    if (!el) return null;

    const totalW = el.clientWidth;
    const totalH = el.clientHeight;

    // Pixel position of overlay cell center
    const px = col * cellSize + cellSize / 2;
    const py = row * cellSize + cellSize / 2;

    // Outside padding area — ignore
    if (px < PADDING || px > totalW - PADDING) return null;
    if (py < PADDING || py > totalH - PADDING) return null;

    const gridW = totalW - PADDING * 2;
    const gridH = totalH - PADDING * 2;
    const cardW = (gridW - GAP * (COLS - 1)) / COLS;
    const cardH = (gridH - GAP * (COLS - 1)) / COLS;

    const stepW = cardW + GAP;
    const stepH = cardH + GAP;
    const localX = px - PADDING;
    const localY = py - PADDING;

    const c6 = Math.floor(localX / stepW);
    const r6 = Math.floor(localY / stepH);

    // Check if in the gap between cards
    const inGapX = localX - c6 * stepW > cardW;
    const inGapY = localY - r6 * stepH > cardH;
    if (inGapX || inGapY) return null;

    if (c6 < 0 || c6 >= COLS || r6 < 0 || r6 >= COLS) return null;

    return { r6, c6 };
  };

  // No manual useCallback here: the React Compiler memoizes these, and the
  // old dependency lists missed COLS, so a resized grid kept stale values.
  const onCellOverlay = (row: number, col: number, numCols: number, cellSize: number) => {
    const key = `${row}_${col}`;
    const now = Date.now();
    setTrailNow(now);

    setTrail((prev) => {
      const filtered = prev.filter((x) => x.key !== key);
      const next = [...filtered, { key, t: now }];
      if (next.length > TRAIL_MAX) {
        return next.slice(next.length - TRAIL_MAX);
      }
      return next;
    });

    if (!expanded) {
      const card = mapToCard(row, col, cellSize);
      if (!card) {
        setHoveredCard(null);
        return;
      }
      const id6 = card.r6 * COLS + card.c6;

      setHoveredCard(id6);

      setPulses((prev) => {
        const next = prev.slice();
        next[id6] = next[id6] + 1;
        return next;
      });
    }
  };

  const collapseGrid = useCallback(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: 0, behavior: "smooth" });
    // Wait for scroll to reach top, then collapse
    const wait = el && el.scrollTop > 0 ? 600 : 50;
    setTimeout(() => {
      setOrigin({ r: Math.floor(ROWS_GRID / 2), c: Math.floor(COLS / 2) });
      setExpanded(false);
    }, wait);
  }, [ROWS_GRID, COLS]);

  const onClickExpandOverlay = (row: number, col: number, numCols: number, cellSize: number) => {
    if (expanded) {
      collapseGrid();
      return;
    }
    const card = mapToCard(row, col, cellSize);
    if (!card) return;
    setOrigin({ r: card.r6, c: card.c6 });
    setExpanded(true);
  };

  return (
    <>
      <ScrollCursor scrollContainerRef={scrollRef} />
      <ScrollProgress scrollRef={scrollRef} visible={expanded} />
      <div
        ref={scrollRef}
        data-scroll-container
        className="w-screen"
        style={{
          height: "100vh",
          overflowY: expanded ? "scroll" : "hidden",
          scrollSnapType: "none",
          scrollBehavior: "smooth",
        }}
      >
        <div
          id="home"
          className="relative"
          style={{
            height: "100vh",
            scrollSnapAlign: undefined,
            backgroundColor: "var(--page)",
          }}
        >
          <div
            className="relative z-[10] grid w-full h-full p-1.5"
            style={{
              gridTemplateColumns: `repeat(${COLS}, 1fr)`,
              gridTemplateRows: `repeat(${ROWS_GRID}, 1fr)`,
              gap: expanded ? 0 : "3px",
              transition: "gap 700ms ease-in-out",
            }}
          >
            {cards.map(({ i, r, c }) => (
              <FlipCard
                key={i}
                index={i}
                row={r}
                col={c}
                expanded={expanded}
                hovered={hoveredCard === i}
                pulse={pulses[i]}
                cornerRadius={getCornerRadius(r, c, LAST, expanded)}
                rippleDelayMs={expanded ? rippleDelay(r, c) : 0}
                onExpandFromHere={() => {
                  setOrigin({ r, c });
                  setExpanded(true);
                }}
                front={
                  <SegmentedText row={r} col={c} cols={COLS} rows={ROWS_GRID}>
                    <div className="relative flex flex-col justify-center items-center -mb-14">
                      <img
                        src="/logos/logo-white.svg"
                        alt=""
                        aria-hidden="true"
                        className="absolute pointer-events-none select-none"
                        style={{
                          top: "-85%",
                          right: "0",
                          width: "min(80vw, 1000px)",
                          height: "auto",
                          opacity: 0.1,
                        }}
                      />
                      <span
                        className="font-semibold tracking-[-0.06em] leading-[0.9] text-gradient pb-[0.04em]"
                        style={{ fontSize: "clamp(56px, 14vw, 190px)" }}
                      >
                        QXENITH
                      </span>
                      <span
                        className={"font-semibold tracking-tight text-ink/70"}
                        style={{
                          fontSize: "clamp(16px, 3vw, 60px)",
                          fontFamily: "var(--font-nanum-brush-script)",
                        }}
                      >
                        우리는 존재할 가치가 있는 아이디어를 만들어냅니다.
                      </span>
                    </div>
                  </SegmentedText>
                }
                back={
                  <SegmentedText row={r} col={c} cols={COLS} rows={ROWS_GRID}>
                    <div className="relative flex flex-col justify-center items-center -mb-14">
                      <img
                        src="/logos/logo-black.svg"
                        alt=""
                        aria-hidden="true"
                        className="absolute pointer-events-none select-none"
                        style={{
                          top: "-85%",
                          right: "0",
                          width: "min(80vw, 1000px)",
                          height: "auto",
                          opacity: 0.3,
                        }}
                      />
                      <span
                        className="font-semibold tracking-[-0.06em] leading-[0.9] text-[#0a0a0a]"
                        style={{ fontSize: "clamp(56px, 14vw, 190px)" }}
                      >
                        QXENITH
                      </span>
                      <span
                        className={"font-semibold tracking-tight text-[#0a0a0a]/80"}
                        style={{
                          fontSize: "clamp(16px, 3vw, 60px)",
                          fontFamily: "var(--font-nanum-brush-script)",
                        }}
                      >
                        당신의 비전을 디자인하세요.
                      </span>
                    </div>
                  </SegmentedText>
                }
              />
            ))}
          </div>

          {!expanded && <GapTable6x6 cols={COLS} />}

          <Overlay
            trail={trailMap}
            expanded={expanded}
            onCell={onCellOverlay}
            onClickExpand={onClickExpandOverlay}
            onMouseLeave={() => setHoveredCard(null)}
          />
        </div>

        {/* ── Company Marquee divider ── */}
        {expanded && <CompanyMarquee />}

        {/* ── Connected sections ── */}
        {expanded && (
          <div className="px-1.5" style={{ backgroundColor: "var(--page)" }}>
            <div
              className="w-full rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden relative"
              style={{
                backgroundColor: "var(--surface)",
                border: "1px solid rgba(255,255,255,0.084)",
                ["--tube" as string]: TUBE_WIDTH,
              }}
            >
              <ServicesSection connected />
              <ThirdSection connected />
              <ProjectsSection connected />
              <ProcessSection connected />

              {/* One continuous colour tube through the four sections above */}
              <ColorTube />

              {/* Tube ending — smooth rounded bottom */}
              <div
                className="w-full relative"
                style={{ height: "80px", backgroundColor: "var(--surface)" }}
              >
                <div
                  className="absolute inset-x-0 bottom-0 h-full"
                  style={{
                    background: "linear-gradient(to bottom, var(--surface), var(--page))",
                    borderRadius: "0 0 24px 24px",
                  }}
                />
              </div>
            </div>
          </div>
        )}
        {expanded && <ThreadsSection />}
        {expanded && <ContactSection />}
        {expanded && <Footer />}
      </div>
    </>
  );
}
