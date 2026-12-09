import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Clock, Wrench } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { BLOG_POSTS, getBlogPostBySlug } from '@/data/blog';
import { ADSENSE_SLOTS, SITE_NAME, SITE_URL } from '@/lib/config';
import { formatPolishDate } from '@/lib/dates';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getBlogPostBySlug(params.slug);
  if (!post) {
    return buildPageMetadata({
      title: 'Nie znaleziono artykułu',
      description: 'Wybrany artykuł nie istnieje.',
      path: `/blog/${params.slug}`,
    });
  }
  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.publishedAt,
  });
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) notFound();

  const breadcrumbs = [
    { name: 'Strona główna', path: '/' },
    { name: 'Poradnik', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ];

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    inLanguage: 'pl-PL',
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={articleSchema} />

      <Breadcrumbs items={breadcrumbs} />

      <article className="card-surface p-6 sm:p-10">
        <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="rounded-full bg-indigo-50 px-3 py-1 font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
              {post.category}
            </span>
            <time dateTime={post.publishedAt}>{formatPolishDate(post.publishedAt)}</time>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {post.readTimeMinutes} min czytania
            </span>
          </div>

          <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {post.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {post.excerpt}
          </p>
        </header>

        {/* Powiązane narzędzie CTA */}
        <div className="my-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/30">
          <div className="flex items-center gap-3">
            <Wrench className="h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
              Chcesz od razu policzyć to na swoich danych?
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href={`/${post.relatedToolSlug}`} className="btn-primary">
              {post.relatedToolLabel}
            </Link>
            {post.secondaryLink && (
              <Link href={post.secondaryLink.href} className="btn-secondary">
                {post.secondaryLink.label}
              </Link>
            )}
          </div>
        </div>

        <div className="space-y-8 pt-2">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-heading text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                {section.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-3 list-disc space-y-1.5 pl-6 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                  {section.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-6 text-white">
          <h2 className="font-heading text-xl font-bold">Wypróbuj darmowe narzędzie online</h2>
          <p className="mt-1.5 text-sm text-indigo-100">
            Zaoszczędź czas i skorzystaj z naszego bezpłatnego kalkulatora lub generatora dokumentów
            bezpośrednio w przeglądarce.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href={`/${post.relatedToolSlug}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-indigo-700 shadow-sm transition hover:bg-indigo-50"
            >
              {post.relatedToolLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
            {post.secondaryLink && (
              <Link
                href={post.secondaryLink.href}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                {post.secondaryLink.label}
              </Link>
            )}
          </div>
        </div>
      </article>

      <div className="my-8">
        <AdSlot slotId={ADSENSE_SLOTS.blogBottom} label="Miejsce na reklamę (pod artykułem)" />
      </div>

      <section className="mt-10">
        <h2 className="mb-4 font-heading text-xl font-bold text-slate-900 dark:text-white">
          Przeczytaj również
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {otherPosts.map((item) => (
            <Link
              key={item.slug}
              href={`/blog/${item.slug}`}
              className="group card-surface flex flex-col justify-between p-5 transition hover:-translate-y-0.5 hover:border-indigo-300 dark:hover:border-indigo-700"
            >
              <div>
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  {item.category}
                </span>
                <h3 className="mt-1.5 font-heading text-base font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                  {item.title}
                </h3>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                Czytaj dalej
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
