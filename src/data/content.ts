/**
 * Shared copy, from handoff/docs/page-copy.md and handoff/docs/changes.md.
 * Text used on more than one page lives here so it stays consistent.
 */
import type { IconName } from '../components/icons';
import { site } from '../config/site';

export const nav = [
  { href: '/shop', label: 'Shop' },
  { href: '/categories', label: 'Categories' },
  { href: '/for-retailers', label: 'For Retailers' },
  { href: '/for-brands', label: 'For Brands' },
  { href: '/quality', label: 'Quality' },
  { href: '/corporate-gifting', label: 'Corporate Gifting' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const footerLinks = [
  { href: '/shop', label: 'Shop' },
  { href: '/for-retailers', label: 'For Retailers' },
  { href: '/for-brands', label: 'For Brands' },
  { href: '/quality', label: 'Quality & Compliance' },
  { href: '/corporate-gifting', label: 'Corporate Gifting' },
  { href: '/about', label: 'About TenSky' },
  { href: '/contact', label: 'Contact' },
];

export const catalogueMessage = 'Hello TenSky, please send me your catalogue.';

export const whyTiles: { icon: IconName; title: string; text: string }[] = [
  { icon: 'curated', title: 'Curated range', text: 'A small, fast-refreshing range of products that sell. Not a catalogue dump.' },
  { icon: 'compliance', title: 'Compliance-checked stock', text: 'BIS-registered chargers and power banks. Footwear that meets BIS QCOs.' },
  // Client to confirm "Next-day" wording: see handoff/docs/open-items.md.
  { icon: 'topups', title: 'Small-lot top-ups', text: 'Reorder what sold. Next-day top-ups in the areas we serve.' },
  { icon: 'credit', title: 'Fair credit for approved retailers', text: 'Trade credit once approved, plus exchange on slow sizes and colours where suppliers allow.' },
  { icon: 'categories', title: 'One supplier, several categories', text: 'Add a category without adding another distributor to chase.' },
];

export const steps = [
  {
    title: 'Visit or WhatsApp',
    summary: 'WhatsApp us or meet our sales rep. We share our catalogue, compliance details and samples (mobile products).',
    you: 'WhatsApp us or meet our sales rep.',
    we: 'Share our catalogue, compliance details and samples (mobile products).',
  },
  {
    title: 'Starter kit delivered',
    summary: 'Order a starter kit and pay on delivery. We deliver next day in the areas we serve.',
    you: 'Order a starter kit, paid on delivery.',
    we: 'Deliver next day in the areas we serve.',
  },
  {
    title: 'Weekly or fortnightly top-ups',
    summary: 'Top up weekly (mobile, car) or fortnightly (hosiery, footwear), on WhatsApp or when our rep visits.',
    you: 'Top up weekly (mobile, car) or fortnightly (hosiery, footwear) on WhatsApp or when our rep visits.',
    we: 'Replenish in small lots in the areas we serve.',
  },
  {
    title: 'Add a second category',
    summary: 'After two clean orders, apply for credit and add a second category.',
    you: 'After two clean orders, apply for credit and add a second category.',
    we: 'Add it to the same account and delivery.',
  },
];

export const tradeTerms: { icon: IconName; title: string; text: string }[] = [
  { icon: 'credit', title: 'Credit for approved retailers', text: 'Credit available for approved retailers after two clean orders.' },
  { icon: 'topups', title: 'Exchange on slow movers', text: 'Exchange on slow sizes and colours where suppliers allow.' },
  { icon: 'bolt', title: 'Next-day top-ups', text: 'Next-day top-ups in the areas we serve.' },
  { icon: 'award', title: 'Early-payment discount', text: 'Early-payment discount for paying ahead of the due date.' },
];

export const starterKits = [
  {
    slug: 'hosiery-intimates',
    title: 'Hosiery & Intimates kit',
    items: ['Shapewear bundles', 'Bamboo-blend sock gift boxes', 'Compression travel socks', 'Counter display'],
  },
  {
    slug: 'footwear',
    title: 'Footwear kit',
    items: ['Knit running sneakers', 'Memory-foam walkers', 'Comfort sandals', 'Counter display'],
  },
  {
    slug: 'mobile-accessories',
    title: 'Mobile Accessories kit',
    items: ['65W GaN chargers', '20,000mAh power banks', 'ANC earbuds', 'Counter display'],
  },
  {
    slug: 'car-accessories',
    title: 'Car Accessories kit',
    items: ['Dual-channel dash cams', 'Cordless tyre inflators', 'Jump-starter kits', 'Counter display'],
  },
];

export const faqs = [
  {
    q: 'Is there a minimum order?',
    a: 'Your first order is a starter kit; top-up minimums vary by category, so ask us.',
  },
  {
    q: 'Which areas do you deliver to?',
    a: 'Delhi NCR now. Western UP and Haryana are next. Next-day top-ups in the areas we serve.',
  },
  {
    q: 'How can I pay?',
    a: 'UPI, bank transfer (NEFT/RTGS/IMPS) and cash on delivery. Credit for approved retailers.',
  },
  {
    q: 'What about returns and exchanges?',
    a: `We exchange slow sizes and colours where suppliers allow. Defective items: WhatsApp a photo and your invoice number within ${site.returnWindowDays} days; we replace it on our next visit where the manufacturer’s terms allow.`,
  },
  {
    q: 'Who is eligible for credit?',
    a: 'Approved retailers, after two clean orders. Terms are shared with your approval.',
  },
];

export const badges: { icon: IconName; title: string; text: string }[] = [
  { icon: 'bolt', title: 'BIS-registered electronics', text: 'Chargers and power banks' },
  { icon: 'shoe', title: 'BIS QCO footwear', text: 'Checked before we stock it' },
  { icon: 'award', title: 'Sealed, traceable cosmetics', text: 'Authorised sources. Category coming soon' },
];

export const serviceAreas = [
  { status: 'now', label: 'Now serving', name: 'Delhi NCR' },
  { status: 'next', label: 'Coming next', name: 'Western UP' },
  { status: 'next', label: 'Coming next', name: 'Haryana' },
] as const;

export const giftSets = [
  { id: 'socks', name: 'Sock gift boxes', text: 'Bamboo-blend socks, boxed and ready to hand out.', image: '/images/products/hosiery-sock-box.svg' },
  { id: 'thermals', name: 'Merino thermal sets', text: 'A warm gift for the winter months.', image: '/images/products/hosiery-thermal.svg' },
  { id: 'powerbanks', name: 'Power banks', text: 'A practical gift for teams and clients. BIS-registered.', image: '/images/products/mobile-powerbank.svg' },
  { id: 'chargers', name: 'Wireless chargers', text: 'A desk-friendly gift for home or office.', image: '/images/products/mobile-wireless-station.svg' },
];
