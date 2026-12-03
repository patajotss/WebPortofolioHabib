export const contactFields = ['name', 'email', 'topic', 'message'] as const;
export type ContactField = (typeof contactFields)[number];

export const contactLimits: Record<ContactField, number> = {
  name: 100,
  email: 254,
  topic: 160,
  message: 3000,
};

export type ContactErrorCode =
  'invalid' | 'unavailable' | 'rate_limited' | 'send_failed';

export type ContactResponse =
  { ok: true } | { ok: false; code: ContactErrorCode; fields?: ContactField[] };
