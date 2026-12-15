"use client";

import { useState } from "react";
import { EMAIL } from "./data";

/** Email pill: click copies the address, with a mailto fallback. */
export default function CopyEmail({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy(e: React.MouseEvent) {
    if (!navigator.clipboard) return; // let the mailto link work
    e.preventDefault();
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <a
      href={`mailto:${EMAIL}`}
      onClick={copy}
      className={`group inline-flex items-center gap-2 rounded-full bg-ink/[0.05] px-3 py-1.5 transition-colors hover:bg-ink hover:text-surface ${className}`}
      aria-label={`Copy ${EMAIL}`}
    >
      <span>{copied ? "Copied" : EMAIL}</span>
      <span aria-hidden="true" className="text-ink/40 group-hover:text-surface/60">
        {copied ? "✓" : "⧉"}
      </span>
    </a>
  );
}
