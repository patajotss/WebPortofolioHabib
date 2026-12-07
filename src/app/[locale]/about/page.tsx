import { getTranslations } from 'next-intl/server';

import { site } from '@content/site';

import { MediaBlock } from '@/components/MediaBlock';
import { ScrollSection } from '@/components/MotionPrimitives';
import { SkillGroups } from '@/components/SkillList';
import { Timeline } from '@/components/Timeline';
import { readPageLocale, type LocalePageProps } from '@/i18n/page-locale';
import { getJourney, getRoleSummaries } from '@/lib/profile-content';
import { pageMetadata } from '@/lib/seo';
import { httpsUrl } from '@/lib/urls';

export const generateMetadata = pageMetadata('about');

export default async function AboutPage({ params }: LocalePageProps) {
  const locale = await readPageLocale(params);
  const [t, roles, journey] = await Promise.all([
    getTranslations({ locale }),
    getRoleSummaries(locale),
    getJourney(locale),
  ]);
  const verification = httpsUrl(site.certificationUrl);

  return (
    <div className="frame interior-stack">
      <section className="about-intro" aria-labelledby="about-title">
        <div className="page-heading">
          <h1 id="about-title">{t('navigation.about')}</h1>
          <p className="lead">{t('about.education')}</p>
          <p className="placeholder">{t('about.bio')}</p>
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
      </section>
      <ScrollSection>
        <figure className="tagline" lang="en">
          <blockquote cite={site.quoteSource}>“{t('quote.text')}”</blockquote>
          <figcaption>
            {t('quote.author')} · <cite>{t('quote.work')}</cite>
          </figcaption>
        </figure>
      </ScrollSection>
      <ScrollSection>
        <section aria-labelledby="skills-heading">
          <div className="section-heading">
            <h2 id="skills-heading">{t('skills.title')}</h2>
          </div>
          <SkillGroups roles={roles} />
        </section>
      </ScrollSection>
      <ScrollSection>
        <Timeline {...journey} />
      </ScrollSection>
      <ScrollSection>
        <section aria-labelledby="certifications-heading">
          <div className="section-heading">
            <h2 id="certifications-heading">{t('about.certifications')}</h2>
          </div>
          <article className="credential-panel">
            <h3 lang="en">{t('about.credential')}</h3>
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
    </div>
  );
}
