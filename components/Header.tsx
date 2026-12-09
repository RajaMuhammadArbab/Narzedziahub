'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, X } from 'lucide-react';
import { SITE_NAME } from '@/lib/config';
import { ThemeToggle } from './ThemeToggle';

const NAV_LINKS = [
  { href: '/', label: 'Narzędzia' },
  { href: '/wzory', label: 'Wzory pism' },
  { href: '/blog', label: 'Poradnik' },
  { href: '/dni-wolne-od-pracy-2027', label: 'Święta 2027' },
  { href: '/o-nas', label: 'O nas' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/80 backdrop-blur-xl transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          aria-label={`${SITE_NAME} – strona główna`}
          className="flex shrink-0 items-center transition duration-150 hover:opacity-85"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-light.png"
            alt={SITE_NAME}
            width={136}
            height={30}
            className="h-7 w-auto dark:hidden sm:h-8"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-dark.png"
            alt={SITE_NAME}
            width={136}
            height={30}
            className="hidden h-7 w-auto dark:block sm:h-8"
          />
        </Link>

        <nav aria-label="Nawigacja główna" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`rounded-xl px-3.5 py-2 text-sm font-medium transition duration-150 ${
                  active
                    ? 'bg-accent-soft font-semibold text-accent-text'
                    : 'text-muted hover:bg-surface-muted hover:text-ink'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Szybkie wyszukiwanie narzędzi (Ctrl+K)"
            className="inline-flex h-9 items-center gap-2 rounded-xl border border-line bg-surface-muted/70 px-3 text-xs font-medium text-muted transition duration-150 hover:border-accent-from/50 hover:bg-surface hover:text-ink focus:outline-none focus:ring-2 focus:ring-accent-from/35"
          >
            <Search className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
            <span className="hidden sm:inline">Szukaj...</span>
            <kbd className="hidden rounded-md border border-line bg-surface px-1.5 py-0.5 font-sans text-[10px] font-semibold text-muted md:inline-block">
              Ctrl K
            </kbd>
          </button>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Zamknij menu' : 'Otwórz menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-ink transition duration-150 hover:bg-surface-muted lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Nawigacja mobilna"
          className="border-t border-line bg-surface px-4 py-3 lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition duration-150 ${
                      active
                        ? 'bg-accent-soft font-semibold text-accent-text'
                        : 'text-muted hover:bg-surface-muted hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
