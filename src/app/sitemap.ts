import type { MetadataRoute } from 'next';

import { routing } from '@/i18n/routing';
import { alternateUrls, getSeoSite } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const { base, canonicalOrigin, indexable } = getSeoSite();
  if (!base || (canonicalOrigin && !indexable)) return [];

  const languages = alternateUrls(base);
  return routing.locales.map((locale) => ({
    url: languages[locale],
    alternates: { languages },
  }));
}
