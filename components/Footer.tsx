'use client';

import Link from 'next/link';
import { SITE_NAME } from '@/lib/config';

export function Footer() {
  const openCookieSettings = () => {
    window.dispatchEvent(new CustomEvent('open-cookie-settings'));
  };

  return (
    <footer className="mt-20 border-t border-line bg-surface transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" aria-label={SITE_NAME} className="inline-block transition duration-150 hover:opacity-85">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-light.png"
                alt={SITE_NAME}
                width={136}
                height={30}
                className="h-7 w-auto dark:hidden"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-dark.png"
                alt={SITE_NAME}
                width={136}
                height={30}
                className="hidden h-7 w-auto dark:block"
              />
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Darmowe polskie narzędzia online, kalkulatory i wzory dokumentów. Wszystko działa
              bezpośrednio w Twojej przeglądarce — szybko, prywatnie i bez rejestracji.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-ink">
              Popularne narzędzia
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-sm text-muted">
              <li>
                <Link href="/generator-faktur" className="transition duration-150 hover:text-accent-text">
                  Generator faktur PDF
                </Link>
              </li>
              <li>
                <Link href="/kreator-cv" className="transition duration-150 hover:text-accent-text">
                  Kreator CV online
                </Link>
              </li>
              <li>
                <Link href="/wypowiedzenie-umowy" className="transition duration-150 hover:text-accent-text">
                  Wypowiedzenie umowy
                </Link>
              </li>
              <li>
                <Link
                  href="/kalkulator-urlopu-wypoczynkowego"
                  className="transition duration-150 hover:text-accent-text"
                >
                  Kalkulator urlopu
                </Link>
              </li>
              <li>
                <Link
                  href="/kalkulator-okresu-wypowiedzenia"
                  className="transition duration-150 hover:text-accent-text"
                >
                  Okres wypowiedzenia
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-ink">
              Kalendarz i wzory
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-sm text-muted">
              <li>
                <Link
                  href="/dni-wolne-od-pracy-2027"
                  className="transition duration-150 hover:text-accent-text"
                >
                  Dni wolne od pracy 2027
                </Link>
              </li>
              <li>
                <Link
                  href="/dlugie-weekendy-2027"
                  className="transition duration-150 hover:text-accent-text"
                >
                  Długie weekendy 2027
                </Link>
              </li>
              <li>
                <Link
                  href="/kalkulator-dni-roboczych"
                  className="transition duration-150 hover:text-accent-text"
                >
                  Kalkulator dni roboczych
                </Link>
              </li>
              <li>
                <Link href="/wzory" className="transition duration-150 hover:text-accent-text">
                  Wszystkie wzory pism
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition duration-150 hover:text-accent-text">
                  Poradnik i artykuły
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-ink">
              Informacje i prawo
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-sm text-muted">
              <li>
                <Link href="/o-nas" className="transition duration-150 hover:text-accent-text">
                  O nas
                </Link>
              </li>
              <li>
                <Link href="/kontakt" className="transition duration-150 hover:text-accent-text">
                  Kontakt
                </Link>
              </li>
              <li>
                <Link
                  href="/polityka-prywatnosci"
                  className="transition duration-150 hover:text-accent-text"
                >
                  Polityka prywatności
                </Link>
              </li>
              <li>
                <Link href="/regulamin" className="transition duration-150 hover:text-accent-text">
                  Regulamin
                </Link>
              </li>
              <li>
                <Link href="/polityka-cookies" className="transition duration-150 hover:text-accent-text">
                  Polityka cookies
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openCookieSettings}
                  className="text-left transition duration-150 hover:text-accent-text"
                >
                  Ustawienia cookies
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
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
