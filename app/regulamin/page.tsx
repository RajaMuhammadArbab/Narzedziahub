import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { CONTACT_EMAIL, SITE_DOMAIN, SITE_NAME } from '@/lib/config';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Regulamin korzystania z serwisu',
  description: `Regulamin świadczenia bezpłatnych usług elektronicznych w serwisie ${SITE_NAME} (${SITE_DOMAIN}).`,
  path: '/regulamin',
});

export default function TermsPage() {
  const breadcrumbs = [
    { name: 'Strona główna', path: '/' },
    { name: 'Regulamin', path: '/regulamin' },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <article className="card-surface space-y-5 p-6 text-sm leading-relaxed text-muted sm:p-10 sm:text-base">
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Regulamin serwisu
        </h1>
        <p className="text-xs text-muted">
          Ostatnia aktualizacja: 1 stycznia 2027 r.
        </p>

        <h2 className="font-heading text-xl font-bold text-ink">
          1. Postanowienia ogólne
        </h2>
        <p>
          Serwis <strong className="text-ink">{SITE_NAME}</strong> ({SITE_DOMAIN}) udostępnia
          użytkownikom bezpłatne narzędzia internetowe, kalkulatory, generatory dokumentów PDF oraz
          materiały informacyjne i wzory pism. Korzystanie z serwisu nie wymaga rejestracji ani
          ponoszenia opłat.
        </p>

        <h2 className="font-heading text-xl font-bold text-ink">
          2. Charakter informacyjny i brak porad prawnych
        </h2>
        <p>
          Wszelkie kalkulacje, artykuły na blogu oraz udostępniane wzory pism mają charakter
          wyłącznie informacyjny i pomocniczy. Nie stanowią one porady prawnej, podatkowej ani
          księgowej w rozumieniu obowiązujących przepisów prawa. Przed podpisaniem lub złożeniem
          ważnych dokumentów użytkownik powinien zweryfikować ich treść pod kątem swojej
          indywidualnej sytuacji.
        </p>

        <h2 className="font-heading text-xl font-bold text-ink">
          3. Odpowiedzialność i wymagania techniczne
        </h2>
        <p>
          Do prawidłowego działania serwisu niezbędna jest nowoczesna przeglądarka internetowa z
          włączoną obsługą JavaScript. Dokładamy starań, aby algorytmy obliczeniowe były aktualne i
          rzetelne, jednak użytkownik korzysta z wyników wyliczeń na własną odpowiedzialność.
        </p>

        <h2 className="font-heading text-xl font-bold text-ink">
          4. Kontakt i reklamacje
        </h2>
        <p>
          Uwagi dotyczące funkcjonowania serwisu można zgłaszać drogą elektroniczną na adres:{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-accent-text underline"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </article>
    </div>
  );
}
