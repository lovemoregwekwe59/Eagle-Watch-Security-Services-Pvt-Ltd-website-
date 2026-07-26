import Image from 'next/image';
import { fieldLogItems } from '@/data/siteContent';

const placeholder = '/og-image.svg';

export function FieldLogSection() {
  return (
    <section id="fieldlog" className="bg-navy px-6 py-24 text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="reveal mb-14 max-w-3xl">
          <p className="mb-4 font-mono text-sm uppercase tracking-[0.24em] text-signal">Field log</p>
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Recent field activity and live project visibility.
          </h2>
        </div>

        <div className="reveal grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {fieldLogItems.map((item) => (
            <article key={item.title} className="overflow-hidden rounded-3xl border border-line/80 bg-charcoal/70">
              <div className="relative h-48 w-full bg-paper-dim">
                <Image src={placeholder} alt={item.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 25vw" />
              </div>
              <div className="p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-signal">{item.status}</p>
                <h3 className="mt-3 font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-steel-light">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
