-- ============================================================
-- Promove um usuário existente (criado via Supabase Auth) a admin.
-- Rode no SQL Editor do Supabase (executa com privilégios de
-- service_role, então ignora as policies restritivas da tabela admins).
--
-- 1. Crie o usuário em Authentication > Users > Add user
--    (defina um e-mail e senha fortes).
-- 2. Copie o "User UID" gerado e cole abaixo no lugar de
--    'COLE_O_USER_UID_AQUI'.
-- 3. Rode este script.
-- ============================================================

insert into public.admins (user_id)
values ('COLE_O_USER_UID_AQUI')
on conflict (user_id) do nothing;
