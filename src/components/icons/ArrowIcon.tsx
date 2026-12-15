import type { CSSProperties } from "react";

/** Diagonal "go to" arrow used on links and buttons. Colour comes from currentColor. */
export default function ArrowIcon({
  className,
  style,
  width,
}: {
  className?: string;
  style?: CSSProperties;
  width?: number | string;
}) {
  return (
    <svg
      viewBox="0 0 14 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      width={width}
      className={className}
      style={style}
    >
      <path
        d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
        fill="currentColor"
      />
    </svg>
  );
}
