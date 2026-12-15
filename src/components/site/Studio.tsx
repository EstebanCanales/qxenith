import { PROCESS, SERVICES, STUDIO } from "./data";

/** Short studio section: one statement, what we do, how we work. */
export default function Studio() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="px-4 sm:px-6 lg:px-10 mt-24 sm:mt-36 scroll-mt-6">
      <div className="site-ui border-t border-ink/10 pt-3 flex justify-between">
        <h2 id="studio-title" className="uppercase text-ink">Studio</h2>
        <span className="text-ink/45 hidden sm:inline">{STUDIO.bioKr}</span>
      </div>

      <p className="mt-8 sm:mt-12 max-w-[22ch] text-[clamp(2rem,6vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-ink">
        A small studio for ideas worth existing.
      </p>

      <div className="site-ui mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-12 gap-x-4 gap-y-8">
        <div className="col-span-2 lg:col-span-4">
          <h3 className="text-ink/45 uppercase mb-2">Services</h3>
          <ul className="text-ink">
            {SERVICES.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
        {PROCESS.map((s) => (
          <div key={s.num} className="lg:col-span-2">
            <h3 className="text-ink/45 tabular-nums mb-2">{s.num}</h3>
            <p className="text-ink">{s.title}</p>
            <p className="text-ink/45">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
