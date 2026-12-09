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
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <article className="card-surface space-y-5 p-6 sm:p-10 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
        <h1 className="font-heading text-3xl font-extrabold text-slate-900 dark:text-white">
          Polityka prywatności
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Ostatnia aktualizacja: 1 stycznia 2027 r.
        </p>

        <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
          1. Informacje ogólne
        </h2>
        <p>
          Niniejsza Polityka prywatności opisuje zasady funkcjonowania serwisu{' '}
          <strong>{SITE_NAME}</strong> dostępnego pod adresem <strong>{SITE_DOMAIN}</strong>.
          Szanujemy prywatność użytkowników i przestrzegamy przepisów Rozporządzenia RODO (UE)
          2016/679.
        </p>

        <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
          2. Przetwarzanie danych w narzędziach i generatorach PDF
        </h2>
        <p>
          Serwis ma charakter w pełni statycznej aplikacji klienckiej. Wszystkie dane wpisywane do
          kalkulatorów, generatora faktur, kreatora CV, generatora wypowiedzeń oraz wzorów pism
          przetwarzane są wyłącznie lokalnie w pamięci przeglądarki użytkownika. Dane te nie są
          przesyłane na serwery administratora ani zapisywane w bazach danych.
        </p>

        <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
          3. Logi serwera i pamięć lokalna przeglądarki
        </h2>
        <p>
          Dostawca hostingu (np. Cloudflare Pages) może przetwarzać standardowe dane techniczne
          niezbędne do dostarczenia strony i zapewnienia bezpieczeństwa (np. adres IP, typ
          przeglądarki, czas żądania). Ponadto w pamięci <code>localStorage</code> przeglądarki
          zapisujemy wybrany motyw kolorystyczny (jasny/ciemny) oraz ustawienia zgody na pliki
          cookies.
        </p>

        <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
          4. Analityka i reklamy (tylko po zgodzie)
        </h2>
        <p>
          Ewentualne skrypty statystyczne (np. Google Analytics) lub reklamowe (np. Google AdSense)
          mogą zostać uruchomione wyłącznie wtedy, gdy są skonfigurowane w serwisie oraz
          użytkownik wyrazi na nie dobrowolną zgodę za pomocą banera cookies. Zgodę można w każdej
          chwili wycofać w stopce strony („Ustawienia cookies”).
        </p>

        <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
          5. Kontakt i prawa użytkownika
        </h2>
        <p>
          W sprawach związanych z prywatnością możesz skontaktować się pod adresem:{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-indigo-600 underline dark:text-indigo-400"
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
