# Pampa Imoveis

Plataforma imobiliaria em Next.js para site publico, catalogo de imoveis e painel administrativo protegido com Supabase.

## Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Supabase Auth, PostgreSQL e Storage
- React Hook Form
- Zod
- Radix UI e base shadcn/ui local
- Sonner

## Funcionalidades

### Publico

- Home institucional com busca e CTA para WhatsApp
- Catalogo com filtros por tipo, finalidade, cidade, preco e texto
- Pagina individual do imovel com galeria, detalhes e contato
- Pagina de contato
- Footer com redes sociais e credito do desenvolvedor

### Admin

- Login com Supabase Auth
- Protecao de rotas administrativas
- Dashboard com estatisticas
- Cadastro, edicao, destaque, ativacao e exclusao de imoveis
- Upload e gerenciamento de imagens
- Configuracoes do site pelo painel

## Requisitos

- Node.js 18+
- Conta no Supabase
- Projeto Supabase configurado com os scripts da pasta `supabase/`

## Variaveis de ambiente

Copie `.env.example` para `.env.local` e preencha:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

A chave `SUPABASE_SERVICE_ROLE_KEY` nao e usada pela aplicacao Next.js. Use apenas em scripts locais ou de servidor confiavel, nunca no client.

## Configurar Supabase

No painel do Supabase, abra o SQL Editor e execute:

```text
supabase/schema.sql
supabase/policies.sql
supabase/seed.sql
```

Depois crie um usuario em `Authentication > Users`, copie o UID e use:

```text
supabase/promote-admin.sql
```

Substitua o placeholder do arquivo pelo UID do usuario. Apenas usuarios cadastrados na tabela `admins` acessam o painel.

## Rodar localmente

```bash
npm install
npm run dev
```

Rotas principais:

- Site: `http://localhost:3000`
- Admin: `http://localhost:3000/admin/login`

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Deploy

O projeto esta pronto para deploy na Vercel.

Configure na Vercel:

```env
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
NEXT_PUBLIC_SITE_URL
```

## Subir para o GitHub

Se ainda nao existir repositorio Git local:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git push -u origin main
```

Antes de publicar, confirme que `.env.local`, `.next/` e `node_modules/` nao foram adicionados ao Git.

## Estrutura

```text
app/
  (public)/
  admin/
components/
  admin/
  public/
  ui/
actions/
lib/
schemas/
types/
supabase/
```
