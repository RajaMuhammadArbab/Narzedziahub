import type { Metadata } from 'next';
import { HomeCatalog } from '@/components/HomeCatalog';
import { JsonLd } from '@/components/JsonLd';
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from '@/lib/config';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: `${SITE_NAME} – ${SITE_TAGLINE}`,
  description: SITE_DESCRIPTION,
  path: '/',
});

export default function HomePage() {
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: 'pl-PL',
    description: SITE_DESCRIPTION,
  };

  return (
    <>
      <JsonLd data={websiteSchema} />
      <HomeCatalog />
    </>
  );
}
