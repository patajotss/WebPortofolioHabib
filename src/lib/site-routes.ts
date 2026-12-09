import type { Locale } from '@/i18n/routing';

export const portfolioSections = [
  'introduction',
  'about',
  'experience',
  'skills',
  'projects',
  'contact',
] as const;

export type PortfolioSection = (typeof portfolioSections)[number];

export const previousPageSections = {
  about: 'about',
  resume: 'experience',
  projects: 'projects',
  contact: 'contact',
} as const satisfies Record<string, PortfolioSection>;

export function localizedPath(locale: Locale) {
  return `/${locale}`;
}
