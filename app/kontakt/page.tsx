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
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <article className="card-surface space-y-6 p-6 sm:p-10">
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Kontakt
        </h1>
        <p className="text-base leading-relaxed text-muted">
          Masz pomysł na nowy kalkulator lub wzór dokumentu, zauważyłeś błąd albo chcesz zapytać o
          kwestie związane z działaniem serwisu {SITE_NAME}? Napisz do nas bezpośrednio wiadomość
          e-mail.
        </p>

        <div className="rounded-2xl border border-line bg-surface-muted/60 p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">
            Adres e-mail
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-2 inline-flex items-center gap-2.5 font-heading text-xl font-bold text-ink underline decoration-accent-from underline-offset-4 transition duration-150 hover:text-accent-text"
          >
            <Mail className="h-5 w-5 text-accent-text" aria-hidden="true" />
            {CONTACT_EMAIL}
          </a>
          <p className="mt-2 text-sm text-muted">
            Serwis działa jako w pełni statyczna aplikacja bez formularzy serwerowych — kliknięcie
            adresu otworzy Twój domyślny program pocztowy.
          </p>
        </div>
      </article>
    </div>
  );
}
