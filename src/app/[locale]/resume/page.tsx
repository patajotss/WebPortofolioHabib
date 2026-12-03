import { getTranslations } from 'next-intl/server';

import { ScrollSection } from '@/components/MotionPrimitives';
import { Timeline } from '@/components/Timeline';
import { readPageLocale, type LocalePageProps } from '@/i18n/page-locale';
import { getJourney } from '@/lib/profile-content';

export default async function ResumePage({ params }: LocalePageProps) {
  const locale = await readPageLocale(params);
  const [t, journey] = await Promise.all([
    getTranslations({ locale }),
    getJourney(locale),
  ]);
  const downloads = [
    { locale: 'id', title: t('resume.downloadId') },
    { locale: 'en', title: t('resume.downloadEn') },
  ];
  if (locale === 'en') downloads.reverse();

  return (
    <div className="frame interior-stack">
      <div className="page-heading">
        <h1>{t('navigation.resume')}</h1>
      </div>
      <section className="download-panel" aria-labelledby="download-heading">
        <h2 id="download-heading">{t('resume.downloads')}</h2>
        <p className="placeholder">{t('resume.placeholder')}</p>
        <ul className="actions">
          {downloads.map((item) => (
            <li key={item.locale}>
              <a
                download
                href={`/cv/cv-habib-${item.locale}-placeholder.pdf`}
                hrefLang={item.locale}
                className={`action ${item.locale === locale ? 'action-primary' : 'action-secondary'}`}
              >
                {item.title}
              </a>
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
