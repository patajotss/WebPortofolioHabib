import { getTranslations } from 'next-intl/server';

import { site } from '@content/site';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale });

  return (
    <footer className="site-footer">
      <div className="frame footer-inner">
        <span className="footer-name">{site.name}</span>
        <nav aria-label={t('footer.socials')}>
          <ul className="social-links">
            {site.socials.map(({ label, href }) => (
              <li key={label}>
                <a href={href}>{label}</a>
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
