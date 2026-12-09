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
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-8">
        <span className="mb-3 inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-text">
          Wzór dokumentu
        </span>
        <h1 className="break-words font-heading text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {template.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
          {template.explanation}
        </p>
      </header>

      <section className="card-surface p-6 sm:p-8">
        <TemplateEditor template={template} />
      </section>

      <AdSlot slotId={ADSENSE_SLOTS.templateBottom} className="mt-8" />

      <section className="mt-12 border-t border-line pt-10">
        <h2 className="mb-5 font-heading text-xl font-bold text-ink sm:text-2xl">
          Inne przydatne wzory
        </h2>
        <div className="grid gap-5 sm:grid-cols-3">
          {otherTemplates.map((item) => (
            <Link
              key={item.slug}
              href={`/wzory/${item.slug}`}
              className="group card-surface flex flex-col justify-between p-5 transition duration-200 hover:-translate-y-1 hover:border-accent-from/50 hover:shadow-md"
            >
              <div>
                <h3 className="font-heading text-base font-bold text-ink transition duration-150 group-hover:text-accent-text">
                  {item.shortTitle}
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  {item.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent-text">
                Otwórz wzór
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
