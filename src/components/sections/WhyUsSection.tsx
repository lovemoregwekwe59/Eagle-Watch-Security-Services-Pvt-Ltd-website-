import { whyUsPoints, contactDetails } from '@/data/siteContent';

export function WhyUsSection() {
  return (
    <section id="why" className="bg-paper px-6 py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr]">
        <div className="reveal">
          <p className="mb-4 font-mono text-sm uppercase tracking-[0.24em] text-signal">Why us</p>
          <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            A security partner that stays visible, responsive, and accountable.
          </h2>
          <ul className="mt-8 space-y-4">
            {whyUsPoints.map((point) => (
              <li key={point} className="flex gap-3 rounded-2xl border border-line/70 bg-white p-4 shadow-sm">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-signal" />
                <span className="text-sm leading-7 text-steel">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal rounded-3xl border border-line/70 bg-white p-8 shadow-soft">
          <h3 className="font-display text-2xl font-semibold text-ink">Speak with our team</h3>
          <div className="mt-8 space-y-4">
            {contactDetails.map((detail) => (
              <div key={detail.label} className="border-t border-line/70 py-4 first:border-t-0 first:pt-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-steel-light">{detail.label}</p>
                <p className="mt-2 text-sm leading-7 text-ink">{detail.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
