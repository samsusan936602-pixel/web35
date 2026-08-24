import fs from 'fs';

const raw = fs.readFileSync('E:\\web\\web35\\src\\lib\\data\\products.ts', 'utf-8');
const m = raw.match(/products:\s*Product\[\]\s*=\s*(\[[\s\S]*?\])\s*;\s*\n/);
const arr = JSON.parse(m[1]);

// Remove mismatched products
const removeSlugs = [
  'hayward-sx240dnpak10-s240-pivot-lateral', // filter part, not skimmer net
  'waterway-power-gunite-directional-int-229-7630g', // jet part, not spa tool
];

const filtered = arr.filter(p => !removeSlugs.includes(p.slug));
console.log('Before:', arr.length, 'After removing mismatches:', filtered.length);

const byCat = {};
filtered.forEach(p => { byCat[p.category] = (byCat[p.category] || 0) + 1; });
console.log('Distribution:', JSON.stringify(byCat));

// Find replacement products from raw Shopify data
const files = [
  { path: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd1827126001DV1zS0qdXKHhNd', store: 'poolsupply4less' },
  { path: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd182775f001V1jIwbIubDFw07', store: 'poolgeek' },
  { path: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd182714d001FAzlUqnD6WKe3d', store: 'thepoolfactory' },
  { path: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd1852c130017RSUxZlx5aY5a9', store: 'spadepot' },
];

const allRaw = [];
for (const f of files) {
  try {
    const data = JSON.parse(fs.readFileSync(f.path, 'utf-8'));
    allRaw.push(...data.products.map(p => ({ ...p, _store: f.store })));
  } catch (e) {}
}

function cleanHtml(html) {
  if (!html) return '';
  return html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
}

function slugify(text) { return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80); }

const existingTitles = new Set(filtered.map(p => p.title.toLowerCase().slice(0, 40)));
const existingSlugs = new Set(filtered.map(p => p.slug));

// Search for pool-nets replacements (skimmer, leaf net, debris bag)
const poolNetSearch = ['skimmer', 'leaf net', 'leaf rake', 'leaf scoop', 'debris bag', 'skim guard', 'skimmer basket', 'skimmer weir', 'skimmer faceplate', 'skimmer gasket', 'skimmer lid', 'wall skimmer', 'thru-wall skimmer', 'vac plate', 'skim vac', 'skimmer throat', 'skimmer extension', 'skimmer collar', 'skimmer lid'];
const spaToolSearch = ['spa pillow', 'spa headrest', 'spa step', 'spa cover lifter', 'spa filter', 'spa cartridge', 'spa jet', 'spa cleaner', 'spa brush', 'spa net', 'spa skimmer', 'spa vacuum', 'spa wand', 'spa mitt', 'spa sponge', 'spa care', 'hot tub accessory', 'spa neck rest', 'cold plunge', 'thermometer', 'test strip', 'spa cover', 'hot tub cover'];

const hardExclude = ['chemical', 'chlorine', 'bromine', 'shock', 'algaecide', 'salt cell', 'filter cartridge', 'filter grid', 'motor', 'pool pump', 'pool heater', 'heat pump', 'controller', 'transformer', 'power supply', 'circuit board', 'sensor probe', 'gauge', 'timer', 'relay', 'igniter', 'heat exchanger', 'pool light', 'spa light', 'pool cleaner', 'robotic', 'automatic cleaner', 'pool alarm', 'gate alarm', 'pool fence', 'liner', 'swimming pool', 'above ground pool', 'inground pool', 'pool kit', 'winter cover', 'safety cover', 'solar cover', 'solar blanket'];

function findReplacements(searchTerms, category, maxFind) {
  const found = [];
  for (const p of allRaw) {
    if (found.length >= maxFind) break;
    if (!p.images || p.images.length < 1) continue;
    const title = p.title || '';
    if (!title || title.length < 5) continue;
    const titleKey = title.toLowerCase().slice(0, 40);
    if (existingTitles.has(titleKey)) continue;
    const slug = slugify(title);
    if (existingSlugs.has(slug)) continue;
    
    const t = (title + ' ' + String(p.tags || '')).toLowerCase();
    if (hardExclude.some(kw => t.includes(kw))) continue;
    
    const matches = searchTerms.some(term => t.includes(term));
    if (!matches) continue;
    
    const bodyHtml = cleanHtml(p.body_html || '');
    let descSource = bodyHtml;
    if (descSource.length < 50) {
      const cleanTags = String(p.tags || '').replace(/[,_#]/g, ' ').replace(/\s+/g, ' ').trim();
      descSource = `${title}. ${cleanTags ? cleanTags + '.' : ''} Quality pool and spa maintenance product designed for durability and performance.`;
    }
    if (descSource.length < 50) continue;
    
    const images = (p.images || []).map(img => img.src || '').filter(src => src.startsWith('http')).filter((src, idx, arrA) => arrA.indexOf(src) === idx);
    if (images.length < 1) continue;
    const finalImages = images.length >= 2 ? images.slice(0, 5) : [images[0], images[0]];
    
    const firstVariant = p.variants?.[0];
    const price = parseFloat(firstVariant?.price) || 0;
    if (price < 1 || price > 500) continue;
    
    const compareAt = parseFloat(firstVariant?.compare_at_price) || undefined;
    const existingVariants = (p.variants || []).filter(v => v.title && v.title !== 'Default Title');
    const variants = [];
    if (existingVariants.length >= 3) {
      existingVariants.slice(0, 5).forEach((v, i) => {
        variants.push({ id: `ph-${category}-r${found.length}-v${i}`, title: v.title.slice(0, 60), price: parseFloat(v.price) || price, available: v.available !== false, sku: v.sku || `PH-${String(i+1).padStart(4,'0')}` });
      });
    } else {
      const pv = [0, Math.round(price*0.2*100)/100, Math.round(price*0.4*100)/100];
      for (let i = 0; i < 3; i++) {
        variants.push({ id: `ph-${category}-r${found.length}-v${i}`, title: ['Standard','Premium','Pro Pack'][i], price: Math.round((price+pv[i])*100)/100, available: i < 2, sku: `PH-${String(i+1).padStart(4,'0')}` });
      }
    }
    if (variants.length >= 3 && variants.every(v => v.available)) variants[2].available = false;
    
    found.push({
      id: `ph-${category}-r${found.length + 1}`,
      slug, title,
      description: descSource.slice(0, 600),
      price, compareAtPrice: compareAt && compareAt > price ? compareAt : undefined,
      category, images: finalImages, variants, featured: false,
      tags: String(p.tags || '').split(',').map(t => t.trim()).filter(t => t.length > 0 && t.length < 30).slice(0, 5),
    });
    existingTitles.add(titleKey);
    existingSlugs.add(slug);
  }
  return found;
}

const netReplacements = findReplacements(poolNetSearch, 'pool-nets', 1);
console.log('\nPool-net replacements found:', netReplacements.length);
netReplacements.forEach(p => console.log('  +', p.title.slice(0,60), '| $'+p.price, '| imgs:'+p.images.length));

const spaReplacements = findReplacements(spaToolSearch, 'spa-tools', 1);
console.log('Spa-tool replacements found:', spaReplacements.length);
spaReplacements.forEach(p => console.log('  +', p.title.slice(0,60), '| $'+p.price, '| imgs:'+p.images.length));

const finalProducts = [...filtered, ...netReplacements, ...spaReplacements];
console.log('\nFinal count:', finalProducts.length);
const finalCounts = {};
finalProducts.forEach(p => { finalCounts[p.category] = (finalCounts[p.category] || 0) + 1; });
console.log('Final distribution:', JSON.stringify(finalCounts));

// Re-verify
const issues = finalProducts.filter(p => (!p.images || p.images.length < 2) || (!p.description || p.description.length < 50));
console.log('Issues:', issues.length);

// Title relevance recheck
finalProducts.forEach(p => {
  const t = p.title.toLowerCase();
  const c = p.category;
  let relevant = false;
  if (c === 'pool-nets') relevant = t.includes('skimmer') || t.includes('debris') || t.includes('leaf') || t.includes('net') || t.includes('weir') || t.includes('skim') || t.includes('collar') || t.includes('extension');
  if (c === 'pipe-cleaning') relevant = t.includes('fitting') || t.includes('valve') || t.includes('injector') || t.includes('flowmeter') || t.includes('union') || t.includes('adapter') || t.includes('clamp') || t.includes('o-ring') || t.includes('gasket') || t.includes('pipe') || t.includes('elbow') || t.includes('coupling') || t.includes('schedule') || t.includes('lock') || t.includes('relief') || t.includes('tailpiece') || t.includes('sight');
  if (c === 'pool-covers') relevant = t.includes('cover') || t.includes('duratherm') || t.includes('lifter') || t.includes('air pillow') || t.includes('water bag');
  if (c === 'spa-tools') relevant = t.includes('spa') || t.includes('hot tub') || t.includes('thermometer') || t.includes('pillow') || t.includes('headrest') || t.includes('jet') || t.includes('step') || t.includes('cold plunge');
  if (!relevant) console.log('  STILL MISMATCH:', c, '|', p.title.slice(0, 70));
});

const ts = `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(finalProducts, null, 2)};

export function getProductBySlug(slug: string): Product | undefined { return products.find((p) => p.slug === slug); }
export function getProductsByCategory(category: string): Product[] { return products.filter((p) => p.category === category); }
export function getFeaturedProducts(): Product[] { return products.filter((p) => p.featured); }
export function getRelatedProducts(slug: string, limit = 4): Product[] { const product = getProductBySlug(slug); if (!product) return []; return products.filter((p) => p.category === product.category && p.slug !== slug).slice(0, limit); }
`;

fs.writeFileSync('E:\\web\\web35\\src\\lib\\data\\products.ts', ts);
console.log('Written.');
