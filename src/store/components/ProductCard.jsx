import React from 'react';
import { formatINR, setNoteFor } from '../products.js';
import { url } from '../../lib/url';

export default function ProductCard({ product, categoryShort, qty, onOpen, onAdd }) {
  const added = qty > 0;
  return (
    <article className="tsk-card" style={{ background: product.tint }}>
      <button type="button" onClick={onOpen} aria-label={`View ${product.name}`} className="tsk-card-img">
        {product.image ? (
          <img src={url(product.image)} alt={product.name} loading="lazy" />
        ) : (
          <span className="tsk-card-noimg">
            <span className="tsk-card-brandword" style={{ color: product.ink }}>{product.brandWord}</span>
            <span className="tsk-card-catshort">{categoryShort}</span>
          </span>
        )}
      </button>
      <div className="tsk-card-body">
        <span className="tsk-card-catshort">{categoryShort}</span>
        <span className="tsk-card-name">{product.name}</span>
        <span className="tsk-card-setnote">{setNoteFor(product)}</span>
      </div>
      <div className="tsk-card-foot">
        <span className="tsk-card-price-col">
          <span className="tsk-card-price">{formatINR(product.price)} / {product.unit}</span>
          <span className="tsk-card-mrp">{product.mrp ? 'MRP ' + formatINR(product.mrp) : ''}</span>
        </span>
        <button
          type="button"
          onClick={onAdd}
          aria-label={(added ? 'Add another set: ' : 'Add a set: ') + product.name}
          className={'tsk-card-add' + (added ? ' is-added' : '')}
        >
          {added ? qty : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M8 3v10M3 8h10" />
            </svg>
          )}
        </button>
      </div>
    </article>
  );
}
