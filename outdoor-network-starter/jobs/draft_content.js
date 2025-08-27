import fs from 'fs-extra';
import path from 'path';

const RANKINGS = path.resolve('data/.cache/rankings.json');
const SITES_DIR = path.resolve('sites');

const REVIEW_TEMPLATE = `---
title: {{title}}
excerpt: Hands-on thoughts on {{product}}.
date: {{date}}
updated: {{date}}
author: Outdoor Network
category: Gear
tags: [Review]
brand: {{brand}}
rating: 4
---

# {{title}}

_Disclosure: We may earn an affiliate commission if you buy via links on this page._

## At a glance
- Brand: **{{brand}}**
- Model: **{{product}}**
- Price (AUD): **{{price}}**

## Verdict
A good starting point. Replace this with real testing notes.

## Pros
- Example pro

## Cons
- Example con
`;

async function main() {
  const { rankings } = await fs.readJSON(RANKINGS);
  const date = new Date().toISOString().slice(0,10);
  for (const site of Object.keys(rankings)) {
    const siteDir = path.join(SITES_DIR, site === 'quiet-camper' ? 'quiet-camper' : 'quiet-camper'); // single site for now
    const contentDir = path.join(siteDir, 'content', 'blog');
    await fs.ensureDir(contentDir);
    // Draft 1 post from first ranked product (placeholder logic)
    const p = rankings[site][0];
    const slug = f"{'{'}p.brand.toLowerCase().replace(/\s+/g,'-'){'}'}-{ '{'}p.name.toLowerCase().replace(/\s+/g,'-'){'}'}";
    const body = REVIEW_TEMPLATE      .replaceAll('{{title}}', `${p.brand} ${p.name} Review`)      .replaceAll('{{product}}', p.name)      .replaceAll('{{brand}}', p.brand)      .replaceAll('{{price}}', String(p.price_aud))      .replaceAll('{{date}}', date);
    await fs.writeFile(path.join(contentDir, `${slug}.mdx`), body);
    console.log(`Drafted ${slug}.mdx for ${site}`);
  }
}
main().catch(e => { console.error(e); process.exit(1); });
