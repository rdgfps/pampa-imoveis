-- Row Level Security for Pampa Imóveis.
-- Run after schema.sql and any incremental migration files.

create or replace function public.is_admin()
returns boolean as $$
  select exists (
    select 1 from public.admins where user_id = auth.uid()
  );
$$ language sql security definer stable;

-- ADMINS
alter table public.admins enable row level security;

drop policy if exists "admins: leitura apenas pelo próprio admin" on public.admins;
create policy "admins: leitura apenas pelo próprio admin"
  on public.admins for select
  using (auth.uid() = user_id);

-- SITE SETTINGS
alter table public.site_settings enable row level security;

drop policy if exists "settings: leitura pública" on public.site_settings;
create policy "settings: leitura pública"
  on public.site_settings for select
  using (true);

drop policy if exists "settings: update apenas admin" on public.site_settings;
create policy "settings: update apenas admin"
  on public.site_settings for update
  using (public.is_admin())
  with check (public.is_admin());

-- PROPERTIES
alter table public.properties enable row level security;

drop policy if exists "properties: leitura pública de ativos" on public.properties;
create policy "properties: leitura pública de ativos"
  on public.properties for select
  using (is_active = true and publication_status = 'published');

drop policy if exists "properties: admin lê tudo" on public.properties;
create policy "properties: admin lê tudo"
  on public.properties for select
  using (public.is_admin());

drop policy if exists "properties: admin insere" on public.properties;
create policy "properties: admin insere"
  on public.properties for insert
  with check (public.is_admin());

drop policy if exists "properties: admin atualiza" on public.properties;
create policy "properties: admin atualiza"
  on public.properties for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "properties: admin remove" on public.properties;
create policy "properties: admin remove"
  on public.properties for delete
  using (public.is_admin());

-- PROPERTY IMAGES
alter table public.property_images enable row level security;

drop policy if exists "images: leitura pública de imóveis ativos" on public.property_images;
create policy "images: leitura pública de imóveis ativos"
  on public.property_images for select
  using (
    exists (
      select 1 from public.properties p
      where p.id = property_images.property_id
        and p.is_active = true
        and p.publication_status = 'published'
    )
  );

drop policy if exists "images: admin lê tudo" on public.property_images;
create policy "images: admin lê tudo"
  on public.property_images for select
  using (public.is_admin());

drop policy if exists "images: admin insere" on public.property_images;
create policy "images: admin insere"
  on public.property_images for insert
  with check (public.is_admin());

drop policy if exists "images: admin atualiza" on public.property_images;
create policy "images: admin atualiza"
  on public.property_images for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "images: admin remove" on public.property_images;
create policy "images: admin remove"
  on public.property_images for delete
  using (public.is_admin());

-- ADMIN ACTION LOGS
alter table public.admin_action_logs enable row level security;

drop policy if exists "admin_logs: admin lê" on public.admin_action_logs;
create policy "admin_logs: admin lê"
  on public.admin_action_logs for select
  using (public.is_admin());

drop policy if exists "admin_logs: admin insere" on public.admin_action_logs;
create policy "admin_logs: admin insere"
  on public.admin_action_logs for insert
  with check (public.is_admin());

-- PROPERTY VIEWS
alter table public.property_views enable row level security;

drop policy if exists "property_views: admin lê" on public.property_views;
create policy "property_views: admin lê"
  on public.property_views for select
  using (public.is_admin());

-- STORAGE
drop policy if exists "storage: leitura pública das imagens" on storage.objects;
create policy "storage: leitura pública das imagens"
  on storage.objects for select
  using (bucket_id = 'property-images');

drop policy if exists "storage: admin envia imagens" on storage.objects;
create policy "storage: admin envia imagens"
  on storage.objects for insert
  with check (bucket_id = 'property-images' and public.is_admin());

drop policy if exists "storage: admin atualiza imagens" on storage.objects;
create policy "storage: admin atualiza imagens"
  on storage.objects for update
  using (bucket_id = 'property-images' and public.is_admin());

drop policy if exists "storage: admin remove imagens" on storage.objects;
create policy "storage: admin remove imagens"
  on storage.objects for delete
  using (bucket_id = 'property-images' and public.is_admin());
