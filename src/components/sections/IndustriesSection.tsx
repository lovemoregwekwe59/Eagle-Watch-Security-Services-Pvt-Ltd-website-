import { industries } from '@/data/siteContent';

export function IndustriesSection() {
  return (
    <section id="industries" className="bg-paper px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="reveal mb-14 max-w-3xl">
          <p className="mb-4 font-mono text-sm uppercase tracking-[0.24em] text-signal">Industries</p>
          <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            Security support for complex environments and high-footfall sites.
          </h2>
        </div>

        <div className="reveal grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {industries.map((industry) => (
            <div key={industry} className="rounded-2xl border border-line/70 bg-white p-6 shadow-sm">
              <p className="font-display text-lg font-semibold text-ink">{industry}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
