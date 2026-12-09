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
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-10">
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Wzory pism i dokumentów po polsku
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          Wybierz potrzebny wzór, wypełnij pola bezpośrednio na stronie, a następnie skopiuj gotowy
          tekst albo pobierz estetyczny dokument PDF.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {DOCUMENT_TEMPLATES.map((tpl) => (
          <Link
            key={tpl.slug}
            href={`/wzory/${tpl.slug}`}
            className="group card-surface flex flex-col justify-between p-6 transition duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md dark:hover:border-indigo-700"
          >
            <div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-heading text-lg font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                {tpl.shortTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {tpl.description}
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
              Wypełnij wzór
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
