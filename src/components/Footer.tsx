import { getTranslations } from 'next-intl/server';

import { site } from '@content/site';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { mailtoUrl } from '@/lib/urls';

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale });
  const email = mailtoUrl(site.email);

  return (
    <footer className="site-footer">
      <div className="frame footer-inner">
        <span className="footer-name">{t('site.name')}</span>
        <nav aria-label={t('footer.socials')}>
          <ul className="social-links">
            {email && (
              <li>
                <a href={email}>{t('social.email')}</a>
              </li>
            )}
            {site.socials.map(({ id, href }) => (
              <li key={id}>
                <a href={href}>{t(`social.${id}`)}</a>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/contact" className="action action-secondary">
          {t('home.contact')}
        </Link>
      </div>
    </footer>
  );
}
