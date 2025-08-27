# Outdoor Network – Starter Monorepo (Replit-ready)

This is a **starter** monorepo to build your multi-site camping review network with light automation.

## What's inside

- **Turborepo + pnpm workspaces**
- **Shared UI package**: `packages/site-kit` (Tailwind tokens, components like `<AffiliateLink/>`, `<ProsCons/>`, `<AdSlot/>`, `<SchemaInjector/>` – minimal stubs you can extend)
- **One runnable Next.js 14 app**: `sites/quiet-camper` (Tailwind + MDX-ready structure; basic pages)
- **Automation jobs**: `jobs/` (placeholders for crawl → score → draft → QA → publish)
- **Config & prompts**: `data/` (brand sources, site weight profiles, content prompts)
- **DB schema**: `db/schema.sql` (Supabase/Postgres friendly)

> This is a *starter scaffold*. Run it, confirm it builds, then we can flesh out content generation and additional sites.

---

## Quick start (Replit)

1. **Create a new Replit** → select **Node.js** (or "Import from GitHub" after you push this).
2. **Upload** `outdoor-network-starter.zip` and extract it at the project root.
3. **Install pnpm** and deps:
   ```bash
   npm i -g pnpm@9
   pnpm install
   ```
4. **Dev (single site)**:
   ```bash
   pnpm --filter quiet-camper dev
   ```
   Open the webview. You should see the starter homepage and a sample blog post.
5. **Build (all workspaces)**:
   ```bash
   pnpm build
   ```

---

## Workspace structure

```
.
├─ turbo.json
├─ package.json
├─ pnpm-workspace.yaml
├─ README.md
├─ db/
│  └─ schema.sql
├─ data/
│  ├─ brand_sources.yaml
│  ├─ site_weight_profiles.json
│  └─ prompts/
│     ├─ review.mdx.txt
│     ├─ roundup.mdx.txt
│     └─ tips.mdx.txt
├─ jobs/
│  ├─ crawl_products.js
│  ├─ score_rank.js
│  ├─ draft_content.js
│  ├─ qa_gate.js
│  └─ publish_posts.js
├─ packages/
│  └─ site-kit/
│     ├─ package.json
│     ├─ src/
│     │  ├─ components/
│     │  │  ├─ AffiliateLink.tsx
│     │  │  ├─ ProsCons.tsx
│     │  │  ├─ AdSlot.tsx
│     │  │  └─ SchemaInjector.tsx
│     │  └─ styles.css
│     └─ tsconfig.json
└─ sites/
   └─ quiet-camper/
      ├─ package.json
      ├─ next.config.mjs
      ├─ tsconfig.json
      ├─ postcss.config.js
      ├─ tailwind.config.ts
      ├─ app/
      │  ├─ layout.tsx
      │  ├─ page.tsx
      │  └─ blog/
      │     ├─ page.tsx
      │     └─ [slug]/page.tsx
      ├─ content/
      │  └─ blog/
      │     └─ hello-world.mdx
      ├─ public/
      │  └─ favicon.ico
      └─ styles/
         └─ globals.css
```

---

## Next steps

- Duplicate `sites/quiet-camper` into new site folders (e.g., `bush-tested`, `camp-with-kids`), tweak theme tokens and copy.
- Flesh out `jobs/` to connect to your DB and generate MDX drafts into `sites/*/content/`.
- Wire analytics and affiliate programs. Add cron via **Replit Scheduled Deployments**.

Ping me when you’ve run `pnpm --filter quiet-camper dev` successfully; I’ll expand the automation scripts and add another site theme.
