import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

import { ContactChannels } from './ContactChannels';

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale });

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <nav aria-label={t('footer.socials')}>
          <ContactChannels locale={locale} source="footer" />
        </nav>
        <Link href="/#introduction" className="text-action">
          {t('footer.backToTop')} <span aria-hidden="true">↑</span>
        </Link>
      </div>
    </footer>
  );
}
