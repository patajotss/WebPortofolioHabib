import { getTranslations } from 'next-intl/server';

import { site } from '@content/site';

import { ContactForm } from '@/components/ContactForm';
import { readPageLocale, type LocalePageProps } from '@/i18n/page-locale';
import { mailtoUrl } from '@/lib/urls';

export default async function ContactPage({ params }: LocalePageProps) {
  const locale = await readPageLocale(params);
  const t = await getTranslations({ locale });
  const email = mailtoUrl(site.email);

  return (
    <div className="frame interior-stack">
      <div className="page-heading">
        <h1>{t('navigation.contact')}</h1>
      </div>
      <div className="contact-grid">
        <ContactForm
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
            validated: t('contact.validated'),
          }}
        />
        <section
          aria-labelledby="direct-contact-title"
          className="contact-panel direct-contact"
        >
          <h2 id="direct-contact-title">{t('contact.channels')}</h2>
          <ul className="direct-links">
            <li>
              {email ? (
                <a href={email}>{t('social.email')}</a>
              ) : (
                <p className="placeholder">{t('contact.emailTodo')}</p>
              )}
            </li>
            {site.socials.map(({ id, href }) => (
              <li key={id}>
                <a href={href}>{t(`social.${id}`)}</a>
              </li>
            ))}
          </ul>
          <p className="placeholder">{t('contact.responseTodo')}</p>
        </section>
      </div>
    </div>
  );
}
