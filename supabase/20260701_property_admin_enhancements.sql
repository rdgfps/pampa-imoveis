-- Enhancements for property SEO, search, publishing and admin audit logs.
-- Existing database: run this migration first, then re-run policies.sql.
-- Fresh database: run schema.sql, then policies.sql.

do $$
begin
  if not exists (select 1 from pg_type where typname = 'property_publication_status') then
    create type property_publication_status as enum ('draft', 'published');
  end if;
end $$;

alter table public.properties
  add column if not exists property_code text,
  add column if not exists condominium_name text,
  add column if not exists is_promotion boolean not null default false,
  add column if not exists publication_status property_publication_status not null default 'published',
  add column if not exists view_count integer not null default 0;

create unique index if not exists properties_property_code_key
  on public.properties (property_code)
  where property_code is not null;

create index if not exists properties_condominium_name_idx
  on public.properties (condominium_name);

create index if not exists properties_publication_status_idx
  on public.properties (publication_status);

create index if not exists properties_promotion_idx
  on public.properties (is_promotion);

create table if not exists public.admin_action_logs (
  id uuid primary key default gen_random_uuid(),
  admin_user_id uuid references auth.users (id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists admin_action_logs_admin_idx
  on public.admin_action_logs (admin_user_id);

create index if not exists admin_action_logs_entity_idx
  on public.admin_action_logs (entity_type, entity_id);

create index if not exists admin_action_logs_created_idx
  on public.admin_action_logs (created_at desc);

create table if not exists public.property_views (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties (id) on delete cascade,
  viewed_at timestamptz not null default now(),
  user_agent text,
  referrer text
);

create index if not exists property_views_property_idx
  on public.property_views (property_id);

create index if not exists property_views_viewed_at_idx
  on public.property_views (viewed_at desc);

create or replace function public.increment_property_view(
  target_property_id uuid,
  viewer_user_agent text default null,
  viewer_referrer text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.property_views (property_id, user_agent, referrer)
  values (target_property_id, viewer_user_agent, viewer_referrer);

  update public.properties
  set view_count = view_count + 1
  where id = target_property_id;
end;
$$;

grant execute on function public.increment_property_view(uuid, text, text) to anon, authenticated;
