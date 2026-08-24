import fs from 'fs';
import path from 'path';

const raw = fs.readFileSync('E:\\web\\web35\\src\\lib\\data\\products.ts', 'utf-8');
const m = raw.match(/products:\s*Product\[\]\s*=\s*(\[[\s\S]*?\])\s*;\s*\n/);
const products = JSON.parse(m[1]);

console.log('Starting products:', products.length);

// Products to remove — misclassified, chemicals, or bad data
const removeSlugs = new Set([
  // Chemicals misclassified
  'hasa-81611-10-lbs-bag-diatomaceous-earth-powder',
  'lo-chlor-season-ready',
  'lo-chlor-polar-pure-cold-plunge-water-cleaner',
  'bioguard-sensify',
  'poolife-mpt-extra-system-kit',
  // Filter cartridges misclassified as float-storage
  'unicel-40-sqf-easyclear-cartridge-filter-cartridge-c-7442-40-sq-ft',
  'pentair-27002-0100s-plm100-replacement-cartridge',
  'pentair-27002-0200s-sta-rite-plm200-filter-cartridge',
  'pentair-59053700-center-core',
  'hayward-w3c250-star-clear-cartridge-pool-filter',
  // Parts that don't fit any category well
  'kunshan-alf-machinery-instru-mount-liquid-filled-psi-gauge-2-5-0-60psi-25-btm-88',
  'lochinvar-inlet-sensor-controls-gauges-cupro-nickel-heat-exchanger-100208553',
  'innovaplas-led-wall-light-solar-powered-9018',
  'maytronics-dolphin-long-gray-tracks-2-pack-9985006-r2',
  'maytronics-brush-climbing-grey-4-pack-brush-ring-sold-sep',
  'polaris-r0516800-floating-cable',
  'polaris-k10-bottom-with-bracket',
  'polaris-k23-all-purpose-debris-bag',
  'maytronics-6101656-r4-brush-climbing',
  'maytronics-6101640-r2-brush-climbing',
  // Short desc + 1 image combos
  'rola-chem-2-top-mount-flowmeter-570351t',
  'rola-chem-brass-injection-fitting-1-2-mnpt-527158',
  'rola-chem-orp-probe-heavy-duty-rola-chem-orp-sensor-0',
  '12-gpd-240v-rola-chem-pro-series-300-pump-conduit-543816',
  'rola-chem-injector-check-valve-521170',
  'rola-chem-pro-series-300-pump-cord-120v-38-gpd-543818',
  'chemtrol-orp-sensor-with-10-ccord-orp',
  'ph-probe-only-550135',
  'skimlite-3-piece-dual-lock-heavy-duty-pole-8-24-9024',
  'val-pak-10-x-15-molded-skimmer-cover-v50-113',
  'a-b-curved-aluminum-wall-brush-combo-stainless-steel-nylon-bristles-18-aab3004',
  // Closing packages misclassified
  '16-x32-oval-super-heavy-xxtreme-closing-package-widemouth-plate',
  '16-x32-oval-ultimate-closing-package-widemouth-plate',
  '16-x32-oval-supreme-closing-package-widemouth-plate',
  '14-x20-oval-super-heavy-xxtreme-closing-package-widemouth-plate',
  '14-x20-oval-ultimate-closing-package-widemouth-plate',
  '14-x20-oval-supreme-closing-package-widemouth-plate',
  '12-x21-oval-super-heavy-xxtreme-closing-package-widemouth-plate',
  '12-x21-oval-ultimate-closing-package-widemouth-plate',
  '12-x21-oval-supreme-closing-package-widemouth-plate',
]);

let cleaned = products.filter(p => !removeSlugs.has(p.slug));
console.log('After removing bad products:', cleaned.length);

// Fix short descriptions by generating from title + tags
cleaned.forEach(p => {
  if (!p.description || p.description.length < 50) {
    const tagsStr = (p.tags || []).join(', ');
    p.description = `${p.title}. This premium pool and spa maintenance product is designed for durability and performance. ${tagsStr ? `Features: ${tagsStr}.` : ''} Perfect for keeping your pool or spa in pristine condition year-round.`;
  }
});

// Count by category
const counts = {};
cleaned.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1; });
console.log('Category distribution:', counts);

// Check for any remaining issues
const remainingIssues = cleaned.filter(p => (!p.images || p.images.length < 1) || (!p.description || p.description.length < 50));
console.log('Remaining issues:', remainingIssues.length);

// Ensure featured products exist
const featuredCats = ['pool-nets', 'pool-brushes', 'spa-tools', 'pool-covers', 'tool-racks', 'towel-organizers'];
for (const cat of featuredCats) {
  const inCat = cleaned.filter(p => p.category === cat);
  if (inCat[0]) inCat[0].featured = true;
  if (inCat[1]) inCat[1].featured = true;
}

// Write back
const ts = `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(cleaned, null, 2)};

export function getProductBySlug(slug: string): Product | undefined { return products.find((p) => p.slug === slug); }
export function getProductsByCategory(category: string): Product[] { return products.filter((p) => p.category === category); }
export function getFeaturedProducts(): Product[] { return products.filter((p) => p.featured); }
export function getRelatedProducts(slug: string, limit = 4): Product[] { const product = getProductBySlug(slug); if (!product) return []; return products.filter((p) => p.category === product.category && p.slug !== slug).slice(0, limit); }
`;

fs.writeFileSync('E:\\web\\web35\\src\\lib\\data\\products.ts', ts);
console.log('Written. Final count:', cleaned.length);
