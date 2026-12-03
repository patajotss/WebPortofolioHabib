import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { routing, type Locale } from '@/i18n/routing';

import { localizedPath, type SitePage } from './site-routes';
import { httpsUrl } from './urls';

export function getSeoSite() {
  const configured = httpsUrl(process.env.SITE_URL?.trim());
  const canonicalOrigin = configured?.origin;
  const base =
    canonicalOrigin ??
    (process.env.NODE_ENV === 'development'
      ? 'http://localhost:3000'
      : undefined);
  const indexable =
    Boolean(canonicalOrigin) &&
    (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');
  return { base, canonicalOrigin, indexable };
}

export function alternateUrls(base: string, page: SitePage) {
  return {
    id: new URL(localizedPath('id', page), base).href,
    en: new URL(localizedPath('en', page), base).href,
    'x-default': new URL(localizedPath(routing.defaultLocale, page), base).href,
  };
}

const openGraphLocales: Record<Locale, string> = { id: 'id_ID', en: 'en_US' };

export function pageMetadata(page: SitePage) {
  return async ({
    params,
  }: {
    params: Promise<{ locale: string }>;
  }): Promise<Metadata> => {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) notFound();
    const t = await getTranslations({ locale });
    const name = t('site.name');
    const title =
      page === 'home'
        ? t('seo.home.title')
        : `${t(`seo.${page}.title`)} | ${name}`;
    const description = t(`seo.${page}.description`);
    const { base, indexable } = getSeoSite();
    const canonical = base
      ? new URL(localizedPath(locale, page), base).href
      : undefined;
    const images = base
      ? [
          {
            url: new URL('/og/portfolio.png', base).href,
            alt: t('seo.imageAlt'),
            width: 1200,
            height: 630,
          },
        ]
      : undefined;

    return {
      title,
      description,
      alternates: base
        ? { canonical, languages: alternateUrls(base, page) }
        : undefined,
      robots: { index: indexable, follow: indexable },
      openGraph: {
        type: 'website',
        siteName: name,
        locale: openGraphLocales[locale],
        alternateLocale: routing.locales
          .filter((item) => item !== locale)
          .map((item) => openGraphLocales[item]),
        url: canonical,
        title,
        description,
        images,
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: images?.map(({ url, alt }) => ({ url, alt })),
      },
    };
  };
}
