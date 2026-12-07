import { getTranslations } from 'next-intl/server';
import { Suspense } from 'react';

import { DashboardEmbed } from '@/components/DashboardEmbed';
import { ScrollSection } from '@/components/MotionPrimitives';
import { ProjectGrid, ProjectsExplorer } from '@/components/ProjectsExplorer';
import { readPageLocale, type LocalePageProps } from '@/i18n/page-locale';
import { getProjectContent } from '@/lib/project-content';
import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata('projects');

export default async function ProjectsPage({ params }: LocalePageProps) {
  const locale = await readPageLocale(params);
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
    <div className="frame interior-stack">
      <section aria-labelledby="projects-title" className="section-stack">
        <div className="page-heading">
          <h1 id="projects-title">{t('navigation.projects')}</h1>
          <p className="placeholder">{t('projects.confirm')}</p>
        </div>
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
      </section>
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
    </div>
  );
}
