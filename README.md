# Aline & Desidério Refrigeração — Sistema de Gestão

Sistema premium de gestão (Next.js 14 App Router + Supabase) com:

- Login com senha criptografada, sessões e permissões por funcionário
- Dashboard (faturamento e lucro separados, descontando despesas)
- Agenda/calendário com valor do serviço e pagamento (Pago / Não pago)
- Clientes/CRM + Portal do Cliente
- Ordens de serviço (PDF/impressão)
- Histórico de equipamentos
- Financeiro, Orçamentos (PDF + envio por WhatsApp)
- Estoque, Funcionários, Relatórios, Avaliações
- Materiais (histórico de preços e comparação)
- Despesas (categoria, valor, data, forma de pagamento, filtros, totais)

## Banco de dados

Supabase (PostgreSQL), projeto `aline-desiderio` (São Paulo).
As 15 tabelas já existem no projeto e **não** são criadas por este app.
O acesso ao Supabase é feito **somente no servidor** (API routes / Server
Components) com a service-role key, pois o RLS nega acesso direto pela
chave pública.

## Variáveis de ambiente (Vercel → Settings → Environment Variables)

| Variável | Onde usar |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL do projeto Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | **Somente servidor** — nunca no frontend nem no código |

Nunca commite chaves no repositório. O `.env.local` local não é versionado.

## Rodar localmente

```bash
npm install
cp .env.example .env.local   # preencha as variáveis
npm run dev
```

## Deploy (Vercel)

Projeto Vercel: `aline-desiderio-sistema` (time `karlos9`), ligado a este
repositório, branch `main`. Cada push na `main` gera um deploy automático.

## Primeiro acesso

O usuário administrador é criado diretamente na tabela `users` do Supabase
(senha com hash bcrypt). Troque a senha no primeiro acesso, em Funcionários
ou diretamente no banco.
