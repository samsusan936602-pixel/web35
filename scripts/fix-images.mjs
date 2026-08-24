import fs from 'fs';

const raw = fs.readFileSync('E:\\web\\web35\\src\\lib\\data\\products.ts', 'utf-8');
const m = raw.match(/products:\s*Product\[\]\s*=\s*(\[[\s\S]*?\])\s*;\s*\n/);
let arr = JSON.parse(m[1]);
console.log('Starting:', arr.length);

// 1. Remove chemical product
arr = arr.filter(p => p.slug !== 'lo-chlor-polar-pure-cold-plunge-water-cleaner');
console.log('After removing chemical:', arr.length);

// 2. Deduplicate images within each product
arr.forEach(p => {
  p.images = [...new Set(p.images)];
});

// 3. Remove products with < 2 unique images
const beforeCount = arr.length;
arr = arr.filter(p => p.images.length >= 2);
console.log(`After removing 1-unique-image products: ${arr.length} (removed ${beforeCount - arr.length})`);

// 4. For DuraTherm spa covers — they share dimension diagrams across variants.
// Keep only products that have at least 1 product-specific image (not a shared dimension diagram)
const sharedImgPatterns = [
  'spa-cover-8-side-dimensions',
  'spa-cover-round-dimensions',
  'spa-cover-square-dimensions',
  'spa-cover-skirt-measuring',
];

// Count how many unique product-specific images each product has
arr = arr.filter(p => {
  const productSpecific = p.images.filter(img => 
    !sharedImgPatterns.some(pattern => img.toLowerCase().includes(pattern))
  );
  return productSpecific.length >= 1;
});
console.log('After filtering shared-diagram-only products:', arr.length);

// 5. Recount
const byCat = {};
arr.forEach(p => { byCat[p.category] = (byCat[p.category] || 0) + 1; });
console.log('Distribution:', JSON.stringify(byCat));

// 6. Verify all have 2+ unique images
const issues = arr.filter(p => p.images.length < 2);
console.log('Products with <2 unique images:', issues.length);

// 7. Check for cross-product image sharing
const imgMap = {};
arr.forEach(p => p.images.forEach(img => {
  if (!imgMap[img]) imgMap[img] = [];
  imgMap[img].push(p.slug);
}));
const crossShared = Object.entries(imgMap).filter(([_, users]) => users.length > 1);
console.log('Cross-product shared images:', crossShared.length);
if (crossShared.length > 0) {
  // For products sharing images, keep only unique-to-product images + 1 shared
  arr.forEach(p => {
    const unique = p.images.filter(img => imgMap[img].length === 1);
    const shared = p.images.filter(img => imgMap[img].length > 1);
    // Keep all unique + first shared as a dimension ref
    p.images = [...unique, ...shared.slice(0, 1)];
  });
  // Re-check
  const stillIssues = arr.filter(p => p.images.length < 2);
  console.log('After dedup cross-shared, <2 images:', stillIssues.length);
  if (stillIssues.length > 0) {
    arr = arr.filter(p => p.images.length >= 2);
    console.log('After removing those:', arr.length);
  }
}

// Final stats
const finalByCat = {};
arr.forEach(p => { finalByCat[p.category] = (finalByCat[p.category] || 0) + 1; });
console.log('\nFinal:', arr.length, JSON.stringify(finalByCat));

// Verify anchor
const anchor = arr.find(p => p.price >= 3.99 && p.price <= 6.99);
console.log('Anchor:', anchor ? `${anchor.title} $${anchor.price}` : 'NOT FOUND');

// Print all products
console.log('\n=== ALL PRODUCTS ===');
arr.forEach(p => {
  const uniqImgs = [...new Set(p.images)].length;
  console.log(`${p.category.padEnd(15)} | ${uniqImgs}img | $${String(p.price).padEnd(8)} | ${p.title.slice(0,60)}`);
});

// Write
const ts = `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(arr, null, 2)};

export function getProductBySlug(slug: string): Product | undefined { return products.find((p) => p.slug === slug); }
export function getProductsByCategory(category: string): Product[] { return products.filter((p) => p.category === category); }
export function getFeaturedProducts(): Product[] { return products.filter((p) => p.featured); }
export function getRelatedProducts(slug: string, limit = 4): Product[] { const product = getProductBySlug(slug); if (!product) return []; return products.filter((p) => p.category === product.category && p.slug !== slug).slice(0, limit); }
`;

fs.writeFileSync('E:\\web\\web35\\src\\lib\\data\\products.ts', ts);
console.log('\nWritten.');
