/* Shared parts of the Forcemech concept: header, menu, cart, carousels and motion */
var m = Demo.money, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
var I = function (p) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>'; };
var ICON = { cart: I('<path d="M3 4h2.4l2.2 11h10.2l2-8H6.3"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="16.5" cy="19.5" r="1.4"/>'), left: I('<path d="m15 5-7 7 7 7"/>'), right: I('<path d="m9 5 7 7-7 7"/>'), down: I('<path d="m6 9 6 6 6-6"/>'), close: I('<path d="M6 6l12 12M18 6 6 18"/>'), menu: I('<path d="M3 7h18M3 12h18M3 17h18"/>'), pause: I('<path d="M8 5v14M16 5v14"/>'), play: I('<path d="M8 5v14l11-7z" fill="currentColor"/>'), phone: I('<path d="M6 3h3l2 5-2.5 1.8a12 12 0 0 0 5.700 5.700L16 13l5 2v3a3 3 0 0 1-3 3C10 21 3 14 3 6a3 3 0 0 1 3-3z"/>') };
function img(src, alt, cls, eager) { return '<img src="' + src + '" alt="' + (alt || '') + '"' + (cls ? ' class="' + cls + '"' : '') + (eager ? '' : ' loading="lazy"') + ' draggable="false">'; }
function priceHTML(p) { return '<p class="price">' + m(p.price) + (p.was ? '<s>' + m(p.was) + '</s>' : '') + '</p>'; }
function dots(p) { return p.colors ? '<span class="cdots" aria-label="' + p.colors.length + ' colors">' + p.colors.map(function (c) { return '<i style="background:' + c.hex + '"></i>'; }).join('') + '</span>' : ''; }
/* ---------- Cart ---------- */
var Cart = {
  get: function () { return Demo.get('demo_cart', []); },
  set: function (c) { Demo.set('demo_cart', c); Cart.draw(); },
  add: function (id, color) { var c = Cart.get(), f = c.filter(function (l) { return l.id === id && l.color === color; })[0]; if (f) f.qty = Math.min(9, f.qty + 1); else c.push({ id: id, color: color || '', qty: 1 }); Cart.set(c); Cart.open(); },
  lines: function () { return Cart.get().map(function (l) { var p = byId(l.id), c = p.colors && p.colors.filter(function (x) { return x.id === l.color; })[0]; return { id: p.id, color: l.color, qty: l.qty, name: p.name, note: c ? c.name : '', price: p.price, img: c ? c.img : p.img }; }); },
  total: function (ls) { return ls.reduce(function (a, l) { return a + l.price * (l.qty || 1); }, 0); },
  open: function () { Cart.draw(); var d = document.getElementById('cart'); if (!d.open) d.showModal(); },
  checkout: function () { var ls = Cart.lines(); if (!ls.length) return; Demo.order('forcemech', { no: 'DEMO-' + (1000 + Math.floor(Math.random() * 9000)), lines: ls }); Demo.go('forcemech', 'checkout_start', { item: ls[0].name + (ls.length > 1 ? ' and ' + (ls.length - 1) + ' more' : ''), value: Cart.total(ls) }, 'checkout.html'); },
  draw: function () {
    var ls = Cart.lines(), n = ls.reduce(function (a, l) { return a + l.qty; }, 0);
    document.querySelectorAll('.cart-n').forEach(function (e) { e.textContent = n || ''; e.hidden = !n; });
    var d = document.getElementById('cart'); if (!d) return;
    d.querySelector('.cart-in').innerHTML = '<div class="cart-h"><h2>Your cart</h2><button class="ic" data-x aria-label="Close cart">' + ICON.close + '</button></div>' + (ls.length ? '<div class="cart-l">' + ls.map(function (l, i) { return '<div class="line">' + img(l.img) + '<div><b>' + l.name + '</b>' + (l.note ? '<small>' + l.note + '</small>' : '') + '<div class="qty"><button data-q="-1" data-i="' + i + '" aria-label="Remove one ' + l.name + '">−</button><span>' + l.qty + '</span><button data-q="1" data-i="' + i + '" aria-label="Add one ' + l.name + '">+</button></div></div><span>' + m(l.price * l.qty) + '</span></div>'; }).join('') + '</div><div class="tot big"><span>Total</span><span>' + m(Cart.total(ls)) + '</span></div><button class="btn btn-y full" data-go>Go to demo checkout</button><p class="small">5-year frame warranty and 30-day returns.</p>' : '<p class="empty">Nothing here yet. The chair finder takes three questions.</p><a class="btn btn-y full" href="index.html#finder" data-x>Find my chair</a>');
  }
};
/* ---------- Header and footer ---------- */
function menuCards(k) { return PRODUCTS.filter(function (p) { return p.kind === k; }).map(function (p) { return '<a class="mc' + (p.out ? ' out' : '') + '" href="product.html?id=' + p.id + '">' + img(p.img, '', '', 1) + '<span><small>' + p.tag + '</small><b>' + p.name + '</b><em>' + (p.out ? 'Out of stock' : m(p.price)) + '</em>' + dots(p) + '</span></a>'; }).join(''); }
document.addEventListener('DOMContentLoaded', function () {
  var h = document.getElementById('top'), simple = h.hasAttribute('data-simple');
  var L = [['index.html#compare', 'Compare'], ['index.html#events', 'Events'], ['index.html#reviews', 'Reviews'], ['index.html#questions', 'Support']];
  h.innerHTML = '<a class="skip" href="#main">Skip to content</a><div class="demo-bar"><div class="wrap"><span><b>Redesign concept for Forcemech.</b> Demo only, no orders are taken.</span><a href="../index.html">All demos</a></div></div>' +
    (simple ? '' : '<div class="sale"><span class="snow" aria-hidden="true">' + Array(14).fill(0).map(function (_, i) { return '<i style="left:' + (i * 7.3 + 2) + '%;animation-delay:-' + (i * 1.7 % 9) + 's;animation-duration:' + (7 + i % 5) + 's"></i>'; }).join('') + '</span><a href="product.html?id=g20-pro">Christmas sale: save $600 on the Ultralite G20 PRO</a></div>') +
    '<div class="nav' + '' + '"><div class="wrap"><a class="logo" href="index.html"><img src="' + FM + '/images/navigation/forcemech-wordmark.svg" alt="Forcemech" width="168" height="33"></a>' +
    (simple ? '<span class="secure">Demo checkout</span>' : '<nav aria-label="Main"><button class="mega-b" aria-expanded="false" aria-controls="mega">Products ' + ICON.down + '</button>' + L.map(function (l) { return '<a href="' + l[0] + '">' + l[1] + '</a>'; }).join('') + '</nav><div class="nav-r"><button class="ic cart-b" aria-label="Open cart">' + ICON.cart + '<span class="cart-n" hidden></span></button><a class="btn btn-y sm" href="dealers.html">Find a dealer</a><button class="ic burger" aria-label="Open menu" aria-expanded="false" aria-controls="mob">' + ICON.menu + '</button></div>') + '</div>' +
    (simple ? '' : '<div class="mega" id="mega"><div class="wrap"><div class="mega-t" role="group" aria-label="Product type"><button data-k="chair" aria-pressed="true">Wheelchairs</button><button data-k="scooter" aria-pressed="false">Scooters</button><a class="btn sm" href="index.html#finder">Find my chair</a></div><div class="mega-g" id="mega-g">' + menuCards('chair') + '</div></div></div>') + '</div>' +
    (simple ? '' : '<div class="mob" id="mob"><a href="index.html#sellers">Wheelchairs and scooters</a><a href="index.html#finder">Chair finder</a>' + L.map(function (l) { return '<a href="' + l[0] + '">' + l[1] + '</a>'; }).join('') + '<a href="dealers.html">Find a dealer</a></div>');
  var d = document.createElement('dialog'); d.id = 'cart'; d.setAttribute('aria-label', 'Cart'); d.innerHTML = '<div class="cart-in"></div>'; document.body.appendChild(d);
  d.onclick = function (e) { var b = e.target.closest('button,a'); if (e.target === d || b && b.hasAttribute('data-x')) return d.close(); if (!b) return; if (b.hasAttribute('data-go')) return Cart.checkout(); if (b.dataset.q) { var c = Cart.get(), l = c[+b.dataset.i]; l.qty += +b.dataset.q; if (l.qty < 1) c.splice(+b.dataset.i, 1); if (l.qty > 9) l.qty = 9; Cart.set(c); var f = d.querySelector('[data-i="' + b.dataset.i + '"][data-q="' + b.dataset.q + '"]') || d.querySelector('[data-x]'); f.focus(); } };
  Cart.draw();
  var f = document.getElementById('foot');
  if (f) f.innerHTML = '<div class="wrap"><div class="f-g"><div><img src="' + FM + '/images/navigation/forcemech-wordmark.svg" alt="Forcemech" width="198" height="39"><p>Folding electric wheelchairs and scooters, based in Katy, Texas.</p></div><div><h3>Products</h3>' + PRODUCTS.filter(function (p) { return !p.out; }).slice(0, 5).map(function (p) { return '<a href="product.html?id=' + p.id + '">' + p.name + '</a>'; }).join('') + '</div><div><h3>Choose</h3><a href="index.html#finder">Chair finder</a><a href="index.html#compare">Compare models</a><a href="index.html#reviews">Video reviews</a></div><div><h3>Visit and help</h3><a href="dealers.html">Find a dealer</a><a href="index.html#events">Events</a><a href="index.html#questions">Returns and warranty</a></div></div><p class="small">Redesign concept by JT FlowOps. Forcemech names, photos, videos, prices and specs belong to Forcemech International LLC and were read from forcemech.com on December 17, 2026. This site takes no orders.</p></div>';
  if (!simple) {
    var nav = h.querySelector('.nav'), mb = h.querySelector('.mega-b'), bu = h.querySelector('.burger'), t;
    var set = function (o) { nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); };
    mb.onclick = function () { set(!nav.classList.contains('open')); };
    if (matchMedia('(hover:hover)').matches) { mb.onmouseenter = function () { clearTimeout(t); t = setTimeout(function () { set(true); }, 90); }; nav.onmouseleave = function () { clearTimeout(t); t = setTimeout(function () { set(false); }, 220); }; nav.onmouseenter = function () { clearTimeout(t); }; h.querySelectorAll('.nav nav a').forEach(function (a) { a.onmouseenter = function () { clearTimeout(t); set(false); }; }); mb.onclick = function () { set(true); }; }
    addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (nav.classList.contains('open')) { set(false); mb.focus(); } mobSet(false); } });
    document.addEventListener('click', function (e) { if (!nav.contains(e.target)) set(false); });
    h.querySelector('.mega').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) { h.querySelectorAll('[data-k]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); document.getElementById('mega-g').innerHTML = menuCards(b.dataset.k); } else if (e.target.closest('a')) set(false); });
    var mob = document.getElementById('mob'), mobSet = function (o) { mob.classList.toggle('on', o); bu.setAttribute('aria-expanded', o); bu.innerHTML = o ? ICON.close : ICON.menu; document.documentElement.style.overflow = o ? 'hidden' : ''; };
    bu.onclick = function () { mob.style.top = nav.getBoundingClientRect().bottom + 'px'; mobSet(!mob.classList.contains('on')); }; mob.onclick = function (e) { if (e.target.closest('a')) mobSet(false); };
    h.querySelector('.cart-b').onclick = Cart.open;
    var sc = function () { nav.classList.toggle('stuck', scrollY > 60); }; sc(); addEventListener('scroll', sc, { passive: true });
  }
  motion(); document.querySelectorAll('[data-rail]').forEach(rail); Demo.flush();
});
/* ---------- Carousel: swipe, drag, arrows, keyboard ---------- */
function rail(r) {
  var box = r.querySelector('.rail'), prev = r.querySelector('.prev'), next = r.querySelector('.next'), bar = r.querySelector('.bar i'); if (!box || r._on) return; r._on = 1;
  prev.innerHTML = ICON.left; next.innerHTML = ICON.right;
  var step = function () { var c = box.children; return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : box.clientWidth; };
  var go = function (d) { box.scrollBy({ left: d * step(), behavior: RM ? 'auto' : 'smooth' }); }; prev.onclick = function () { go(-1); }; next.onclick = function () { go(1); };
  var up = function () { var mx = box.scrollWidth - box.clientWidth; prev.disabled = box.scrollLeft < 4; next.disabled = box.scrollLeft > mx - 4; if (bar) { var w = Math.min(1, box.clientWidth / box.scrollWidth); bar.style.width = w * 100 + '%'; bar.style.transform = 'translateX(' + (mx ? box.scrollLeft / mx * (1 / w - 1) * 100 : 0) + '%)'; } };
  box.addEventListener('scroll', up, { passive: true }); addEventListener('resize', up); up();
  var x0 = null, s0, moved; box.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button) return; x0 = e.clientX; s0 = box.scrollLeft; moved = 0; });
  addEventListener('pointermove', function (e) { if (x0 === null) return; var d = e.clientX - x0; if (Math.abs(d) > 5) { moved = 1; box.classList.add('drag'); } if (moved) box.scrollLeft = s0 - d; });
  addEventListener('pointerup', function () { if (x0 === null) return; x0 = null; if (moved) { var st = step(); box.scrollTo({ left: Math.round(box.scrollLeft / st) * st, behavior: RM ? 'auto' : 'smooth' }); setTimeout(function () { box.classList.remove('drag'); }, 380); } });
  box.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
}
/* ---------- Motion: reveal once, count up once ---------- */
function motion() {
  var els = document.querySelectorAll('[data-r]'), nums = document.querySelectorAll('[data-count]');
  if (RM || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('mo');
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -12% 0px' }); els.forEach(function (e) { io.observe(e); });
  var fmt = function (n) { return Math.round(n).toLocaleString('en-US'); };
  var no = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; no.unobserve(e.target); var t = e.target, n = +t.dataset.count, s = performance.now(), run = function (k) { var p = Math.min(1, (k - s) / 1500), v = 1 - Math.pow(1 - p, 4); t.textContent = fmt(n * v) + (t.dataset.suf || ''); if (p < 1) requestAnimationFrame(run); }; requestAnimationFrame(run); }); }, { threshold: .6 }); nums.forEach(function (e) { no.observe(e); });
}
/* ---------- Nearest dealers: ZIP, state or city ---------- */
var ABBR = { AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware', FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina', SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont', VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming' };
function miles(a, b, c, d) { var r = Math.PI / 180, x = Math.sin((c - a) * r / 2), y = Math.sin((d - b) * r / 2); return 7917.5 * Math.asin(Math.sqrt(x * x + Math.cos(a * r) * Math.cos(c * r) * y * y)); }
function findDealers(q) {
  q = (q || '').trim(); var z = /^\d{5}$/.test(q) && ZIP3[q.slice(0, 3)], up = q.toUpperCase(), st = ABBR[up] ? up : Object.keys(ABBR).filter(function (k) { return ABBR[k].toUpperCase() === up; })[0];
  if (z) return { kind: 'zip', at: z, list: DEALERS.map(function (d) { return Object.assign({ mi: Math.max(1, Math.round(miles(z[0], z[1], d.lat, d.lon))) }, d); }).sort(function (a, b) { return a.mi - b.mi; }) };
  if (st) return { kind: 'state', name: ABBR[st], list: DEALERS.filter(function (d) { return d.state === st; }) };
  if (q.length > 2 && !/^\d/.test(q)) { var l = DEALERS.filter(function (d) { return (d.city + ', ' + d.state + ' ' + d.name).toUpperCase().indexOf(up.replace(/,? +[A-Z]{2}$/, '')) > -1; }); if (l.length) return { kind: 'text', list: l }; }
  return { kind: /^\d/.test(q) ? 'badzip' : 'none', list: [] };
}
function mapSVG(cls) { return '<svg class="' + cls + '" viewBox="60 5 900 600" role="img" aria-label="Map of the United States with dealer locations">' + STATES.map(function (s) { return '<path d="' + s[1] + '"/>'; }).join('') + '<g class="pins">' + DEALERS.map(function (d, i) { return '<circle class="pin" data-d="' + i + '" cx="' + d.x + '" cy="' + d.y + '" r="7" style="animation-delay:' + (i * .17 % 2.4) + 's"/>'; }).join('') + '</g><g class="me"></g></svg>'; }
