import { getTranslations } from 'next-intl/server';

import { site } from '@content/site';

import type { Locale } from '@/i18n/routing';
import { mailtoUrl } from '@/lib/urls';

import { TrackedLink } from './TrackedLink';

export async function ContactChannels({
  locale,
  source,
}: {
  locale: Locale;
  source: 'contact' | 'footer';
}) {
  const t = await getTranslations({ locale });
  const email = mailtoUrl(
    process.env.CONTACT_PUBLIC_EMAIL?.trim() || site.email,
  );

  return (
    <ul className={source === 'contact' ? 'direct-links' : 'social-links'}>
      {email ? (
        <li>
          <TrackedLink
            href={email}
            event={{ name: 'contact_email_click', properties: { source } }}
          >
            {t('social.email')}
          </TrackedLink>
        </li>
      ) : source === 'contact' ? (
        <li>
          <p className="placeholder">{t('contact.emailTodo')}</p>
        </li>
      ) : null}
      {site.socials.map(({ id, href }) => (
        <li key={id}>
          <TrackedLink
            href={href}
            event={{ name: `${id}_click`, properties: { source } }}
          >
            {t(`social.${id}`)}
          </TrackedLink>
        </li>
      ))}
    </ul>
  );
}
