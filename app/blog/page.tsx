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
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-10">
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Poradnik i artykuły praktyczne
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          Zrozumiałe wyjaśnienia przepisów prawa pracy, podatków VAT, planowania urlopu w 2027 roku
          oraz wskazówki dotyczące dokumentów firmowych i rekrutacyjnych.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="group card-surface flex flex-col justify-between p-6 transition duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md dark:hover:border-indigo-700"
          >
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                  {post.category}
                </span>
                <time dateTime={post.publishedAt}>{formatPolishDate(post.publishedAt)}</time>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.readTimeMinutes} min czytania
                </span>
              </div>

              <h2 className="mt-3 font-heading text-xl font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Czytaj artykuł
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={`/${post.relatedToolSlug}`}
                className="text-xs font-medium text-slate-500 underline-offset-2 hover:text-indigo-600 hover:underline dark:text-slate-400"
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
