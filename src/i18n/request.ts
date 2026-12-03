import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';

import type baseMessages from '../../messages/id.json';
import { routing, type Locale } from './routing';

const loadMessages = {
  id: () => import('../../messages/id.json'),
  en: () => import('../../messages/en.json'),
} satisfies Record<Locale, () => Promise<{ default: typeof baseMessages }>>;

declare module 'next-intl' {
  interface AppConfig {
    Locale: Locale;
    Messages: typeof baseMessages;
  }
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return { locale, messages: (await loadMessages[locale]()).default };
});
