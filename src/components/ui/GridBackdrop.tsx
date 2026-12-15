/**
 * Faint line grid that fades out from one point of the card.
 * Replaces the old dot grid with a lighter, more modern backdrop.
 */
export default function GridBackdrop({ at = "50% 50%" }: { at?: string }) {
  const mask = `radial-gradient(ellipse 70% 70% at ${at}, #000 0%, transparent 75%)`;
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(10,10,10,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,10,0.045) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    />
  );
}
