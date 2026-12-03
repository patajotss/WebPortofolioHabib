import catalog from '@content/projects.json';

import type { Locale } from '@/i18n/routing';

type LocalizedText = Record<Locale, string>;

export const projectCategories = ['data', 'uiux', 'web'] as const;
type ProjectCategory = (typeof projectCategories)[number];

interface Project {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  tags: string[];
  links: { href: string | null; label: LocalizedText }[];
  thumbnail: { src: string | null; alt: LocalizedText };
}

export const projects: Record<ProjectCategory, Project[]> = catalog;
