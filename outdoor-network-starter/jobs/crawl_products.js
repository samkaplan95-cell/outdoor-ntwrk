import fs from 'fs-extra';
import path from 'path';
import YAML from 'yaml';

const DATA = path.resolve('data/brand_sources.yaml');
const OUT = path.resolve('data/.cache/products.json');

async function main() {
  const src = await fs.readFile(DATA, 'utf-8');
  const cfg = YAML.parse(src);
  const products = [];
  // Placeholder: in production, fetch affiliate datafeeds or retailer pages via API.
  for (const brand of cfg.brands) {
    products.push({ brand, name: `${brand} Sample Product`, price_aud: 199, url: "https://example.com", specs: { weight: "1.2kg" } });
  }
  await fs.ensureDir(path.dirname(OUT));
  await fs.writeJSON(OUT, { updated: new Date().toISOString(), products }, { spaces: 2 });
  console.log(`Wrote ${products.length} placeholder products → ${OUT}`);
}
main().catch(e => { console.error(e); process.exit(1); });
