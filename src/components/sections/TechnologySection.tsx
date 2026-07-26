import { technologyItems } from '@/data/siteContent';

export function TechnologySection() {
  return (
    <section id="technology" className="bg-charcoal px-6 py-24 text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="reveal mb-14 max-w-3xl">
          <p className="mb-4 font-mono text-sm uppercase tracking-[0.24em] text-signal">Technology</p>
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Layered protection with modern monitoring tools.
          </h2>
        </div>

        <div className="reveal grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {technologyItems.map((item) => (
            <div key={item} className="rounded-2xl border border-line/80 bg-ink/30 p-6">
              <p className="font-display text-lg font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
