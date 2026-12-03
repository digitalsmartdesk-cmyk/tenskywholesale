import type { APIRoute } from 'astro';
import { process } from '../../../lib/submit';
import { deliver } from '../../../lib/deliver';
import { allow } from '../../../lib/ratelimit';
import { SUMMARY_MSG } from '../../../lib/forms';

export const prerender = false;

/** Generous ceiling: 5 files of 10 MB plus the fields. */
const MAX_BODY = 52 * 1024 * 1024;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

/** Plain HTML reply for browsers without JavaScript. */
function page(title: string, lines: string[], status = 200) {
  const items = lines.map((l) => `<li>${l.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)}</li>`).join('');
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} | TenSky Wholesale</title><meta name="robots" content="noindex"><style>body{font:18px/1.6 system-ui,sans-serif;max-width:40rem;margin:3rem auto;padding:0 1.25rem;color:#151A21}a{color:#0A6B7A}</style></head><body><h1>${title}</h1><ul>${items}</ul><p><a href="javascript:history.back()">Go back</a> · <a href="/">Home</a></p></body></html>`,
    { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  );
}

const SUCCESS: Record<string, string> = {
  'trade-account': 'Thanks. We will message you on WhatsApp to verify your shop and talk through your first order.',
  partnership: 'Thanks. We will review your products and compliance details and get back to you.',
  contact: 'Thanks. We have your message and will reply on WhatsApp or by phone.',
  gifting: 'Thanks. We will come back to you with options and a quote.',
  'enquiry-list': 'Thanks. We will reply on WhatsApp with prices for the products on your list.',
};

export const POST: APIRoute = async ({ params, request, clientAddress }) => {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const fail = (status: number, message: string) => (wantsJson ? json({ ok: false, message }, status) : page('Not sent', [message], status));

  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY) return fail(413, 'The upload is too large. Use up to 5 files of 10 MB each.');
  if (!allow(clientAddress ?? 'unknown')) return fail(429, 'Too many submissions. Please wait a few minutes, or WhatsApp us.');

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return fail(400, 'We could not read the form. Please try again.');
  }

  const outcome = process(params.form ?? '', data);
  switch (outcome.kind) {
    case 'not-found':
      return fail(404, 'Unknown form.');
    case 'spam':
      // Look like a success so automated senders learn nothing.
      return wantsJson ? json({ ok: true }) : page('Sent', ['Thanks. We will be in touch.']);
    case 'invalid':
      return wantsJson
        ? json({ ok: false, errors: outcome.errors }, 422)
        : page(SUMMARY_MSG, Object.values(outcome.errors), 422);
    case 'ok':
      try {
        await deliver(outcome.submission, outcome.files);
      } catch (err) {
        console.error('[forms] delivery failed', err);
        return fail(500, 'We could not send this just now. Please try again, or WhatsApp us.');
      }
      return wantsJson ? json({ ok: true }) : page('Sent', [SUCCESS[outcome.submission.form]]);
  }
};
