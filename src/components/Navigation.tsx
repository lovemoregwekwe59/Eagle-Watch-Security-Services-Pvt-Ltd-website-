'use client';

import Link from 'next/link';
import { useState } from 'react';

const links = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#fieldlog', label: 'Field Log' },
  { href: '#technology', label: 'Technology' },
  { href: '#why', label: 'Why Us' },
  { href: '#contact', label: 'Contact' },
];

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-ink/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="#content" className="flex items-center gap-3" aria-label="Eagle Watch Security home">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-signal/30 bg-signal/10 text-sm font-semibold text-signal">
            EW
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-white">Eagle Watch Security</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-light">Licensed Security Services</p>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-steel-light hover:text-white">
              {link.label}
            </Link>
          ))}
          <a
            href="#contact"
            className="rounded-full border border-signal/30 bg-signal px-4 py-2 text-sm font-semibold text-white hover:bg-signal/90"
          >
            Request Quote
          </a>
        </nav>

        <button
          type="button"
          className="rounded-full border border-white/15 p-2 text-white md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      {menuOpen ? (
        <div id="mobile-nav" className="border-t border-line/60 bg-ink px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-base font-medium text-white" onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
