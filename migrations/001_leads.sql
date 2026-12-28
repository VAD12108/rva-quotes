create table if not exists leads (
  id uuid primary key,
  created_at timestamptz not null default now(),
  niche text not null,
  status text not null default 'new',
  name text not null,
  phone text not null,
  email text not null,
  zip text not null,
  out_of_area boolean not null default false,
  consent boolean not null,
  fields jsonb not null,
  photo_mime text,
  photo_bytes bytea,
  constraint leads_status_check check (status in ('new', 'sold', 'contacted', 'rejected'))
);

create index if not exists leads_created_at_idx on leads (created_at desc);
create index if not exists leads_niche_idx on leads (niche);
create index if not exists leads_status_idx on leads (status);

create table if not exists lead_rate_limits (
  id bigserial primary key,
  ip_hash text not null,
  created_at timestamptz not null default now()
);

create index if not exists lead_rate_limits_ip_created_idx on lead_rate_limits (ip_hash, created_at);
