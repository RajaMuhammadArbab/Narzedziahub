import type { Metadata } from 'next';
import { Mail } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { CONTACT_EMAIL, SITE_NAME } from '@/lib/config';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Kontakt',
  description: `Skontaktuj się z zespołem ${SITE_NAME} w sprawie propozycji nowych narzędzi, zgłoszeń błędów lub współpracy.`,
  path: '/kontakt',
});

export default function ContactPage() {
  const breadcrumbs = [
    { name: 'Strona główna', path: '/' },
    { name: 'Kontakt', path: '/kontakt' },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <article className="card-surface space-y-6 p-6 sm:p-10">
        <h1 className="font-heading text-3xl font-extrabold text-slate-900 dark:text-white">
          Kontakt
        </h1>
        <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Masz pomysł na nowy kalkulator lub wzór dokumentu, zauważyłeś błąd albo chcesz zapytać o
          kwestie związane z działaniem serwisu {SITE_NAME}? Napisz do nas bezpośrednio wiadomość
          e-mail.
        </p>

        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-6 dark:border-indigo-900/60 dark:bg-indigo-950/30">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
            Adres e-mail
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-2 inline-flex items-center gap-2.5 font-heading text-xl font-bold text-slate-900 underline decoration-indigo-400 underline-offset-4 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
          >
            <Mail className="h-5 w-5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            {CONTACT_EMAIL}
          </a>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Serwis działa jako w pełni statyczna aplikacja bez formularzy serwerowych — kliknięcie
            adresu otworzy Twój domyślny program pocztowy.
          </p>
        </div>
      </article>
    </div>
  );
}
