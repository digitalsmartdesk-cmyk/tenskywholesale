import React from 'react';
import { url } from '../../lib/url';

export default function Header({ tabs, q, onSearch, cartCount, onGoShop, onGoCart }) {
  return (
    <header className="tsk-header">
      <div className="tsk-header-top">
        <button type="button" className="tsk-logo-btn" onClick={onGoShop} aria-label="TenSky Wholesale, home">
          <img src={url('/images/brand/tensky-logo-horizontal-1200.png')} alt="TenSky Wholesale, multi-category distribution" className="tsk-logo" />
        </button>
        <label className="tsk-search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m20 20-4.2-4.2" />
          </svg>
          <input
            type="text"
            value={q}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search 118 products"
            aria-label="Search products"
          />
        </label>
        <button type="button" className="tsk-cart-btn" onClick={onGoCart}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 4h2.5l2.2 10.2a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8L20 8H6.2" />
            <circle cx="9.5" cy="19.5" r="1.3" />
            <circle cx="17" cy="19.5" r="1.3" />
          </svg>
          Cart <span className="tsk-cart-badge">{cartCount}</span>
        </button>
      </div>
      <div role="tablist" className="tsk-tabs">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={t.active}
            onClick={t.select}
            className={'tsk-tab' + (t.active ? ' is-active' : '')}
          >
            {t.label} <span className="tsk-tab-count">{t.count}</span>
          </button>
        ))}
      </div>
    </header>
  );
}
