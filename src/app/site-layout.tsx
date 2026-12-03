import Script from 'next/script';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';

import { Footer } from '@/components/Footer';
import { PageMotion } from '@/components/MotionPrimitives';
import { Navbar } from '@/components/Navbar';
import type { Locale } from '@/i18n/routing';
import { appearanceScript } from '@/lib/theme';

import { fontVariables } from './fonts';
import './globals.css';

export async function SiteLayout({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const t = await getTranslations({ locale });

  const items = [
    { href: '/', label: t('navigation.home') },
    { href: '/about', label: t('navigation.about') },
    { href: '/projects', label: t('navigation.projects') },
    { href: '/resume', label: t('navigation.resume') },
    { href: '/contact', label: t('navigation.contact') },
  ];

  return (
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <body>
        <Script id="portfolio-appearance" strategy="beforeInteractive">
          {appearanceScript}
        </Script>
        <a href="#main-content" className="skip-link">
          {t('navigation.skip')}
        </a>
        <NextIntlClientProvider locale={locale} messages={null}>
          <Navbar
            items={items}
            locale={locale}
            nickname={t('site.nickname')}
            languageNames={{ id: t('language.id'), en: t('language.en') }}
            labels={{
              home: t('navigation.home'),
              navigation: t('navigation.label'),
              menu: t('navigation.menu'),
              language: t('language.label'),
              theme: t('theme.light'),
            }}
          />
          <main id="main-content" tabIndex={-1} className="site-main">
            <PageMotion>{children}</PageMotion>
          </main>
          <Footer locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
