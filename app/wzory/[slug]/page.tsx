import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { TemplateEditor } from '@/components/TemplateEditor';
import { DOCUMENT_TEMPLATES, getTemplateBySlug } from '@/data/templates';
import { ADSENSE_SLOTS } from '@/lib/config';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return DOCUMENT_TEMPLATES.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const tpl = getTemplateBySlug(params.slug);
  if (!tpl) {
    return buildPageMetadata({
      title: 'Nie znaleziono wzoru',
      description: 'Wybrany wzór dokumentu nie istnieje.',
      path: `/wzory/${params.slug}`,
    });
  }
  return buildPageMetadata({
    title: tpl.title,
    description: tpl.description,
    path: `/wzory/${tpl.slug}`,
  });
}

export default function TemplateDetailPage({ params }: { params: { slug: string } }) {
  const template = getTemplateBySlug(params.slug);
  if (!template) notFound();

  const breadcrumbs = [
    { name: 'Strona główna', path: '/' },
    { name: 'Wzory pism', path: '/wzory' },
    { name: template.shortTitle, path: `/wzory/${template.slug}` },
  ];

  const otherTemplates = DOCUMENT_TEMPLATES.filter((t) => t.slug !== template.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-8">
        <span className="mb-3 inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
          Wzór dokumentu
        </span>
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {template.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {template.explanation}
        </p>
      </header>

      <section className="card-surface p-5 sm:p-7">
        <TemplateEditor template={template} />
      </section>

      <div className="my-8">
        <AdSlot slotId={ADSENSE_SLOTS.templateBottom} label="Miejsce na reklamę (wzór pisma)" />
      </div>

      <section className="mt-10">
        <h2 className="mb-4 font-heading text-xl font-bold text-slate-900 dark:text-white">
          Inne przydatne wzory
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {otherTemplates.map((item) => (
            <Link
              key={item.slug}
              href={`/wzory/${item.slug}`}
              className="group card-surface flex flex-col justify-between p-5 transition hover:-translate-y-0.5 hover:border-indigo-300 dark:hover:border-indigo-700"
            >
              <div>
                <h3 className="font-heading text-base font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                  {item.shortTitle}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                Otwórz wzór
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
