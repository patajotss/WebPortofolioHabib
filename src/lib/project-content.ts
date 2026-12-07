import { getTranslations } from 'next-intl/server';

import catalog from '@content/projects.json';

import type { Locale } from '@/i18n/routing';

import enMessages from '../../messages/en.json';
import idMessages from '../../messages/id.json';
import {
  projectCategories,
  type ProjectCardData,
  type ProjectCardLabels,
  type ProjectCategory,
} from './projects';
import { httpsUrl } from './urls';

type LinkKind = 'github' | 'live' | 'figma' | 'dashboard' | 'report';

const linkOrder: Record<ProjectCategory, LinkKind[]> = {
  data: ['dashboard', 'report', 'github', 'live', 'figma'],
  uiux: ['figma', 'live', 'report', 'github', 'dashboard'],
  web: ['live', 'github', 'figma', 'report', 'dashboard'],
};

interface EntryCopy {
  title: string;
  role?: string;
  summary?: string;
  thumbnailAlt?: string;
}

export interface DashboardSource {
  provider: string;
  embedUrl: string | null;
  publicUrl: string | null;
}

interface ProjectEntry {
  id: string;
  featured: boolean;
  tags: string[];
  links: Partial<Record<LinkKind, string | null>>;
  thumbnail: string | null;
  dashboard?: DashboardSource;
}

const projects: Record<ProjectCategory, ProjectEntry[]> = catalog;

const messages = { id: idMessages, en: enMessages } satisfies Record<
  Locale,
  typeof idMessages
>;

export async function getProjectContent(locale: Locale) {
  const t = await getTranslations({ locale });
  const entries: Record<string, EntryCopy> = messages[locale].projects.entry;
  const technologies: Record<string, string> = messages[locale].skills.items;

  const labels: ProjectCardLabels = {
    role: t('projects.role'),
    thumbnail: t('projects.thumbnail'),
    tags: t('projects.tags'),
    links: t('projects.links'),
  };

  const cards = projectCategories.flatMap((category) =>
    projects[category].map((project) => {
      if (!Object.hasOwn(entries, project.id))
        throw new Error(`Missing ${locale} project copy for ${project.id}`);
      const copy = entries[project.id];

      const card: ProjectCardData = {
        id: project.id,
        category,
        categoryLabel: t(`roles.${category}`),
        title: copy.title,
        role: copy.role ?? t('projects.projectRole'),
        summary: copy.summary ?? t('projects.summary'),
        tags: project.tags.flatMap((key) =>
          Object.hasOwn(technologies, key) ? [technologies[key]] : [],
        ),
        links: linkOrder[category].flatMap((kind) => {
          const url = httpsUrl(project.links[kind]);
          return url
            ? [{ href: url.href, label: t(`projects.linkLabel.${kind}`) }]
            : [];
        }),
        thumbnail:
          project.thumbnail && copy.thumbnailAlt
            ? { src: project.thumbnail, alt: copy.thumbnailAlt }
            : null,
      };

      return { card, featured: project.featured, dashboard: project.dashboard };
    }),
  );

  const featured = cards
    .filter((entry) => entry.featured)
    .map(({ card }) => card);
  const leads = projectCategories.flatMap((category) => {
    const matches = featured.filter((card) => card.category === category);
    const lead =
      matches.find((card) => card.thumbnail && card.links.length) ?? matches[0];
    return lead ? [lead] : [];
  });

  return {
    labels,
    cards: cards.map(({ card }) => card),
    featured: [
      ...leads,
      ...featured.filter((card) => !leads.includes(card)),
    ].slice(0, 4),
    dashboards: cards.flatMap(({ dashboard }) =>
      dashboard ? [dashboard] : [],
    ),
  };
}
