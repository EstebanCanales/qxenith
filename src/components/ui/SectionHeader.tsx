import type { CSSProperties } from "react";

/** Small pill label with a coloured dot, used above section titles. */
export function Eyebrow({
  children,
  color,
  className = "",
}: {
  children: React.ReactNode;
  color: string;
  className?: string;
}) {
  return (
    <span
      data-reveal
      className={`inline-flex items-center gap-2 rounded-full border border-ink/10 bg-surface px-3 py-1 font-mono text-[10px] sm:text-xs font-medium uppercase tracking-[0.14em] text-ink/60 ${className}`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: color }}
      />
      {children}
    </span>
  );
}

/** Shared section header: eyebrow pill, display title and Korean subtitle. */
export default function SectionHeader({
  eyebrow,
  title,
  kr,
  color,
  align = "left",
  size = "clamp(30px, 6vw, 76px)",
  style,
}: {
  eyebrow: string;
  title: React.ReactNode;
  kr: string;
  color: string;
  align?: "left" | "right" | "center" | "left-right";
  size?: string;
  style?: CSSProperties;
}) {
  const alignCls = {
    left: "items-start text-left",
    right: "items-end text-right",
    center: "items-center text-center",
    // Left on phones, right from sm up
    "left-right": "items-start text-left sm:items-end sm:text-right",
  }[align];

  return (
    <div className={`flex flex-col ${alignCls}`} style={style}>
      <Eyebrow color={color}>{eyebrow}</Eyebrow>
      <h2
        data-reveal="mask"
        className="mt-3 sm:mt-4 font-semibold text-ink leading-[0.95] tracking-[-0.045em] [text-wrap:balance]"
        style={{ fontSize: size, ["--d" as string]: "90ms" }}
      >
        <span className="reveal-line">{title}</span>
      </h2>
      <span
        data-reveal
        className="mt-2 block text-ink/45"
        style={{
          ["--d" as string]: "260ms",
          fontSize: "clamp(14px, 2vw, 24px)",
          fontFamily: "var(--font-nanum-brush-script)",
        }}
      >
        {kr}
      </span>
    </div>
  );
}
