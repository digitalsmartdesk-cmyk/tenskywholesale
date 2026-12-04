import { describe, it, expect } from 'vitest';
import { forms, isMobile, isGstin, isEmail, normaliseMobile, validateField, validateForm, whatsappMessage } from '../src/lib/forms';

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

describe('WhatsApp message', () => {
  it('lists filled fields with their labels, skipping consent and empty ones', () => {
    const values: Record<string, string[]> = {
      shop: ['Asha Mobiles'], owner: ['Asha'], mobile: ['+91 98765 43210'], gstin: ['07aaaaa0000a1z5'],
      area: ['Karol Bagh'], categories: ['Footwear', 'Mobile Accessories'], purchases: [''], consent: ['yes'],
    };
    const labels: Record<string, string> = { shop: 'Shop name', owner: 'Owner name', mobile: 'Mobile (WhatsApp)', gstin: 'GSTIN', area: 'Area / market', categories: 'Categories of interest' };
    const msg = whatsappMessage(forms['trade-account'], (n) => values[n] ?? [], (n) => labels[n] ?? n);
    expect(msg).toBe(
      'Hello TenSky, I would like to open a trade account.\n\n' +
      'Shop name: Asha Mobiles\nOwner name: Asha\nMobile (WhatsApp): 9876543210\nGSTIN: 07AAAAA0000A1Z5\n' +
      'Area / market: Karol Bagh\nCategories of interest: Footwear, Mobile Accessories',
    );
  });
  it('puts enquiry-list products first, as in "Send list on WhatsApp"', () => {
    const values: Record<string, string[]> = { products: ['ANC earbuds', 'Dash cam'], name: ['Asha'], shop: ['S'], mobile: ['9876543210'] };
    const msg = whatsappMessage(forms['enquiry-list'], (n) => values[n] ?? [], (n) => n);
    expect(msg.startsWith('Hello TenSky, please share prices for:\n- ANC earbuds\n- Dash cam\n\nname: Asha')).toBe(true);
  });
});
