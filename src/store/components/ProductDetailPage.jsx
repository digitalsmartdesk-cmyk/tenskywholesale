import React from 'react';
import { formatINR, maxSetsFor, plural, marginPct } from '../products.js';
import { url } from '../../lib/url';

export default function ProductDetailPage({ product, categoryName, sets, flash, inCart, onGoShop, onIncSets, onDecSets, onAddDetail, onGoCart }) {
  const mx = maxSetsFor(product);
  const units = sets * product.setSize;
  const total = product.price * units;
  const margin = marginPct(product);
  return (
    <section className="tsk-product">
      <button type="button" onClick={onGoShop} className="tsk-back-link">← Back to products</button>
      <div className="tsk-product-grid">
        <div className="tsk-product-imgwrap" style={{ background: product.tint }}>
          <div className="tsk-product-imgwell">
            {product.image ? (
              <img src={url(product.image)} alt={product.name} />
            ) : (
              <span className="tsk-product-brandword" style={{ color: product.ink }}>{product.brandWord}</span>
            )}
          </div>
        </div>
        <div className="tsk-product-info">
          <div className="tsk-product-head">
            <span className="tsk-product-catpill" style={{ background: product.tint }}>{categoryName}</span>
            <h1 className="tsk-product-name">{product.name}</h1>
            <span className="tsk-product-price">{formatINR(product.price)} / {product.unit}</span>
            {product.mrp ? (
              <span className="tsk-product-mrpline">MRP {formatINR(product.mrp)} · retailer margin {margin}%</span>
            ) : null}
          </div>
          {product.features.length > 0 && (
            <ul className="tsk-product-features">
              {product.features.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          )}
          <div className="tsk-product-stepperbox">
            <div className="tsk-product-stepperrow">
              <span className="tsk-stepperbox-label">Number of sets</span>
              <span className="tsk-stepperbox-note">1 set = {plural(product.setSize, product.unit)}</span>
            </div>
            <div className="tsk-product-stepperrow">
              <div className="tsk-stepper">
                <button type="button" aria-label="One set fewer" onClick={onDecSets} disabled={sets <= 1}>−</button>
                <span>{sets}</span>
                <button type="button" aria-label="One set more" onClick={onIncSets} disabled={sets >= mx}>+</button>
              </div>
              <span className="tsk-stepper-units">= {plural(units, product.unit)}</span>
            </div>
            {sets >= mx && <span className="tsk-stepper-maxnote">Maximum {mx} sets for this item</span>}
            <div className="tsk-product-total-row">
              <span>Total</span>
              <span className="tsk-product-total">{formatINR(total)}</span>
            </div>
          </div>
          <div className="tsk-product-actions">
            <button type="button" onClick={onAddDetail} className="tsk-gold-btn tsk-product-addbtn">
              {flash ? 'Added to cart' : inCart ? 'Update cart' : 'Add to cart'}
            </button>
            {inCart && (
              <button type="button" onClick={onGoCart} className="tsk-outline-btn">View cart</button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
