-- ============================================================
-- PAMPA IMÓVEIS — Row Level Security
-- Execute depois de schema.sql, no SQL Editor do Supabase.
-- ============================================================

-- ------------------------------------------------------------
-- Helper: verifica se o usuário autenticado é admin
-- ------------------------------------------------------------
create or replace function public.is_admin()
returns boolean as $$
  select exists (
    select 1 from public.admins where user_id = auth.uid()
  );
$$ language sql security definer stable;

-- ------------------------------------------------------------
-- ADMINS
-- Ninguém lê/escreve via API pública. Apenas service_role (scripts
-- de servidor) consegue inserir novos admins — proteção extra para
-- que um usuário autenticado não possa se promover a admin sozinho.
-- ------------------------------------------------------------
alter table public.admins enable row level security;

create policy "admins: leitura apenas pelo próprio admin"
  on public.admins for select
  using (auth.uid() = user_id);

-- Nenhuma policy de insert/update/delete é criada de propósito:
-- isso bloqueia essas operações para anon e authenticated.
-- Para promover um usuário a admin, use o SQL Editor (sessão de
-- service_role) ou rode supabase/promote-admin.sql manualmente.

-- ------------------------------------------------------------
-- SITE_SETTINGS
-- Leitura pública (a landing page precisa exibir WhatsApp, etc.)
-- Escrita apenas por admin autenticado.
-- ------------------------------------------------------------
alter table public.site_settings enable row level security;

create policy "settings: leitura pública"
  on public.site_settings for select
  using (true);

create policy "settings: update apenas admin"
  on public.site_settings for update
  using (public.is_admin())
  with check (public.is_admin());

-- ------------------------------------------------------------
-- PROPERTIES
-- Leitura pública apenas de imóveis ativos.
-- Admin autenticado lê tudo (inclusive inativos) e pode escrever.
-- ------------------------------------------------------------
alter table public.properties enable row level security;

create policy "properties: leitura pública de ativos"
  on public.properties for select
  using (is_active = true);

create policy "properties: admin lê tudo"
  on public.properties for select
  using (public.is_admin());

create policy "properties: admin insere"
  on public.properties for insert
  with check (public.is_admin());

create policy "properties: admin atualiza"
  on public.properties for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "properties: admin remove"
  on public.properties for delete
  using (public.is_admin());

-- ------------------------------------------------------------
-- PROPERTY_IMAGES
-- Leitura pública apenas de imagens de imóveis ativos.
-- Escrita apenas por admin.
-- ------------------------------------------------------------
alter table public.property_images enable row level security;

create policy "images: leitura pública de imóveis ativos"
  on public.property_images for select
  using (
    exists (
      select 1 from public.properties p
      where p.id = property_images.property_id and p.is_active = true
    )
  );

create policy "images: admin lê tudo"
  on public.property_images for select
  using (public.is_admin());

create policy "images: admin insere"
  on public.property_images for insert
  with check (public.is_admin());

create policy "images: admin atualiza"
  on public.property_images for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "images: admin remove"
  on public.property_images for delete
  using (public.is_admin());

-- ------------------------------------------------------------
-- STORAGE: bucket property-images
-- Leitura pública (bucket público); upload/update/delete apenas admin.
-- ------------------------------------------------------------
create policy "storage: leitura pública das imagens"
  on storage.objects for select
  using (bucket_id = 'property-images');

create policy "storage: admin envia imagens"
  on storage.objects for insert
  with check (bucket_id = 'property-images' and public.is_admin());

create policy "storage: admin atualiza imagens"
  on storage.objects for update
  using (bucket_id = 'property-images' and public.is_admin());

create policy "storage: admin remove imagens"
  on storage.objects for delete
  using (bucket_id = 'property-images' and public.is_admin());
