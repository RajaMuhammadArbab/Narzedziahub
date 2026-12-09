import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, FileText } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { DOCUMENT_TEMPLATES } from '@/data/templates';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Wzory pism i dokumentów po polsku do pobrania (PDF)',
  description:
    'Darmowe wzory pism po polsku z polami do uzupełnienia online: podanie o urlop, pełnomocnictwo, umowa najmu, umowa zlecenie, reklamacja, zgoda rodzica i inne.',
  path: '/wzory',
});

export default function TemplatesIndexPage() {
  const breadcrumbs = [
    { name: 'Strona główna', path: '/' },
    { name: 'Wzory pism', path: '/wzory' },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-10">
        <h1 className="break-words font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Wzory pism i dokumentów po polsku
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
          Wybierz potrzebny wzór, wypełnij pola bezpośrednio na stronie, a następnie skopiuj gotowy
          tekst albo pobierz estetyczny dokument PDF.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {DOCUMENT_TEMPLATES.map((tpl) => (
          <Link
            key={tpl.slug}
            href={`/wzory/${tpl.slug}`}
            className="group card-surface flex flex-col justify-between p-6 transition duration-200 hover:-translate-y-1 hover:border-accent-from/50 hover:shadow-lg"
          >
            <div>
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent-text">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-heading text-lg font-bold text-ink transition duration-150 group-hover:text-accent-text">
                {tpl.shortTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {tpl.description}
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text">
              Wypełnij wzór
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
