import { eagleValues } from '@/data/siteContent';

export function AboutSection() {
  return (
    <section id="about" className="bg-paper px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="reveal mb-16 max-w-3xl">
          <p className="mb-4 font-mono text-sm uppercase tracking-[0.24em] text-signal">About us</p>
          <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            Eagle Watch brings discipline, speed, and accountability to every site.
          </h2>
          <p className="mt-5 text-lg leading-8 text-steel">
            Our team supports commercial, industrial, residential, and public sector clients with a flexible mix of manned security, technology integration, and incident response.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="reveal rounded-3xl border border-line/80 bg-white p-8 shadow-soft">
            <h3 className="font-mono text-sm uppercase tracking-[0.24em] text-signal">Our mission</h3>
            <p className="mt-4 text-lg leading-8 text-steel">
              To provide dependable protection that strengthens safety, builds confidence, and supports operational continuity.
            </p>
          </div>
          <div className="reveal grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {eagleValues.map((value) => (
              <article key={value.title} className="rounded-2xl border border-line/70 bg-white p-6 shadow-sm">
                <p className="font-display text-3xl font-semibold text-signal">{value.letter}</p>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{value.title}</h3>
                <p className="mt-2 text-sm leading-7 text-steel">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
