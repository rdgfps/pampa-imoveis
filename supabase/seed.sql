-- ============================================================
-- PAMPA IMÓVEIS — Dados de exemplo (opcional)
-- Execute depois de schema.sql e policies.sql, no SQL Editor do Supabase.
-- Pode ser executado novamente sem duplicar (usa ON CONFLICT pelo slug).
-- ============================================================

insert into public.properties
  (slug, title, type, purpose, status, price, condo_fee, iptu, city, neighborhood,
   address, area_m2, bedrooms, bathrooms, parking_spots, description, features,
   latitude, longitude, is_featured, is_active)
values
  (
    'casa-terrea-bairro-medianeira-cangucu',
    'Casa térrea no Medianeira',
    'casa', 'venda', 'disponivel', 285000, null, 95,
    'Canguçu', 'Medianeira',
    'Rua das Acácias, 145', 140, 3, 2, 2,
    'Casa térrea reformada em 2023, em rua tranquila e arborizada a poucos minutos do centro. Cozinha integrada com a sala, churrasqueira coberta e pátio com espaço para horta. Documentação em dia, pronta para morar.',
    array['Churrasqueira', 'Pátio amplo', 'Reformada', 'Portão eletrônico'],
    -31.395, -52.675, true, true
  ),
  (
    'apartamento-2-dorm-centro-pelotas',
    'Apartamento 2 dormitórios no Centro',
    'apartamento', 'venda', 'disponivel', 320000, 410, 140,
    'Pelotas', 'Centro',
    'Rua Lobo da Costa, 980', 68, 2, 1, 1,
    'Apartamento bem localizado a três quadras da Praça Coronel Pedro Osório, prédio com elevador e portaria 24h. Sacada com vista para a rua, vaga de garagem coberta e armários planejados na cozinha e nos quartos.',
    array['Elevador', 'Portaria 24h', 'Armários planejados', 'Sacada'],
    -31.7654, -52.3376, true, true
  ),
  (
    'sobrado-3-dorm-fragata-pelotas',
    'Sobrado 3 dormitórios no Fragata',
    'sobrado', 'venda', 'disponivel', 459000, null, 180,
    'Pelotas', 'Fragata',
    'Rua Almirante Tamandaré, 612', 165, 3, 3, 2,
    'Sobrado em condomínio fechado com suíte master, terraço gourmet e garagem para dois carros. A 5 minutos da UFPel e próximo a supermercados e escolas.',
    array['Suíte', 'Terraço gourmet', 'Condomínio fechado', '2 vagas cobertas'],
    -31.7531, -52.3267, false, true
  ),
  (
    'terreno-1000m-zona-rural-cangucu',
    'Terreno 1.000m² na zona rural de Canguçu',
    'terreno', 'venda', 'disponivel', 95000, null, 18,
    'Canguçu', 'Linha Sete de Setembro',
    null, 1000, 0, 0, 0,
    'Terreno plano, de esquina, em local de fácil acesso pela estrada principal. Já possui energia elétrica disponível na via e água por poço artesiano nas proximidades. Ótimo para construção de chácara ou casa de campo.',
    array['Energia disponível', 'Terreno plano', 'De esquina'],
    -31.354, -52.812, false, true
  ),
  (
    'sala-comercial-centro-cangucu',
    'Sala comercial no Centro de Canguçu',
    'sala_comercial', 'aluguel', 'disponivel', 1450, 180, 60,
    'Canguçu', 'Centro',
    'Av. Flores da Cunha, 233', 45, 0, 1, 0,
    'Sala comercial térrea com vitrine para a avenida principal, banheiro próprio e depósito nos fundos. Ideal para clínica, escritório ou loja. Fluxo intenso de pedestres durante todo o dia.',
    array['Vitrine para rua', 'Banheiro próprio', 'Depósito'],
    -31.3956, -52.6766, false, true
  ),
  (
    'apartamento-3-dorm-areal-pelotas',
    'Apartamento 3 dormitórios no Areal',
    'apartamento', 'aluguel', 'disponivel', 1800, 320, 95,
    'Pelotas', 'Areal',
    'Rua Tiradentes, 1420', 88, 3, 2, 1,
    'Apartamento amplo com suíte, sacada gourmet e vista aberta. Condomínio com salão de festas e bicicletário. Próximo a padarias, farmácias e parada de ônibus.',
    array['Suíte', 'Sacada gourmet', 'Salão de festas'],
    -31.778, -52.341, true, true
  ),
  (
    'chacara-arroio-do-padre',
    'Chácara com casa e açude em Arroio do Padre',
    'chacara', 'venda', 'disponivel', 380000, null, 45,
    'Arroio do Padre', 'Linha Independência',
    null, 12000, 2, 1, 4,
    'Chácara de 1,2 hectare com casa de alvenaria, açude próprio, pomar formado e galpão para máquinas. A 20 minutos do centro de Pelotas, em região tranquila e de fácil acesso por estrada de chão batido em bom estado.',
    array['Açude', 'Pomar', 'Galpão', 'Casa de alvenaria'],
    -31.426, -52.485, false, true
  ),
  (
    'casa-2-dorm-camaqua',
    'Casa 2 dormitórios em Camaquã',
    'casa', 'venda', 'vendido', 210000, null, 70,
    'Camaquã', 'São Domingos',
    'Rua Marechal Floriano, 88', 95, 2, 1, 1,
    'Casa simples e bem conservada, próxima ao colégio e ao posto de saúde do bairro. Pátio fechado com murada total.',
    array['Murada total', 'Próximo a escola'],
    -30.851, -51.812, false, true
  ),
  (
    'apartamento-1-dorm-tres-vendas-pelotas',
    'Apartamento 1 dormitório em Três Vendas',
    'apartamento', 'aluguel', 'reservado', 950, 250, 55,
    'Pelotas', 'Três Vendas',
    'Rua Barão de Butuí, 305', 42, 1, 1, 1,
    'Apartamento compacto, ideal para estudantes, a 10 minutos a pé da UFPel. Prédio com portão eletrônico e área de serviço coletiva.',
    array['Próximo à UFPel', 'Portão eletrônico'],
    -31.771, -52.355, false, true
  ),
  (
    'galpao-industrial-saida-pelotas',
    'Galpão industrial na saída de Pelotas',
    'galpao', 'aluguel', 'disponivel', 4200, null, 320,
    'Pelotas', 'Distrito Industrial',
    'BR-392, km 4', 600, 0, 1, 6,
    'Galpão com pé direito de 6 metros, mezanino para escritório, pátio para manobra de carretas e acesso direto à BR-392. Estrutura pré-moldada em bom estado de conservação.',
    array['Pé direito 6m', 'Mezanino', 'Acesso à BR-392'],
    -31.812, -52.298, false, true
  )
on conflict (slug) do nothing;

-- Imagens de exemplo (URLs externas — o app exibe URLs http(s) diretamente,
-- sem precisar passar pelo Supabase Storage). Substitua pelas fotos reais
-- dos imóveis ao usar em produção.
insert into public.property_images (property_id, storage_path, is_cover, sort_order)
select p.id, img.url, img.is_cover, img.sort_order
from public.properties p
join lateral (
  values
    ('casa-terrea-bairro-medianeira-cangucu', 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200', true, 0),
    ('casa-terrea-bairro-medianeira-cangucu', 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=1200', false, 1),
    ('apartamento-2-dorm-centro-pelotas', 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200', true, 0),
    ('apartamento-2-dorm-centro-pelotas', 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200', false, 1),
    ('sobrado-3-dorm-fragata-pelotas', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200', true, 0),
    ('terreno-1000m-zona-rural-cangucu', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200', true, 0),
    ('sala-comercial-centro-cangucu', 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200', true, 0),
    ('apartamento-3-dorm-areal-pelotas', 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200', true, 0),
    ('chacara-arroio-do-padre', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200', true, 0),
    ('casa-2-dorm-camaqua', 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200', true, 0),
    ('apartamento-1-dorm-tres-vendas-pelotas', 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200', true, 0),
    ('galpao-industrial-saida-pelotas', 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=1200', true, 0)
) as img(slug, url, is_cover, sort_order) on img.slug = p.slug
on conflict do nothing;
