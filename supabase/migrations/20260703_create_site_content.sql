-- Site içeriği tek tabloda jsonb olarak tutulur.
-- Anon erişim tamamen kapalı: RLS açık, policy yok.
-- Tüm okuma/yazma sunucu tarafında service role ile yapılır.

create table if not exists public.site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;
