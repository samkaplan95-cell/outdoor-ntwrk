import fs from 'fs-extra';
import path from 'path';

const PRODUCTS = path.resolve('data/.cache/products.json');
const WEIGHTS = path.resolve('data/site_weight_profiles.json');
const OUT = path.resolve('data/.cache/rankings.json');

async function main() {
  const { products } = await fs.readJSON(PRODUCTS);
  const weights = await fs.readJSON(WEIGHTS);
  const rankings = {};
  for (const site of Object.keys(weights)) {
    // Dummy scoring: alphabetical order as placeholder
    rankings[site] = [...products].sort((a,b)=>a.brand.localeCompare(b.brand));
  }
  await fs.ensureDir(path.dirname(OUT));
  await fs.writeJSON(OUT, { updated: new Date().toISOString(), rankings }, { spaces: 2 });
  console.log(`Ranked ${products.length} products for ${Object.keys(weights).length} sites → ${OUT}`);
}
main().catch(e => { console.error(e); process.exit(1); });
