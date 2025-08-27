import fs from 'fs-extra';
import path from 'path';

// Placeholder: check MDX files contain Disclosure line and at least one 'Pros'/'Cons' section.
async function main() {
  const dir = path.resolve('sites/quiet-camper/content/blog');
  const files = (await fs.readdir(dir)).filter(f=>f.endsWith('.mdx'));
  for (const f of files) {
    const full = path.join(dir,f);
    const txt = await fs.readFile(full,'utf-8');
    if(!txt.includes('Disclosure')) {
      console.error(`QA fail (no disclosure): ${f}`);
      process.exitCode = 1;
    }
  }
  console.log('QA check complete.');
}
main().catch(e => { console.error(e); process.exit(1); });
