import { getTranslations } from 'next-intl/server';

import { site } from '@content/site';

import { AboutSection, SkillsSection } from '@/components/AboutSection';
import { ContactSection } from '@/components/ContactSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { ProfileShowcase } from '@/components/ProfileShowcase';
import { ProjectsSection } from '@/components/ProjectsSection';
import { readPageLocale, type LocalePageProps } from '@/i18n/page-locale';
import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata;

export default async function HomePage({ params }: LocalePageProps) {
  const locale = await readPageLocale(params);
  const t = await getTranslations({ locale });
  const roles = [t('roles.data'), t('roles.uiux'), t('roles.web')];
  return (
    <div className="portfolio-content">
      <section id="introduction" aria-labelledby="hero-title">
        <h1 id="hero-title">{t('site.name')}</h1>
        <p className="hero-lead">{t('about.education')}</p>
        <ProfileShowcase
          name={t('site.name')}
          roles={roles}
          education={t('home.education')}
          portrait={
            site.portrait
              ? { src: site.portrait, alt: t('about.photoAlt') }
              : null
          }
          photoLabel={t('about.photo')}
          projectsLabel={t('navigation.projects')}
          contactLabel={t('navigation.contact')}
          locale={locale}
        />
      </section>
      <AboutSection locale={locale} />
      <ExperienceSection locale={locale} />
      <SkillsSection locale={locale} />
      <ProjectsSection locale={locale} />
      <ContactSection locale={locale} />
    </div>
  );
}
