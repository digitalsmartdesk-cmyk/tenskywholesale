import React from 'react';
import { formatINR, maxSetsFor, plural, categoryByKey } from '../products.js';
import { url } from '../../lib/url';

export default function CartPage({ lines, lineCount, unitCount, total, onGoShop, onInc, onDec, onRemove, onGoCheckout }) {
  const empty = lines.length === 0;
  return (
    <section className="tsk-cart">
      <h1 className="tsk-page-title">Your order</h1>
      {empty ? (
        <div className="tsk-cart-empty">
          <span>Your cart is empty.</span>
          <button type="button" onClick={onGoShop} className="tsk-dark-btn">Browse products</button>
        </div>
      ) : (
        <div className="tsk-cart-grid">
          <div className="tsk-cart-lines">
            {lines.map((l) => {
              const cap = maxSetsFor(l.product) * l.product.setSize;
              const u = l.units;
              const cat = categoryByKey(l.product.category);
              return (
                <div key={l.product.id} className="tsk-cart-line">
                  <div className="tsk-cart-line-img" style={{ background: l.product.tint }}>
                    {l.product.image ? (
                      <img src={url(l.product.image)} alt="" />
                    ) : (
                      <span className="tsk-cart-line-brandword" style={{ color: l.product.ink }}>{l.product.brandWord}</span>
                    )}
                  </div>
                  <div className="tsk-cart-line-info">
                    <span className="tsk-card-catshort">{cat.short}</span>
                    <span className="tsk-cart-line-name">{l.product.name}</span>
                    <span className="tsk-cart-line-rule">
                      {formatINR(l.product.price)} / {l.product.unit} · {l.product.setKind === 'carton (case pack)' ? 'cartons of ' : 'sets of '}{l.product.setSize}
                    </span>
                  </div>
                  <div className="tsk-stepper">
                    <button type="button" aria-label="One set fewer" onClick={() => onDec(l.product.id)} disabled={u <= l.product.setSize}>−</button>
                    <span className="tsk-stepper-qtytext">{plural(u, l.product.unit)}</span>
                    <button type="button" aria-label="One set more" onClick={() => onInc(l.product.id)} disabled={u >= cap}>+</button>
                  </div>
                  <span className="tsk-cart-line-total">{formatINR(l.product.price * u)}</span>
                  <button type="button" onClick={() => onRemove(l.product.id)} className="tsk-remove-link">Remove</button>
                </div>
              );
            })}
          </div>
          <div className="tsk-summary-panel">
            <span className="tsk-summary-label">Summary</span>
            <div className="tsk-summary-row"><span>Products</span><span>{lineCount}</span></div>
            <div className="tsk-summary-row"><span>Units</span><span>{unitCount.toLocaleString('en-IN')}</span></div>
            <div className="tsk-summary-divider" />
            <div className="tsk-summary-total"><span>Total</span><span>{formatINR(total)}</span></div>
            <span className="tsk-summary-note">Pay by UPI, bank transfer (NEFT/RTGS/IMPS) or cash on delivery. Credit for approved retailers.</span>
            <button type="button" onClick={onGoCheckout} className="tsk-gold-btn">Proceed to checkout</button>
          </div>
        </div>
      )}
    </section>
  );
}
