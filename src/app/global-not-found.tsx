import { getLocale, getTranslations } from 'next-intl/server';

import { PageIntro } from '@/components/PageIntro';
import { Link } from '@/i18n/navigation';

import { SiteLayout } from './site-layout';

export default async function GlobalNotFound() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'notFound' });

  return (
    <SiteLayout locale={locale}>
      <PageIntro title={t('title')}>
        <p>{t('description')}</p>
        <Link href="/" className="action action-primary" locale={locale}>
          {t('home')}
        </Link>
      </PageIntro>
    </SiteLayout>
  );
}
