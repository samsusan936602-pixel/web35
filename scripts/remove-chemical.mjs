import fs from 'fs';

const raw = fs.readFileSync('E:\\web\\web35\\src\\lib\\data\\products.ts', 'utf-8');
const m = raw.match(/products:\s*Product\[\]\s*=\s*(\[[\s\S]*?\])\s*;\s*\n/);
const arr = JSON.parse(m[1]);

// Remove the chemical product
const filtered = arr.filter(p => p.slug !== 'lo-chlor-polar-pure-cold-plunge-water-cleaner');
console.log('Before:', arr.length, 'After:', filtered.length);

const byCat = {};
filtered.forEach(p => { byCat[p.category] = (byCat[p.category] || 0) + 1; });
console.log('Cats:', JSON.stringify(byCat));

const ts = `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(filtered, null, 2)};

export function getProductBySlug(slug: string): Product | undefined { return products.find((p) => p.slug === slug); }
export function getProductsByCategory(category: string): Product[] { return products.filter((p) => p.category === category); }
export function getFeaturedProducts(): Product[] { return products.filter((p) => p.featured); }
export function getRelatedProducts(slug: string, limit = 4): Product[] { const product = getProductBySlug(slug); if (!product) return []; return products.filter((p) => p.category === product.category && p.slug !== slug).slice(0, limit); }
`;

fs.writeFileSync('E:\\web\\web35\\src\\lib\\data\\products.ts', ts);
console.log('Written.');
