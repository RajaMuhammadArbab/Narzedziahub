'use client';

import Link from 'next/link';
import { SITE_NAME } from '@/lib/config';

export function Footer() {
  const openCookieSettings = () => {
    window.dispatchEvent(new CustomEvent('open-cookie-settings'));
  };

  return (
    <footer className="mt-16 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" aria-label={SITE_NAME} className="inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-light.png"
                alt={SITE_NAME}
                width={145}
                height={32}
                className="h-7 w-auto dark:hidden"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-dark.png"
                alt={SITE_NAME}
                width={145}
                height={32}
                className="hidden h-7 w-auto dark:block"
              />
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Darmowe polskie narzędzia online, kalkulatory i wzory dokumentów. Wszystko działa
              bezpośrednio w Twojej przeglądarce — szybko, prywatnie i bez rejestracji.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Popularne narzędzia
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/generator-faktur" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Generator faktur PDF
                </Link>
              </li>
              <li>
                <Link href="/kreator-cv" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Kreator CV online
                </Link>
              </li>
              <li>
                <Link href="/wypowiedzenie-umowy" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Wypowiedzenie umowy
                </Link>
              </li>
              <li>
                <Link
                  href="/kalkulator-urlopu-wypoczynkowego"
                  className="hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  Kalkulator urlopu
                </Link>
              </li>
              <li>
                <Link
                  href="/kalkulator-okresu-wypowiedzenia"
                  className="hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  Okres wypowiedzenia
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Kalendarz i wzory
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link
                  href="/dni-wolne-od-pracy-2027"
                  className="hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  Dni wolne od pracy 2027
                </Link>
              </li>
              <li>
                <Link
                  href="/dlugie-weekendy-2027"
                  className="hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  Długie weekendy 2027
                </Link>
              </li>
              <li>
                <Link
                  href="/kalkulator-dni-roboczych"
                  className="hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  Kalkulator dni roboczych
                </Link>
              </li>
              <li>
                <Link href="/wzory" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Wszystkie wzory pism
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Poradnik i artykuły
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Informacje i prawo
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/o-nas" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  O nas
                </Link>
              </li>
              <li>
                <Link href="/kontakt" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Kontakt
                </Link>
              </li>
              <li>
                <Link
                  href="/polityka-prywatnosci"
                  className="hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  Polityka prywatności
                </Link>
              </li>
              <li>
                <Link href="/regulamin" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Regulamin
                </Link>
              </li>
              <li>
                <Link href="/polityka-cookies" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Polityka cookies
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openCookieSettings}
                  className="text-left hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  Ustawienia cookies
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. Wszelkie prawa zastrzeżone.
          </p>
          <p>
            Wszystkie obliczenia oraz dokumenty PDF generowane są lokalnie w Twojej przeglądarce.
          </p>
        </div>
      </div>
    </footer>
  );
}
