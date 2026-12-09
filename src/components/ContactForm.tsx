'use client';

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from 'react';

import type { Locale } from '@/i18n/routing';
import { trackEvent } from '@/lib/analytics';
import {
  contactFields,
  contactLimits,
  type ContactErrorCode,
  type ContactField,
  type ContactResponse,
} from '@/lib/contact-contract';

type FieldErrors = Partial<Record<ContactField, string>>;
type FormStatus = 'idle' | 'sending' | 'sent' | ContactErrorCode;

const subscribeToHydration = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

export function ContactForm({
  labels,
  locale,
  available,
}: {
  locale: Locale;
  available: boolean;
  labels: {
    title: string;
    required: string;
    fields: Record<ContactField, string>;
    errors: Record<ContactField, string>;
    submit: string;
    status: Record<Exclude<FormStatus, 'idle'>, string>;
  };
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const pending = useRef(false);
  const ready = useSyncExternalStore(
    subscribeToHydration,
    clientReady,
    serverReady,
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const shownStatus = available ? status : 'unavailable';

  useEffect(() => {
    const firstInvalid = contactFields.find((field) => errors[field]);
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
    }
  }, [errors]);

  async function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!available || pending.current) return;
    const form = event.currentTarget;
    const nextErrors: FieldErrors = {};

    for (const field of contactFields) {
      const control = form.elements.namedItem(field);
      if (
        control instanceof HTMLInputElement ||
        control instanceof HTMLTextAreaElement
      ) {
        if (!control.value.trim() || !control.validity.valid)
          nextErrors[field] = labels.errors[field];
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus('invalid');
      return;
    }

    pending.current = true;
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result: ContactResponse = await response.json();
      if (!result.ok) {
        if (result.fields?.length) {
          setErrors(
            Object.fromEntries(
              result.fields.map((field) => [field, labels.errors[field]]),
            ),
          );
        }
        setStatus(result.code);
        return;
      }
      if (!response.ok) throw new Error('Contact submission failed');
      form.reset();
      setStatus('sent');
      trackEvent({
        name: 'contact_form_submit',
        properties: { language: locale },
      });
    } catch {
      setStatus('send_failed');
    } finally {
      pending.current = false;
    }
  }

  return (
    <section className="contact-panel" aria-labelledby="contact-form-title">
      <h3 id="contact-form-title">{labels.title}</h3>
      <p id="contact-required" className="placeholder">
        {labels.required}
      </p>
      <form
        ref={formRef}
        method="post"
        className="contact-form"
        aria-describedby="contact-required"
        onSubmit={submitMessage}
        onChange={() => {
          if (status !== 'sending') setStatus('idle');
        }}
        noValidate
      >
        <input
          hidden
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
        {contactFields.map((field) => {
          const id = `contact-${field}`;
          const error = errors[field];
          const controlProps = {
            id,
            name: field,
            required: true,
            maxLength: contactLimits[field],
            readOnly: status === 'sending',
            'aria-invalid': error ? true : undefined,
            'aria-describedby': error ? `${id}-error` : undefined,
          };

          return (
            <div className="form-field" key={field}>
              <label htmlFor={id}>{labels.fields[field]}</label>
              {field === 'message' ? (
                <textarea {...controlProps} rows={5} />
              ) : (
                <input
                  {...controlProps}
                  type={field === 'email' ? 'email' : 'text'}
                  autoComplete={
                    field === 'name' || field === 'email' ? field : undefined
                  }
                />
              )}
              {error && (
                <p id={`${id}-error`} className="form-error">
                  {error}
                </p>
              )}
            </div>
          );
        })}
        <div className="form-actions">
          <button
            className="action action-primary"
            type="submit"
            disabled={!ready || !available || status === 'sending'}
            aria-describedby="contact-status"
          >
            {status === 'sending' ? labels.status.sending : labels.submit}
          </button>
          <p
            id="contact-status"
            className="form-status"
            role="status"
            data-state={shownStatus}
          >
            {shownStatus !== 'idle' ? labels.status[shownStatus] : null}
          </p>
        </div>
      </form>
    </section>
  );
}
