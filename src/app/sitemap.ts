import type { MetadataRoute } from 'next';

import { routing } from '@/i18n/routing';
import { alternateUrls, getSeoSite } from '@/lib/seo';
import { sitePages } from '@/lib/site-routes';

export default function sitemap(): MetadataRoute.Sitemap {
  const { base, canonicalOrigin, indexable } = getSeoSite();
  if (!base || (canonicalOrigin && !indexable)) return [];

  return sitePages.flatMap((page) => {
    const languages = alternateUrls(base, page);
    return routing.locales.map((locale) => ({
      url: languages[locale],
      alternates: { languages },
    }));
  });
}
