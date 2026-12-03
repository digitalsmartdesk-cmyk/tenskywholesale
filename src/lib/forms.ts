/**
 * Form definitions and validation, shared by the browser and the server.
 * Rules and messages come from handoff/docs/forms.md and the reference pages.
 * The server repeats every check (src/pages/api/forms/[form].ts).
 */

export const MOBILE_MSG = 'Enter a 10-digit mobile number.';
export const CONSENT_MSG = 'Tick the box so we can contact you.';
export const SUMMARY_MSG = 'Please fix the highlighted fields.';

export const MAX_FILES = 5;
export const MAX_FILE_BYTES = 10 * 1024 * 1024;
export const FILE_TYPES = /\.(pdf|jpe?g|png|xlsx)$/i;

/** Removes spaces, hyphens and a leading +91, 91 (when 10 digits follow) or 0. */
export function normaliseMobile(value: string): string {
  return value.replace(/[\s-]/g, '').replace(/^(\+91|91(?=\d{10}$)|0)/, '');
}

export const isMobile = (v: string) => /^[6-9]\d{9}$/.test(normaliseMobile(v));
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
export const isGstin = (v: string) => /^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$/i.test(v.trim());

type Check = (value: string) => boolean;

export interface FieldRule {
  name: string;
  /** Text fields: message when empty. Groups: message when nothing is chosen. */
  required?: string;
  /** Extra check on a non-empty value, with its message. */
  check?: [Check, string];
  /** Allowed values for selects, radios and checkbox groups. */
  options?: readonly string[];
  /** Checkbox group: several values. */
  multi?: boolean;
  maxLength?: number;
}

export interface FormDef {
  id: FormId;
  /** Human name, used in notification subjects. */
  title: string;
  fields: FieldRule[];
  /** Accepts a file upload on this field. */
  files?: string;
}

export const retailerCategories = ['Hosiery & Intimates', 'Footwear', 'Mobile Accessories', 'Car Accessories'] as const;
export const comingSoonCategories = ['Cosmetics', "Ladies' Suits", 'Packaging', 'Utensils', 'LED Lighting'] as const;
export const purchaseBands = ['Under ₹25,000', '₹25,000–₹1 lakh', '₹1–3 lakh', '₹3–5 lakh', 'Above ₹5 lakh'] as const;
export const heardOptions = ['WhatsApp message', 'Visit from our team', 'Another retailer', 'Online search', 'Other'] as const;
export const bisOptions = ['Yes', 'In progress', 'Not applicable'] as const;
export const whoOptions = ['Retailer', 'Brand or manufacturer', 'Corporate buyer', 'Other'] as const;
export const giftOptions = ['Sock gift boxes', 'Merino thermal sets', 'Power banks', 'Wireless chargers'] as const;
export const packagingOptions = ['Yes', 'No', 'Not sure'] as const;
export const brandCategories = [
  ...retailerCategories,
  ...comingSoonCategories.map((c) => `${c} (coming soon)`),
] as const;

const consent: FieldRule = { name: 'consent', required: CONSENT_MSG, options: ['yes'] };
const mobile = (name: string): FieldRule => ({ name, required: MOBILE_MSG, check: [isMobile, MOBILE_MSG] });
const email = (name: string): FieldRule => ({ name, required: 'Enter a valid email address.', check: [isEmail, 'Enter a valid email address.'] });

export const forms = {
  'trade-account': {
    id: 'trade-account',
    title: 'Trade account request',
    fields: [
      { name: 'shop', required: 'Enter your shop name.' },
      { name: 'owner', required: 'Enter the owner name.' },
      mobile('mobile'),
      { name: 'gstin', check: [isGstin, 'Check the GSTIN. It has 15 characters.'] },
      { name: 'area', required: 'Enter your area or market.' },
      { name: 'categories', multi: true, required: 'Choose at least one category.', options: retailerCategories },
      { name: 'purchases', options: purchaseBands },
      { name: 'heard', options: heardOptions },
      consent,
    ],
  },
  partnership: {
    id: 'partnership',
    title: 'Partnership enquiry',
    files: 'catalogue',
    fields: [
      { name: 'company', required: 'Enter your company name.' },
      { name: 'person', required: 'Enter a contact person.' },
      { name: 'role', required: 'Enter your role.' },
      mobile('phone'),
      email('email'),
      { name: 'credit', check: [(v) => /^\d{1,3}$/.test(v.trim()), 'Enter a number of days.'] },
      { name: 'categories', multi: true, required: 'Choose at least one category.', options: brandCategories },
      { name: 'links', maxLength: 2000 },
      { name: 'moq', maxLength: 500 },
      { name: 'bis', required: 'Choose one option.', options: bisOptions },
      { name: 'message', maxLength: 5000 },
      consent,
    ],
  },
  contact: {
    id: 'contact',
    title: 'Contact enquiry',
    fields: [
      { name: 'name', required: 'Enter your name.' },
      { name: 'business' },
      mobile('mobile'),
      { name: 'who', required: 'Choose one.', options: whoOptions },
      { name: 'message', required: 'Write a short message.', maxLength: 5000 },
      consent,
    ],
  },
  gifting: {
    id: 'gifting',
    title: 'Bulk gifting enquiry',
    fields: [
      { name: 'company', required: 'Enter your company name.' },
      { name: 'name', required: 'Enter a contact name.' },
      mobile('phone'),
      email('email'),
      { name: 'sets', multi: true, required: 'Choose at least one gift set.', options: giftOptions },
      { name: 'quantity', required: 'Enter a quantity in numbers.', check: [(v) => /^[1-9]\d*$/.test(v.trim()), 'Enter a quantity in numbers.'] },
      { name: 'when' },
      { name: 'city' },
      { name: 'packaging', options: packagingOptions },
      { name: 'message', maxLength: 5000 },
      consent,
    ],
  },
  'enquiry-list': {
    id: 'enquiry-list',
    title: 'Price enquiry (enquiry list)',
    fields: [
      { name: 'products', multi: true, required: 'Add at least one product to your list.', maxLength: 200 },
      { name: 'name', required: 'Enter your name.' },
      { name: 'shop', required: 'Enter your shop name.' },
      mobile('mobile'),
      consent,
    ],
  },
} satisfies Record<string, FormDef>;

export type FormId = 'trade-account' | 'partnership' | 'contact' | 'gifting' | 'enquiry-list';

export const isFormId = (id: string): id is FormId => Object.prototype.hasOwnProperty.call(forms, id);

const DEFAULT_MAX = 300;

/** Returns the error for one field, or '' if it is valid. `values` holds every value given for the field. */
export function validateField(rule: FieldRule, values: string[]): string {
  const filled = values.map((v) => v.trim()).filter(Boolean);
  if (rule.multi || rule.options) {
    if (!filled.length) return rule.required ?? '';
    if (!rule.multi && filled.length > 1) return rule.required ?? 'Choose one option.';
    if (rule.options && filled.some((v) => !rule.options!.includes(v))) return rule.required ?? 'Choose one option.';
    if (filled.some((v) => v.length > (rule.maxLength ?? DEFAULT_MAX))) return 'This is too long.';
    return '';
  }
  const value = filled[0] ?? '';
  if (!value) return rule.required ?? '';
  if (value.length > (rule.maxLength ?? DEFAULT_MAX)) return 'This is too long.';
  if (rule.check && !rule.check[0](value)) return rule.check[1];
  return '';
}

/** Error message for a set of uploaded files, or ''. */
export function validateFiles(files: { name: string; size: number }[]): string {
  if (files.length > MAX_FILES) return 'Choose up to 5 files.';
  if (files.some((f) => f.size > MAX_FILE_BYTES)) return 'Each file must be 10 MB or smaller.';
  if (files.some((f) => !FILE_TYPES.test(f.name))) return 'Use PDF, JPG, PNG or XLSX files.';
  return '';
}

export function validateForm(def: FormDef, get: (name: string) => string[]): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const rule of def.fields) {
    const err = validateField(rule, get(rule.name));
    if (err) errors[rule.name] = err;
  }
  return errors;
}
