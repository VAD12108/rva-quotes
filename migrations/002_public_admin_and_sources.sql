alter table leads add column if not exists utm_source text not null default '';
alter table leads add column if not exists utm_medium text not null default '';
alter table leads add column if not exists utm_campaign text not null default '';
alter table leads add column if not exists referrer text not null default '';

create table if not exists admin_sessions (
  token_hash text primary key,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);

create index if not exists admin_sessions_expires_idx on admin_sessions (expires_at);

create table if not exists admin_login_attempts (
  id bigserial primary key,
  ip_hash text not null,
  created_at timestamptz not null default now()
);

create index if not exists admin_login_attempts_ip_created_idx on admin_login_attempts (ip_hash, created_at);
