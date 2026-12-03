/**
 * Where form submissions go. The client has not decided yet
 * (handoff/docs/open-items.md: "Form delivery"), so this does two things:
 *
 * 1. Saves every submission, with any uploaded files, under SUBMISSIONS_DIR
 *    (default ./submissions), one folder per submission.
 * 2. If FORM_WEBHOOK_URL is set, POSTs the submission as JSON to it. Point it
 *    at an email or automation service (or a WhatsApp Business API relay) to
 *    get notified. Uploaded files are listed by name, not sent.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { randomUUID } from 'node:crypto';

export interface Submission {
  form: string;
  title: string;
  receivedAt: string;
  fields: Record<string, string | string[]>;
  files: { name: string; size: number; type: string }[];
}

const env = (key: string) => process.env[key] ?? (import.meta.env as Record<string, string | undefined>)[key];

export async function deliver(sub: Submission, files: File[]): Promise<void> {
  const dir = join(env('SUBMISSIONS_DIR') || 'submissions', sub.form, `${sub.receivedAt.replace(/[:.]/g, '-')}-${randomUUID().slice(0, 8)}`);
  await mkdir(dir, { recursive: true });
  await Promise.all(
    files.map(async (file, i) => {
      // Never trust the uploaded name: keep only a safe extension.
      const ext = extname(file.name).toLowerCase().replace(/[^.a-z]/g, '');
      await writeFile(join(dir, `upload-${i + 1}${ext}`), Buffer.from(await file.arrayBuffer()));
    }),
  );
  await writeFile(join(dir, 'submission.json'), JSON.stringify(sub, null, 2));

  const webhook = env('FORM_WEBHOOK_URL');
  if (webhook) {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sub),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  }
  console.info(`[forms] ${sub.form} received at ${sub.receivedAt} (${dir})`);
}
