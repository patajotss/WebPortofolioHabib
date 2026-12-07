import { getTranslations } from 'next-intl/server';

import { ScrollSection } from '@/components/MotionPrimitives';
import { RoleLens } from '@/components/RoleLens';
import { Link } from '@/i18n/navigation';
import { readPageLocale, type LocalePageProps } from '@/i18n/page-locale';
import { getRoleSummaries } from '@/lib/profile-content';
import { getProjectContent } from '@/lib/project-content';
import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata('home');

export default async function HomePage({ params }: LocalePageProps) {
  const locale = await readPageLocale(params);
  const [t, roles, projects] = await Promise.all([
    getTranslations({ locale }),
    getRoleSummaries(locale),
    getProjectContent(locale),
  ]);
  return (
    <>
      <section className="hero-band" aria-labelledby="hero-title">
        <div className="frame home-intro">
          <div>
            <h1 id="hero-title">{t('site.name')}</h1>
            <ul className="role-list">
              {roles.map(({ category, label }) => (
                <li key={category} lang="en">
                  {label}
                </li>
              ))}
            </ul>
            <p className="hero-subheadline">{t('home.education')}</p>
            <div className="actions">
              <Link href="/projects" className="action action-primary">
                {t('home.projects')}
                <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/contact" className="action action-secondary">
                {t('home.contact')}
              </Link>
            </div>
          </div>
          <RoleLens
            roles={roles}
            featured={projects.featured}
            labels={{
              picker: t('home.lensLegend'),
              skills: t('home.skills'),
              empty: t('home.emptyFeatured'),
              thumbnail: projects.labels.thumbnail,
            }}
          />
        </div>
      </section>
      <ScrollSection>
        <section
          className="frame featured-section"
          aria-labelledby="featured-title"
        >
          <div className="section-heading section-heading-split">
            <h2 id="featured-title">{t('home.featured')}</h2>
            <Link className="text-action" href="/projects">
              {t('home.allProjects')} <span aria-hidden="true">↗</span>
            </Link>
          </div>
          {projects.featured.length ? (
            <ul className="featured-grid">
              {projects.featured.map((project) => (
                <li key={project.id}>
                  <Link
                    className="featured-link"
                    href={{
                      pathname: '/projects',
                      query: { category: project.category },
                    }}
                  >
                    <span>{t(`filters.${project.category}`)}</span>
                    <strong>{project.title}</strong>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="placeholder">{t('home.emptyFeatured')}</p>
          )}
        </section>
      </ScrollSection>
      <ScrollSection>
        <section className="frame closing-cta" aria-labelledby="closing-title">
          <h2 id="closing-title">{t('home.closingTitle')}</h2>
          <Link href="/contact" className="action action-primary">
            {t('home.contact')}
          </Link>
        </section>
      </ScrollSection>
    </>
  );
}
