import { getLocale, getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation';

import { SiteLayout } from './site-layout';

export default async function GlobalNotFound() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'notFound' });

  return (
    <SiteLayout locale={locale}>
      <section className="frame error-panel" aria-labelledby="error-title">
        <span className="error-code" aria-hidden="true">
          {t('code')}
        </span>
        <div className="page-heading">
          <h1 id="error-title">{t('title')}</h1>
          <p className="lead">{t('description')}</p>
          <div className="actions">
            <Link href="/" className="action action-primary" locale={locale}>
              {t('home')}
            </Link>
            <Link
              href="/projects"
              className="action action-secondary"
              locale={locale}
            >
              {t('projects')}
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
