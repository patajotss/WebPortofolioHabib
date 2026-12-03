import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

import { ContactChannels } from './ContactChannels';

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale });

  return (
    <footer className="site-footer">
      <div className="frame footer-inner">
        <span className="footer-name">{t('site.name')}</span>
        <nav aria-label={t('footer.socials')}>
          <ContactChannels locale={locale} source="footer" />
        </nav>
        <Link href="/contact" className="action action-secondary">
          {t('home.contact')}
        </Link>
      </div>
    </footer>
  );
}
