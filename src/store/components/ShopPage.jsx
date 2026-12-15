import React from 'react';
import Mosaic from './Mosaic.jsx';
import ProductCard from './ProductCard.jsx';
import { categoryByKey, PRODUCTS } from '../products.js';

export default function ShopPage({
  showMosaic,
  showChips,
  tiles,
  onPickCategory,
  onSelectChip,
  chips,
  sort,
  onSort,
  heading,
  countText,
  items,
  cart,
  onOpenProduct,
  onAddSet,
  isEmpty,
  q,
  showSeeAll,
  onSeeAll,
}) {
  return (
    <main className="tsk-shop">
      {showMosaic && <Mosaic tiles={tiles} onPickCategory={onPickCategory} />}
      <div className="tsk-chip-row">
        {showChips && chips.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => onSelectChip(c.key)}
            aria-pressed={c.active}
            className={'tsk-chip' + (c.active ? ' is-active' : '')}
          >
            {c.label}
          </button>
        ))}
        <label className="tsk-sort">
          Sort
          <select value={sort} onChange={(e) => onSort(e.target.value)}>
            <option value="default">Featured order</option>
            <option value="asc">Price, low to high</option>
            <option value="desc">Price, high to low</option>
          </select>
        </label>
      </div>
      <div className="tsk-heading-row">
        <h2 className="tsk-heading">{heading}</h2>
        <span className="tsk-count">{countText}</span>
      </div>
      <div className="tsk-grid">
        {items.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            categoryShort={categoryByKey(p.category).short}
            qty={cart[p.id] || 0}
            onOpen={() => onOpenProduct(p.id)}
            onAdd={() => onAddSet(p.id)}
          />
        ))}
      </div>
      {isEmpty && <p className="tsk-empty">No products match &ldquo;{q}&rdquo;.</p>}
      {showSeeAll && (
        <div className="tsk-seeall-row">
          <button type="button" onClick={onSeeAll} className="tsk-seeall">See all {PRODUCTS.length} products</button>
        </div>
      )}
    </main>
  );
}
