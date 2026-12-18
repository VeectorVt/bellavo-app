# Backend Bellavo

API REST construída com NestJS. Nesta etapa, ela fornece a estrutura inicial e
um endpoint para confirmar que o serviço está ativo. O Supabase, autenticação,
catálogo, OpenRouter e Qdrant ainda não estão conectados.

## Requisitos

- Node.js LTS
- npm

## Executar localmente

```bash
npm install
Copy-Item .env.example .env
npm run start:dev
```

No PowerShell, execute os comandos dentro desta pasta (`backend`). A API inicia
em `http://localhost:3000`; `PORT` e `CORS_ORIGIN` podem ser alterados no `.env`.
Para desenvolvimento, `CORS_ORIGIN=*` permite chamadas do app web local. Em
produção, substitua pelo domínio do frontend.

## Endpoint inicial

`GET /api/health` retorna `{"status":"ok"}` quando a API está disponível.

## Verificações

```bash
npm run build
npm run lint
npm test
npm run test:e2e
```
