import React from 'react';
import { url } from '../../lib/url';

export default function Footer({ tabs }) {
  return (
    <footer className="tsk-footer">
      <div className="tsk-footer-brand">
        <img src={url('/images/brand/tensky-logo-horizontal-1200.png')} alt="TenSky Wholesale" className="tsk-footer-logo" />
        <span className="tsk-footer-tagline">Multi-category distribution for retailers.<br />Delhi NCR first, then wider North India.</span>
      </div>
      <div className="tsk-footer-col">
        <span className="tsk-footer-heading">Shop</span>
        {tabs.map((t) => (
          <button type="button" key={t.key} onClick={t.select} className="tsk-footer-link">{t.label}</button>
        ))}
      </div>
      <div className="tsk-footer-col tsk-footer-payment">
        <span className="tsk-footer-heading">Payment</span>
        <span className="tsk-footer-text">UPI, bank transfer (NEFT/RTGS/IMPS), cash on delivery. Credit for approved retailers.</span>
        <span className="tsk-footer-heading" style={{ marginTop: 8 }}>Coming soon</span>
        <span className="tsk-footer-text">Ladies&rsquo; suits, packaging, LED lighting</span>
      </div>
    </footer>
  );
}
