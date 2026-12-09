import { getTranslations } from 'next-intl/server';

import { site } from '@content/site';

import { MediaBlock } from '@/components/MediaBlock';
import { ScrollSection } from '@/components/MotionPrimitives';
import { SkillGroups } from '@/components/SkillList';
import type { Locale } from '@/i18n/routing';
import { getRoleSummaries } from '@/lib/profile-content';
import { httpsUrl } from '@/lib/urls';

export async function AboutSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale });
  return (
    <section
      className="portfolio-section"
      id="about"
      aria-labelledby="about-title"
    >
      <h2 className="portfolio-heading" id="about-title">
        {t('navigation.about')}
      </h2>
      <div className="about-intro">
        <div className="about-copy">
          <p className="lead">{t('about.education')}</p>
          <p className="placeholder">{t('about.bio')}</p>
          <figure className="tagline" lang="en">
            <blockquote cite={site.quoteSource}>“{t('quote.text')}”</blockquote>
            <figcaption>
              {t('quote.author')} · <cite>{t('quote.work')}</cite>
            </figcaption>
          </figure>
        </div>
        <MediaBlock
          asset={
            site.portrait
              ? { src: site.portrait, alt: t('about.photoAlt') }
              : null
          }
          category="portrait"
          placeholder={t('about.photo')}
        />
      </div>
    </section>
  );
}

export async function SkillsSection({ locale }: { locale: Locale }) {
  const [t, roles] = await Promise.all([
    getTranslations({ locale }),
    getRoleSummaries(locale),
  ]);
  const verification = httpsUrl(site.certificationUrl);
  return (
    <section
      className="portfolio-section section-stack"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <h2 className="portfolio-heading" id="skills-heading">
        {t('navigation.skills')}
      </h2>
      <SkillGroups roles={roles} />
      <ScrollSection>
        <section aria-labelledby="certifications-heading">
          <div className="section-heading">
            <h3 id="certifications-heading">{t('about.certifications')}</h3>
          </div>
          <article className="credential-panel">
            <h4 lang="en">{t('about.credential')}</h4>
            <p>{t('about.issuer')}</p>
            {verification ? (
              <a className="action action-secondary" href={verification.href}>
                {t('about.verification')}
              </a>
            ) : (
              <>
                <a
                  className="action action-secondary"
                  href={site.certificationDetails}
                >
                  {t('about.credentialDetails')}
                </a>
                <p className="placeholder">{t('about.verificationTodo')}</p>
              </>
            )}
          </article>
        </section>
      </ScrollSection>
    </section>
  );
}
