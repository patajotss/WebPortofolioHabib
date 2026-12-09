import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation';

import { SiteLayout } from './site-layout';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  return {
    title: `${t('notFound.title')} | ${t('site.name')}`,
    description: t('notFound.description'),
    robots: { index: false, follow: false },
  };
}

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
              href="/#projects"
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
