import { connection } from 'next/server';
import { getTranslations } from 'next-intl/server';

import { ContactChannels } from '@/components/ContactChannels';
import { ContactForm } from '@/components/ContactForm';
import { readPageLocale, type LocalePageProps } from '@/i18n/page-locale';
import { getContactConfig } from '@/lib/contact-server';
import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata('contact');

export default async function ContactPage({ params }: LocalePageProps) {
  const locale = await readPageLocale(params);
  await connection();
  const t = await getTranslations({ locale });

  return (
    <div className="frame interior-stack">
      <div className="page-heading">
        <h1>{t('navigation.contact')}</h1>
      </div>
      <div className="contact-grid">
        <ContactForm
          locale={locale}
          available={getContactConfig() !== null}
          labels={{
            title: t('contact.formTitle'),
            required: t('contact.required'),
            fields: {
              name: t('contact.name'),
              email: t('contact.email'),
              topic: t('contact.topic'),
              message: t('contact.message'),
            },
            errors: {
              name: t('contact.errors.name'),
              email: t('contact.errors.email'),
              topic: t('contact.errors.topic'),
              message: t('contact.errors.message'),
            },
            submit: t('contact.submit'),
            status: {
              sending: t('contact.status.sending'),
              sent: t('contact.status.sent'),
              invalid: t('contact.status.invalid'),
              unavailable: t('contact.status.unavailable'),
              rate_limited: t('contact.status.rateLimited'),
              send_failed: t('contact.status.failed'),
            },
          }}
        />
        <section
          aria-labelledby="direct-contact-title"
          className="contact-panel direct-contact"
        >
          <h2 id="direct-contact-title">{t('contact.channels')}</h2>
          <ContactChannels locale={locale} source="contact" />
          <p className="placeholder">{t('contact.responseTodo')}</p>
        </section>
      </div>
    </div>
  );
}
