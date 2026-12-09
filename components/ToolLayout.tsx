import Link from 'next/link';
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { getRelatedTools, getToolBySlug } from '@/data/tools';
import { ADSENSE_SLOTS } from '@/lib/config';
import { buildBreadcrumbSchema, buildFaqSchema, buildWebAppSchema } from '@/lib/seo';
import { AdSlot } from './AdSlot';
import { Breadcrumbs } from './Breadcrumbs';
import { FaqAccordion, type FaqItem } from './FaqAccordion';
import { JsonLd } from './JsonLd';
import { RecentToolsTracker } from './RecentToolsTracker';
import { ToolIcon } from './ToolIcon';

interface ToolLayoutProps {
  slug: string;
  h1: string;
  intro: string;
  howItWorks: string[];
  faqs: FaqItem[];
  children: React.ReactNode;
}

export function ToolLayout({
  slug,
  h1,
  intro,
  howItWorks,
  faqs,
  children,
}: ToolLayoutProps) {
  const tool = getToolBySlug(slug);
  const related = getRelatedTools(slug);
  const path = `/${slug}`;

  const breadcrumbs = [
    { name: 'Strona główna', path: '/' },
    { name: tool?.shortTitle || h1, path },
  ];

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 hero-mesh opacity-70" />

      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <RecentToolsTracker slug={slug} />
        <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
        <JsonLd
          data={buildWebAppSchema({
            name: h1,
            description: intro,
            path,
          })}
        />
        {faqs.length > 0 && <JsonLd data={buildFaqSchema(faqs)} />}

        <Breadcrumbs items={breadcrumbs} />

        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {tool && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-text">
                <ToolIcon name={tool.icon} className="h-3.5 w-3.5" />
                {tool.category}
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted">
              <ShieldCheck className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
              100% lokalnie w przeglądarce
            </span>
          </div>

          <h1 className="mt-4 break-words font-heading text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {h1}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
            {intro}
          </p>
        </header>

        <section aria-label="Narzędzie" className="card-surface p-6 sm:p-8">
          {children}
        </section>

        <AdSlot slotId={ADSENSE_SLOTS.toolTop} className="mt-8" />

        <section aria-labelledby="jak-to-dziala" className="mt-10 card-surface p-6 sm:p-8">
          <h2
            id="jak-to-dziala"
            className="flex items-center gap-2 font-heading text-xl font-bold text-ink sm:text-2xl"
          >
            <Sparkles className="h-5 w-5 text-accent-text" aria-hidden="true" />
            Jak to działa?
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
            {howItWorks.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>

        {faqs.length > 0 && (
          <section aria-labelledby="faq-heading" className="mt-10">
            <h2
              id="faq-heading"
              className="mb-4 font-heading text-xl font-bold text-ink sm:text-2xl"
            >
              Najczęstsze pytania (FAQ)
            </h2>
            <FaqAccordion items={faqs} />
          </section>
        )}

        <section aria-labelledby="powiazane-narzedzia" className="mt-12 border-t border-line pt-10">
          <h2
            id="powiazane-narzedzia"
            className="mb-5 font-heading text-xl font-bold text-ink sm:text-2xl"
          >
            Powiązane narzędzia
          </h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}`}
                className="group card-surface flex flex-col justify-between p-5 transition duration-200 hover:-translate-y-1 hover:border-accent-from/50 hover:shadow-md"
              >
                <div>
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-accent-soft text-accent-text">
                    <ToolIcon name={item.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-ink transition duration-150 group-hover:text-accent-text">
                    {item.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent-text">
                  Otwórz narzędzie
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <AdSlot slotId={ADSENSE_SLOTS.toolBottom} className="mt-8" />
      </div>
    </div>
  );
}
