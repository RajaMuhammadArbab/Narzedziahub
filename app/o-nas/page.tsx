import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { SITE_DOMAIN, SITE_NAME } from '@/lib/config';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'O nas',
  description: `Poznaj ${SITE_NAME} (${SITE_DOMAIN}) – darmowy polski portal z narzędziami online, kalkulatorami i wzorami pism działającymi w całości w przeglądarce.`,
  path: '/o-nas',
});

export default function AboutPage() {
  const breadcrumbs = [
    { name: 'Strona główna', path: '/' },
    { name: 'O nas', path: '/o-nas' },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <article className="card-surface space-y-6 p-6 sm:p-10">
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          O serwisie {SITE_NAME}
        </h1>
        <p className="text-base leading-relaxed text-muted">
          <strong className="text-ink">{SITE_NAME}</strong> ({SITE_DOMAIN}) powstał z myślą o
          użytkownikach z Polski, którzy potrzebują prostych, szybkich i godnych zaufania narzędzi
          internetowych do codziennych spraw zawodowych, firmowych oraz prywatnych — bez zakładania
          konta, wyskakujących okienek płatności i skomplikowanych formularzy.
        </p>
        <h2 className="font-heading text-xl font-bold text-ink">
          Prywatność i szybkość na pierwszym miejscu
        </h2>
        <p className="text-base leading-relaxed text-muted">
          Wszystkie kalkulatory, generatory plików PDF (w tym faktur, CV i wypowiedzeń) oraz wzory
          dokumentów działają lokalnie w Twojej przeglądarce. Wpisywane przez Ciebie dane — takie
          jak numery NIP, kwoty wynagrodzeń czy dane osobowe — nie są wysyłane na żaden serwer ani
          zapisywane w bazie danych.
        </p>
        <h2 className="font-heading text-xl font-bold text-ink">
          Dopasowanie do polskich realiów
        </h2>
        <p className="text-base leading-relaxed text-muted">
          Nasze algorytmy uwzględniają polskie przepisy Kodeksu pracy (wymiar urlopu 20/26 dni,
          okresy wypowiedzenia), obowiązujące stawki podatku VAT oraz polski kalendarz dni wolnych
          od pracy na 2027 rok (łącznie z wolną Wigilią 24 grudnia i informacją o świętach
          wypadających w sobotę).
        </p>
        <div className="pt-2">
          <Link href="/" className="btn-primary">
            Przejdź do katalogu narzędzi
          </Link>
        </div>
      </article>
    </div>
  );
}
