-- Minimal schema for products + posts (extend later)
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  brand text not null,
  name text not null,
  url text,
  specs jsonb default '{}'::jsonb,
  price_aud numeric,
  last_seen timestamptz default now()
);

create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  site text not null,
  slug text not null,
  title text not null,
  kind text not null, -- review|roundup|tips|overview
  mdx text not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
