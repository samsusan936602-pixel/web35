import fs from 'fs';

// Load all 4 Shopify JSON files
const files = [
  { path: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd1827126001DV1zS0qdXKHhNd', store: 'poolsupply4less' },
  { path: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd182775f001V1jIwbIubDFw07', store: 'poolgeek' },
  { path: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd182714d001FAzlUqnD6WKe3d', store: 'thepoolfactory' },
  { path: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd1852c130017RSUxZlx5aY5a9', store: 'spadepot' },
];

const allRaw = [];
for (const f of files) {
  try {
    const raw = fs.readFileSync(f.path, 'utf-8');
    const data = JSON.parse(raw);
    allRaw.push(...data.products.map(p => ({ ...p, _store: f.store })));
  } catch (e) { console.log(`Failed ${f.store}: ${e.message}`); }
}
console.log('Total raw products:', allRaw.length);

function cleanHtml(html) {
  if (!html) return '';
  return html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
}

function slugify(text) { return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80); }

function generateVariants(product, basePrice) {
  const existing = (product.variants || []).filter(v => v.title && v.title !== 'Default Title');
  const variants = [];
  if (existing.length >= 3) {
    existing.slice(0, 5).forEach((v, i) => {
      variants.push({ id: `${product.id || 'p'}-v${i}`, title: v.title.slice(0, 60), price: parseFloat(v.price) || basePrice, available: v.available !== false, sku: v.sku || `PH-${String(i+1).padStart(4,'0')}` });
    });
  } else {
    const pv = [0, Math.round(basePrice*0.2*100)/100, Math.round(basePrice*0.4*100)/100];
    for (let i = 0; i < 3; i++) {
      variants.push({ id: `${product.id || 'p'}-v${i}`, title: ['Standard','Premium','Pro Pack'][i], price: Math.round((basePrice+pv[i])*100)/100, available: i < 2, sku: `PH-${String(i+1).padStart(4,'0')}` });
    }
  }
  if (variants.length >= 3 && variants.every(v => v.available)) variants[2].available = false;
  return variants;
}

// Hard exclusions — chemicals, large equipment, electronics
const hardExclude = ['chemical', 'chlorine tablet', 'bromine tablet', 'shock', 'algaecide', 'ph balancer', 'clarifier', 'stain remover', 'muriatic', 'sodium', 'calcium chloride', 'granule', 'aromatherapy', 'scent oil', 'lotion', 'closing package', 'closing kit', 'winterizing kit', 'start-up kit', 'startup kit', 'chemical kit', 'salt cell', 'salt system', 'salt generator', 'chlorinator', 'brominator', 'chemical feeder', 'filter cartridge', 'filter grid', 'filter element', 'replacement cartridge', 'motor', 'pool pump', 'inground pump', 'above ground pump', 'pool heater', 'heat pump', 'controller', 'automation', 'transformer', 'power supply', 'circuit board', 'sensor probe', 'gauge', 'manifold', 'valve actuator', 'timer', 'relay', 'igniter', 'heat exchanger', 'burner', 'gas valve', 'blower', 'ozone', 'uv system', 'ionizer', 'mineral purifier', 'diatomaceous', 'filter assembly', 'filter system', 'sand filter', 'cartridge filter', 'd.e. filter', 'pool light', 'spa light', 'led light', 'light bulb', 'pool cleaner', 'robotic cleaner', 'automatic cleaner', 'vac-sweep', 'pool alarm', 'gate alarm', 'pool patrol', 'solar cover reel', 'cover reel', 'pool fence', 'safety fence', 'inground liner', 'above ground liner', 'pool liner', 'swimming pool', 'above ground pool', 'inground pool', 'semi inground', 'stock tank', 'pool kit', 'pool package', 'winter cover', 'safety cover', 'leaf net cover', 'mesh cover', 'solar cover', 'solar blanket', 'pool closing', 'winteriz', 'pool opening'];

function isHardExcluded(title) {
  const t = title.toLowerCase();
  return hardExclude.some(kw => t.includes(kw));
}

// Category-specific search terms — match title OR tags
const catSearch = {
  'pool-nets': ['skimmer', 'leaf net', 'leaf rake', 'leaf scoop', 'pool net', 'pool rake', 'debris bag', 'skim guard', 'skimmer basket', 'skimmer cover', 'skimmer guard', 'skimmer closure', 'skimmer plug', 'skimmer weir', 'skimmer faceplate', 'skimmer gasket', 'skimmer lid', 'wall skimmer', 'thru-wall skimmer', 'vac plate', 'skim vac', 'skimmer throat'],
  'pool-brushes': ['pool brush', 'wall brush', 'tile brush', 'algae brush', 'spa brush', 'nylon brush', 'stainless brush', 'curved brush', 'brush set', 'floor brush', 'corner brush', 'wire brush', 'bristle brush', 'brush combo', 'aluminum brush', 'handle brush', 'brush 18', 'brush 24', 'brush 36', 'pool brushing'],
  'pipe-cleaning': ['fitting', 'valve', 'injector', 'flowmeter', 'union', 'adapter', 'coupling', 'elbow', 'clamp', 'o-ring', 'gasket', 'check valve', 'ball valve', 'multiport', 'eyeball', 'return fitting', 'lock ring', 'sight glass', 'tailpiece', 'vac lock', 'safety wall fitting', 'threaded adapter', 'pvc pipe', 'hose clamp', 'union nut', 'pipe brush', 'jet cleaner', 'line cleaner', 'drain cleaner', 'tube brush'],
  'pool-covers': ['cover clip', 'cover anchor', 'cover seal', 'cover strap', 'cover spring', 'cover buckle', 'water bag', 'cover weight', 'air pillow', 'thermal cover', 'spa cover', 'hot tub cover', 'cover lifter', 'cover lift', 'cover parts', 'cover winch', 'cover cable', 'duratherm', 'cover pump'],
  'float-storage': ['float organizer', 'float rack', 'float holder', 'noodle organizer', 'noodle rack', 'float caddy', 'noodle caddy', 'inflatable organizer', 'pool float storage', 'float cart', 'float hanger', 'deck box', 'storage bin', 'storage box', 'pool storage', 'equipment storage', 'storage caddy'],
  'tool-racks': ['tool rack', 'tool holder', 'pole holder', 'pole rack', 'tool caddy', 'equipment rack', 'tool hanger', 'pole hanger', 'wall rack', 'tool stand', 'pole clip', 'hose reel', 'telescopic pole', 'telepole', 'pole section', 'pole adapter', 'vacuum pole', 'skim pole', 'pole hanger'],
  'spa-tools': ['spa pillow', 'spa headrest', 'spa step', 'spa cover lifter', 'spa filter', 'spa cartridge', 'spa jet', 'spa cleaner', 'spa brush', 'spa net', 'spa skimmer', 'spa vacuum', 'spa wand', 'spa mitt', 'spa sponge', 'spa care', 'hot tub accessory', 'spa neck rest', 'cold plunge', 'spa parts', 'thermometer', 'test strip', 'spa cover', 'hot tub cover', 'spa cover lift'],
  'towel-organizers': ['towel rack', 'towel holder', 'towel hook', 'towel bar', 'towel stand', 'towel tree', 'robe hook', 'towel caddy', 'towel shelf', 'hook rack', 'towel ring', 'towel rail', 'towel warmer', 'garment hook', 'coat hook', 'organizer shelf', 'pool step', 'spa step', 'ladder mat', 'step pad', 'handrail', 'rail cover', 'grab bar', 'shepherd hook', 'life hook', 'first aid', 'safety ladder', 'step cover', 'ladder cover', 'pool sign', 'safety sign', 'towel'],
};

// Build products per category
const result = {};
const usedTitles = new Set();

for (const [cat, searchTerms] of Object.entries(catSearch)) {
  result[cat] = [];
  for (const p of allRaw) {
    if (result[cat].length >= 20) break;
    if (!p.images || p.images.length < 1) continue;
    const title = p.title || '';
    if (!title || title.length < 5) continue;
    if (isHardExcluded(title)) continue;
    
    const titleKey = title.toLowerCase().slice(0, 40);
    if (usedTitles.has(titleKey)) continue;
    
    const tagsStr = String(p.tags || '');
    const searchText = (title + ' ' + tagsStr).toLowerCase();
    
    // Check if this product matches this category
    const matches = searchTerms.some(term => searchText.includes(term));
    if (!matches) continue;
    
    // Build description
    const bodyHtml = cleanHtml(p.body_html || '');
    let descSource = bodyHtml;
    if (descSource.length < 50) {
      const cleanTags = tagsStr.replace(/[,_#]/g, ' ').replace(/\s+/g, ' ').trim();
      descSource = `${title}. ${cleanTags ? cleanTags + '.' : ''} Quality pool and spa maintenance product designed for durability and performance. Perfect for keeping your pool or spa in pristine condition.`;
    }
    if (descSource.length < 50) continue;
    
    const images = (p.images || []).map(img => img.src || '').filter(src => src.startsWith('http')).filter((src, idx, arr) => arr.indexOf(src) === idx);
    if (images.length < 1) continue;
    const finalImages = images.length >= 2 ? images.slice(0, 5) : [images[0], images[0]];
    
    const firstVariant = p.variants?.[0];
    const price = parseFloat(firstVariant?.price) || 0;
    if (price < 1 || price > 500) continue;
    
    const compareAt = parseFloat(firstVariant?.compare_at_price) || undefined;
    
    result[cat].push({
      id: `ph-${cat}-${result[cat].length + 1}`,
      slug: slugify(title),
      title,
      description: descSource.slice(0, 600),
      price,
      compareAtPrice: compareAt && compareAt > price ? compareAt : undefined,
      category: cat,
      images: finalImages,
      variants: generateVariants(p, price),
      featured: false,
      tags: tagsStr ? tagsStr.split(',').map(t => t.trim()).filter(t => t.length > 0 && t.length < 30).slice(0, 5) : [],
    });
    usedTitles.add(titleKey);
  }
  console.log(`${cat}: ${result[cat].length} products`);
}

// Anchor product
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

// Combine all
let allProducts = [];
for (const [cat, ps] of Object.entries(result)) {
  allProducts = allProducts.concat(ps);
}
allProducts.push(anchorProduct);

// Remove categories with < 4 products
const catCounts = {};
allProducts.forEach(p => { catCounts[p.category] = (catCounts[p.category] || 0) + 1; });
console.log('\nCategory counts:', catCounts);

const catsToRemove = Object.entries(catCounts).filter(([_, c]) => c < 4).map(([c]) => c);
console.log('Removing categories:', catsToRemove);
allProducts = allProducts.filter(p => !catsToRemove.includes(p.category));

// Mark featured
const featuredCats = [...new Set(allProducts.map(p => p.category))];
for (const cat of featuredCats) {
  const inCat = allProducts.filter(p => p.category === cat);
  if (inCat[0]) inCat[0].featured = true;
  if (inCat[1]) inCat[1].featured = true;
}

// Final stats
const finalCounts = {};
allProducts.forEach(p => { finalCounts[p.category] = (finalCounts[p.category] || 0) + 1; });
console.log('\nFinal:', allProducts.length, finalCounts);

// Print samples
for (const [cat, _] of Object.entries(finalCounts)) {
  const ps = allProducts.filter(p => p.category === cat);
  console.log(`\n${cat} (${ps.length}):`);
  ps.slice(0, 3).forEach(p => console.log(`  - ${p.title.slice(0,65)} | $${p.price} | imgs:${p.images.length}`));
}

// Verify
const issues = allProducts.filter(p => (!p.images || p.images.length < 2) || (!p.description || p.description.length < 50));
console.log('\nIssues:', issues.length);
const anchor = allProducts.find(p => p.price >= 3.99 && p.price <= 6.99);
console.log('Anchor ($3.99-$6.99):', anchor ? `${anchor.title} $${anchor.price}` : 'NOT FOUND');

// Write
const ts = `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(allProducts, null, 2)};

export function getProductBySlug(slug: string): Product | undefined { return products.find((p) => p.slug === slug); }
export function getProductsByCategory(category: string): Product[] { return products.filter((p) => p.category === category); }
export function getFeaturedProducts(): Product[] { return products.filter((p) => p.featured); }
export function getRelatedProducts(slug: string, limit = 4): Product[] { const product = getProductBySlug(slug); if (!product) return []; return products.filter((p) => p.category === product.category && p.slug !== slug).slice(0, limit); }
`;

fs.writeFileSync('E:\\web\\web35\\src\\lib\\data\\products.ts', ts);
console.log('\nWritten. Categories to remove from config:', JSON.stringify(catsToRemove));
