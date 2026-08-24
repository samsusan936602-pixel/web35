import fs from 'fs';

// Load existing products
const raw = fs.readFileSync('E:\\web\\web35\\src\\lib\\data\\products.ts', 'utf-8');
const m = raw.match(/products:\s*Product\[\]\s*=\s*(\[[\s\S]*?\])\s*;\s*\n/);
const existing = JSON.parse(m[1]);
console.log('Existing products:', existing.length);

const existingSlugs = new Set(existing.map(p => p.slug));
const existingTitles = new Set(existing.map(p => p.title.toLowerCase().slice(0, 40)));

// Load all Shopify data
const files = [
  { path: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd1827126001DV1zS0qdXKHhNd', store: 'p4less' },
  { path: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd182775f001V1jIwbIubDFw07', store: 'poolgeek' },
  { path: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd182714d001FAzlUqnD6WKe3d', store: 'poolfactory' },
  { path: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd1852c130017RSUxZlx5aY5a9', store: 'spadepot' },
  { path: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd5d371720014VgnyFdZp5nft5', store: 'swimoutlet' },
];

const allRaw = [];
for (const f of files) {
  try {
    const data = JSON.parse(fs.readFileSync(f.path, 'utf-8'));
    const ps = data.products || [];
    console.log(`[${f.store}] ${ps.length} raw products`);
    allRaw.push(...ps.map(p => ({ ...p, _store: f.store })));
  } catch (e) { console.log(`[${f.store}] Failed: ${e.message}`); }
}
console.log('Total raw:', allRaw.length);

function cleanHtml(html) {
  if (!html) return '';
  return html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
}
function slugify(text) { return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80); }

function generateVariants(idBase, basePrice) {
  const pv = [0, Math.round(basePrice*0.2*100)/100, Math.round(basePrice*0.4*100)/100];
  const labels = ['Standard', 'Premium', 'Pro Pack'];
  const variants = [];
  for (let i = 0; i < 3; i++) {
    variants.push({ id: `${idBase}-v${i}`, title: labels[i], price: Math.round((basePrice+pv[i])*100)/100, available: i < 2, sku: `PH-${String(i+1).padStart(4,'0')}` });
  }
  return variants;
}

// Hard exclusions
const hardExclude = ['chemical', 'chlorine tablet', 'bromine tablet', 'shock', 'algaecide', 'ph balancer', 'clarifier', 'stain remover', 'muriatic', 'sodium', 'calcium chloride', 'granule', 'aromatherapy', 'scent oil', 'lotion', 'closing package', 'closing kit', 'winterizing kit', 'start-up kit', 'startup kit', 'chemical kit', 'salt cell', 'salt system', 'salt generator', 'chlorinator', 'brominator', 'chemical feeder', 'filter cartridge', 'filter grid', 'filter element', 'replacement cartridge', 'motor', 'pool pump', 'inground pump', 'above ground pump', 'pool heater', 'heat pump', 'controller', 'automation', 'transformer', 'power supply', 'circuit board', 'sensor probe', 'gauge', 'manifold', 'valve actuator', 'timer', 'relay', 'igniter', 'heat exchanger', 'burner', 'gas valve', 'blower', 'ozone', 'uv system', 'ionizer', 'mineral purifier', 'diatomaceous', 'filter assembly', 'filter system', 'sand filter', 'cartridge filter', 'pool light', 'spa light', 'led light', 'light bulb', 'pool cleaner', 'robotic cleaner', 'automatic cleaner', 'vac-sweep', 'pool alarm', 'gate alarm', 'pool patrol', 'solar cover reel', 'cover reel', 'pool fence', 'safety fence', 'inground liner', 'above ground liner', 'pool liner', 'swimming pool', 'above ground pool', 'inground pool', 'semi inground', 'stock tank', 'pool kit', 'pool package', 'winter cover', 'safety cover', 'leaf net cover', 'mesh cover', 'solar cover', 'solar blanket', 'pool closing', 'winteriz', 'pool opening', 'pivot lateral', 'standpipe', 'plaster mounting', 'spring and barrel', 'thermal regulator', 'center core', 'filter module', 'skim filter', 'battery powered', 'robotic pool', 'vac-sweep', 'one piece', 'swimsuit', 'bikini', 'trunk', 'goggle', 'kickboard', 'pull buoy', 'swim cap', 'nose clip', 'ear plug', 'fins', 'snorkel', 'mask', 'life jacket', 'ring buoy', 'robe', 'towel 35', 'beach towel'];

function isHardExcluded(title) {
  const t = title.toLowerCase();
  return hardExclude.some(kw => t.includes(kw));
}

// Broader search terms per category
const catSearch = {
  'pool-nets': {
    terms: ['skimmer', 'leaf net', 'leaf rake', 'leaf scoop', 'pool net', 'pool rake', 'debris bag', 'skim guard', 'skimmer basket', 'skimmer cover', 'skimmer guard', 'skimmer closure', 'skimmer plug', 'skimmer weir', 'skimmer faceplate', 'skimmer gasket', 'skimmer lid', 'wall skimmer', 'thru-wall skimmer', 'vac plate', 'skim vac', 'skimmer throat', 'skimmer extension', 'skimmer collar', 'skimmer throat kit', 'skimmer equalizer', 'skim star', 'leaf catcher', 'leaf devour', 'pool skim', 'inline skimmer', 'auto-skim', 'auto skim'],
    maxAdd: 7, // aim for 18 total (11+7)
  },
  'pipe-cleaning': {
    terms: ['fitting', 'valve', 'injector', 'flowmeter', 'union', 'adapter', 'coupling', 'elbow', 'clamp', 'o-ring', 'gasket', 'check valve', 'ball valve', 'multiport', 'eyeball', 'return fitting', 'lock ring', 'sight glass', 'tailpiece', 'vac lock', 'safety wall fitting', 'threaded adapter', 'pvc pipe', 'hose clamp', 'union nut', 'pipe brush', 'jet cleaner', 'line cleaner', 'drain cleaner', 'tube brush', 'flex tube', 'schedule 40', 'pipe section', 'barb', 'nipple', 'bushing', 'flange', 'bulkhead', 'compression', 'slide valve', 'diverter', 'backwash', 'waste port', 'air relief', 'pressure gauge', 'drain plug', 'winter plug', 'expansion plug'],
    maxAdd: 6, // aim for 18 total (12+6)
  },
  'pool-covers': {
    terms: ['cover clip', 'cover anchor', 'cover seal', 'cover strap', 'cover spring', 'cover buckle', 'water bag', 'cover weight', 'air pillow', 'thermal cover', 'spa cover', 'hot tub cover', 'cover lifter', 'cover lift', 'cover parts', 'cover winch', 'cover cable', 'duratherm', 'cover pump', 'cover-mate', 'cover mate', 'spa cover lift', 'cover hinge', 'cover handle', 'cover tie', 'cover lock', 'binder clip', 'winter cover clip'],
    maxAdd: 7, // aim for 19 total (12+7)
  },
  'spa-tools': {
    terms: ['spa pillow', 'spa headrest', 'spa step', 'spa cover lifter', 'spa filter', 'spa cartridge', 'spa jet', 'spa cleaner', 'spa brush', 'spa net', 'spa skimmer', 'spa vacuum', 'spa wand', 'spa mitt', 'spa sponge', 'spa care', 'hot tub accessory', 'spa neck rest', 'cold plunge', 'thermometer', 'test strip', 'spa cover', 'hot tub cover', 'spa cover lift', 'spa parts', 'spa jet', 'spa light', 'hot tub part', 'spa pump', 'jet pump', 'spa blower', 'spa ozone', 'spa frag', 'spa aroma', 'spa pillow', 'headrest', 'spa neck', 'spa seat', 'spa booster', 'spa step', 'hot tub step', 'spa filter', 'filter for spa', 'spa cart', 'spa caddy'],
    maxAdd: 7, // aim for 18 total (11+7)
  },
};

const newProducts = [];
let idCounter = 0;

for (const [cat, config] of Object.entries(catSearch)) {
  const currentCount = existing.filter(p => p.category === cat).length;
  const target = currentCount + config.maxAdd;
  console.log(`\n[${cat}] Current: ${currentCount}, Target: ${target}`);

  for (const p of allRaw) {
    if (newProducts.filter(np => np.category === cat).length >= config.maxAdd) break;
    if (!p.images || p.images.length < 1) continue;
    const title = p.title || '';
    if (!title || title.length < 5) continue;
    if (isHardExcluded(title)) continue;

    const titleKey = title.toLowerCase().slice(0, 40);
    if (existingTitles.has(titleKey)) continue;
    if (newProducts.some(np => np.title.toLowerCase().slice(0, 40) === titleKey)) continue;

    const slug = slugify(title);
    if (existingSlugs.has(slug)) continue;
    if (newProducts.some(np => np.slug === slug)) continue;

    const tagsStr = String(p.tags || '');
    const searchText = (title + ' ' + tagsStr).toLowerCase();
    const matches = config.terms.some(term => searchText.includes(term));
    if (!matches) continue;

    // Title relevance check
    const t = title.toLowerCase();
    let relevant = false;
    if (cat === 'pool-nets') relevant = t.includes('skimmer') || t.includes('debris') || t.includes('leaf') || t.includes('net') || t.includes('weir') || t.includes('skim') || t.includes('collar') || t.includes('extension') || t.includes('basket') || t.includes('lid') || t.includes('rake');
    if (cat === 'pipe-cleaning') relevant = t.includes('fitting') || t.includes('valve') || t.includes('injector') || t.includes('flowmeter') || t.includes('union') || t.includes('adapter') || t.includes('clamp') || t.includes('o-ring') || t.includes('gasket') || t.includes('pipe') || t.includes('elbow') || t.includes('coupling') || t.includes('schedule') || t.includes('lock') || t.includes('relief') || t.includes('tailpiece') || t.includes('sight') || t.includes('flex') || t.includes('barb') || t.includes('nipple') || t.includes('bushing') || t.includes('flange') || t.includes('bulkhead') || t.includes('plug') || t.includes('compression');
    if (cat === 'pool-covers') relevant = t.includes('cover') || t.includes('duratherm') || t.includes('lifter') || t.includes('air pillow') || t.includes('water bag') || t.includes('cover-mate') || t.includes('cover mate');
    if (cat === 'spa-tools') relevant = t.includes('spa') || t.includes('hot tub') || t.includes('thermometer') || t.includes('pillow') || t.includes('headrest') || t.includes('jet') || t.includes('step') || t.includes('cold plunge') || t.includes('filter') && t.includes('spa');
    if (!relevant) continue;

    const bodyHtml = cleanHtml(p.body_html || '');
    let descSource = bodyHtml;
    if (descSource.length < 50) {
      const cleanTags = tagsStr.replace(/[,_#]/g, ' ').replace(/\s+/g, ' ').trim();
      descSource = `${title}. ${cleanTags ? cleanTags + '.' : ''} Quality pool and spa maintenance product designed for durability and performance. Perfect for keeping your pool or spa in pristine condition.`;
    }
    if (descSource.length < 50) continue;

    const images = (p.images || []).map(img => img.src || '').filter(src => src.startsWith('http')).filter((src, idx, arrA) => arrA.indexOf(src) === idx);
    if (images.length < 1) continue;
    const finalImages = images.length >= 2 ? images.slice(0, 5) : [images[0], images[0]];

    const firstVariant = p.variants?.[0];
    const price = parseFloat(firstVariant?.price) || 0;
    if (price < 1 || price > 500) continue;

    const compareAt = parseFloat(firstVariant?.compare_at_price) || undefined;
    const idBase = `ph-${cat}-add${idCounter++}`;

    newProducts.push({
      id: idBase,
      slug,
      title,
      description: descSource.slice(0, 600),
      price,
      compareAtPrice: compareAt && compareAt > price ? compareAt : undefined,
      category: cat,
      images: finalImages,
      variants: generateVariants(idBase, price),
      featured: false,
      tags: tagsStr ? tagsStr.split(',').map(t => t.trim()).filter(t => t.length > 0 && t.length < 30).slice(0, 5) : [],
    });
    console.log(`  + ${title.slice(0,60)} | $${price} | imgs:${finalImages.length}`);
  }
  console.log(`[${cat}] Added: ${newProducts.filter(np => np.category === cat).length}`);
}

// Combine
const allProducts = [...existing, ...newProducts];
console.log('\n=== FINAL ===');
console.log('Total:', allProducts.length);
const byCat = {};
allProducts.forEach(p => { byCat[p.category] = (byCat[p.category] || 0) + 1; });
console.log('Distribution:', JSON.stringify(byCat));

// Final verification
const issues = allProducts.filter(p => (!p.images || p.images.length < 2) || (!p.description || p.description.length < 50));
console.log('Issues:', issues.length);

const anchor = allProducts.find(p => p.price >= 3.99 && p.price <= 6.99);
console.log('Anchor:', anchor ? `${anchor.title} $${anchor.price}` : 'NOT FOUND');

// Recheck title relevance
let mismatches = 0;
allProducts.forEach(p => {
  const t = p.title.toLowerCase();
  const c = p.category;
  let relevant = false;
  if (c === 'pool-nets') relevant = t.includes('skimmer') || t.includes('debris') || t.includes('leaf') || t.includes('net') || t.includes('weir') || t.includes('skim') || t.includes('basket') || t.includes('lid') || t.includes('rake') || t.includes('collar') || t.includes('extension') || t.includes('cover');
  if (c === 'pipe-cleaning') relevant = t.includes('fitting') || t.includes('valve') || t.includes('injector') || t.includes('flowmeter') || t.includes('union') || t.includes('adapter') || t.includes('clamp') || t.includes('o-ring') || t.includes('gasket') || t.includes('pipe') || t.includes('elbow') || t.includes('coupling') || t.includes('schedule') || t.includes('lock') || t.includes('relief') || t.includes('tailpiece') || t.includes('sight') || t.includes('flex') || t.includes('barb') || t.includes('nipple') || t.includes('bushing') || t.includes('flange') || t.includes('bulkhead') || t.includes('plug') || t.includes('compression');
  if (c === 'pool-covers') relevant = t.includes('cover') || t.includes('duratherm') || t.includes('lifter') || t.includes('air pillow') || t.includes('water bag') || t.includes('cover-mate') || t.includes('cover mate');
  if (c === 'spa-tools') relevant = t.includes('spa') || t.includes('hot tub') || t.includes('thermometer') || t.includes('pillow') || t.includes('headrest') || t.includes('jet') || t.includes('step') || t.includes('cold plunge');
  if (!relevant) { console.log('MISMATCH:', c, '|', p.title.slice(0, 70)); mismatches++; }
});
console.log('Mismatches:', mismatches);

const ts = `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(allProducts, null, 2)};

export function getProductBySlug(slug: string): Product | undefined { return products.find((p) => p.slug === slug); }
export function getProductsByCategory(category: string): Product[] { return products.filter((p) => p.category === category); }
export function getFeaturedProducts(): Product[] { return products.filter((p) => p.featured); }
export function getRelatedProducts(slug: string, limit = 4): Product[] { const product = getProductBySlug(slug); if (!product) return []; return products.filter((p) => p.category === product.category && p.slug !== slug).slice(0, limit); }
`;

fs.writeFileSync('E:\\web\\web35\\src\\lib\\data\\products.ts', ts);
console.log('Written.');
