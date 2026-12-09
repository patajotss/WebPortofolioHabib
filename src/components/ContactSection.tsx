import { connection } from 'next/server';
import { getTranslations } from 'next-intl/server';

import { ContactChannels } from '@/components/ContactChannels';
import { ContactForm } from '@/components/ContactForm';
import type { Locale } from '@/i18n/routing';
import { getContactConfig } from '@/lib/contact-server';
export async function ContactSection({ locale }: { locale: Locale }) {
  await connection();
  const t = await getTranslations({ locale });

  return (
    <section
      id="contact"
      className="portfolio-section section-stack"
      aria-labelledby="contact-title"
    >
      <h2 id="contact-title" className="portfolio-heading">
        {t('navigation.contact')}
      </h2>
      <ContactChannels locale={locale} source="contact" />
      <p className="placeholder">{t('contact.responseTodo')}</p>
      <details className="contact-disclosure">
        <summary>{t('contact.formTitle')}</summary>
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
      </details>
    </section>
  );
}
