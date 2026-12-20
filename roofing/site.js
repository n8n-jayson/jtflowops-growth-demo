var m = Demo.money, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
var ITEMS = { tune: { name: 'Roof tune-up', note: 'One visit, up to 2 hours', price: 249 }, plan: { name: 'Roof care plan', note: 'First month, then $29 a month', price: 29 }, vent: { name: 'Roof vent check', note: 'Added to the same visit', price: 79 }, dealVent: { name: 'Roof vent check', note: 'December deal: included free', price: 0 } };
var LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M2 18 16 5l14 13" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linejoin="round"/><path d="M9 17.5 16 11l7 6.5V27H9z" fill="var(--amber)"/></svg><span>Aguirres Roofing</span>';
var PHONE = '(409) 665-8054', TEL = 'tel:+14096658054', GMAP = 'https://www.google.com/maps/place/?q=place_id:ChIJARzNU_StmW0Rgr3yQ4_GrlA';
function total(o) { return o.lines.reduce(function (a, l) { return a + l.price; }, 0); }
function sumHTML(o, t) { return '<h2 style="font-size:24px;margin:0 0 6px">' + t + '</h2>' + o.lines.map(function (l) { return '<div class="line"><b>' + l.name + '<small>' + l.note + '</small></b><span>' + m(l.price) + '</span></div>'; }).join('') + '<div class="tot"><span>Total today</span><span>' + m(total(o)) + '</span></div>'; }
document.addEventListener('DOMContentLoaded', function () {
  var h = document.getElementById('top'), simple = h.hasAttribute('data-simple');
  h.innerHTML = '<a class="skip" href="#main">Skip to content</a><div class="demo-bar"><div class="wrap"><span><b>Website concept for Aguirres Roofing LLC</b>, made by JT FlowOps. Not their official site, and bookings here aren’t sent. To reach Aguirres, call <a href="' + TEL + '">' + PHONE + '</a>.</span><a href="../index.html">All demos</a></div></div><div class="nav"><div class="wrap"><a class="logo" href="index.html">' + LOGO + '</a>' +
    (simple ? '<span class="secure">Demo booking</span>' : '<nav aria-label="Main"><a href="index.html#services">Services</a><a href="index.html#reviews">Reviews</a><a href="index.html#storm">Storm help</a><a href="index.html#quiz">Roof check</a></nav><a class="btn sm call" href="' + TEL + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.1 6.1l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" fill="none" stroke="currentColor" stroke-width="2"/></svg>' + PHONE + '</a><button type="button" class="deal-b" aria-haspopup="dialog">December deal</button><a class="btn btn-l sm" href="checkout.html" data-book>Book a tune-up</a>') + '</div></div>';
  var f = document.getElementById('foot');
  if (f) f.innerHTML = '<div class="wrap fg"><div><a class="logo" href="index.html">' + LOGO + '</a><p>Roof repair, new roofs and storm help in North Houston.</p></div><div><h3>Call Alex</h3><p><a href="' + TEL + '">' + PHONE + '</a><br>Monday to Saturday, 9 AM to 6 PM<br>Closed Sunday</p></div><div><h3>Reviews</h3><p><a href="' + GMAP + '">5.0 on Google, 51 reviews</a><br>Based in Greenwood Village, North Houston</p></div></div><div class="wrap"><p class="legal"><a href="privacy.html">Privacy policy</a><a href="terms.html">Terms of use</a><button type="button" data-cookie-settings>Cookie settings</button></p><p class="small">Website concept by JT FlowOps for Aguirres Roofing LLC. Rating, hours, phone and price range come from the Aguirres Google listing on December 20, 2026. Tune-up, plan and vent check prices are samples. Stand-in photos via Unsplash, to be replaced with Aguirres job photos.</p></div>';
  wireBook(document);
  if (!simple) {
    h.querySelector('.deal-b').onclick = function () { dealPop(true); };
    dealPop(false); callBar(); reveal();
  }
  Demo.flush();
});

/* Booking buttons: start a demo booking. With the deal, the vent check is added free. */
function book(deal) {
  Demo.order('roofing', { no: 'DEMO-' + (1000 + Math.floor(Math.random() * 9000)), lines: deal ? [ITEMS.tune, ITEMS.dealVent] : [ITEMS.tune], deal: !!deal });
  Demo.go('roofing', 'checkout_start', { item: deal ? 'Roof tune-up, December deal' : 'Roof tune-up', value: 249 }, 'checkout.html');
}
function wireBook(root) { root.querySelectorAll('[data-book]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); book(a.hasAttribute('data-deal')); }; }); }

/* December deal window: once per visit, after the cookie choice, so two windows never stack */
function dealPop(force, wait) {
  var KEY = 'ag_deal_seen';
  try { if (!force && sessionStorage.getItem(KEY)) return; } catch (e) {}
  if (!force && window.DemoConsent && !DemoConsent.decided()) { document.addEventListener('demo-consent', function () { dealPop(false, 2600); }, { once: true }); return; }
  var d = document.getElementById('deal');
  if (!d) {
    d = document.createElement('dialog'); d.id = 'deal'; d.className = 'dp'; d.setAttribute('aria-labelledby', 'dp-h');
    d.innerHTML = '<div class="dp-in"><div class="dp-img"><img src="https://images.unsplash.com/photo-1635424709961-f3a150459ad4?auto=format&fit=crop&w=900&q=75" alt=""></div><div class="dp-t"><p class="dp-k">December deal <span>Sample offer</span></p><h2 id="dp-h">Free roof vent check with any tune-up</h2><p class="dp-p"><b>$249</b> tune-up, and the <s>$79</s> vent check is included.</p><p>Book before December 31. Cold fronts and winter rain find every weak spot, and a blocked vent traps damp air in the attic.</p><a class="btn btn-l" href="checkout.html" data-book data-deal>Book with the deal</a><button type="button" class="text-btn" data-x>Maybe later</button></div><button type="button" class="dp-x" data-x aria-label="Close the deal">×</button></div>';
    document.body.appendChild(d); wireBook(d);
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-x]')) d.close(); });
  }
  try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
  setTimeout(function () { if (!d.open) { d.showModal(); d.querySelector('.btn').focus(); } }, force ? 0 : (wait || 4000));
}

/* Call bar on phones: shown once the cookie choice is made, hidden while the demo strip is open */
function callBar() {
  var b = document.createElement('div'); b.className = 'cbar'; b.innerHTML = '<a href="' + TEL + '">Call Alex</a><a href="checkout.html" data-book>Book a tune-up</a>'; document.body.appendChild(b); wireBook(b);
  var up = function () { var hide = !(window.DemoConsent && DemoConsent.decided()) || !!document.querySelector('.dm'); b.classList.toggle('on', !hide); document.body.classList.toggle('has-cbar', !hide); };
  up(); document.addEventListener('demo-consent', up); new MutationObserver(up).observe(document.body, { childList: true });
}

/* Fade sections in once as they scroll into view, and count the numbers up once */
function reveal() {
  if (RM || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('mo');
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('[data-r]').forEach(function (el) { io.observe(el); });
  var no = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; no.unobserve(e.target); var t = e.target, n = +t.dataset.count, dec = +(t.dataset.dec || 0), s0 = performance.now(); (function run(k) { var p = Math.min(1, (k - s0) / 1300), v = 1 - Math.pow(1 - p, 4); t.textContent = (n * v).toFixed(dec); if (p < 1) requestAnimationFrame(run); })(s0); }); }, { threshold: .6 });
  document.querySelectorAll('[data-count]').forEach(function (el) { no.observe(el); });
}
