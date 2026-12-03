import type { MetadataRoute } from 'next';

import { getSeoSite } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  const { canonicalOrigin, indexable } = getSeoSite();
  return indexable && canonicalOrigin
    ? {
        rules: { userAgent: '*', allow: '/', disallow: '/api/' },
        sitemap: `${canonicalOrigin}/sitemap.xml`,
      }
    : { rules: { userAgent: '*', disallow: '/' } };
}
