import { getTranslations } from 'next-intl/server';

import { site } from '@content/site';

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
  const roleStatus = {
    data: t('home.roleStatus', { role: t('roles.data') }),
    uiux: t('home.roleStatus', { role: t('roles.uiux') }),
    web: t('home.roleStatus', { role: t('roles.web') }),
  };

  return (
    <>
      <section className="hero-band" aria-labelledby="hero-title">
        <div className="frame home-intro">
          <div>
            <h1 id="hero-title">{t('site.name')}</h1>
            <p className="hero-subheadline">{t('about.education')}</p>
            <ul className="role-list">
              {roles.map(({ category, label }) => (
                <li key={category} lang="en">
                  {label}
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
            <span className="hero-rings" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <blockquote cite={site.quoteSource}>“{t('quote.text')}”</blockquote>
            <figcaption>
              {t('quote.author')} · <cite>{t('quote.work')}</cite>
            </figcaption>
          </figure>
        </div>
      </section>
      <ScrollSection>
        <RoleLens
          roles={roles}
          featured={projects.featured}
          cards={projects.labels}
          labels={{
            title: t('home.lenses'),
            picker: t('home.lensLegend'),
            skills: t('home.skills'),
            featured: t('home.featured'),
            empty: t('home.emptyFeatured'),
            allProjects: t('home.allProjects'),
            roleStatus,
          }}
        />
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
