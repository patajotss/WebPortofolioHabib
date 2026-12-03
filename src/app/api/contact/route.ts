import { contactFields, type ContactResponse } from '@/lib/contact-contract';
import { contactRetryAfter } from '@/lib/contact-rate-limit';
import {
  contactSchema,
  getContactConfig,
  sendContactMessage,
} from '@/lib/contact-server';

export const runtime = 'nodejs';

const maxBodyBytes = 24_000;

function reply(data: ContactResponse, status: number, retryAfter?: number) {
  const headers = new Headers({ 'Cache-Control': 'no-store' });
  if (retryAfter) headers.set('Retry-After', String(retryAfter));
  return Response.json(data, { status, headers });
}

async function readJson(request: Request): Promise<unknown> {
  if (
    request.headers.get('content-type')?.split(';')[0].trim() !==
    'application/json'
  ) {
    throw new Error('Expected JSON');
  }
  if (
    !request.body ||
    Number(request.headers.get('content-length')) > maxBodyBytes
  ) {
    throw new Error('Invalid body size');
  }

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let raw = '';
  try {
    for (
      let chunk = await reader.read();
      !chunk.done;
      chunk = await reader.read()
    ) {
      bytes += chunk.value.byteLength;
      if (bytes > maxBodyBytes) {
        await reader.cancel();
        throw new Error('Invalid body size');
      }
      raw += decoder.decode(chunk.value, { stream: true });
    }
    return JSON.parse(raw + decoder.decode());
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await readJson(request);
  } catch {
    return reply({ ok: false, code: 'invalid' }, 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fields = contactFields.filter((field) =>
      parsed.error.issues.some((issue) => issue.path[0] === field),
    );
    return reply({ ok: false, code: 'invalid', fields }, 400);
  }

  const config = getContactConfig();
  if (!config) return reply({ ok: false, code: 'unavailable' }, 503);

  const retryAfter = contactRetryAfter(request);
  if (retryAfter)
    return reply({ ok: false, code: 'rate_limited' }, 429, retryAfter);

  const sent = await sendContactMessage(config, parsed.data);
  return sent
    ? reply({ ok: true }, 200)
    : reply({ ok: false, code: 'send_failed' }, 502);
}
