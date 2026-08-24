import fs from 'fs';

const raw = fs.readFileSync('E:\\web\\web35\\src\\lib\\data\\products.ts', 'utf-8');
const m = raw.match(/products:\s*Product\[\]\s*=\s*(\[[\s\S]*?\])\s*;\s*\n/);
const arr = JSON.parse(m[1]);

// Remove 2 mismatched products
const removeSlugs = [
  'hayward-sx240dnpak10-s240-pivot-lateral', // filter lateral part, not skimmer net
  'waterway-power-gunite-directional-int-229-7630g', // gunite jet, not spa tool
];

const filtered = arr.filter(p => !removeSlugs.includes(p.slug));
console.log('Before:', arr.length, 'After:', filtered.length);

const byCat = {};
filtered.forEach(p => { byCat[p.category] = (byCat[p.category] || 0) + 1; });
console.log('Distribution:', JSON.stringify(byCat));

// Verify no mismatches remain
let mismatches = 0;
filtered.forEach(p => {
  const t = p.title.toLowerCase();
  const c = p.category;
  let relevant = false;
  if (c === 'pool-nets') relevant = t.includes('skimmer') || t.includes('debris') || t.includes('leaf') || t.includes('net') || t.includes('weir') || t.includes('skim') || t.includes('collar') || t.includes('extension') || t.includes('basket') || t.includes('lid') || t.includes('cover');
  if (c === 'pipe-cleaning') relevant = t.includes('fitting') || t.includes('valve') || t.includes('injector') || t.includes('flowmeter') || t.includes('union') || t.includes('adapter') || t.includes('clamp') || t.includes('o-ring') || t.includes('gasket') || t.includes('pipe') || t.includes('elbow') || t.includes('coupling') || t.includes('schedule') || t.includes('lock') || t.includes('relief') || t.includes('tailpiece') || t.includes('sight') || t.includes('flex tube');
  if (c === 'pool-covers') relevant = t.includes('cover') || t.includes('duratherm') || t.includes('lifter') || t.includes('air pillow') || t.includes('water bag');
  if (c === 'spa-tools') relevant = t.includes('spa') || t.includes('hot tub') || t.includes('thermometer') || t.includes('pillow') || t.includes('headrest') || t.includes('jet') || t.includes('step') || t.includes('cold plunge');
  if (!relevant) { console.log('MISMATCH:', c, '|', p.title.slice(0, 70)); mismatches++; }
});
console.log('Remaining mismatches:', mismatches);

// Verify no issues
const issues = filtered.filter(p => (!p.images || p.images.length < 2) || (!p.description || p.description.length < 50));
console.log('Data issues:', issues.length);

const anchor = filtered.find(p => p.price >= 3.99 && p.price <= 6.99);
console.log('Anchor:', anchor ? anchor.title + ' $' + anchor.price : 'NOT FOUND');

const ts = `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(filtered, null, 2)};

export function getProductBySlug(slug: string): Product | undefined { return products.find((p) => p.slug === slug); }
export function getProductsByCategory(category: string): Product[] { return products.filter((p) => p.category === category); }
export function getFeaturedProducts(): Product[] { return products.filter((p) => p.featured); }
export function getRelatedProducts(slug: string, limit = 4): Product[] { const product = getProductBySlug(slug); if (!product) return []; return products.filter((p) => p.category === product.category && p.slug !== slug).slice(0, limit); }
`;

fs.writeFileSync('E:\\web\\web35\\src\\lib\\data\\products.ts', ts);
console.log('Written. Final count:', filtered.length);
