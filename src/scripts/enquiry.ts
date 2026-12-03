/**
 * The enquiry list: one list across the site, saved in the browser so it
 * survives navigation and reloads. Starts empty.
 */
import { whatsappHref } from '../config/site';

export interface EnquiryItem { id: string; name: string; }

const KEY = 'tensky-enquiry-list';
const EVENT = 'enquiry:change';

export function readList(): EnquiryItem[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(raw) ? raw.filter((i) => i && typeof i.id === 'string' && typeof i.name === 'string') : [];
  } catch {
    return [];
  }
}

function writeList(list: EnquiryItem[]) {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* private mode: keep in memory only */ }
  memory = list;
  document.dispatchEvent(new CustomEvent(EVENT));
}

let memory: EnquiryItem[] | null = null;
const current = () => memory ?? (memory = readList());

export const has = (id: string) => current().some((i) => i.id === id);
export function toggle(item: EnquiryItem) {
  const list = current();
  writeList(has(item.id) ? list.filter((i) => i.id !== item.id) : [...list, item]);
}
export const remove = (id: string) => writeList(current().filter((i) => i.id !== id));
export const clear = () => writeList([]);

export function listMessage(list: EnquiryItem[]): string {
  return 'Hello TenSky, please share prices for:\n' + list.map((i) => `- ${i.name}`).join('\n');
}

function render() {
  const list = current();
  const count = String(list.length);

  document.querySelectorAll<HTMLElement>('[data-enquiry-count]').forEach((el) => { el.textContent = count; });
  document.querySelectorAll<HTMLElement>('[data-enquiry-badge]').forEach((el) => { el.hidden = list.length === 0; });

  document.querySelectorAll<HTMLButtonElement>('[data-enquiry-toggle]').forEach((btn) => {
    const on = has(btn.dataset.id!);
    btn.setAttribute('aria-pressed', String(on));
    btn.classList.toggle('btn--added', on);
    btn.classList.toggle('btn--primary', !on);
    const label = btn.querySelector('[data-label]');
    if (label) label.textContent = on ? 'Added · Remove' : 'Add to enquiry';
  });

  document.querySelectorAll<HTMLElement>('[data-enquiry-panel]').forEach((panel) => {
    const ul = panel.querySelector<HTMLUListElement>('[data-enquiry-items]')!;
    ul.replaceChildren(
      ...list.map((item) => {
        const li = document.createElement('li');
        const name = document.createElement('span');
        name.textContent = item.name;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'enquiry-remove';
        btn.textContent = 'Remove';
        btn.setAttribute('aria-label', `Remove ${item.name} from your enquiry list`);
        btn.addEventListener('click', () => {
          remove(item.id);
          (panel.querySelector('[data-enquiry-heading]') as HTMLElement | null)?.focus();
        });
        li.append(name, btn);
        return li;
      }),
    );
    panel.querySelector<HTMLElement>('[data-enquiry-empty]')!.hidden = list.length > 0;
    const wa = panel.querySelector<HTMLAnchorElement>('[data-enquiry-wa]')!;
    wa.hidden = list.length === 0;
    wa.href = whatsappHref(listMessage(list));

    // Products travel with the form as hidden inputs.
    const holder = panel.querySelector<HTMLElement>('[data-enquiry-products]');
    if (holder) {
      holder.replaceChildren(
        ...list.map((item) => Object.assign(document.createElement('input'), { type: 'hidden', name: 'products', value: item.name })),
      );
    }
  });
}

export function initEnquiry() {
  document.addEventListener('click', (e) => {
    const btn = (e.target as Element).closest<HTMLButtonElement>('[data-enquiry-toggle]');
    if (!btn) return;
    toggle({ id: btn.dataset.id!, name: btn.dataset.name! });
  });
  document.addEventListener(EVENT, render);
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) { memory = null; render(); }
  });

  // On pages with their own enquiry panel, the header link jumps to it.
  if (document.getElementById('enquiry')) {
    document.querySelectorAll<HTMLAnchorElement>('[data-enquiry-link]').forEach((a) => { a.href = '#enquiry'; });
  }
  render();
}
