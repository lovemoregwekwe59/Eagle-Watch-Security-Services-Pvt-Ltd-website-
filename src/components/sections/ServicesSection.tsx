import { services } from '@/data/siteContent';

export function ServicesSection() {
  return (
    <section id="services" className="bg-paper-dim px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="reveal mb-14 max-w-3xl">
          <p className="mb-4 font-mono text-sm uppercase tracking-[0.24em] text-signal">Services</p>
          <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            Flexible security services built around your risk profile.
          </h2>
        </div>

        <div className="reveal grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="rounded-3xl border border-line/70 bg-white p-8 shadow-sm">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-steel-light">Service</p>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-steel">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
