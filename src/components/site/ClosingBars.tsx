"use client";

import { DiagonalBars, useBarThickness, COLORS } from "../color-bars";

/** The five brand bars, flowing flat across the page as a closing. */
export default function ClosingBars() {
  const t = useBarThickness();
  return (
    <div className="relative w-full overflow-hidden" style={{ height: t * COLORS.length }}>
      <DiagonalBars rotation={0} bottom="0" right="0" width="100%" height="100%" />
    </div>
  );
}
