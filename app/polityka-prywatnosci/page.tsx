import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { CONTACT_EMAIL, SITE_DOMAIN, SITE_NAME } from '@/lib/config';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Polityka prywatności (RODO)',
  description: `Zasady przetwarzania danych oraz ochrony prywatności w serwisie ${SITE_NAME} (${SITE_DOMAIN}).`,
  path: '/polityka-prywatnosci',
});

export default function PrivacyPolicyPage() {
  const breadcrumbs = [
    { name: 'Strona główna', path: '/' },
    { name: 'Polityka prywatności', path: '/polityka-prywatnosci' },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <article className="card-surface space-y-5 p-6 text-sm leading-relaxed text-muted sm:p-10 sm:text-base">
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Polityka prywatności
        </h1>
        <p className="text-xs text-muted">
          Ostatnia aktualizacja: 1 stycznia 2027 r.
        </p>

        <h2 className="font-heading text-xl font-bold text-ink">
          1. Informacje ogólne
        </h2>
        <p>
          Niniejsza Polityka prywatności opisuje zasady funkcjonowania serwisu{' '}
          <strong className="text-ink">{SITE_NAME}</strong> dostępnego pod adresem{' '}
          <strong className="text-ink">{SITE_DOMAIN}</strong>. Szanujemy prywatność użytkowników i
          przestrzegamy przepisów Rozporządzenia RODO (UE) 2016/679.
        </p>

        <h2 className="font-heading text-xl font-bold text-ink">
          2. Przetwarzanie danych w narzędziach i generatorach PDF
        </h2>
        <p>
          Serwis ma charakter w pełni statycznej aplikacji klienckiej. Wszystkie dane wpisywane do
          kalkulatorów, generatora faktur, kreatora CV, generatora wypowiedzeń oraz wzorów pism
          przetwarzane są wyłącznie lokalnie w pamięci przeglądarki użytkownika. Dane te nie są
          przesyłane na serwery administratora ani zapisywane w bazach danych.
        </p>

        <h2 className="font-heading text-xl font-bold text-ink">
          3. Logi serwera i pamięć lokalna przeglądarki
        </h2>
        <p>
          Dostawca hostingu (np. Cloudflare Pages) może przetwarzać standardowe dane techniczne
          niezbędne do dostarczenia strony i zapewnienia bezpieczeństwa (np. adres IP, typ
          przeglądarki, czas żądania). Ponadto w pamięci <code className="text-ink">localStorage</code>{' '}
          przeglądarki zapisujemy wybrany motyw kolorystyczny (jasny/ciemny) oraz ustawienia zgody
          na pliki cookies.
        </p>

        <h2 className="font-heading text-xl font-bold text-ink">
          4. Analityka i reklamy (tylko po zgodzie)
        </h2>
        <p>
          Ewentualne skrypty statystyczne (np. Google Analytics) lub reklamowe (np. Google AdSense)
          mogą zostać uruchomione wyłącznie wtedy, gdy są skonfigurowane w serwisie oraz
          użytkownik wyrazi na nie dobrowolną zgodę za pomocą banera cookies. Zgodę można w każdej
          chwili wycofać w stopce strony („Ustawienia cookies”).
        </p>

        <h2 className="font-heading text-xl font-bold text-ink">
          5. Kontakt i prawa użytkownika
        </h2>
        <p>
          W sprawach związanych z prywatnością możesz skontaktować się pod adresem:{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-accent-text underline"
          >
            {CONTACT_EMAIL}
          </a>
          . Przysługuje Ci prawo żądania dostępu do danych, ich sprostowania, usunięcia, ograniczenia
          przetwarzania oraz wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (PUODO).
        </p>
      </article>
    </div>
  );
}
