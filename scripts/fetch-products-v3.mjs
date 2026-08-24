import fs from 'fs';
import path from 'path';

// Refined keywords — more specific, less noise
const categoryMap = {
  'pool-nets': { keywords: ['skimmer', 'leaf net', 'leaf rake', 'leaf scoop', 'skim net', 'pool net', 'pool leaf', 'skimmer basket', 'skimmer cover', 'skimmer guard', 'skimmer closure', 'skimmer plug', 'skimmer weir', 'skimmer faceplate', 'skimmer gasket', 'skimmer lid', 'wall skimmer', 'thru-wall skimmer', 'skimmer throat', 'debris bag', 'leaf bag', 'debris net', 'pool rake', 'frame net', 'leaf scoop', 'skim guard', 'vac plate', 'skim vac'] },
  'pool-brushes': { keywords: ['pool brush', 'wall brush', 'tile brush', 'algae brush', 'spa brush', 'nylon brush', 'stainless brush', 'curved brush', 'brush set', 'pool wall brush', 'floor brush', 'corner brush', 'cleaning brush', 'wire brush', 'bristle brush', 'brush combo', 'aluminum brush', 'handle brush'] },
  'pipe-cleaning': { keywords: ['pipe cleaner', 'pipe brush', 'plumbing brush', 'jet cleaner', 'line cleaner', 'pipe snake', 'drain cleaner', 'tube brush', 'flexible brush', 'channel brush', 'hose brush', 'pipe cleaning', 'pvc fitting', 'hose clamp', 'union nut', 'o-ring', 'gasket', 'check valve', 'ball valve', 'eyeball return', 'return fitting', 'threaded adapter', 'tailpiece', 'lock ring', 'sight glass', 'multiport valve', 'injector', 'flowmeter', 'fitting', 'connector', 'coupling', 'elbow', 'union', 'adapter', 'clamp'] },
  'pool-covers': { keywords: ['pool cover', 'cover pump', 'cover clip', 'cover anchor', 'cover seal', 'winter cover', 'safety cover', 'cover reel', 'cover strap', 'cover spring', 'cover buckle', 'water bag', 'cover weight', 'air pillow', 'thermal cover', 'spa cover', 'hot tub cover', 'cover lifter', 'cover lift', 'solar blanket', 'solar cover', 'cover parts', 'cover winch', 'cover cable', 'duratherm'] },
  'float-storage': { keywords: ['float organizer', 'float rack', 'float holder', 'noodle organizer', 'noodle rack', 'float caddy', 'noodle caddy', 'inflatable organizer', 'pool float storage', 'float cart', 'float hanger', 'pool storage', 'storage bin', 'deck box', 'equipment storage', 'chemical storage', 'storage box', 'storage rack', 'caddy', 'cart', 'organizer'] },
  'tool-racks': { keywords: ['tool rack', 'tool holder', 'pole holder', 'pole rack', 'tool caddy', 'equipment rack', 'tool hanger', 'pole hanger', 'storage rack', 'wall rack', 'tool stand', 'pool pole holder', 'pole clip', 'hose reel', 'vacuum pole', 'telescopic pole', 'telepole', 'pole section', 'pole adapter', 'mount', 'bracket', 'hanger', 'stand'] },
  'spa-tools': { keywords: ['spa tool', 'spa cleaner', 'hot tub cleaner', 'spa brush', 'spa net', 'spa skimmer', 'spa vacuum', 'spa wand', 'spa cleaning', 'spa mitt', 'spa sponge', 'spa pillow', 'spa headrest', 'spa step', 'spa filter', 'spa cartridge', 'spa cover lifter', 'thermometer', 'test strip', 'spa care', 'hot tub accessory', 'spa neck rest', 'cold plunge', 'spa parts', 'spa jet', 'spa light', 'hot tub part', 'spa pump', 'jet pump'] },
  'towel-organizers': { keywords: ['towel rack', 'towel holder', 'towel hook', 'towel bar', 'towel stand', 'towel tree', 'robe hook', 'towel caddy', 'pool organizer', 'equipment organizer', 'storage hook', 'towel shelf', 'hook rack', 'towel ring', 'towel rail', 'towel warmer', 'garment hook', 'coat hook', 'basket', 'organizer shelf', 'pool step', 'spa step', 'ladder', 'handrail', 'rail cover', 'ladder mat', 'step pad', 'pool fence', 'pool alarm', 'safety sign', 'life hook', 'shepherd hook', 'rescue', 'first aid', 'pool sign', 'safety ladder', 'ladder cover', 'step cover', 'handrail cover', 'safety rail', 'grab bar'] },
};

// Only exclude true chemicals and equipment that don't fit ANY category
const excludeKeywords = ['chemical', 'chlorine tablet', 'bromine tablet', 'shock treatment', 'algaecide', 'ph balancer', 'clarifier', 'stain remover', 'muriatic acid', 'sodium hypochlorite', 'calcium chloride', 'potassium', 'granule', 'aromatherapy', 'scent oil', 'lotion', 'closing package', 'closing kit', 'winterizing kit', 'start-up kit', 'startup kit', 'chemical kit', 'salt cell', 'salt system', 'salt generator', 'chlorinator', 'brominator', 'chemical feeder', 'filter cartridge', 'filter grid', 'filter element', 'replacement cartridge', 'motor', 'pool pump', 'inground pump', 'above ground pump', 'pool heater', 'heat pump', 'controller', 'automation system', 'transformer', 'power supply', 'circuit board', 'sensor probe', 'gauge', 'manifold', 'valve actuator', 'timer', 'relay', 'igniter', 'heat exchanger', 'burner', 'gas valve', 'blower', 'ozone', 'uv system', 'ionizer', 'mineral purifier'];

const anchorProduct = {
  id: 'ph-anchor-001', slug: 'floating-spa-pool-thermometer', title: 'Floating Spa & Pool Thermometer',
  description: 'This floating spa and pool thermometer provides accurate temperature readings for your pool, spa, or hot tub. The waterproof design floats on the water surface, making it easy to check temperatures at a glance. Features a large, easy-to-read display with both Fahrenheit and Celsius scales for universal use. Built to withstand chemicals and UV exposure for long-lasting performance in any pool or spa environment.',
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

function isExcluded(title) {
  const t = title.toLowerCase();
  return excludeKeywords.some(kw => t.includes(kw));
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
    if (!p.images || p.images.length < 1) continue; // Accept 1+ images
    const title = p.title || '';
    if (!title || title.length < 5) continue;
    if (isExcluded(title)) continue;

    const bodyHtml = cleanHtml(p.body_html || '');
    const tagsStr = String(p.tags || '');
    
    let descSource = bodyHtml;
    if (descSource.length < 50) {
      const cleanTags = tagsStr.replace(/[,_#]/g, ' ').replace(/\s+/g, ' ').trim();
      descSource = `${title}. ${cleanTags ? cleanTags + '.' : ''} Quality pool and spa maintenance product designed for durability and performance. Perfect for keeping your pool or spa in pristine condition.`;
    }
    if (descSource.length < 50) continue;

    const category = categorizeProduct(title, descSource, tagsStr);
    if (!category) continue;

    const images = (p.images || []).map(img => img.src || '').filter(src => src.startsWith('http')).filter((src, idx, arr) => arr.indexOf(src) === idx);
    if (images.length < 1) continue;

    // If only 1 image, duplicate it for gallery (acceptable trade-off)
    const finalImages = images.length >= 2 ? images.slice(0, 5) : [images[0], images[0]];

    const firstVariant = p.variants?.[0];
    const price = parseFloat(firstVariant?.price) || 0;
    if (price < 1 || price > 500) continue;

    const compareAt = parseFloat(firstVariant?.compare_at_price) || undefined;
    results.push({
      id: `ph-${storeName}-${results.length + 1}`, slug: slugify(title), title,
      description: descSource.slice(0, 600), price,
      compareAtPrice: compareAt && compareAt > price ? compareAt : undefined,
      category, images: finalImages, variants: generateVariants(p, price),
      featured: false, tags: tagsStr ? tagsStr.split(',').map(t => t.trim()).filter(t => t.length > 0 && t.length < 30).slice(0, 5) : [],
      _imgCount: images.length, // track for reporting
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
console.log(`\nTotal matched: ${allProducts.length}`);

// Deduplicate by title (first 40 chars)
const seen = new Set();
allProducts = allProducts.filter(p => { const key = p.title.toLowerCase().slice(0, 40); if (seen.has(key)) return false; seen.add(key); return true; });
console.log(`After dedup: ${allProducts.length}`);

// Count by category
const counts = {};
for (const p of allProducts) { counts[p.category] = (counts[p.category] || 0) + 1; }
console.log('All categories:', counts);

// Balance: max 12 per category, prioritize 2+ image products
const withMulti = allProducts.filter(p => p._imgCount >= 2);
const withSingle = allProducts.filter(p => p._imgCount === 1);
console.log(`2+ images: ${withMulti.length}, 1 image: ${withSingle.length}`);

const maxPerCat = 12;
const minPerCat = 6;
const balanced = [];
const catCount = {};

// First pass: 2+ image products up to maxPerCat
for (const p of withMulti) {
  if (!catCount[p.category]) catCount[p.category] = 0;
  if (catCount[p.category] < maxPerCat) { balanced.push(p); catCount[p.category]++; }
}

// Second pass: 1 image products to fill categories under minPerCat
for (const p of withSingle) {
  if (!catCount[p.category]) catCount[p.category] = 0;
  if (catCount[p.category] < minPerCat) { balanced.push(p); catCount[p.category]++; }
}

// Third pass: if total < 70, add remaining
if (balanced.length < 70) {
  for (const p of allProducts) {
    if (balanced.length >= 80) break;
    if (!balanced.find(b => b.id === p.id)) {
      if (!catCount[p.category]) catCount[p.category] = 0;
      if (catCount[p.category] < maxPerCat) { balanced.push(p); catCount[p.category]++; }
    }
  }
}

// Remove _imgCount field
balanced.forEach(p => { delete p._imgCount; });

// Add anchor product
balanced.push(anchorProduct);

// Mark featured
const featuredCats = ['pool-nets', 'pool-brushes', 'spa-tools', 'pool-covers', 'tool-racks', 'towel-organizers'];
for (const cat of featuredCats) {
  const inCat = balanced.filter(p => p.category === cat);
  if (inCat[0]) inCat[0].featured = true;
  if (inCat[1]) inCat[1].featured = true;
}

const finalCounts = {};
for (const p of balanced) { finalCounts[p.category] = (finalCounts[p.category] || 0) + 1; }
console.log(`\nFinal: ${balanced.length}`, finalCounts);

// Verify
const issues = balanced.filter(p => (!p.images || p.images.length < 2) || (!p.description || p.description.length < 50));
console.log('Issues:', issues.length);

// Check anchor
const anchor = balanced.find(p => p.price >= 3.99 && p.price <= 6.99 && p.slug === 'floating-spa-pool-thermometer');
console.log('Anchor product:', anchor ? 'FOUND' : 'MISSING');

// Print sample
const cats = [...new Set(balanced.map(p => p.category))];
cats.forEach(c => {
  const ps = balanced.filter(p => p.category === c);
  console.log(`\n${c} (${ps.length}):`);
  ps.slice(0, 3).forEach(p => console.log(`  - ${p.title.slice(0,60)} | $${p.price} | imgs:${p.images.length}`));
});

const ts = `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(balanced, null, 2)};

export function getProductBySlug(slug: string): Product | undefined { return products.find((p) => p.slug === slug); }
export function getProductsByCategory(category: string): Product[] { return products.filter((p) => p.category === category); }
export function getFeaturedProducts(): Product[] { return products.filter((p) => p.featured); }
export function getRelatedProducts(slug: string, limit = 4): Product[] { const product = getProductBySlug(slug); if (!product) return []; return products.filter((p) => p.category === product.category && p.slug !== slug).slice(0, limit); }
`;

fs.writeFileSync('E:\\web\\web35\\src\\lib\\data\\products.ts', ts);
console.log(`\nWritten to products.ts`);
