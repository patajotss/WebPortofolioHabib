import { getTranslations } from 'next-intl/server';

import { PageIntro } from '@/components/PageIntro';
import { readPageLocale, type LocalePageProps } from '@/i18n/page-locale';

export default async function AboutPage({ params }: LocalePageProps) {
  const locale = await readPageLocale(params);
  const t = await getTranslations({ locale });

  return (
    <PageIntro title={t('navigation.about')}>
      <p>{t('about.education')}</p>
      <p className="placeholder">{t('about.placeholder')}</p>
    </PageIntro>
  );
}
