'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { heroStats } from '@/data/siteContent';

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden bg-ink px-6 py-24 text-white lg:px-8 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(62,123,250,0.22),_transparent_40%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="relative z-10"
        >
          <p className="mb-6 font-mono text-sm uppercase tracking-[0.24em] text-signal">Protecting people. Securing tomorrow.</p>
          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[0.95] sm:text-5xl lg:text-6xl">
            Trusted security solutions for <span className="text-signal">Harare and beyond</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-steel-light">
            Eagle Watch Security Services delivers licensed guarding, surveillance, access control, alarms, and investigations with a disciplined, professional approach.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="#contact" className="rounded-full bg-signal px-6 py-3 font-semibold text-white hover:bg-signal/90 focus:outline-none focus:ring-2 focus:ring-signal focus:ring-offset-2 focus:ring-offset-ink">
              Book a consultation
            </Link>
            <a href="https://wa.me/263772000000" target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-6 py-3 font-semibold text-white hover:border-signal hover:text-signal focus:outline-none focus:ring-2 focus:ring-signal focus:ring-offset-2 focus:ring-offset-ink">
              WhatsApp support
            </a>
          </div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.08 }}
          className="relative z-10 rounded-3xl border border-line/80 bg-charcoal/80 p-7 shadow-soft"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-steel-light">Operational readiness</p>
          <div className="mt-6 space-y-4">
            {heroStats.map((stat) => (
              <div key={stat.label} className="flex items-center justify-between border-t border-line/70 py-4 first:border-t-0">
                <span className="text-sm text-steel-light">{stat.label}</span>
                <span className="font-semibold text-white">{stat.value}</span>
              </div>
            ))}
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
