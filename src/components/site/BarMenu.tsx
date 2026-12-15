import { PROJECTS, color } from "./data";

/**
 * The brand's colour bars, used as navigation: one solid block per project,
 * then the studio links in ink and grey.
 */
export default function BarMenu() {
  return (
    <nav aria-label="Projects" className="w-full sm:max-w-[760px]">
      <ul className="flex flex-col sm:flex-row sm:flex-wrap">
        {PROJECTS.map((p) => {
          const c = color(p);
          return (
            <li key={p.slug} style={{ flexGrow: p.name.length + 4 }}>
              <a
                href={`#p-${p.slug}`}
                className="bar-link flex h-7 sm:h-6 items-center justify-end px-2 uppercase transition-[height,filter] duration-200 hover:brightness-95"
                style={{ backgroundColor: c.color, color: "var(--ink)" }}
              >
                {p.name}
              </a>
            </li>
          );
        })}
      </ul>
      <ul className="flex">
        <li>
          <a href="#studio" className="flex h-7 sm:h-6 items-center px-3 uppercase bg-ink text-surface hover:bg-ink/85">
            Studio
          </a>
        </li>
        <li>
          <a href="#contact" className="flex h-7 sm:h-6 items-center px-3 uppercase bg-ink/15 text-ink hover:bg-ink/25">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}
