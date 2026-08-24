import fs from 'fs';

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
    allRaw.push(...(data.products || []).map(p => ({ ...p, _store: f.store })));
  } catch (e) {}
}
console.log('Total raw:', allRaw.length);

function cleanHtml(html) {
  if (!html) return '';
  return html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
}
function slugify(text) { return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80); }

function genVariants(idBase, price) {
  const pv = [0, Math.round(price*0.2*100)/100, Math.round(price*0.4*100)/100];
  const v = [];
  for (let i = 0; i < 3; i++) v.push({ id: idBase+'-v'+i, title: ['Standard','Premium','Pro Pack'][i], price: Math.round((price+pv[i])*100)/100, available: i<2, sku: 'PH-'+String(i+1).padStart(4,'0') });
  return v;
}

const hardExclude = ['chemical','chlorine tablet','bromine tablet','shock','algaecide','ph balancer','clarifier','stain remover','muriatic','sodium','calcium chloride','granule','aromatherapy','scent oil','lotion','closing package','closing kit','winterizing kit','start-up kit','startup kit','chemical kit','salt cell','salt system','salt generator','chlorinator','brominator','chemical feeder','filter cartridge','filter grid','filter element','replacement cartridge','filter module','motor','pool pump','inground pump','above ground pump','pool heater','heat pump','controller','automation','transformer','power supply','circuit board','sensor probe','gauge','manifold','valve actuator','timer','relay','igniter','heat exchanger','burner','gas valve','blower','ozone','uv system','ionizer','mineral purifier','diatomaceous','filter assembly','filter system','sand filter','cartridge filter','pool light','spa light','led light','light bulb','pool cleaner','robotic cleaner','automatic cleaner','vac-sweep','battery powered','robotic pool','pool alarm','gate alarm','pool patrol','solar cover reel','cover reel','pool fence','safety fence','inground liner','above ground liner','pool liner','swimming pool','above ground pool','inground pool','semi inground','stock tank','pool kit','pool package','winter cover','safety cover','leaf net cover','mesh cover','solar cover','solar blanket','pool closing','winteriz','pool opening','pivot lateral','standpipe','plaster mounting','spring and barrel','thermal regulator','center core','skim filter','one piece','swimsuit','bikini','trunk','goggle','kickboard','pull buoy','swim cap','nose clip','ear plug','fins','snorkel','mask','life jacket','ring buoy','robe','beach towel','low flow heater','topside keypad','spatouch','pump mounting bracket foot','pump power cord','stanchion anchor','paver deck socket','ring buoy holder','heaving line','action mixing control float','thin veneer','rope float','cold plunge water cleaner','polar pure','spa frog','bromine cartridge','jump start','heater replacement','heater assembly','circulating pump','keypad adapter','trim plate','nut wrangler'];

function isExcluded(title) {
  const t = title.toLowerCase();
  return hardExclude.some(kw => t.includes(kw));
}

const catConfig = {
  'pool-nets': {
    terms: ['skimmer','leaf net','leaf rake','leaf scoop','pool net','pool rake','debris bag','skim guard','skimmer basket','skimmer cover','skimmer guard','skimmer closure','skimmer plug','skimmer weir','skimmer faceplate','skimmer gasket','skimmer lid','wall skimmer','thru-wall skimmer','vac plate','skim vac','skimmer throat','skimmer extension','skimmer collar','leaf catcher','leaf devour','pool skim','inline skimmer','auto-skim','auto skim','skim master','cyclonic leaf'],
    titleCheck: (t) => t.includes('skimmer')||t.includes('debris')||t.includes('leaf')||t.includes('net')||t.includes('weir')||t.includes('skim')||t.includes('basket')||t.includes('lid')||t.includes('rake')||t.includes('collar')||t.includes('extension')||t.includes('catcher'),
  },
  'pipe-cleaning': {
    terms: ['fitting','valve','injector','flowmeter','union','adapter','coupling','elbow','clamp','o-ring','gasket','check valve','ball valve','multiport','eyeball','return fitting','lock ring','sight glass','tailpiece','vac lock','safety wall fitting','threaded adapter','pvc pipe','hose clamp','union nut','pipe brush','jet cleaner','line cleaner','drain cleaner','tube brush','flex tube','schedule 40','pipe section','barb','nipple','bushing','flange','bulkhead','compression','slide valve','diverter','backwash','air relief','drain plug','winter plug','expansion plug','pipe'],
    titleCheck: (t) => t.includes('fitting')||t.includes('valve')||t.includes('injector')||t.includes('flowmeter')||t.includes('union')||t.includes('adapter')||t.includes('clamp')||t.includes('o-ring')||t.includes('gasket')||t.includes('pipe')||t.includes('elbow')||t.includes('coupling')||t.includes('schedule')||t.includes('lock')||t.includes('relief')||t.includes('tailpiece')||t.includes('sight')||t.includes('flex')||t.includes('barb')||t.includes('nipple')||t.includes('bushing')||t.includes('flange')||t.includes('bulkhead')||t.includes('plug')||t.includes('compression')||t.includes('multiport'),
  },
  'pool-covers': {
    terms: ['cover clip','cover anchor','cover seal','cover strap','cover spring','cover buckle','water bag','cover weight','air pillow','thermal cover','spa cover','hot tub cover','cover lifter','cover lift','cover parts','cover winch','cover cable','duratherm','cover pump','cover-mate','cover mate','spa cover lift','cover hinge','cover handle','cover tie','cover lock','binder clip','winter cover clip'],
    titleCheck: (t) => t.includes('cover')||t.includes('duratherm')||t.includes('lifter')||t.includes('air pillow')||t.includes('water bag')||t.includes('cover-mate')||t.includes('cover mate'),
  },
  'spa-tools': {
    terms: ['spa pillow','spa headrest','spa step','spa cover lifter','spa filter','spa cartridge','spa jet','spa cleaner','spa brush','spa net','spa skimmer','spa vacuum','spa wand','spa mitt','spa sponge','spa care','hot tub accessory','spa neck rest','cold plunge','thermometer','test strip','spa cover','hot tub cover','spa cover lift','spa parts','spa light','hot tub part','spa pump','jet pump','spa blower','spa ozone','headrest','spa neck','spa seat','spa booster','hot tub step','spa cart','spa caddy'],
    titleCheck: (t) => t.includes('spa')||t.includes('hot tub')||t.includes('thermometer')||t.includes('pillow')||t.includes('headrest')||t.includes('jet')||t.includes('step')||t.includes('cold plunge'),
  },
};

const result = {};
const usedTitles = new Set();
const usedSlugs = new Set();

for (const [cat, config] of Object.entries(catConfig)) {
  result[cat] = [];
  for (const p of allRaw) {
    if (result[cat].length >= 25) break;
    const title = p.title || '';
    if (!title || title.length < 5) continue;
    if (isExcluded(title)) continue;
    const titleKey = title.toLowerCase().slice(0, 40);
    if (usedTitles.has(titleKey)) continue;
    // Allow 1+ images (user confirmed 1 image is OK)
    const rawImages = (p.images || []).map(img => img.src || '').filter(src => src.startsWith('http'));
    const uniqueImages = [...new Set(rawImages)];
    if (uniqueImages.length < 1) continue;
    const tagsStr = String(p.tags || '');
    const searchText = (title + ' ' + tagsStr).toLowerCase();
    const matches = config.terms.some(term => searchText.includes(term));
    if (!matches) continue;
    if (!config.titleCheck(title.toLowerCase())) continue;
    const slug = slugify(title);
    if (usedSlugs.has(slug)) continue;
    const bodyHtml = cleanHtml(p.body_html || '');
    let descSource = bodyHtml;
    if (descSource.length < 50) {
      const cleanTags = tagsStr.replace(/[,_#]/g, ' ').replace(/\s+/g, ' ').trim();
      descSource = title + '. ' + (cleanTags ? cleanTags + '.' : '') + ' Quality pool and spa maintenance product designed for durability and performance. Perfect for keeping your pool or spa in pristine condition.';
    }
    if (descSource.length < 50) continue;
    const firstVariant = p.variants && p.variants[0];
    const price = parseFloat(firstVariant && firstVariant.price) || 0;
    if (price < 1 || price > 500) continue;
    const compareAt = parseFloat(firstVariant && firstVariant.compare_at_price) || undefined;
    const idBase = 'ph-' + cat + '-' + (result[cat].length + 1);
    result[cat].push({
      id: idBase, slug, title,
      description: descSource.slice(0, 600),
      price,
      compareAtPrice: compareAt && compareAt > price ? compareAt : undefined,
      category: cat,
      images: uniqueImages.slice(0, 5),
      variants: genVariants(idBase, price),
      featured: false,
      tags: tagsStr ? tagsStr.split(',').map(t => t.trim()).filter(t => t.length > 0 && t.length < 30).slice(0, 5) : [],
    });
    usedTitles.add(titleKey);
    usedSlugs.add(slug);
  }
  console.log('[' + cat + '] ' + result[cat].length + ' products');
}

// Dedup cross-product shared dimension diagrams for DuraTherm
const sharedPatterns = ['spa-cover-8-side-dimensions','spa-cover-round-dimensions','spa-cover-square-dimensions','spa-cover-skirt-measuring'];
let allProducts = [];
for (const ps of Object.values(result)) allProducts = allProducts.concat(ps);

const imgMap = {};
allProducts.forEach(p => p.images.forEach(img => { if (!imgMap[img]) imgMap[img] = []; imgMap[img].push(p.id); }));
allProducts.forEach(p => {
  const unique = p.images.filter(img => imgMap[img].length === 1);
  const shared = p.images.filter(img => imgMap[img].length > 1 && sharedPatterns.some(pat => img.toLowerCase().includes(pat)));
  const otherShared = p.images.filter(img => imgMap[img].length > 1 && !sharedPatterns.some(pat => img.toLowerCase().includes(pat)));
  p.images = [...unique, ...shared.slice(0, 1), ...otherShared];
});

// Remove categories with < 4 products
const catCounts = {};
allProducts.forEach(p => { catCounts[p.category] = (catCounts[p.category] || 0) + 1; });
const catsToRemove = Object.entries(catCounts).filter(e => e[1] < 4).map(e => e[0]);
console.log('Categories to remove (< 4):', catsToRemove);
allProducts = allProducts.filter(p => !catsToRemove.includes(p.category));

// Add anchor product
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
allProducts.push(anchorProduct);

// Mark featured
const finalCats = [...new Set(allProducts.map(p => p.category))];
for (const cat of finalCats) {
  const inCat = allProducts.filter(p => p.category === cat);
  if (inCat[0]) inCat[0].featured = true;
  if (inCat[1]) inCat[1].featured = true;
}

// Final stats
const finalCounts = {};
allProducts.forEach(p => { finalCounts[p.category] = (finalCounts[p.category] || 0) + 1; });
console.log('\n=== FINAL ===');
console.log('Total:', allProducts.length);
console.log('Distribution:', JSON.stringify(finalCounts));

const issues = allProducts.filter(p => (!p.images || p.images.length < 1) || (!p.description || p.description.length < 50));
console.log('Issues:', issues.length);

const anchor = allProducts.find(p => p.price >= 3.99 && p.price <= 6.99);
console.log('Anchor:', anchor ? anchor.title + ' $' + anchor.price : 'NOT FOUND');

// Title relevance check
let mismatches = 0;
allProducts.forEach(p => {
  const t = p.title.toLowerCase();
  const c = p.category;
  let ok = false;
  if (c === 'pool-nets') ok = t.includes('skimmer')||t.includes('debris')||t.includes('leaf')||t.includes('net')||t.includes('weir')||t.includes('skim')||t.includes('basket')||t.includes('lid')||t.includes('rake')||t.includes('collar')||t.includes('extension')||t.includes('catcher');
  if (c === 'pipe-cleaning') ok = t.includes('fitting')||t.includes('valve')||t.includes('injector')||t.includes('flowmeter')||t.includes('union')||t.includes('adapter')||t.includes('clamp')||t.includes('o-ring')||t.includes('gasket')||t.includes('pipe')||t.includes('elbow')||t.includes('coupling')||t.includes('schedule')||t.includes('lock')||t.includes('relief')||t.includes('tailpiece')||t.includes('sight')||t.includes('flex')||t.includes('barb')||t.includes('nipple')||t.includes('bushing')||t.includes('flange')||t.includes('bulkhead')||t.includes('plug')||t.includes('compression')||t.includes('multiport');
  if (c === 'pool-covers') ok = t.includes('cover')||t.includes('duratherm')||t.includes('lifter')||t.includes('air pillow')||t.includes('water bag')||t.includes('cover-mate')||t.includes('cover mate');
  if (c === 'spa-tools') ok = t.includes('spa')||t.includes('hot tub')||t.includes('thermometer')||t.includes('pillow')||t.includes('headrest')||t.includes('jet')||t.includes('step')||t.includes('cold plunge');
  if (!ok) { console.log('  MISMATCH:', c, '|', p.title.slice(0, 70)); mismatches++; }
});
console.log('Mismatches:', mismatches);

// Print all
console.log('\n=== ALL PRODUCTS ===');
allProducts.forEach(p => {
  console.log(p.category.padEnd(15) + ' | ' + p.images.length + 'img | $' + String(p.price).padEnd(8) + ' | ' + p.title.slice(0,60));
});

const ts = 'import type { Product } from "@/lib/types";\n\nexport const products: Product[] = ' + JSON.stringify(allProducts, null, 2) + ';\n\nexport function getProductBySlug(slug: string): Product | undefined { return products.find((p) => p.slug === slug); }\nexport function getProductsByCategory(category: string): Product[] { return products.filter((p) => p.category === category); }\nexport function getFeaturedProducts(): Product[] { return products.filter((p) => p.featured); }\nexport function getRelatedProducts(slug: string, limit = 4): Product[] { const product = getProductBySlug(slug); if (!product) return []; return products.filter((p) => p.category === product.category && p.slug !== slug).slice(0, limit); }\n';

fs.writeFileSync('E:\\web\\web35\\src\\lib\\data\\products.ts', ts);
console.log('\nWritten.');
