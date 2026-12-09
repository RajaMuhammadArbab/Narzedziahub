import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { BLOG_POSTS } from '@/data/blog';
import { formatPolishDate } from '@/lib/dates';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Poradnik i blog – prawo pracy, podatki, kalendarz i dokumenty',
  description:
    'Praktyczne poradniki po polsku: wymiar urlopu wypoczynkowego, okres wypowiedzenia, długie weekendy 2027, wystawianie faktur i pisanie skutecznego CV.',
  path: '/blog',
});

export default function BlogIndexPage() {
  const breadcrumbs = [
    { name: 'Strona główna', path: '/' },
    { name: 'Poradnik', path: '/blog' },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-10">
        <h1 className="break-words font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Poradnik i artykuły praktyczne
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
          Zrozumiałe wyjaśnienia przepisów prawa pracy, podatków VAT, planowania urlopu w 2027 roku
          oraz wskazówki dotyczące dokumentów firmowych i rekrutacyjnych.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="group card-surface flex flex-col justify-between p-6 transition duration-200 hover:-translate-y-1 hover:border-accent-from/50 hover:shadow-lg sm:p-7"
          >
            <div>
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

              <h2 className="mt-4 font-heading text-xl font-bold text-ink transition duration-150 group-hover:text-accent-text">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Czytaj artykuł
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href={`/${post.relatedToolSlug}`}
                className="text-xs font-medium text-muted underline-offset-2 transition duration-150 hover:text-accent-text hover:underline"
              >
                {post.relatedToolLabel}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
