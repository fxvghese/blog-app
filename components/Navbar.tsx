'use client';

import Link from 'next/link';
import { useState } from 'react';

const NAV_LINKS = [
  { label: 'Stories', href: '/' },
  { label: 'Series', href: '#' },
  { label: 'Insights', href: '#' },
  { label: 'Contact', href: '#' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800/70 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-semibold uppercase tracking-[0.35em] text-slate-100">
          Blog App
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-sm text-slate-400 transition hover:text-slate-100"
            >
              {label}
            </Link>
          ))}
        </div>

        <button className="hidden sm:inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-500/15">
          Subscribe
        </button>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-slate-200 md:hidden"
          aria-label="Toggle navigation"
        >
          <span className="text-xl">{open ? '×' : '☰'}</span>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-800/70 bg-slate-950/95 px-4 py-4">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="text-sm text-slate-300 transition hover:text-slate-100"
              >
                {label}
              </Link>
            ))}
            <button className="w-full rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-500/15">
              Subscribe
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
