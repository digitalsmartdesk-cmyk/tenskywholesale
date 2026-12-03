/**
 * Form behaviour (handoff/docs/forms.md):
 * - a field is checked when it loses focus (only if it has a value), all fields on submit;
 * - a failed submit shows "Please fix the highlighted fields." plus a message under each field;
 * - on success the panel replaces the form.
 * Without JavaScript the forms still post to the server, which repeats every check.
 */
import { forms, isFormId, validateField, validateFiles, SUMMARY_MSG, type FormDef } from '../lib/forms';

const NETWORK_MSG = 'We could not send this. Check your connection and try again, or WhatsApp us.';

function valuesOf(form: HTMLFormElement, name: string): string[] {
  const els = Array.from(form.querySelectorAll<HTMLInputElement>(`[name="${name}"]`));
  return els
    .filter((el) => (el.type === 'checkbox' || el.type === 'radio' ? el.checked : true))
    .map((el) => el.value);
}

function setError(form: HTMLFormElement, name: string, message: string) {
  const wrap = form.querySelector<HTMLElement>(`[data-field="${name}"]`);
  if (!wrap) return;
  const err = wrap.querySelector<HTMLElement>('[data-error]');
  if (err) {
    err.textContent = message;
    err.hidden = !message;
  }
  wrap.classList.toggle('is-invalid', !!message);
  wrap.querySelectorAll('input, select, textarea').forEach((el) => {
    if ((el as HTMLInputElement).type === 'hidden') return;
    if (message) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
  });
}

function fileError(form: HTMLFormElement, def: FormDef): string {
  if (!def.files) return '';
  const input = form.querySelector<HTMLInputElement>(`input[type="file"][name="${def.files}"]`);
  return input?.files ? validateFiles(Array.from(input.files)) : '';
}

function checkAll(form: HTMLFormElement, def: FormDef): boolean {
  let ok = true;
  for (const rule of def.fields) {
    const err = validateField(rule, valuesOf(form, rule.name));
    setError(form, rule.name, err);
    if (err) ok = false;
  }
  if (def.files) {
    const err = fileError(form, def);
    setError(form, def.files, err);
    if (err) ok = false;
  }
  return ok;
}

function showSummary(form: HTMLFormElement, message: string) {
  const summary = form.querySelector<HTMLElement>('[data-summary]');
  if (!summary) return;
  summary.textContent = message;
  summary.hidden = !message;
}

function focusFirstInvalid(form: HTMLFormElement) {
  const el = form.querySelector<HTMLElement>('[aria-invalid="true"]');
  el?.focus();
}

function showSuccess(form: HTMLFormElement) {
  const panel = form.parentElement?.querySelector<HTMLElement>('[data-form-success]');
  form.hidden = true;
  if (panel) {
    panel.hidden = false;
    panel.querySelector<HTMLElement>('[data-success-heading]')?.focus();
  }
}

function initForm(form: HTMLFormElement) {
  const id = form.dataset.form ?? '';
  if (!isFormId(id)) return;
  const def: FormDef = forms[id];
  const byName = new Map(def.fields.map((f) => [f.name, f]));
  let tried = false;

  const stamp = form.querySelector<HTMLInputElement>('input[name="_t"]');
  if (stamp) stamp.value = String(Date.now());

  const recheck = (name: string, onBlur: boolean) => {
    if (def.files && name === def.files) {
      setError(form, name, fileError(form, def));
      return;
    }
    const rule = byName.get(name);
    if (!rule) return;
    const values = valuesOf(form, name);
    const wrap = form.querySelector(`[data-field="${name}"]`);
    const shown = wrap?.classList.contains('is-invalid');
    // On blur, only check fields that have a value; once an error is shown, update it as the user fixes it.
    if (tried || shown || (onBlur && values.some((v) => v.trim()))) {
      setError(form, name, validateField(rule, values));
    }
    if (tried && !form.querySelector('.is-invalid')) showSummary(form, '');
  };

  form.addEventListener('focusout', (e) => {
    const el = e.target as HTMLInputElement;
    if (!el.name || el.type === 'checkbox' || el.type === 'radio') return;
    recheck(el.name, true);
  });
  form.addEventListener('change', (e) => {
    const el = e.target as HTMLInputElement;
    if (el.name) recheck(el.name, el.type !== 'checkbox' && el.type !== 'radio' && el.type !== 'file');
    if (el.type === 'file') recheck(el.name, true);
  });
  form.addEventListener('input', (e) => {
    const el = e.target as HTMLInputElement;
    if (el.name && form.querySelector(`[data-field="${el.name}"].is-invalid`)) recheck(el.name, false);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    tried = true;
    if (!checkAll(form, def)) {
      showSummary(form, SUMMARY_MSG);
      focusFirstInvalid(form);
      return;
    }
    showSummary(form, '');
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const label = button?.textContent ?? '';
    if (button) { button.disabled = true; button.textContent = 'Sending…'; }
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        showSuccess(form);
        return;
      }
      if (data.errors && typeof data.errors === 'object') {
        for (const [name, msg] of Object.entries(data.errors)) setError(form, name, String(msg));
        showSummary(form, SUMMARY_MSG);
        focusFirstInvalid(form);
      } else {
        showSummary(form, data.message || NETWORK_MSG);
      }
    } catch {
      showSummary(form, NETWORK_MSG);
    } finally {
      if (button) { button.disabled = false; button.textContent = label; }
    }
  });

  const panel = form.parentElement?.querySelector<HTMLElement>('[data-form-success]');
  panel?.querySelector('[data-form-reset]')?.addEventListener('click', () => {
    const keep = panel.querySelector<HTMLElement>('[data-form-reset]')!.dataset.keep === 'true';
    if (!keep) form.reset();
    tried = false;
    form.querySelectorAll('[data-field]').forEach((w) => setError(form, (w as HTMLElement).dataset.field!, ''));
    showSummary(form, '');
    if (stamp) stamp.value = String(Date.now());
    panel.hidden = true;
    form.hidden = false;
    form.querySelector<HTMLElement>('input:not([type="hidden"]), select, textarea')?.focus();
  });

  // Design QA: ?formState=errors or ?formState=success, as in the reference.
  const state = new URLSearchParams(location.search).get('formState');
  if (state === 'errors') { tried = true; checkAll(form, def); showSummary(form, SUMMARY_MSG); }
  if (state === 'success') showSuccess(form);
}

/** Buttons such as "Request this kit" tick an option in a form and move to it. */
function pick(formId: string, value: string, scroll: boolean) {
  const form = document.querySelector<HTMLFormElement>(`form[data-form="${formId}"]`);
  if (!form) return;
  const box = Array.from(form.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')).find((el) => el.value === value);
  if (box) {
    box.checked = true;
    box.dispatchEvent(new Event('change', { bubbles: true }));
  }
  const success = form.parentElement?.querySelector<HTMLElement>('[data-form-success]');
  if (success && !success.hidden) {
    success.hidden = true;
    form.hidden = false;
  }
  if (scroll) {
    const target = form.closest('section') ?? form;
    target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    form.querySelector<HTMLElement>('input:not([type="hidden"]):not([type="checkbox"])')?.focus({ preventScroll: true });
  }
}

export function initForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-form]').forEach(initForm);

  document.addEventListener('click', (e) => {
    const btn = (e.target as Element).closest<HTMLElement>('[data-pick]');
    if (!btn) return;
    e.preventDefault();
    pick(btn.dataset.pickForm!, btn.dataset.pick!, true);
  });

  // Links from other pages, e.g. /for-retailers?pick=Footwear#trade-account
  const params = new URLSearchParams(location.search);
  const value = params.get('pick');
  if (value) {
    document.querySelectorAll<HTMLFormElement>('form[data-form]').forEach((f) => pick(f.dataset.form!, value, false));
  }
}
