import { getTranslations } from 'next-intl/server';

import { PageIntro } from '@/components/PageIntro';
import { readPageLocale, type LocalePageProps } from '@/i18n/page-locale';
import { projectCategories, projects } from '@/lib/projects';

export default async function ProjectsPage({ params }: LocalePageProps) {
  const locale = await readPageLocale(params);
  const t = await getTranslations({ locale });

  return (
    <PageIntro title={t('navigation.projects')}>
      <p className="placeholder">{t('projects.placeholder')}</p>
      <ul className="project-placeholders">
        {projectCategories.flatMap((category) =>
          projects[category].map((project) => (
            <li key={project.id}>{project.title[locale]}</li>
          )),
        )}
      </ul>
    </PageIntro>
  );
}
