import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/data/blog';
import { DOCUMENT_TEMPLATES } from '@/data/templates';
import { TOOLS } from '@/data/tools';
import { SITE_URL } from '@/lib/config';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    '',
    '/wzory',
    '/blog',
    '/o-nas',
    '/kontakt',
    '/polityka-prywatnosci',
    '/regulamin',
    '/polityka-cookies',
  ];

  const entries: MetadataRoute.Sitemap = [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: now,
      changeFrequency: route === '' ? ('weekly' as const) : ('monthly' as const),
      priority: route === '' ? 1.0 : 0.6,
    })),
    ...TOOLS.map((tool) => ({
      url: `${SITE_URL}/${tool.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...DOCUMENT_TEMPLATES.map((tpl) => ({
      url: `${SITE_URL}/wzory/${tpl.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...BLOG_POSTS.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
  ];

  return entries;
}
