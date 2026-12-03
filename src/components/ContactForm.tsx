'use client';

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from 'react';

const fields = ['name', 'email', 'topic', 'message'] as const;
type Field = (typeof fields)[number];
type FieldErrors = Partial<Record<Field, string>>;

const subscribeToHydration = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

export function ContactForm({
  labels,
}: {
  labels: {
    title: string;
    required: string;
    fields: Record<Field, string>;
    errors: Record<Field, string>;
    submit: string;
    validated: string;
  };
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const ready = useSyncExternalStore(
    subscribeToHydration,
    clientReady,
    serverReady,
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [validated, setValidated] = useState(false);

  useEffect(() => {
    const firstInvalid = fields.find((field) => errors[field]);
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
    }
  }, [errors]);

  function checkMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors: FieldErrors = {};

    for (const field of fields) {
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
    setValidated(!Object.keys(nextErrors).length);
  }

  return (
    <section className="contact-panel" aria-labelledby="contact-form-title">
      <h2 id="contact-form-title">{labels.title}</h2>
      <p id="contact-required" className="placeholder">
        {labels.required}
      </p>
      <form
        ref={formRef}
        method="post"
        className="contact-form"
        aria-describedby="contact-required"
        onSubmit={checkMessage}
        onChange={() => {
          if (validated) setValidated(false);
        }}
        noValidate
      >
        {fields.map((field) => {
          const id = `contact-${field}`;
          const error = errors[field];
          const controlProps = {
            id,
            name: field,
            required: true,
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
            disabled={!ready}
          >
            {labels.submit}
          </button>
          <p className="form-status" role="status">
            {validated ? labels.validated : null}
          </p>
        </div>
      </form>
    </section>
  );
}
