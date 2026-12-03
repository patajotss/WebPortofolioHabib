import { getTranslations } from 'next-intl/server';

import { ScrollSection } from '@/components/MotionPrimitives';
import { Timeline } from '@/components/Timeline';
import { TrackedLink } from '@/components/TrackedLink';
import { readPageLocale, type LocalePageProps } from '@/i18n/page-locale';
import { getJourney } from '@/lib/profile-content';
import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata('resume');

export default async function ResumePage({ params }: LocalePageProps) {
  const locale = await readPageLocale(params);
  const [t, journey] = await Promise.all([
    getTranslations({ locale }),
    getJourney(locale),
  ]);
  const downloads = [
    {
      locale: 'en',
      title: t('resume.downloadEn'),
      file: 'muhammad-habib-cv-en.pdf',
    },
    {
      locale: 'id',
      title: t('resume.downloadId'),
      file: 'cv-habib-id-placeholder.pdf',
    },
  ] as const;
  const orderedDownloads =
    locale === 'en' ? downloads : [downloads[1], downloads[0]];

  return (
    <div className="frame interior-stack">
      <div className="page-heading">
        <h1>{t('navigation.resume')}</h1>
      </div>
      <section className="download-panel" aria-labelledby="download-heading">
        <h2 id="download-heading">{t('resume.downloads')}</h2>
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
      <ScrollSection>
        <Timeline {...journey} />
      </ScrollSection>
    </div>
  );
}
