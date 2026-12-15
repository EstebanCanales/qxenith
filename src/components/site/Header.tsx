"use client";

import { PROJECTS, SOCIALS, STUDIO, color } from "./data";
import { useClock } from "./useClock";
import CopyEmail from "./CopyEmail";
import BarMenu from "./BarMenu";

/** Swiss info header: four short columns, then the colour bars as the menu. */
export default function Header() {
  const time = useClock(STUDIO.timeZone);
  const working = PROJECTS.slice(0, 2);

  return (
    <header className="site-ui px-4 sm:px-6 lg:px-10 pt-5 sm:pt-8">
      <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-4 gap-y-5">
        <div className="lg:col-span-3">
          <a href="#top" className="block font-semibold text-ink">{STUDIO.name}.</a>
          <p className="text-ink/45">{STUDIO.tagline}</p>
          <p className="text-ink/45">→ {STUDIO.city}</p>
        </div>

        <p className="lg:col-span-4 text-ink max-w-[34ch]">{STUDIO.bio}</p>

        <div className="lg:col-span-3 flex gap-3">
          <span className="text-ink/45 shrink-0">Working on</span>
          <ul>
            {working.map((p) => (
              <li key={p.slug}>
                <a href={`#p-${p.slug}`} className="inline-flex items-center gap-1.5 hover:underline underline-offset-2">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ backgroundColor: color(p).color }} />
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2 flex flex-col items-start lg:items-end gap-2">
          <nav aria-label="Social" className="flex gap-1.5 text-ink">
            {SOCIALS.map((s, i) => (
              <a key={s.label} href={s.href} aria-label={s.name} className="hover:text-ink/50">
                {s.label}
                {i < SOCIALS.length - 1 && <span aria-hidden="true" className="text-ink/25"> |</span>}
              </a>
            ))}
          </nav>
          <span className="tabular-nums text-ink/45">
            San José <span className="text-ink">{time}</span>
          </span>
        </div>
      </div>

      <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <BarMenu />
        <CopyEmail className="self-start sm:self-auto" />
      </div>
    </header>
  );
}
