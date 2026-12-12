import React from 'react';
import { url } from '../../lib/url';

export default function Mosaic({ categories, onPickCategory }) {
  return (
    <section className="tsk-mosaic">
      <div className="tsk-mosaic-intro">
        <span className="tsk-mosaic-kicker">Wholesale for retailers</span>
        <h1 className="tsk-mosaic-title">Eleven categories. One supplier.</h1>
        <p className="tsk-mosaic-lead">Order in sets, pay by UPI, bank transfer or cash on delivery. Delhi NCR first, then wider North India.</p>
      </div>
      {categories.map((c) => (
        <button
          type="button"
          key={c.key}
          onClick={() => onPickCategory(c.key)}
          aria-label={`Shop ${c.name}, ${c.productCount} products`}
          className="tsk-mosaic-tile"
          style={{
            gridColumn: `span ${c.colSpan}`,
            gridRow: `span ${c.rowSpan}`,
            background: c.tint,
          }}
        >
          {c.image && <img src={url(c.image)} alt="" className="tsk-mosaic-tile-img" />}
          <span className="tsk-mosaic-tile-name" style={{ fontSize: c.colSpan > 1 ? '17px' : '14px', maxWidth: c.image ? '52%' : '90%' }}>
            {c.name}
          </span>
          <span className="tsk-mosaic-tile-count">{c.productCount} products</span>
        </button>
      ))}
    </section>
  );
}
