var m = Demo.money;
var ITEMS = { tune: { name: 'Roof tune-up', note: 'One visit, up to 2 hours', price: 249 }, plan: { name: 'Roof care plan', note: 'First month, then $29 a month', price: 29 }, gutter: { name: 'Gutter cleaning', note: 'Added to the same visit', price: 99 } };
var LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M2 17 16 5l14 12" fill="none" stroke="currentColor" stroke-width="4"/><path d="M8 18v9h16v-9" fill="#cdf52b"/></svg>Lantern Oak Roofing';
function total(o) { return o.lines.reduce(function (a, l) { return a + l.price; }, 0); }
function sumHTML(o, t) { return '<h2 style="font-size:24px;margin:0 0 6px">' + t + '</h2>' + o.lines.map(function (l) { return '<div class="line"><b>' + l.name + '<small>' + l.note + '</small></b><span>' + m(l.price) + '</span></div>'; }).join('') + '<div class="tot"><span>Total today</span><span>' + m(total(o)) + '</span></div>'; }
document.addEventListener('DOMContentLoaded', function () {
  var h = document.getElementById('top'), simple = h.hasAttribute('data-simple');
  h.innerHTML = '<a class="skip" href="#main">Skip to content</a><div class="demo-bar"><div class="wrap"><span><b>Sample website.</b> Lantern Oak Roofing is a made-up company, and no bookings are taken.</span><a href="../index.html">All demos</a></div></div><div class="nav"><div class="wrap"><a class="logo" href="index.html">' + LOGO + '</a>' +
    (simple ? '<span class="secure">Demo booking</span>' : '<nav aria-label="Main"><a href="#services">Services</a><a href="#storm">Storm damage</a><a href="#costs">Costs</a><a href="#questions">Questions</a></nav><a class="btn btn-l sm" href="checkout.html" data-book>Book a tune-up</a>') + '</div></div>';
  var f = document.getElementById('foot');
  if (f) f.innerHTML = '<div class="wrap"><a class="logo" href="index.html">' + LOGO + '</a><p>Roof repair and replacement for Houston, Katy, Cypress, Sugar Land, Pearland and The Woodlands.</p><p class="small">Sample website by JT FlowOps. The company, services and prices on this site are made up for a demo. Photographs via Unsplash.</p></div>';
  document.querySelectorAll('[data-book]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); Demo.order('roofing', { no: 'DEMO-' + (1000 + Math.floor(Math.random() * 9000)), lines: [ITEMS.tune] }); Demo.go('roofing', 'checkout_start', { item: 'Roof tune-up', value: 249 }, 'checkout.html'); }; });
  Demo.flush();
});
