/* Names, prices and specs copied from forcemech.com on Dec 17, 2026. Photos load from Forcemech's own image server. */
var R2 = 'https://r2bucket.forcemech.com/';
var G20 = 'https://www.forcemech.com/_next/image?url=https%3A%2F%2Fr2bucket.forcemech.com%2Fmedia%2Fg20-pro-new-first-image.jpg&w=1080&q=75';
var PRODUCTS = [
  { id: 'g20-pro', name: 'Ultralite G20 PRO', kind: 'chair', sub: 'Carbon fiber folding wheelchair', price: 2999, was: 3599, img: G20, best: 'Lightest chair with specs listed', line: '25 lb without the battery, with side lights and a 300 Wh battery.',
    spec: { 'Weight without battery': '25 lb', 'Supports up to': '300 lb', 'Range': '12 miles', 'Top speed': '4.5 mph', 'Folded size': '29 × 10 × 28 in', 'Battery': '24V 12.5Ah, removable' } },
  { id: 'navigator-pro', name: 'Navigator PRO', kind: 'chair', sub: 'All-terrain folding wheelchair', price: 2598, was: 3399, img: R2 + 'storefront-images/navigator-pro-blue-wheelchair.webp', best: 'Highest weight capacity listed', line: 'Supports 400 lb and goes up to 18 miles on two batteries.',
    spec: { 'Weight without battery': '52 lb', 'Supports up to': '400 lb', 'Range': 'Up to 18 miles', 'Top speed': '4.5 mph', 'Folded size': '24 × 14 × 31 in', 'Battery': 'Two 24V 6.6Ah' } },
  { id: 'g10', name: 'Ultralite G10', kind: 'chair', sub: 'Classic carbon fiber wheelchair', price: 2799, was: 3999, img: R2 + 'storefront-images/ultralite-g10-blue-wheelchair.webp', line: 'The classic Ultralite, 25.8 lb without the battery.',
    spec: { 'Weight without battery': '25.8 lb', 'Supports up to': '300 lb', 'Range': '10 miles', 'Top speed': '4 mph', 'Folded size': '29 × 12 × 28 in', 'Battery': '24V 10Ah lithium' } },
  { id: 'g20', name: 'Ultralite G20', kind: 'chair', sub: 'Carbon fiber travel wheelchair', price: 2799, was: 3999, img: R2 + 'media/g20-blue-2.webp', line: 'Carbon fiber frame and a battery made for air and cruise travel.' },
  { id: 'carbon-f1', name: 'Carbon F1', kind: 'chair', sub: 'Quick-folding carbon fiber wheelchair', price: 2598, was: 3599, img: R2 + 'storefront-images/carbon-f1-blue-power-wheelchair.webp', line: '33 lb without the battery.', spec: { 'Weight without battery': '33 lb' } },
  { id: 'ark', name: 'ARK', kind: 'chair', sub: 'Full-comfort power wheelchair', price: 6999, was: 9999, img: R2 + 'storefront-images/electric-wheelchair-forcemech-ark-white-2.webp', line: 'The top of the Forcemech range.' },
  { id: 'liberty', name: 'Liberty', kind: 'scooter', sub: 'Four-wheel mobility scooter', price: 1349, was: 2349, img: R2 + 'storefront-images/mobility-scooter-forcemech-liberty-blue-3.webp', line: 'Padded seat, solid tires and up to 15 miles of range.', spec: { 'Range': 'Up to 15 miles', 'Top speed': '5 mph', 'Transport': 'Splits into 3 parts' } },
  { id: 'pathmate', name: 'PathMate', kind: 'scooter', sub: 'Folding travel scooter', price: 2149, was: 3099, img: R2 + 'storefront-images/mobility-scooter-forcemech-pathmate-gray-4.webp', line: '41 lb, folds quickly and runs on solid tires.', spec: { 'Weight': '41 lb' } },
  { id: 'traveler', name: 'Traveler', kind: 'scooter', sub: 'Folding travel scooter', price: 2999, img: R2 + 'storefront-images/traveler-blue-scooter.webp', line: 'Swappable battery, headlight and brake light.', spec: { 'Battery': '10Ah lithium, swappable' } }
];
var ADDONS = {
  battery: { name: 'Additional ForceMax battery', price: 499, was: 729, img: R2 + 'storefront-images/forcemax-replacement-battery.webp' },
  bag: { name: 'Powerchair travel bag', price: 159, was: 179, img: R2 + 'media/fm-website-powerchair-travel-front-20261102.webp' },
  cane: { name: 'GlowGuard Premium folding cane', price: 49, was: 69, img: R2 + 'storefront-images/glowguard-premium-matte-walking-cane.png' }
};
function byId(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0] || PRODUCTS[0]; }
var m = Demo.money;
/* Shared header and footer */
document.addEventListener('DOMContentLoaded', function () {
  var h = document.getElementById('top'), simple = h.hasAttribute('data-simple');
  h.innerHTML = '<a class="skip" href="#main">Skip to content</a><div class="demo-bar"><div class="wrap"><span><b>Redesign concept for Forcemech.</b> Demo only, no orders are taken. The real store is forcemech.com.</span><a href="../index.html">All demos</a></div></div>' +
    '<div class="nav"><div class="wrap"><a class="logo" href="index.html">FORCEMECH</a>' + (simple ? '<span class="secure">Demo checkout</span>' :
    '<nav aria-label="Main"><a href="index.html#chairs">Wheelchairs</a><a href="index.html#scooters">Scooters</a><a href="index.html#compare">Compare</a><a href="index.html#questions">Questions</a></nav><a class="btn btn-y sm" href="index.html#finder">Find my chair</a>') + '</div></div>';
  var f = document.getElementById('foot');
  if (f) f.innerHTML = '<div class="wrap"><a class="logo" href="index.html">FORCEMECH</a><p>Folding electric wheelchairs and scooters, based in Katy, Texas.</p><p class="small">Redesign concept by JT FlowOps. Product names, photos, prices and specs belong to Forcemech International LLC and were taken from forcemech.com on December 17, 2026. This page takes no orders.</p></div>';
  Demo.flush();
});
