import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { CONTACT_EMAIL, SITE_DOMAIN, SITE_NAME } from '@/lib/config';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Polityka cookies',
  description: `Informacje o plikach cookies i pamięci localStorage używanych w serwisie ${SITE_NAME} (${SITE_DOMAIN}).`,
  path: '/polityka-cookies',
});

export default function CookiesPolicyPage() {
  const breadcrumbs = [
    { name: 'Strona główna', path: '/' },
    { name: 'Polityka cookies', path: '/polityka-cookies' },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <article className="card-surface space-y-5 p-6 sm:p-10 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
        <h1 className="font-heading text-3xl font-extrabold text-slate-900 dark:text-white">
          Polityka cookies
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Ostatnia aktualizacja: 1 stycznia 2027 r.
        </p>

        <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
          1. Czym są pliki cookies i localStorage?
        </h2>
        <p>
          Pliki cookies (tzw. ciasteczka) oraz pamięć lokalna przeglądarki (localStorage) to
          niewielkie informacje tekstowe zapisywane na urządzeniu użytkownika podczas odwiedzania
          serwisu <strong>{SITE_NAME}</strong> ({SITE_DOMAIN}).
        </p>

        <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
          2. Jakie kategorie stosujemy?
        </h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Niezbędne:</strong> przechowują wybór trybu jasnego/ciemnego (klucz{' '}
            <code>theme</code>) oraz zapisaną decyzję o zgodzie na cookies (klucz{' '}
            <code>cookie_consent_v1</code>). Nie służą do śledzenia.
          </li>
          <li>
            <strong>Analityczne (opcjonalne):</strong> uruchamiane wyłącznie po Twojej zgodzie, gdy
            administrator włączy statystyki odwiedzin (np. Google Analytics), aby analizować
            popularność poszczególnych narzędzi.
          </li>
          <li>
            <strong>Reklamowe (opcjonalne):</strong> uruchamiane wyłącznie po Twojej zgodzie, gdy
            w serwisie aktywowana jest sieć reklamowa (np. Google AdSense), pozwalająca utrzymać
            bezpłatny dostęp do wszystkich kalkulatorów.
          </li>
        </ul>

        <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
          3. Zarządzanie zgodą
        </h2>
        <p>
          W dowolnym momencie możesz zmienić lub wycofać swoją zgodę, klikając przycisk{' '}
          <strong>„Ustawienia cookies”</strong> w stopce strony albo czyszcząc pliki cookies i dane
          witryny w ustawieniach swojej przeglądarki internetowej. W razie pytań napisz na{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-indigo-600 underline dark:text-indigo-400"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </article>
    </div>
  );
}
