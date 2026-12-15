"use client";

import { useState } from "react";
import { CATEGORIES, Category, PROJECTS, color } from "./data";
import ProjectArt from "./ProjectArt";

const LABELS: Record<Category | "All", string> = {
  All: "All",
  Web: "Web",
  "UI/UX": "UI/UX",
  Brand: "Brand",
  Apps: "Apps",
};

/** Filterable index of work. The filters double as the list of services. */
export default function WorkIndex() {
  const [filter, setFilter] = useState<Category | "All">("All");
  const shown = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const count = (c: Category | "All") =>
    c === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === c).length;

  return (
    <section id="work" aria-labelledby="work-title" className="px-4 sm:px-6 lg:px-10 mt-20 sm:mt-28 scroll-mt-6">
      <div className="site-ui flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-ink/10 pt-3">
        <h2 id="work-title" className="uppercase text-ink">Index <span className="text-ink/45">({PROJECTS.length})</span></h2>
        <div role="group" aria-label="Filter work" className="flex flex-wrap gap-1.5">
          {(["All", ...CATEGORIES] as const).map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={`rounded-full px-3 py-1 transition-colors ${
                filter === c ? "bg-ink text-surface" : "bg-ink/[0.05] text-ink hover:bg-ink/10"
              }`}
            >
              {LABELS[c]} <sup className="opacity-50">{count(c)}</sup>
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10">
        {shown.map((p) => (
          <li key={p.slug} id={`p-${p.slug}`} className="group scroll-mt-6">
            <div className="relative overflow-hidden rounded-[6px] aspect-[4/3]">
              <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                <ProjectArt project={p} />
              </div>
            </div>
            <div className="site-ui mt-3 grid grid-cols-[1fr_auto] gap-x-4">
              <span className="inline-flex items-center gap-2 text-ink">
                <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ backgroundColor: color(p).color }} />
                {p.name}
              </span>
              <span className="tabular-nums text-ink/45">{p.year}</span>
              <span className="text-ink/45">{p.line}</span>
              <span className="text-ink/45">{p.category}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
