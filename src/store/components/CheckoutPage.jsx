import React from 'react';
import { formatINR, plural } from '../products.js';

const PAYS = ['UPI', 'Bank transfer', 'Cash on delivery'];

const FIELD_DEFS = [
  { key: 'name', label: 'Business name', required: true, multi: false },
  { key: 'contact', label: 'Contact person', required: true, multi: false },
  { key: 'phone', label: 'WhatsApp number', required: true, multi: false },
  { key: 'gstin', label: 'GSTIN (optional)', required: false, multi: false },
  { key: 'address', label: 'Delivery address', required: true, multi: true },
  { key: 'notes', label: 'Order notes', required: false, multi: false },
];

export default function CheckoutPage({ form, onField, tried, pay, onSetPay, lines, total, onPlaceOrder, onGoCart }) {
  const err = (key, required) => tried && required && !form[key].trim();
  const formHasError = tried && FIELD_DEFS.some((f) => err(f.key, f.required));
  return (
    <section className="tsk-checkout">
      <h1 className="tsk-page-title">Delivery details</h1>
      <div className="tsk-checkout-grid">
        <div className="tsk-checkout-form">
          <div className="tsk-field-grid">
            {FIELD_DEFS.map((f) => {
              const hasErr = err(f.key, f.required);
              return (
                <label key={f.key} className="tsk-field">
                  <span>{f.label}{f.required ? ' *' : ''}</span>
                  {f.multi ? (
                    <textarea
                      rows={3}
                      value={form[f.key]}
                      onChange={(e) => onField(f.key, e.target.value)}
                      className={hasErr ? 'is-error' : ''}
                    />
                  ) : (
                    <input
                      type="text"
                      value={form[f.key]}
                      onChange={(e) => onField(f.key, e.target.value)}
                      className={hasErr ? 'is-error' : ''}
                    />
                  )}
                  {f.key === 'gstin' && (
                    <span className="tsk-field-help">Needed for GST invoices with input tax credit, and before a credit account can be opened.</span>
                  )}
                  {hasErr && <span className="tsk-field-err">Required</span>}
                </label>
              );
            })}
          </div>
          <div role="radiogroup" aria-label="Payment" className="tsk-paygroup">
            <span className="tsk-paygroup-label">Payment</span>
            <div className="tsk-pay-row">
              {PAYS.map((p) => (
                <button
                  key={p}
                  type="button"
                  role="radio"
                  aria-checked={pay === p}
                  onClick={() => onSetPay(p)}
                  className={'tsk-pay-btn' + (pay === p ? ' is-active' : '')}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="tsk-summary-panel">
          <span className="tsk-summary-label">Your order</span>
          {lines.map((l) => (
            <div key={l.product.id} className="tsk-checkout-line">
              <span>{plural(l.units, l.product.unit)} · {l.product.name}</span>
              <span className="tsk-checkout-line-total">{formatINR(l.product.price * l.units)}</span>
            </div>
          ))}
          <div className="tsk-summary-divider" />
          <div className="tsk-summary-total"><span>Total</span><span>{formatINR(total)}</span></div>
          {formHasError && <span className="tsk-field-err">Fill in the required fields.</span>}
          <button type="button" onClick={onPlaceOrder} className="tsk-gold-btn tsk-place-order-btn">Place order</button>
          <button type="button" onClick={onGoCart} className="tsk-backtocart-link">Back to cart</button>
        </div>
      </div>
    </section>
  );
}
