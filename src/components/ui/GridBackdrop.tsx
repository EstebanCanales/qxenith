import { COLORS } from "../color-bars/types";

/**
 * Section backdrop for the dark glass theme: two soft colour glows that
 * drift slowly (the glass panels blur them), plus a faint line grid that
 * fades out from one point.
 */
export default function GridBackdrop({
  at = "50% 50%",
  glow = [0, 2],
}: {
  at?: string;
  glow?: [number, number];
}) {
  const mask = `radial-gradient(ellipse 70% 70% at ${at}, #000 0%, transparent 75%)`;
  const [x, y] = at.split(" ").map((v) => parseFloat(v));
  // Second glow sits roughly opposite the first
  const x2 = 100 - x;
  const y2 = 100 - y;
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
      <span
        className="glow-orb"
        style={{ left: `${x}%`, top: `${y}%`, background: COLORS[glow[0]].color }}
      />
      <span
        className="glow-orb glow-orb--alt"
        style={{ left: `${x2}%`, top: `${y2}%`, background: COLORS[glow[1]].color }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      />
    </div>
  );
}
