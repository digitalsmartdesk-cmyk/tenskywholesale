/** Server-side handling of a form post, kept separate from the route so it can be tested. */
import { forms, isFormId, validateForm, validateFiles, normaliseMobile, type FormDef } from './forms';
import type { Submission } from './deliver';

/** A form opened less than this long ago is treated as automated. */
export const MIN_FILL_MS = 2500;

export type Outcome =
  | { kind: 'ok'; submission: Submission; files: File[] }
  | { kind: 'spam' }
  | { kind: 'invalid'; errors: Record<string, string> }
  | { kind: 'not-found' };

export function process(formId: string, data: FormData, now = Date.now()): Outcome {
  if (!isFormId(formId)) return { kind: 'not-found' };
  const def: FormDef = forms[formId];

  // Honeypot and timing. A stamp is only present when JavaScript ran, so it is checked only if sent.
  const honeypot = String(data.get('website') ?? '');
  const stamp = Number(data.get('_t') ?? '');
  if (honeypot.trim()) return { kind: 'spam' };
  if (stamp && now - stamp < MIN_FILL_MS) return { kind: 'spam' };

  const get = (name: string) => data.getAll(name).filter((v): v is string => typeof v === 'string');
  const errors = validateForm(def, get);

  let files: File[] = [];
  if (def.files) {
    files = data.getAll(def.files).filter((v): v is File => typeof v === 'object' && v !== null && 'arrayBuffer' in v && v.size > 0);
    const fileErr = validateFiles(files);
    if (fileErr) errors[def.files] = fileErr;
  }
  if (Object.keys(errors).length) return { kind: 'invalid', errors };

  const fields: Record<string, string | string[]> = {};
  for (const rule of def.fields) {
    const values = get(rule.name).map((v) => v.trim()).filter(Boolean);
    if (!values.length) continue;
    let value: string | string[] = rule.multi ? values : values[0];
    if (['mobile', 'phone'].includes(rule.name) && typeof value === 'string') value = '+91' + normaliseMobile(value);
    if (rule.name === 'gstin' && typeof value === 'string') value = value.toUpperCase();
    fields[rule.name] = value;
  }

  return {
    kind: 'ok',
    files,
    submission: {
      form: def.id,
      title: def.title,
      receivedAt: new Date(now).toISOString(),
      fields,
      files: files.map((f) => ({ name: f.name, size: f.size, type: f.type })),
    },
  };
}
