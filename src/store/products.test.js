import { describe, it, expect } from 'vitest';
import {
  PRODUCTS, TABS, FEATURED_ORDER,
  formatINR, maxSetsFor, plural, marginPct, setNoteFor, summariseCart,
  productById, categoryByKey, tabByKey, tabForCategory, inTab,
} from './products.js';

describe('tab counts match the handoff', () => {
  const counts = {
    home: 24, gadgets: 9, fashion: 10, appl: 28,
    homeliving: 40, beauty: 18, office: 13, all: 118,
  };
  for (const [key, expected] of Object.entries(counts)) {
    it(`${key} has ${expected} products`, () => {
      const n = key === 'home' ? FEATURED_ORDER.length : PRODUCTS.filter((p) => inTab(key, p)).length;
      expect(n).toBe(expected);
    });
  }
  it('has 118 products total', () => expect(PRODUCTS.length).toBe(118));
  it('has 8 tabs', () => expect(TABS.length).toBe(8));
});

describe('whole-set business rules', () => {
  it.each([
    [99, 15], [100, 10], [299, 10], [300, 8], [699, 8], [700, 6], [5000, 6],
  ])('caps price %i at %i sets', (price, cap) => {
    expect(maxSetsFor({ price })).toBe(cap);
  });

  it('pluralises units', () => {
    expect(plural(1, 'pair')).toBe('1 pair');
    expect(plural(6, 'pair')).toBe('6 pairs');
    expect(plural(6, 'box')).toBe('6 boxes');
  });

  it('labels TenSky items as sets, non-grocery items as cartons', () => {
    const tenSky = productById('t-shapewear');
    const nonGrocery = productById('h1');
    expect(setNoteFor(tenSky)).toBe('Set of 6 pcs');
    expect(setNoteFor(nonGrocery)).toMatch(/^Carton of /);
  });

  it('computes retailer margin only when MRP is known', () => {
    expect(marginPct(productById('t-shapewear'))).toBeNull();
    expect(marginPct(productById('h1'))).toBe(Math.round(((3400 - 599) / 3400) * 100));
  });

  it('sums cart total and units with no discount tiers', () => {
    const { total, units, lineCount } = summariseCart({ 't-shapewear': 6, h1: 1 });
    expect(total).toBe(349 * 6 + 599 * 1);
    expect(units).toBe(7);
    expect(lineCount).toBe(2);
  });

  it('formats INR with the rupee sign and Indian digit grouping', () => {
    expect(formatINR(349)).toBe('₹349');
    expect(formatINR(123456)).toBe('₹1,23,456');
  });
});

describe('tab and category lookups', () => {
  it('jumps a category to the tab that owns it', () => {
    expect(tabForCategory('mobile-accessories').key).toBe('gadgets');
    expect(tabForCategory('cosmetics').key).toBe('beauty');
  });

  it('"all" and "home" tabs have no category filter', () => {
    expect(tabByKey('all').categories).toBeNull();
    expect(tabByKey('home').categories).toBeNull();
  });

  it('every product resolves to a known category', () => {
    for (const p of PRODUCTS) expect(categoryByKey(p.category)).toBeTruthy();
  });
});
