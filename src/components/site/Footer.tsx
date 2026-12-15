"use client";

import { SOCIALS, STUDIO } from "./data";
import { useClock } from "./useClock";
import CopyEmail from "./CopyEmail";
import ClosingBars from "./ClosingBars";

export default function Footer() {
  const time = useClock(STUDIO.timeZone);
  return (
    <footer id="contact" className="mt-28 sm:mt-40 scroll-mt-6">
      <div className="px-4 sm:px-6 lg:px-10">
        <div className="site-ui border-t border-ink/10 pt-3">
          <h2 className="uppercase text-ink">Contact</h2>
        </div>
        <p className="mt-8 text-[clamp(3.5rem,15vw,13rem)] font-semibold leading-[0.85] tracking-[-0.06em] text-ink">
          Let&rsquo;s talk.
        </p>
        <div className="mt-6 sm:mt-8">
          <CopyEmail className="site-ui" />
        </div>

        <div className="site-ui mt-16 sm:mt-24 mb-4 grid grid-cols-2 lg:grid-cols-4 gap-4 text-ink/45">
          <span>© {new Date().getFullYear()} {STUDIO.name}</span>
          <span className="tabular-nums">{STUDIO.coords}</span>
          <span className="tabular-nums">
            San José <span className="text-ink">{time}</span>
          </span>
          <span className="lg:text-right">Updated {STUDIO.updated}</span>
          <nav aria-label="Social" className="col-span-2 lg:col-span-4 flex gap-4 text-ink">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} className="hover:text-ink/50">{s.name}</a>
            ))}
          </nav>
        </div>
      </div>
      <ClosingBars />
    </footer>
  );
}
