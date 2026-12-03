import { getTranslations } from 'next-intl/server';

import { site } from '@content/site';

import { Link } from '@/i18n/navigation';
import { readPageLocale, type LocalePageProps } from '@/i18n/page-locale';
import { projectCategories } from '@/lib/projects';

export default async function HomePage({ params }: LocalePageProps) {
  const locale = await readPageLocale(params);
  const t = await getTranslations({ locale });

  return (
    <section className="frame home-intro">
      <div>
        <h1>{site.name}</h1>
        <ul className="role-list">
          {projectCategories.map((category) => (
            <li key={category} lang="en">
              {t(`roles.${category}`)}
            </li>
          ))}
        </ul>
        <div className="actions">
          <Link href="/projects" className="action action-primary">
            {t('home.projects')}
          </Link>
          <Link href="/contact" className="action action-secondary">
            {t('home.contact')}
          </Link>
        </div>
      </div>
      <figure className="tagline" lang="en">
        <blockquote cite={site.tagline.source}>
          “{site.tagline.text}”
        </blockquote>
        <figcaption>
          {site.tagline.author} · <cite>{site.tagline.work}</cite>
        </figcaption>
      </figure>
    </section>
  );
}
