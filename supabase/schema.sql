-- ============================================================
-- PAMPA IMÓVEIS — Schema do banco de dados
-- Execute este arquivo no SQL Editor do Supabase (Project > SQL Editor)
-- ============================================================

-- Extensão usada para gerar UUIDs
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- ENUMS
-- ------------------------------------------------------------
create type property_type as enum (
  'casa',
  'apartamento',
  'terreno',
  'sala_comercial',
  'sobrado',
  'chacara',
  'galpao'
);

create type property_purpose as enum ('venda', 'aluguel');

create type property_status as enum (
  'disponivel',
  'reservado',
  'alugado',
  'vendido'
);

-- ------------------------------------------------------------
-- TABELA: admins
-- Lista de usuários (auth.users) autorizados a administrar o site.
-- Um usuário só é admin se existir uma linha aqui apontando para o seu id.
-- ------------------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- TABELA: site_settings
-- Linha única com as informações institucionais editáveis pelo admin.
-- ------------------------------------------------------------
create table if not exists public.site_settings (
  id smallint primary key default 1,
  agency_name text not null default 'Pampa Imóveis',
  hero_headline text not null default 'Cada esquina da nossa região, à sua espera.',
  hero_subheadline text not null default
    'Há mais de uma década ajudando famílias a encontrar o imóvel certo no Pampa gaúcho.',
  whatsapp_number text not null default '555399999999',
  phone text default '(53) 3251-0000',
  email text default 'contato@pampaimoveis.com.br',
  address text default 'Rua General Osório, 412 — Centro, Canguçu/RS',
  instagram_url text default 'https://instagram.com/pampaimoveis',
  facebook_url text default 'https://facebook.com/pampaimoveis',
  about_text text default
    'Somos uma imobiliária regional com atuação em Canguçu, Pelotas e cidades vizinhas, formada por uma equipe que conhece cada bairro pelo nome.',
  creci text default 'CRECI 28.451-J',
  updated_at timestamptz not null default now(),
  constraint single_row check (id = 1)
);

insert into public.site_settings (id) values (1)
  on conflict (id) do nothing;

-- ------------------------------------------------------------
-- TABELA: properties (imóveis)
-- ------------------------------------------------------------
create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  type property_type not null,
  purpose property_purpose not null,
  status property_status not null default 'disponivel',
  price numeric(12, 2) not null,
  condo_fee numeric(10, 2),
  iptu numeric(10, 2),
  city text not null,
  neighborhood text not null,
  address text,
  area_m2 numeric(8, 2) not null,
  bedrooms smallint not null default 0,
  bathrooms smallint not null default 0,
  parking_spots smallint not null default 0,
  description text not null default '',
  features text[] not null default '{}',
  latitude numeric(10, 7),
  longitude numeric(10, 7),
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists properties_active_idx on public.properties (is_active);
create index if not exists properties_featured_idx on public.properties (is_featured);
create index if not exists properties_city_idx on public.properties (city);
create index if not exists properties_type_idx on public.properties (type);
create index if not exists properties_purpose_idx on public.properties (purpose);

-- ------------------------------------------------------------
-- TABELA: property_images
-- ------------------------------------------------------------
create table if not exists public.property_images (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties (id) on delete cascade,
  storage_path text not null,
  is_cover boolean not null default false,
  sort_order smallint not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists property_images_property_idx on public.property_images (property_id);

-- ------------------------------------------------------------
-- TRIGGER: updated_at automático
-- ------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists properties_set_updated_at on public.properties;
create trigger properties_set_updated_at
  before update on public.properties
  for each row execute function public.set_updated_at();

drop trigger if exists settings_set_updated_at on public.site_settings;
create trigger settings_set_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------
-- STORAGE: bucket para imagens dos imóveis
-- ------------------------------------------------------------
insert into storage.buckets (id, name, public)
  values ('property-images', 'property-images', true)
  on conflict (id) do nothing;
