import { describe, it, expect } from 'vitest';
import { forms, isMobile, isGstin, isEmail, normaliseMobile, validateField, validateFiles, validateForm } from '../src/lib/forms';
import { process, MIN_FILL_MS } from '../src/lib/submit';

describe('mobile numbers', () => {
  it.each(['9876543210', '+91 98765 43210', '919876543210', '09876543210', '98765-43210'])('accepts %s', (v) => {
    expect(isMobile(v)).toBe(true);
  });
  it.each(['5876543210', '98765', '+44 7700 900123', '91987654321', 'abcdefghij', ''])('rejects %s', (v) => {
    expect(isMobile(v)).toBe(false);
  });
  it('normalises', () => expect(normaliseMobile('+91 98765-43210')).toBe('9876543210'));
});

describe('GSTIN and email', () => {
  it('checks GSTIN case-insensitively', () => {
    expect(isGstin('07AAAAA0000A1Z5')).toBe(true);
    expect(isGstin('07aaaaa0000a1z5')).toBe(true);
    expect(isGstin('07AAAAA0000A1X5')).toBe(false);
  });
  it('checks email', () => {
    expect(isEmail('a@b.co')).toBe(true);
    expect(isEmail('a@b')).toBe(false);
  });
});

describe('field rules', () => {
  const trade = forms['trade-account'];
  const rule = (name: string) => trade.fields.find((f) => f.name === name)!;
  it('optional GSTIN passes when empty, fails when wrong', () => {
    expect(validateField(rule('gstin'), [''])).toBe('');
    expect(validateField(rule('gstin'), ['123'])).toBe('Check the GSTIN. It has 15 characters.');
  });
  it('requires at least one category from the list', () => {
    expect(validateField(rule('categories'), [])).toBe('Choose at least one category.');
    expect(validateField(rule('categories'), ['Footwear'])).toBe('');
    expect(validateField(rule('categories'), ['Cosmetics'])).toBe('Choose at least one category.');
  });
  it('rejects a purchase band that is not offered', () => {
    expect(validateField(rule('purchases'), [''])).toBe('');
    expect(validateField(rule('purchases'), ['₹1–3 lakh'])).toBe('');
    expect(validateField(rule('purchases'), ['₹10 crore'])).not.toBe('');
  });
  it('requires consent', () => {
    expect(validateField(rule('consent'), [])).toBe('Tick the box so we can contact you.');
    expect(validateField(rule('consent'), ['yes'])).toBe('');
  });
  it('credit days take 1 to 3 digits', () => {
    const credit = forms.partnership.fields.find((f) => f.name === 'credit')!;
    expect(validateField(credit, ['30'])).toBe('');
    expect(validateField(credit, ['1000'])).toBe('Enter a number of days.');
  });
  it('gift quantity must be a positive whole number', () => {
    const qty = forms.gifting.fields.find((f) => f.name === 'quantity')!;
    expect(validateField(qty, ['250'])).toBe('');
    expect(validateField(qty, ['0'])).toBe('Enter a quantity in numbers.');
    expect(validateField(qty, ['2.5'])).toBe('Enter a quantity in numbers.');
  });
  it('enquiry list needs a product', () => {
    const errors = validateForm(forms['enquiry-list'], (n) => (n === 'products' ? [] : n === 'mobile' ? ['9876543210'] : ['x']));
    expect(errors).toEqual({ products: 'Add at least one product to your list.', consent: 'Tick the box so we can contact you.' });
  });
});

describe('uploads', () => {
  const mb = 1024 * 1024;
  it('limits count, size and type', () => {
    expect(validateFiles([{ name: 'a.pdf', size: mb }])).toBe('');
    expect(validateFiles(Array.from({ length: 6 }, () => ({ name: 'a.pdf', size: 1 })))).toBe('Choose up to 5 files.');
    expect(validateFiles([{ name: 'a.pdf', size: 11 * mb }])).toBe('Each file must be 10 MB or smaller.');
    expect(validateFiles([{ name: 'a.exe', size: 1 }])).toBe('Use PDF, JPG, PNG or XLSX files.');
  });
});

describe('server processing', () => {
  const contact = () => {
    const d = new FormData();
    d.set('name', 'Asha');
    d.set('mobile', '+91 98765 43210');
    d.set('who', 'Retailer');
    d.set('message', 'Hello');
    d.set('consent', 'yes');
    return d;
  };
  it('accepts a valid form and normalises the mobile', () => {
    const out = process('contact', contact());
    expect(out.kind).toBe('ok');
    if (out.kind === 'ok') expect(out.submission.fields.mobile).toBe('+919876543210');
  });
  it('repeats validation', () => {
    const d = contact();
    d.set('mobile', '123');
    const out = process('contact', d);
    expect(out).toEqual({ kind: 'invalid', errors: { mobile: 'Enter a 10-digit mobile number.' } });
  });
  it('treats a filled honeypot or a too-fast submit as spam', () => {
    const a = contact();
    a.set('website', 'http://spam');
    expect(process('contact', a).kind).toBe('spam');
    const b = contact();
    const now = Date.now();
    b.set('_t', String(now - MIN_FILL_MS + 500));
    expect(process('contact', b, now).kind).toBe('spam');
  });
  it('rejects unknown forms', () => expect(process('nope', new FormData()).kind).toBe('not-found'));
  it('checks uploads on the partnership form', () => {
    const d = new FormData();
    for (const [k, v] of Object.entries({ company: 'Co', person: 'P', role: 'R', phone: '9876543210', email: 'a@b.co', bis: 'Yes', consent: 'yes' })) d.set(k, v);
    d.append('categories', 'Footwear');
    d.append('catalogue', new File(['x'], 'list.exe'));
    expect(process('partnership', d)).toEqual({ kind: 'invalid', errors: { catalogue: 'Use PDF, JPG, PNG or XLSX files.' } });
  });
});
