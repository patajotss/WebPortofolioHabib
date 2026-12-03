import type { Locale } from '@/i18n/routing';

export const siteRoutes = {
  home: '/',
  about: '/about',
  projects: '/projects',
  resume: '/resume',
  contact: '/contact',
} as const;

export type SitePage = keyof typeof siteRoutes;
export const sitePages = Object.keys(siteRoutes) as SitePage[];

export function localizedPath(locale: Locale, page: SitePage) {
  const suffix = siteRoutes[page];
  return `/${locale}${suffix === '/' ? '' : suffix}`;
}
