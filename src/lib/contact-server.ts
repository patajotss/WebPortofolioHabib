import { z } from 'zod';

import { contactLimits } from './contact-contract';

const nonempty = (max: number) => z.string().trim().min(1).max(max);

export const contactSchema = z.object({
  name: nonempty(contactLimits.name),
  email: z.string().trim().max(contactLimits.email).email(),
  topic: nonempty(contactLimits.topic).regex(/^[^\r\n]+$/),
  message: nonempty(contactLimits.message),
  website: z.literal('').optional(),
});

export function getContactConfig() {
  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const email = z.email();

  if (
    !key ||
    !from ||
    !to ||
    !email.safeParse(from).success ||
    !email.safeParse(to).success
  ) {
    return null;
  }

  return { key, from, to };
}

type ContactConfig = NonNullable<ReturnType<typeof getContactConfig>>;

export async function sendContactMessage(
  config: ContactConfig,
  message: z.infer<typeof contactSchema>,
) {
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        reply_to: message.email,
        subject: `Portfolio contact · ${message.topic}`,
        text: `Name: ${message.name}\nEmail: ${message.email}\nTopic: ${message.topic}\n\n${message.message}`,
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.warn('[contact] Resend rejected the request', response.status);
      return false;
    }
    const result: unknown = await response.json();
    return z.object({ id: z.string().min(1) }).safeParse(result).success;
  } catch {
    console.warn('[contact] Resend request failed');
    return false;
  }
}
