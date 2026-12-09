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
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={articleSchema} />

      <Breadcrumbs items={breadcrumbs} />

      <article className="card-surface p-6 sm:p-10">
        <header className="border-b border-line pb-6">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
            <span className="rounded-full bg-accent-soft px-3 py-1 font-semibold text-accent-text">
              {post.category}
            </span>
            <time dateTime={post.publishedAt}>{formatPolishDate(post.publishedAt)}</time>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {post.readTimeMinutes} min czytania
            </span>
          </div>

          <h1 className="mt-4 break-words font-heading text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            {post.excerpt}
          </p>
        </header>

        {/* Powiązane narzędzie CTA */}
        <div className="my-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface-muted/60 p-4">
          <div className="flex items-center gap-3">
            <Wrench className="h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
            <p className="text-sm font-medium text-ink">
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
              <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-base leading-relaxed text-muted">
                {section.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-3 list-disc space-y-1.5 pl-6 text-base leading-relaxed text-muted">
                  {section.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="result-banner mt-10">
          <h2 className="font-heading text-xl font-bold">Wypróbuj darmowe narzędzie online</h2>
          <p className="mt-1.5 text-sm opacity-90">
            Zaoszczędź czas i skorzystaj z naszego bezpłatnego kalkulatora lub generatora dokumentów
            bezpośrednio w przeglądarce.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href={`/${post.relatedToolSlug}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-teal-800 shadow-sm transition duration-150 hover:bg-teal-50"
            >
              {post.relatedToolLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
            {post.secondaryLink && (
              <Link
                href={post.secondaryLink.href}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/30 bg-white/15 px-4 py-2.5 text-sm font-semibold text-current transition duration-150 hover:bg-white/25"
              >
                {post.secondaryLink.label}
              </Link>
            )}
          </div>
        </div>
      </article>

      <AdSlot slotId={ADSENSE_SLOTS.blogBottom} className="mt-8" />

      <section className="mt-12 border-t border-line pt-10">
        <h2 className="mb-5 font-heading text-xl font-bold text-ink sm:text-2xl">
          Przeczytaj również
        </h2>
        <div className="grid gap-5 sm:grid-cols-3">
          {otherPosts.map((item) => (
            <Link
              key={item.slug}
              href={`/blog/${item.slug}`}
              className="group card-surface flex flex-col justify-between p-5 transition duration-200 hover:-translate-y-1 hover:border-accent-from/50 hover:shadow-md"
            >
              <div>
                <span className="text-xs font-semibold text-accent-text">
                  {item.category}
                </span>
                <h3 className="mt-1.5 font-heading text-base font-bold text-ink transition duration-150 group-hover:text-accent-text">
                  {item.title}
                </h3>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent-text">
                Czytaj dalej
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
