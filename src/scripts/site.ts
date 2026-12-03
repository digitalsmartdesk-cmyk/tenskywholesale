import { initEnquiry } from './enquiry';
import { initForms } from './forms';

/* ---------- Mobile menu ---------- */
function initMenu() {
  const btn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  if (!btn || !menu) return;
  const set = (open: boolean) => {
    btn.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    btn.querySelector<HTMLElement>('.menu-icon-open')!.hidden = open;
    btn.querySelector<HTMLElement>('.menu-icon-close')!.hidden = !open;
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) { set(false); btn.focus(); }
  });
  menu.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) set(false);
  });
  matchMedia('(min-width: 1200px)').addEventListener('change', (e) => { if (e.matches) set(false); });
}

/* ---------- Language toggle ----------
 * Hindi pages do not exist yet (handoff/docs/open-items.md). Choosing हिंदी is
 * remembered and shows a short notice; once translations exist, point the
 * Hindi button at the Hindi routes instead. */
function initLang() {
  const KEY = 'tensky-lang';
  const notice = document.querySelector<HTMLElement>('[data-lang-notice]');
  const apply = (lang: string) => {
    document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.langBtn === lang));
    });
  };
  document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]').forEach((b) => {
    b.addEventListener('click', () => {
      const lang = b.dataset.langBtn!;
      try { localStorage.setItem(KEY, lang); } catch { /* ignore */ }
      apply(lang);
      if (notice) notice.hidden = lang !== 'hi';
    });
  });
  document.querySelector('[data-lang-notice-close]')?.addEventListener('click', () => {
    if (notice) notice.hidden = true;
  });
  // English is the only language today, so the page always opens in English.
  apply('en');
}

/* ---------- Scroll reveal (subtle, skipped under reduced motion) ---------- */
function initReveal() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!items.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  // Anything already on screen shows straight away, so nothing above the fold flickers.
  const vh = window.innerHeight;
  items.forEach((el) => {
    if (el.getBoundingClientRect().top < vh) el.classList.add('is-visible');
    else io.observe(el);
  });
  document.documentElement.classList.add('js-reveal');
}

initMenu();
initLang();
initReveal();
initEnquiry();
initForms();
