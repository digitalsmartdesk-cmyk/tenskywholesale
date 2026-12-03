/**
 * Business details for TenSky Wholesale.
 *
 * Everything in square brackets is a placeholder from docs/open-items.md and is
 * shown on the site as-is until the client supplies the real value. Change it
 * here only: every page, link and meta tag reads from this file.
 *
 * Phone and WhatsApp numbers: give 10 digits (e.g. "9876543210"). While a number
 * is a placeholder, tel: and wa.me links still work but open without a number.
 */
export const site = {
  name: 'TenSky Wholesale',
  /** Used for canonical URLs, the sitemap and social previews. Set SITE_URL before building. */
  url: import.meta.env.SITE ?? 'https://www.example.com',
  description:
    'TenSky Wholesale is a multi-category distributor for independent retailers across Delhi NCR and North India.',
  topBarText: 'Serving independent retailers in Delhi NCR',

  contact: {
    phone: '[phone]',
    whatsapp: '[WhatsApp]',
    email: '[email]',
    address: '[warehouse address, Delhi NCR]',
    gstin: '[GSTIN]',
  },

  hours: [
    { days: 'Monday to Friday', time: '[opening hours]' },
    { days: 'Saturday', time: '[opening hours]' },
    { days: 'Sunday', time: '[hours or closed]' },
  ],

  /** Defect-report window from the trade terms. Client to confirm. */
  returnWindowDays: '[7]',

  gifting: {
    packagingOptions: '[to confirm]',
    minimumQuantity: '[to confirm]',
    leadTime: '[to confirm]',
  },

  /** Hindi pages are not written yet. Flip to true once translations exist. */
  hindiAvailable: false,
  /** Shown when someone picks हिंदी before Hindi pages exist. Hindi wording to be checked by the client. */
  hindiNotice: {
    hi: 'हिंदी संस्करण जल्द आ रहा है।',
    en: 'The Hindi version is coming soon.',
  },
} as const;

/** True when a value is still a bracketed placeholder. */
export const isPlaceholder = (value: string) => /^\[.*\]$/.test(value.trim());

/** Digits only, with the Indian country code, or '' while the number is a placeholder. */
export function intlNumber(value: string): string {
  if (isPlaceholder(value)) return '';
  const digits = value.replace(/\D/g, '').replace(/^0+/, '');
  if (digits.length === 10) return '91' + digits;
  return digits;
}

export function whatsappHref(text?: string): string {
  const number = intlNumber(site.contact.whatsapp);
  const query = text ? `?text=${encodeURIComponent(text)}` : '';
  return `https://wa.me/${number}${query}`;
}

export function telHref(): string {
  const number = intlNumber(site.contact.phone);
  return number ? `tel:+${number}` : 'tel:';
}

export function mailHref(): string {
  return isPlaceholder(site.contact.email) ? 'mailto:' : `mailto:${site.contact.email}`;
}
