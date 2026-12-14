import React from 'react';
import { url } from '../../lib/url';

export default function Mosaic({ tiles, onPickCategory }) {
  return (
    <section className="tsk-mosaic">
      <div className="tsk-mosaic-intro">
        <h1 className="tsk-mosaic-title">Eleven categories.<br />One supplier.</h1>
        <p className="tsk-mosaic-lead">Order in sets, pay by UPI, bank transfer or cash on delivery. Delhi NCR first, then wider North India.</p>
      </div>
      <div className="tsk-mosaic-grid">
        {tiles.map((c) => (
          <button
            type="button"
            key={c.key}
            onClick={() => onPickCategory(c.key)}
            aria-label={`Shop ${c.name}, ${c.count}`}
            className="tsk-mosaic-tile"
          >
            <span className="tsk-mosaic-tile-icon" style={{ background: c.tint }}>
              {c.image ? (
                <img src={url(c.image)} alt="" />
              ) : (
                <span className="tsk-mosaic-tile-initial" style={{ color: c.ink }}>{c.initial}</span>
              )}
            </span>
            <span className="tsk-mosaic-tile-text">
              <span className="tsk-mosaic-tile-name">{c.name}</span>
              <span className="tsk-mosaic-tile-count">{c.count}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
