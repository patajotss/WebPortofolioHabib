import { getTranslations } from 'next-intl/server';
import { Suspense } from 'react';

import { DashboardEmbed } from '@/components/DashboardEmbed';
import { ScrollSection } from '@/components/MotionPrimitives';
import { ProjectGrid, ProjectsExplorer } from '@/components/ProjectsExplorer';
import type { Locale } from '@/i18n/routing';
import { getProjectContent } from '@/lib/project-content';
export async function ProjectsSection({ locale }: { locale: Locale }) {
  const [t, projects] = await Promise.all([
    getTranslations({ locale }),
    getProjectContent(locale),
  ]);
  const options = [
    { value: 'all', label: t('filters.all') },
    { value: 'data', label: t('roles.data') },
    { value: 'uiux', label: t('filters.uiux') },
    { value: 'web', label: t('filters.web') },
  ] as const;
  const count = (category: 'all' | 'data' | 'uiux' | 'web') =>
    t('projects.results', {
      count:
        category === 'all'
          ? projects.cards.length
          : projects.cards.filter((project) => project.category === category)
              .length,
    });

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="portfolio-section section-stack"
    >
      <h2 id="projects-title" className="portfolio-heading">
        {t('navigation.projects')}
      </h2>
      <Suspense
        fallback={
          <ProjectGrid projects={projects.cards} labels={projects.labels} />
        }
      >
        <ProjectsExplorer
          projects={projects.cards}
          options={[...options]}
          labels={{
            filter: t('projects.filter'),
            empty: t('projects.empty'),
            cards: projects.labels,
          }}
          resultCounts={{
            all: count('all'),
            data: count('data'),
            uiux: count('uiux'),
            web: count('web'),
          }}
        />
      </Suspense>
      <ScrollSection>
        <DashboardEmbed
          sources={projects.dashboards}
          labels={{
            title: t('dashboard.title'),
            frameTitle: t('dashboard.frameTitle'),
            placeholder: t('dashboard.placeholder'),
            open: t('dashboard.open'),
            fallback: t('dashboard.fallback'),
          }}
        />
      </ScrollSection>
    </section>
  );
}
