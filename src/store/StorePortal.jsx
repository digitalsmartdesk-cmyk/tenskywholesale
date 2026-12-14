import React from 'react';
import { useState, useRef } from 'react';
import {
  PRODUCTS,
  CATEGORIES,
  TABS,
  FEATURED_ORDER,
  productById,
  categoryByKey,
  tabByKey,
  tabForCategory,
  inTab,
  maxSetsFor,
  formatINR,
} from './products.js';
import Header from './components/Header.jsx';
import TabsNav from './components/TabsNav.jsx';
import ShopPage from './components/ShopPage.jsx';
import ProductDetailPage from './components/ProductDetailPage.jsx';
import CartPage from './components/CartPage.jsx';
import CheckoutPage from './components/CheckoutPage.jsx';
import OrderPlacedPage from './components/OrderPlacedPage.jsx';
import Footer from './components/Footer.jsx';
import './store.css';

const EMPTY_FORM = { name: '', contact: '', phone: '', address: '', gstin: '', notes: '' };

function dress(product) {
  const cat = categoryByKey(product.category);
  return { ...product, tint: cat.tint, ink: cat.ink };
}

export default function StorePortal() {
  const [tab, setTabState] = useState('home');
  const [cat, setCatState] = useState('All');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('default');
  const [view, setView] = useState('shop');
  const [cart, setCart] = useState({});
  const [pid, setPid] = useState(null);
  const [sets, setSets] = useState(1);
  const [flash, setFlash] = useState(false);
  const [pay, setPay] = useState('UPI');
  const [form, setForm] = useState(EMPTY_FORM);
  const [tried, setTried] = useState(false);
  const [order, setOrder] = useState(null);
  const flashTimer = useRef(null);

  const setTab = (t) => { setTabState(t); setCatState('All'); setView('shop'); };
  const setCat = (c) => {
    setCatState(c);
    setView('shop');
    if (c !== 'All' && tab === 'home') {
      setTabState(tabForCategory(c).key);
    }
  };
  const pickCat = (c) => { setCatState(c); setTabState(tabForCategory(c).key); setView('shop'); };
  const goShop = () => setView('shop');
  const goCart = () => setView('cart');
  const goCheckout = () => { setView('checkout'); setTried(false); };
  const seeAll = () => { setTabState('all'); setCatState('All'); setView('shop'); };
  const openProduct = (id) => { setPid(id); setSets(1); setFlash(false); setView('product'); };

  const incSets = () => {
    const p = productById(pid);
    setSets((s) => Math.min(maxSetsFor(p), s + 1));
  };
  const decSets = () => setSets((s) => Math.max(1, s - 1));

  const addDetail = () => {
    const p = productById(pid);
    setCart((c) => ({ ...c, [p.id]: sets * p.setSize }));
    setFlash(true);
    clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlash(false), 1600);
  };

  const addSet = (id) => {
    const p = productById(id);
    setCart((c) => {
      const cur = c[id] || 0;
      return { ...c, [id]: Math.min(maxSetsFor(p) * p.setSize, cur + p.setSize) };
    });
  };
  const decSet = (id) => {
    const p = productById(id);
    setCart((c) => ({ ...c, [id]: Math.max(p.setSize, (c[id] || p.setSize) - p.setSize) }));
  };
  const removeLine = (id) => setCart((c) => { const n = { ...c }; delete n[id]; return n; });

  const setField = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const placeOrder = () => {
    if (!form.name.trim() || !form.contact.trim() || !form.phone.trim() || !form.address.trim()) {
      setTried(true);
      return;
    }
    let total = 0;
    Object.keys(cart).forEach((id) => { total += productById(id).price * cart[id]; });
    setOrder({
      no: 'TSK-' + String(Date.now()).slice(-6),
      items: Object.keys(cart).length,
      total: formatINR(total),
      pay,
      name: form.name.trim(),
    });
    setCart({});
    setForm(EMPTY_FORM);
    setView('done');
  };

  const ql = q.trim().toLowerCase();
  const filtering = !!ql || cat !== 'All';
  const eff = filtering && tab === 'home' ? 'all' : tab;

  let list = eff === 'home' ? FEATURED_ORDER.map(productById) : PRODUCTS.filter((p) => inTab(eff, p));
  list = list.filter((p) => (cat === 'All' || p.category === cat) && (!ql || (p.name + ' ' + categoryByKey(p.category).name).toLowerCase().includes(ql)));
  if (sort !== 'default') {
    list = list.slice().sort((a, b) => (sort === 'asc' ? a.price - b.price : b.price - a.price));
  }
  const items = list.map(dress);

  const tabs = TABS.map((t) => {
    const count = t.key === 'home' ? FEATURED_ORDER.length : PRODUCTS.filter((p) => inTab(t.key, p)).length;
    const active = tab === t.key && view === 'shop';
    return { key: t.key, label: t.label, count, active, select: () => setTab(t.key) };
  });

  const chipCats = CATEGORIES.filter((c) => eff === 'home' || eff === 'all' || tabByKey(eff).categories.includes(c.key));
  const chips = [{ key: 'All', label: 'All' }, ...chipCats.map((c) => ({ key: c.key, label: c.name }))].map((c) => ({
    key: c.key,
    label: c.label,
    active: cat === c.key,
  }));
  const showChips = eff !== 'home';

  const tiles = CATEGORIES.map((c) => ({
    key: c.key,
    name: c.name,
    count: PRODUCTS.filter((p) => p.category === c.key).length + ' products',
    tint: c.tint,
    ink: c.ink,
    image: c.image,
    initial: c.name.charAt(0),
  }));

  const heading = cat !== 'All' ? categoryByKey(cat).name
    : ql ? 'Search results'
    : eff === 'home' ? 'Featured products'
    : eff === 'all' ? 'All products'
    : tabByKey(eff).label;
  const countText = items.length + (items.length === 1 ? ' product' : ' products');

  const cartIds = Object.keys(cart);
  const lines = cartIds.map((id) => ({ product: dress(productById(id)), units: cart[id] }));
  let cartTotal = 0, cartUnits = 0;
  lines.forEach((l) => { cartTotal += l.product.price * l.units; cartUnits += l.units; });

  let pd = null;
  if (view === 'product' && pid) {
    pd = dress(productById(pid));
  }

  return (
    <div className="tsk-root">
      <Header
        q={q}
        onSearch={(v) => { setQ(v); setView('shop'); }}
        cartCount={cartIds.length}
        onGoShop={goShop}
        onGoCart={goCart}
      />
      <TabsNav tabs={tabs} />
      {view === 'shop' && (
        <ShopPage
          showMosaic={eff === 'home'}
          showChips={showChips}
          tiles={tiles}
          onPickCategory={pickCat}
          onSelectChip={setCat}
          chips={chips}
          onSort={setSort}
          sort={sort}
          heading={heading}
          countText={countText}
          items={items}
          cart={cart}
          onOpenProduct={openProduct}
          onAddSet={addSet}
          isEmpty={items.length === 0}
          q={q}
          showSeeAll={eff === 'home'}
          onSeeAll={seeAll}
        />
      )}
      {view === 'product' && pd && (
        <ProductDetailPage
          product={pd}
          categoryName={categoryByKey(pd.category).name}
          sets={sets}
          flash={flash}
          inCart={!!cart[pd.id]}
          onGoShop={goShop}
          onIncSets={incSets}
          onDecSets={decSets}
          onAddDetail={addDetail}
          onGoCart={goCart}
        />
      )}
      {view === 'cart' && (
        <CartPage
          lines={lines}
          lineCount={cartIds.length}
          unitCount={cartUnits}
          total={cartTotal}
          onGoShop={goShop}
          onInc={addSet}
          onDec={decSet}
          onRemove={removeLine}
          onGoCheckout={goCheckout}
        />
      )}
      {view === 'checkout' && (
        <CheckoutPage
          form={form}
          onField={setField}
          tried={tried}
          pay={pay}
          onSetPay={setPay}
          lines={lines}
          total={cartTotal}
          onPlaceOrder={placeOrder}
          onGoCart={goCart}
        />
      )}
      {view === 'done' && order && <OrderPlacedPage order={order} onGoShop={goShop} />}
      <Footer tabs={tabs} />
    </div>
  );
}
