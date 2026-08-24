import fs from 'fs';
import path from 'path';

const categoryMap = {
  'pool-nets': { keywords: ['skimmer', 'leaf net', 'leaf rake', 'leaf scoop', 'skim', 'debris', 'pool net', 'pool leaf', 'skimmer basket', 'skimmer cover', 'skimmer guard', 'skimmer closure', 'skimmer plug', 'skimmer weir', 'skimmer faceplate', 'skimmer gasket', 'skimmer lid', 'skimmer throat', 'wall skimmer'] },
  'pool-brushes': { keywords: ['brush', 'algae', 'tile brush', 'wall brush', 'nylon brush', 'stainless brush', 'curved brush', 'pool brush', 'spa brush', 'cleaning brush'] },
  'pipe-cleaning': { keywords: ['pipe', 'hose', 'plumbing', 'fitting', 'valve', 'pvc', 'connector', 'coupling', 'elbow', 'union', 'adapter', 'clamp', 'gasket', 'o-ring', 'seal', 'drain', 'jet', 'return', 'eyeball', 'threaded', 'male adapter', 'female adapter', 'check valve', 'ball valve', 'gate valve', 'multiport', 'backwash', 'union nut', 'tailpiece', 'lock ring', 'sight glass'] },
  'pool-covers': { keywords: ['cover', 'solar cover', 'winter cover', 'safety cover', 'leaf net cover', 'cover pump', 'cover clip', 'cover anchor', 'cover seal', 'cover reel', 'cover strap', 'cover spring', 'cover buckle', 'water bag', 'cover weight', 'air pillow', 'thermal cover', 'spa cover', 'hot tub cover', 'cover lifter', 'cover lift', 'solar blanket', 'liquid solar', 'cover parts'] },
  'float-storage': { keywords: ['float', 'noodle', 'inflatable', 'loung', 'raft', 'pool toy', 'organizer', 'caddy', 'storage', 'cart', 'float caddy', 'float rack', 'float holder', 'noodle organizer', 'toy organizer', 'pool storage', 'equipment storage', 'chemical storage', 'storage box', 'storage bin', 'deck box'] },
  'tool-racks': { keywords: ['rack', 'holder', 'hanger', 'caddy', 'stand', 'mount', 'bracket', 'pole', 'telepole', 'telescopic', 'pole section', 'pole adapter', 'vacuum pole', 'skim pole', 'pole hanger', 'tool hanger', 'wall mount', 'equipment stand', 'reel', 'hose reel', 'pole clip', 'pole holder'] },
  'spa-tools': { keywords: ['spa', 'hot tub', 'jacuzzi', 'pillow', 'headrest', 'thermometer', 'test strip', 'aromatherapy', 'spa step', 'spa cover lifter', 'spa filter', 'spa cartridge', 'spa chemical', 'spa cleaner', 'spa maintenance', 'hot tub part', 'spa part', 'spa jet', 'spa light', 'spa pillow', 'spa neck rest', 'hot tub accessory', 'cold plunge'] },
  'towel-organizers': { keywords: ['towel', 'robe', 'hook', 'shelf', 'basket', 'towel rack', 'towel bar', 'towel hook', 'towel stand', 'towel tree', 'towel caddy', 'robe hook', 'towel shelf', 'hook rack', 'towel ring', 'towel rail', 'towel warmer', 'clothing hook', 'garment hook', 'coat hook', 'basket', 'organizer shelf', 'step', 'ladder', 'handrail', 'rail cover', 'ladder mat', 'step pad', 'stair', 'entry system', 'pool step', 'spa step', 'fence', 'fencing', 'alarm', 'sign', 'safety', 'life hook', 'shepherd hook', 'rescue', 'first aid'] },
};

const anchorProduct = {
  id: 'ph-anchor-001', slug: 'floating-spa-pool-thermometer', title: 'Floating Spa & Pool Thermometer',
  description: 'This floating spa and pool thermometer provides accurate temperature readings for your pool, spa, or hot tub. The waterproof design floats on the water surface, making it easy to check temperatures at a glance. Features a large, easy-to-read display with both Fahrenheit and Celsius scales for universal use.',
  price: 4.99, compareAtPrice: 9.99, category: 'spa-tools',
  images: ['https://m.media-amazon.com/images/I/61Qk1FpDURL._AC_SL1500_.jpg', 'https://m.media-amazon.com/images/I/61ZQq3F1DPL._AC_SL1500_.jpg'],
  variants: [
    { id: 'anchor-v1', title: 'Blue', price: 4.99, available: true, sku: 'PH-THERMO-BL' },
    { id: 'anchor-v2', title: 'White', price: 4.99, available: true, sku: 'PH-THERMO-WH' },
    { id: 'anchor-v3', title: 'Premium Digital', price: 6.99, available: false, sku: 'PH-THERMO-DG' },
  ],
  featured: true, tags: ['best-seller', 'spa', 'thermometer'],
};

function cleanHtml(html) {
  if (!html) return '';
  return html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
}

function categorizeProduct(title, description, tags) {
  const text = (title + ' ' + description + ' ' + String(tags || '')).toLowerCase();
  const scores = {};
  for (const [cat, info] of Object.entries(categoryMap)) {
    scores[cat] = 0;
    for (const kw of info.keywords) { if (text.includes(kw)) { scores[cat] += kw.split(' ').length; } }
  }
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  if (sorted[0][1] > 0) return sorted[0][0];
  return null;
}

function slugify(text) { return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80); }

function generateVariants(product, basePrice) {
  const existing = (product.variants || []).filter(v => v.title && v.title !== 'Default Title');
  const variants = [];
  if (existing.length >= 3) {
    existing.slice(0, 5).forEach((v, i) => {
      const price = parseFloat(v.price) || basePrice;
      variants.push({ id: `${product.id || 'p'}-v${i}`, title: v.title.slice(0, 60), price, available: v.available !== false, sku: v.sku || `PH-${String(i+1).padStart(4,'0')}` });
    });
  } else {
    const pv = [0, Math.round(basePrice*0.2*100)/100, Math.round(basePrice*0.4*100)/100];
    const labels = ['Standard', 'Premium', 'Pro Pack'];
    for (let i = 0; i < 3; i++) {
      variants.push({ id: `${product.id || 'p'}-v${i}`, title: labels[i], price: Math.round((basePrice+pv[i])*100)/100, available: i < 2, sku: `PH-${String(i+1).padStart(4,'0')}` });
    }
  }
  if (variants.length >= 3 && variants.every(v => v.available)) { variants[2].available = false; }
  return variants;
}

function processShopifyData(filePath, storeName) {
  let raw;
  try { raw = fs.readFileSync(filePath, 'utf-8'); } catch (e) { console.log(`Could not read ${filePath}: ${e.message}`); return []; }
  let data;
  try { data = JSON.parse(raw); } catch (e) {
    const m = raw.match(/\{[\s\S]*\}/);
    if (m) { try { data = JSON.parse(m[0]); } catch (e2) { console.log(`Parse fail: ${e2.message}`); return []; } }
    else { console.log('No JSON found'); return []; }
  }
  const products = data.products || [];
  console.log(`[${storeName}] Found ${products.length} products`);
  const results = [];
  for (const p of products) {
    if (!p.images || p.images.length < 1) continue;
    const title = p.title || '';
    if (!title || title.length < 5) continue;
    const bodyHtml = cleanHtml(p.body_html || '');
    const tagsStr = String(p.tags || '');
    const descSource = bodyHtml.length > 30 ? bodyHtml : `${title}. ${tagsStr.replace(/[,_]/g,' ')}. Quality pool and spa maintenance product.`;
    if (descSource.length < 15) continue;
    const category = categorizeProduct(title, descSource, tagsStr);
    if (!category) continue;
    const images = (p.images || []).map(img => img.src || '').filter(src => src.startsWith('http')).filter((src, idx, arr) => arr.indexOf(src) === idx);
    if (images.length < 1) continue;
    const firstVariant = p.variants?.[0];
    const price = parseFloat(firstVariant?.price) || 0;
    if (price < 1 || price > 500) continue;
    const compareAt = parseFloat(firstVariant?.compare_at_price) || undefined;
    results.push({
      id: `ph-${storeName}-${results.length + 1}`, slug: slugify(title), title,
      description: descSource.slice(0, 600), price,
      compareAtPrice: compareAt && compareAt > price ? compareAt : undefined,
      category, images: images.slice(0, 5), variants: generateVariants(p, price),
      featured: false, tags: tagsStr ? tagsStr.split(',').map(t => t.trim()).filter(t => t.length > 0 && t.length < 30).slice(0, 5) : [],
    });
  }
  console.log(`[${storeName}] Matched ${results.length}`);
  return results;
}

const files = [
  { path: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd1827126001DV1zS0qdXKHhNd', store: 'poolsupply4less' },
  { path: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd182775f001V1jIwbIubDFw07', store: 'poolgeek' },
  { path: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd182714d001FAzlUqnD6WKe3d', store: 'thepoolfactory' },
  { path: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd1852c130017RSUxZlx5aY5a9', store: 'spadepot' },
];

let allProducts = [];
for (const f of files) { allProducts = allProducts.concat(processShopifyData(f.path, f.store)); }
console.log(`Total: ${allProducts.length}`);

const seen = new Set();
allProducts = allProducts.filter(p => { const key = p.title.toLowerCase().slice(0, 40); if (seen.has(key)) return false; seen.add(key); return true; });
console.log(`After dedup: ${allProducts.length}`);

const withMulti = allProducts.filter(p => p.images.length >= 2);
const withSingle = allProducts.filter(p => p.images.length === 1);
const maxPerCat = 10;
const balanced = [];
const catCount = {};
for (const p of withMulti) { if (!catCount[p.category]) catCount[p.category] = 0; if (catCount[p.category] < maxPerCat) { balanced.push(p); catCount[p.category]++; } }
for (const p of withSingle) { if (!catCount[p.category]) catCount[p.category] = 0; if (catCount[p.category] < 9) { balanced.push(p); catCount[p.category]++; } }
if (balanced.length < 70) { for (const p of allProducts) { if (balanced.length >= 75) break; if (!balanced.find(b => b.id === p.id)) { balanced.push(p); catCount[p.category] = (catCount[p.category] || 0) + 1; } } }
balanced.push(anchorProduct);
const featuredCats = ['pool-nets', 'pool-brushes', 'spa-tools', 'pool-covers', 'tool-racks', 'towel-organizers'];
for (const cat of featuredCats) { const inCat = balanced.filter(p => p.category === cat); if (inCat[0]) inCat[0].featured = true; if (inCat[1]) inCat[1].featured = true; }
const finalCounts = {};
for (const p of balanced) { finalCounts[p.category] = (finalCounts[p.category] || 0) + 1; }
console.log(`Final: ${balanced.length}`, finalCounts);

const ts = `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(balanced, null, 2)};

export function getProductBySlug(slug: string): Product | undefined { return products.find((p) => p.slug === slug); }
export function getProductsByCategory(category: string): Product[] { return products.filter((p) => p.category === category); }
export function getFeaturedProducts(): Product[] { return products.filter((p) => p.featured); }
export function getRelatedProducts(slug: string, limit = 4): Product[] { const product = getProductBySlug(slug); if (!product) return []; return products.filter((p) => p.category === product.category && p.slug !== slug).slice(0, limit); }
`;

const outputPath = path.join('E:\\web\\web35\\src\\lib\\data', 'products.ts');
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, ts);
console.log(`Written to ${outputPath}`);
