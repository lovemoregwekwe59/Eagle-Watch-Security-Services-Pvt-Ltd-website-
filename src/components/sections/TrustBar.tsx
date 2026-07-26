import { trustItems } from '@/data/siteContent';

export function TrustBar() {
  return (
    <section aria-label="Key trust indicators" className="border-b border-line/70 bg-charcoal px-6 py-8 text-white lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
        {trustItems.map((item) => (
          <div key={item.title} className="rounded-2xl border border-line/80 bg-ink/30 p-5">
            <p className="font-display text-base font-semibold">{item.title}</p>
            <p className="mt-2 text-sm text-steel-light">{item.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
