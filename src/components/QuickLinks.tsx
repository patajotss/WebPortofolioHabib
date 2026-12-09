import { getTranslations } from 'next-intl/server';

import { site } from '@content/site';

import type { Locale } from '@/i18n/routing';

import { SiteIcon } from './SiteIcon';
import { TrackedLink } from './TrackedLink';

export async function QuickLinks({
  locale,
  source,
}: {
  locale: Locale;
  source: 'header' | 'hero';
}) {
  const t = await getTranslations({ locale });
  return (
    <div
      className="quick-links"
      aria-label={t('navigation.shortcuts')}
      role="group"
    >
      <TrackedLink
        className="quick-link"
        download
        href={`/cv/${site.cv[locale]}`}
        hrefLang={locale}
        event={{ name: 'cv_download', properties: { language: locale } }}
      >
        <SiteIcon name="cv" />
        {t('navigation.cv')}
      </TrackedLink>
      {site.socials.map(({ id, href }) => (
        <TrackedLink
          key={id}
          className="quick-link"
          href={href}
          aria-label={t(`social.${id}`)}
          event={{ name: `${id}_click`, properties: { source } }}
        >
          {id === 'github' ? (
            <SiteIcon name="code" />
          ) : (
            <span className="linkedin-mark" aria-hidden="true">
              in
            </span>
          )}
          {source === 'hero' && <span>{t(`social.${id}`)}</span>}
        </TrackedLink>
      ))}
    </div>
  );
}
