/* Minimal reference runtime so the design pages work from disk.
   It exists only to demonstrate layout and behaviour. Do not ship it. */
class DCLogic {
  constructor() { this.props = {}; this.state = {}; }
  setState(patch) { this.state = Object.assign({}, this.state, patch); this._render(); }
}
function mount(Component) {
  const tpl = document.getElementById('page');
  const app = document.getElementById('app');
  const logic = new Component();
  const params = new URLSearchParams(location.search);
  if (params.get('formState')) logic.props.formState = params.get('formState');

  const lookup = (scope, path) => {
    if (path === 'true') return true;
    if (path === 'false') return false;
    return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), scope);
  };
  const WHOLE = /^\{\{\s*([\w$.]+)\s*\}\}$/;
  const fill = (text, scope) => text.replace(/\{\{\s*([\w$.]+)\s*\}\}/g, (m, p) => {
    const v = lookup(scope, p); return v == null ? '' : String(v);
  });

  function build(node, scope, out) {
    if (node.nodeType === 3) { out.appendChild(document.createTextNode(fill(node.nodeValue, scope))); return; }
    if (node.nodeType !== 1) return;
    const tag = node.tagName.toLowerCase();
    if (tag === 'sc-if') {
      if (lookup(scope, node.getAttribute('value').match(WHOLE)[1])) node.childNodes.forEach((c) => build(c, scope, out));
      return;
    }
    if (tag === 'sc-for') {
      const list = lookup(scope, node.getAttribute('list').match(WHOLE)[1]) || [];
      const as = node.getAttribute('as');
      list.forEach((item) => node.childNodes.forEach((c) => build(c, Object.assign({}, scope, { [as]: item }), out)));
      return;
    }
    const el = node.cloneNode(false);
    const on = {};
    Array.from(node.attributes).forEach(({ name, value }) => {
      const whole = value.match(WHOLE);
      if (name.startsWith('on') && whole) { el.removeAttribute(name); on[name.slice(2)] = lookup(scope, whole[1]); return; }
      if (name === 'checked' && whole) { el.removeAttribute(name); el._checked = !!lookup(scope, whole[1]); return; }
      if (name === 'value' && whole) { el.removeAttribute(name); el._value = lookup(scope, whole[1]); return; }
      if (value.indexOf('{{') !== -1) el.setAttribute(name, fill(value, scope));
    });
    el._on = on;
    node.childNodes.forEach((c) => build(c, scope, el));
    out.appendChild(el);
  }

  function listen(el) {
    if (el._bound) return;
    el._bound = true;
    const typed = el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && el.type === 'text');
    el.addEventListener('click', (e) => el._on.click && el._on.click(e));
    el.addEventListener(typed ? 'input' : 'change', (e) => el._on.change && el._on.change(e));
    el.addEventListener('blur', (e) => el._on.blur && el._on.blur(e));
  }
  function apply(el) {
    if (el._on && Object.keys(el._on).length) listen(el);
    if (el._checked !== undefined) el.checked = el._checked;
    if (el._value !== undefined && el.value !== el._value) el.value = el._value || '';
  }
  function patch(parent, next) {
    const a = Array.from(parent.childNodes), b = Array.from(next.childNodes);
    b.forEach((n, i) => {
      const o = a[i];
      if (!o) { parent.appendChild(n); walk(n); return; }
      if (o.nodeType !== n.nodeType || o.nodeName !== n.nodeName) { parent.replaceChild(n, o); walk(n); return; }
      if (o.nodeType === 3) { if (o.nodeValue !== n.nodeValue) o.nodeValue = n.nodeValue; return; }
      Array.from(o.attributes).forEach((x) => { if (!n.hasAttribute(x.name)) o.removeAttribute(x.name); });
      Array.from(n.attributes).forEach((x) => { if (o.getAttribute(x.name) !== x.value) o.setAttribute(x.name, x.value); });
      o._on = n._on; o._checked = n._checked; o._value = n._value;
      patch(o, n);
      apply(o);
    });
    a.slice(b.length).forEach((o) => parent.removeChild(o));
  }
  function walk(n) { if (n.nodeType !== 1) return; n.querySelectorAll('*').forEach(apply); apply(n); }

  logic._render = () => {
    const next = document.createElement('div');
    const vals = logic.renderVals();
    tpl.content.childNodes.forEach((c) => build(c, vals, next));
    patch(app, next);
  };
  logic._render();
}
