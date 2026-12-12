import React from 'react';
export default function OrderPlacedPage({ order, onGoShop }) {
  return (
    <section className="tsk-done">
      <span className="tsk-done-badge">{order.no}</span>
      <h1 className="tsk-done-title">Order placed</h1>
      <p className="tsk-done-text">
        {order.items} products · {order.total} · {order.pay}
        <br />
        Placed for {order.name}. We confirm on WhatsApp.
      </p>
      <button type="button" onClick={onGoShop} className="tsk-dark-btn">Continue shopping</button>
    </section>
  );
}
