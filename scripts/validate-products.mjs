import fs from 'fs';

const raw = fs.readFileSync('E:\\web\\web35\\src\\lib\\data\\products.ts', 'utf-8');
const m = raw.match(/products:\s*Product\[\]\s*=\s*(\[[\s\S]*?\])\s*;\s*\n/);
const products = JSON.parse(m[1]);

console.log('Starting products:', products.length);

// Strict title-based validation per category
const titleValidators = {
  'pool-nets': (title, desc) => {
    const t = (title + ' ' + desc).toLowerCase();
    return t.includes('skimmer') || t.includes('leaf net') || t.includes('leaf rake') || t.includes('leaf scoop') || t.includes('pool net') || t.includes('pool rake') || t.includes('debris bag') || t.includes('skim guard') || t.includes('skimmer cover') || t.includes('skimmer basket') || t.includes('skimmer guard') || t.includes('skimmer closure') || t.includes('skimmer plug') || t.includes('skimmer weir') || t.includes('skimmer faceplate') || t.includes('skimmer gasket') || t.includes('skimmer lid') || t.includes('wall skimmer') || t.includes('thru-wall skimmer') || t.includes('vac plate') || t.includes('skim vac');
  },
  'pool-brushes': (title, desc) => {
    const t = (title + ' ' + desc).toLowerCase();
    return t.includes('brush') && !t.includes('brush ring') && !t.includes('brush climbing');
  },
  'pipe-cleaning': (title, desc) => {
    const t = (title + ' ' + desc).toLowerCase();
    return t.includes('fitting') || t.includes('valve') || t.includes('injector') || t.includes('flowmeter') || t.includes('union') || t.includes('adapter') || t.includes('coupling') || t.includes('elbow') || t.includes('clamp') || t.includes('o-ring') || t.includes('gasket') || t.includes('check valve') || t.includes('ball valve') || t.includes('multiport') || t.includes('eyeball') || t.includes('return') || t.includes('lock ring') || t.includes('sight glass') || t.includes('tailpiece') || t.includes('vac lock') || t.includes('safety wall fitting');
  },
  'pool-covers': (title, desc) => {
    const t = (title + ' ' + desc).toLowerCase();
    return t.includes('cover') || t.includes('solar blanket') || t.includes('air pillow') || t.includes('water bag') || t.includes('cover clip') || t.includes('cover pump') || t.includes('cover reel') || t.includes('duratherm');
  },
  'float-storage': (title, desc) => {
    const t = (title + ' ' + desc).toLowerCase();
    return (t.includes('float') && (t.includes('organizer') || t.includes('rack') || t.includes('caddy') || t.includes('holder') || t.includes('storage'))) || t.includes('noodle organizer') || t.includes('noodle rack') || t.includes('noodle caddy') || t.includes('deck box') || t.includes('storage bin') || t.includes('storage box');
  },
  'tool-racks': (title, desc) => {
    const t = (title + ' ' + desc).toLowerCase();
    return (t.includes('rack') || t.includes('holder') || t.includes('hanger') || t.includes('caddy') || t.includes('stand') || t.includes('mount') || t.includes('bracket') || t.includes('reel') || t.includes('pole')) && !t.includes('pool light') && !t.includes('valve') && !t.includes('standpipe') && !t.includes('filter') && !t.includes('pump') && !t.includes('heater');
  },
  'spa-tools': (title, desc) => {
    const t = (title + ' ' + desc).toLowerCase();
    return t.includes('spa') || t.includes('hot tub') || t.includes('thermometer') || t.includes('spa pillow') || t.includes('spa headrest') || t.includes('spa step') || t.includes('spa cover') || t.includes('spa filter') || t.includes('spa cartridge') || t.includes('spa jet') || t.includes('spa cleaner') || t.includes('spa brush') || t.includes('spa net') || t.includes('spa skimmer') || t.includes('spa wand') || t.includes('spa mitt') || t.includes('spa sponge') || t.includes('test strip') || t.includes('cold plunge');
  },
  'towel-organizers': (title, desc) => {
    const t = (title + ' ' + desc).toLowerCase();
    return t.includes('towel') || t.includes('robe hook') || t.includes('hook rack') || t.includes('garment hook') || t.includes('coat hook') || t.includes('towel rack') || t.includes('towel holder') || t.includes('towel hook') || t.includes('towel bar') || t.includes('towel stand') || t.includes('towel tree') || t.includes('towel caddy') || t.includes('towel shelf') || t.includes('towel ring') || t.includes('towel rail') || t.includes('towel warmer') || t.includes('safety ladder') || t.includes('ladder mat') || t.includes('step pad') || t.includes('pool step') || t.includes('spa step') || t.includes('handrail') || t.includes('rail cover') || t.includes('grab bar') || t.includes('pool fence') || t.includes('pool alarm') || t.includes('safety sign') || t.includes('pool sign') || t.includes('shepherd hook') || t.includes('life hook') || t.includes('first aid') || t.includes('strainer cover') || t.includes('safety ladder');
  },
};

// Filter products
const valid = [];
const removed = [];
for (const p of products) {
  const validator = titleValidators[p.category];
  if (validator && validator(p.title, p.description)) {
    valid.push(p);
  } else {
    removed.push({ slug: p.slug, title: p.title.slice(0, 60), cat: p.category });
  }
}

console.log('Valid:', valid.length, 'Removed:', removed.length);
removed.forEach(r => console.log(`  REMOVED: ${r.cat} | ${r.title}`));

// Count by category
const counts = {};
valid.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1; });
console.log('\nCategory counts:', counts);

// Remove categories with < 4 products
const minProducts = 4;
const catsToRemove = Object.entries(counts).filter(([_, count]) => count < minProducts).map(([cat]) => cat);
console.log('Categories to remove (< 4 products):', catsToRemove);

const finalProducts = valid.filter(p => !catsToRemove.includes(p.category));
const finalCounts = {};
finalProducts.forEach(p => { finalCounts[p.category] = (finalCounts[p.category] || 0) + 1; });
console.log('\nFinal products:', finalProducts.length, finalCounts);

// Verify anchor product exists
const anchor = finalProducts.find(p => p.slug === 'floating-spa-pool-thermometer');
console.log('Anchor product:', anchor ? 'FOUND' : 'MISSING');

// Mark featured
const featuredCats = ['pool-nets', 'pool-brushes', 'spa-tools', 'pool-covers', 'tool-racks', 'towel-organizers'];
for (const cat of featuredCats) {
  const inCat = finalProducts.filter(p => p.category === cat);
  if (inCat[0]) inCat[0].featured = true;
  if (inCat[1]) inCat[1].featured = true;
}

const ts = `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(finalProducts, null, 2)};

export function getProductBySlug(slug: string): Product | undefined { return products.find((p) => p.slug === slug); }
export function getProductsByCategory(category: string): Product[] { return products.filter((p) => p.category === category); }
export function getFeaturedProducts(): Product[] { return products.filter((p) => p.featured); }
export function getRelatedProducts(slug: string, limit = 4): Product[] { const product = getProductBySlug(slug); if (!product) return []; return products.filter((p) => p.category === product.category && p.slug !== slug).slice(0, limit); }
`;

fs.writeFileSync('E:\\web\\web35\\src\\lib\\data\\products.ts', ts);
console.log('\nWritten. Final count:', finalProducts.length);

// Output categories to remove for site.ts update
if (catsToRemove.length > 0) {
  console.log('\nCATS_TO_REMOVE:', JSON.stringify(catsToRemove));
}
