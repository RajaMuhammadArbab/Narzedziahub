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
import { ToolSidebar } from './ToolSidebar';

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
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-indigo-50/70 via-transparent to-transparent dark:from-indigo-950/25" />

      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10">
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

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Boczny panel szybkiego przełączania */}
          <div className="lg:col-span-3">
            <ToolSidebar currentSlug={slug} />
          </div>

          {/* Główny obszar roboczy narzędzia */}
          <div className="min-w-0 lg:col-span-9">
            <header className="mb-6">
              <div className="flex flex-wrap items-center gap-2">
                {tool && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200/60 dark:bg-indigo-950/70 dark:text-indigo-300 dark:ring-indigo-800/60">
                    <ToolIcon name={tool.icon} className="h-3.5 w-3.5" />
                    {tool.category}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Działa lokalnie • 100% prywatnie
                </span>
              </div>

              <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                {h1}
              </h1>
              <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {intro}
              </p>
            </header>

            <section
              aria-label="Narzędzie"
              className="card-surface p-5 ring-1 ring-slate-900/5 sm:p-7 dark:ring-white/5"
            >
              {children}
            </section>

            <div className="my-8">
              <AdSlot slotId={ADSENSE_SLOTS.toolTop} label="Miejsce na reklamę (pod narzędziem)" />
            </div>

            <section aria-labelledby="jak-to-dziala" className="card-surface p-6 sm:p-8">
              <h2
                id="jak-to-dziala"
                className="flex items-center gap-2 font-heading text-xl font-bold text-slate-900 sm:text-2xl dark:text-white"
              >
                <Sparkles className="h-5 w-5 text-indigo-500" aria-hidden="true" />
                Jak to działa?
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {howItWorks.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>

            {faqs.length > 0 && (
              <section aria-labelledby="faq-heading" className="mt-8">
                <h2
                  id="faq-heading"
                  className="mb-4 font-heading text-xl font-bold text-slate-900 sm:text-2xl dark:text-white"
                >
                  Najczęstsze pytania (FAQ)
                </h2>
                <FaqAccordion items={faqs} />
              </section>
            )}

            <section aria-labelledby="powiazane-narzedzia" className="mt-10">
              <h2
                id="powiazane-narzedzia"
                className="mb-4 font-heading text-xl font-bold text-slate-900 sm:text-2xl dark:text-white"
              >
                Zobacz także inne narzędzia
              </h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/${item.slug}`}
                    className="group card-surface flex flex-col justify-between p-5 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:hover:border-indigo-700"
                  >
                    <div>
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 text-indigo-600 ring-1 ring-indigo-100 dark:from-indigo-950 dark:to-violet-950 dark:text-indigo-400 dark:ring-indigo-900">
                        <ToolIcon name={item.icon} className="h-5 w-5" />
                      </div>
                      <h3 className="font-heading text-base font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                        {item.shortTitle}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.description}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      Otwórz narzędzie
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            <div className="mt-8">
              <AdSlot slotId={ADSENSE_SLOTS.toolBottom} label="Miejsce na reklamę (stopka narzędzia)" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
