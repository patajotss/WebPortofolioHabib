import { getTranslations } from 'next-intl/server';

import { site } from '@content/site';

import { Timeline } from '@/components/Timeline';
import { TrackedLink } from '@/components/TrackedLink';
import type { Locale } from '@/i18n/routing';
import { getJourney } from '@/lib/profile-content';
export async function ExperienceSection({ locale }: { locale: Locale }) {
  const [t, journey] = await Promise.all([
    getTranslations({ locale }),
    getJourney(locale),
  ]);
  const downloads = [
    {
      locale: 'en',
      title: t('resume.downloadEn'),
      file: site.cv.en,
    },
    {
      locale: 'id',
      title: t('resume.downloadId'),
      file: site.cv.id,
    },
  ] as const;
  const orderedDownloads =
    locale === 'en' ? downloads : [downloads[1], downloads[0]];

  return (
    <section
      id="experience"
      className="portfolio-section section-stack"
      aria-labelledby="experience-title"
    >
      <h2 id="experience-title" className="portfolio-heading">
        {t('navigation.experience')}
      </h2>
      <Timeline {...journey} />
      <section className="download-panel" aria-labelledby="download-heading">
        <h3 id="download-heading">{t('resume.downloads')}</h3>
        <p className="placeholder">{t('resume.placeholder')}</p>
        <ul className="actions">
          {orderedDownloads.map((item) => (
            <li key={item.locale}>
              <TrackedLink
                download
                href={`/cv/${item.file}`}
                hrefLang={item.locale}
                event={{
                  name: 'cv_download',
                  properties: { language: item.locale },
                }}
                className={`action ${item.locale === locale ? 'action-primary' : 'action-secondary'}`}
              >
                {item.title}
              </TrackedLink>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
