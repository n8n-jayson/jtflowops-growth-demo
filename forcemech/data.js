/* Names, prices and specs read from forcemech.com on December 17, 2026. Photos and videos load from Forcemech's own servers.
   This file is shared: the website reads it, and backend/server.js reads it to check every price. */
var FM = 'https://www.forcemech.com', R2 = 'https://r2bucket.forcemech.com/', SI = R2 + 'storefront-images/', HP = FM + '/images/homepage/';
var G = FM + '/images/g20-pro-seo/carbon-fiber-electric-wheelchair-forcemech-ultralite-g20-pro-';
var PRODUCTS = [
  { id: 'g20-pro', name: 'Ultralite G20 PRO', short: 'G20 PRO', kind: 'chair', tag: 'Flagship', sub: 'Carbon fiber folding wheelchair', price: 2999, was: 3599, img: G + 'blue-front.webp', photo: HP + 'folding-electric-wheelchair-forcemech-ultralite-g20-pro-city-window-sunset-square.webp', line: '25 lb without the battery, with side lights and a brake light.',
    colors: [
      { id: 'blue', name: 'Sapphire Azure Blue', hex: '#2c48c9', img: G + 'blue-front.webp' }, { id: 'black', name: 'Midnight Carbon Black', hex: '#26282a', img: G + 'black-gold-front.webp' },
      { id: 'purple', name: 'Imperial Violet Purple', hex: '#6d2fa3', img: G + 'purple-front.jpg' }, { id: 'red', name: 'Crimson Forge Red', hex: '#a3252f', img: G + 'red-front.jpg' }],
    gallery: [SI + 'g20-pro-folding-car-loading.jpg', R2 + 'media/fanghuasuo2.webp', R2 + 'media/suoche.webp', SI + 'g20-pro-outdoor-dining.jpg'],
    s: { weight: 25, cap: 300, range: 12, speed: 4.5, folded: '29 × 10 × 28 in', battery: '24V 12.5Ah, removable', seat: '18 in' } },
  { id: 'navigator-pro', name: 'Navigator PRO', short: 'Navigator PRO', kind: 'chair', tag: 'All-terrain', sub: 'All-terrain folding wheelchair', price: 2598, was: 3399, img: SI + 'navigator-pro-blue-wheelchair.webp', photo: HP + 'foldable-power-wheelchair-forcemech-navigator-pro-mountain-path-square.webp', line: 'Supports 400 lb and goes up to 18 miles on two batteries.', s: { weight: 52, cap: 400, range: 18, speed: 4.5, folded: '24 × 14 × 31 in', battery: 'Two 24V 6.6Ah' } },
  { id: 'g20', name: 'Ultralite G20', short: 'G20', kind: 'chair', tag: 'Travel', sub: 'Carbon fiber travel wheelchair', price: 2799, was: 3999, img: R2 + 'media/g20-blue-2.webp', photo: HP + 'portable-electric-wheelchair-forcemech-ultralite-g20-purple-glass-building-plaza-square.webp', line: '25 lb without the battery, with a 12-mile range.', s: { weight: 25, cap: 300, range: 12, speed: 4.5, folded: '29 × 10 × 28 in', battery: '24V 12.5Ah', seat: '18 in' } },
  { id: 'carbon-f1', name: 'Carbon F1', short: 'Carbon F1', kind: 'chair', tag: 'The original', sub: 'Carbon fiber folding wheelchair', price: 2598, was: 3599, img: SI + 'carbon-f1-blue-power-wheelchair.webp', line: 'Forcemech’s first carbon fiber chair, with a removable battery.', s: { weight: 33, cap: 300, range: 10, speed: 4, folded: '28 × 24 × 13 in', battery: '24V 10Ah, removable' } },
  { id: 'ark', name: 'ARK', short: 'ARK', kind: 'chair', tag: 'Luxury', sub: 'Full-comfort power wheelchair', price: 6999, was: 9999, img: SI + 'electric-wheelchair-forcemech-ark-white-2.webp', line: 'A headrest, a wide 19-inch seat and up to 15 miles of range.', s: { weight: 90, cap: 330, range: 15, speed: 4, battery: '24V 16Ah lithium', seat: '19 in' } },
  { id: 'pathmate', name: 'PathMate', short: 'PathMate', kind: 'scooter', tag: 'Folding', sub: 'Folding mobility scooter', price: 2149, was: 3099, img: SI + 'mobility-scooter-forcemech-pathmate-gray-4.webp', photo: HP + 'mobility-scooter-forcemech-pathmate-coastal-path-dusk-square.webp', line: '41 lb, folds quickly and runs on solid tires.', s: { weight: 41, cap: 300, range: 15, speed: 4, battery: 'Two 12Ah' } },
  { id: 'liberty', name: 'Liberty', short: 'Liberty', kind: 'scooter', tag: 'Best price', sub: 'Four-wheel mobility scooter', price: 1099, was: 2349, img: SI + 'mobility-scooter-forcemech-liberty-blue-3.webp', line: 'Padded seat, front basket and up to 15 miles of range.', s: { weight: 78, cap: 310, range: 15, speed: 5, folded: 'Splits into 3 parts', battery: 'Two 12Ah' } },
  { id: 'traveler', name: 'Traveler', short: 'Traveler', kind: 'scooter', tag: 'Compact', sub: 'Folding travel scooter', price: 2999, img: SI + 'traveler-blue-scooter.webp', line: 'Swappable battery, headlight and brake light.', s: { weight: 38, cap: 275, range: 6.2, speed: 4.35, folded: '40 × 18 × 16.5 in', battery: '10Ah, swappable' } },
  { id: 'g10', name: 'Ultralite G10', short: 'G10', kind: 'chair', tag: 'Out of stock', out: true, sub: 'Classic carbon fiber wheelchair', price: 2799, was: 3999, img: SI + 'ultralite-g10-blue-wheelchair.webp', line: 'The classic Ultralite. Out of stock, so look at the G20 instead.', s: { weight: 25.8, cap: 300, range: 10, speed: 4, folded: '29 × 12 × 28 in', battery: '24V 10Ah lithium' } }
];
var ADDONS = {
  battery: { id: 'battery', name: 'Additional ForceMax battery', price: 499, was: 729, img: SI + 'forcemax-replacement-battery.webp' },
  bag: { id: 'bag', name: 'Powerchair travel bag', price: 159, was: 179, img: R2 + 'media/fm-website-powerchair-travel-front-20261102.webp' },
  cane: { id: 'cane', name: 'GlowGuard Premium folding cane', price: 49, was: 69, img: SI + 'glowguard-premium-matte-walking-cane.png' }
};
/* Accessories as listed on forcemech.com, December 20, 2026 (menu and product pages) */
var ACCESSORIES = [
  { name: 'ForceMax® Battery', price: 729, img: SI + 'forcemax-replacement-battery.webp', url: FM + '/products/extra-forcemax-battery' },
  { name: 'Travel Bag', price: 179, img: R2 + 'media/fm-website-powerchair-travel-front-20261102.webp', url: FM + '/products/powerchair-travel-bag' },
  { name: 'Bluetooth Controller', price: 179, img: SI + 'powerchair-bluetooth-remote-control.webp', url: FM + '/products/wireless-bluetooth-remote-controller' },
  { name: 'Battery Storage', price: 49, img: FM + '/images/accessories/design-2x/battery-gallery-front.webp', url: FM + '/products/battery-storage-bag' },
  { name: 'Cup Holder', price: 38.99, img: FM + '/images/accessories/design-2x/cup-holder-front.webp', url: FM + '/products/cup-holder' },
  { name: 'Side Bag', price: 128.99, img: FM + '/images/accessories/design-2x/side-bag-1.webp', url: FM + '/products/wheelchair-side-bag', badge: 'Preorder', note: 'Ships late January' }
];
/* Models with only a studio photo get a studio set: a light backdrop, a floor line and a soft shadow under the wheels. The photo itself is Forcemech's, unchanged. */
// Best-seller scenes. The product photo is Forcemech's own transparent cutout, untouched.
// bf: where the lowest wheel ends (share of image height). w: wheel contact points [x, y, width, strength] in the 1000px image.
var SCENES = {
  'carbon-f1': { bg: 'photo-1783768813779-034fdfe2487d', bs: 'auto 150%', bp: '50% 92%', bf: .908, w: [[160, 890, 72], [484, 908, 79], [791, 881, 76], [358, 855, 15, .5]] },
  'ark': { bg: 'photo-1770736158887-9a0f3702416e', bs: 'auto 165%', bp: '40% 100%', bf: .993, w: [[176, 968, 114], [447, 993, 93], [566, 942, 36, .6], [800, 961, 95]] },
  'liberty': { bg: 'photo-1620671441767-b51698301f7e', bs: 'auto 175%', bp: '50% 100%', bf: .884, w: [[174, 768, 40], [418, 767, 96, .45], [603, 884, 28], [736, 807, 45], [822, 810, 34]] },
  'traveler': { bg: 'photo-1667747812164-ff6ac58037cc', bs: 'auto 170%', bp: '80% 100%', bf: .994, w: [[129, 944, 68], [402, 934, 84], [572, 994, 83], [891, 974, 83], [273, 897, 19, .5], [709, 939, 30, .5]] }
};
var STUDIO = [];
var SPECS = [['weight', 'Weight without battery', ' lb', 'low'], ['cap', 'Supports up to', ' lb', 'high'], ['range', 'Range per charge', ' miles', 'high'], ['speed', 'Top speed', ' mph', ''], ['folded', 'Folded size', '', ''], ['battery', 'Battery', '', ''], ['seat', 'Seat width', '', '']];
function byId(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0] || PRODUCTS[0]; }
if (typeof module !== 'undefined') module.exports = { PRODUCTS: PRODUCTS, ADDONS: ADDONS };
