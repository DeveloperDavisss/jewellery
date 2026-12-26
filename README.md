# Jewellery

Base da loja com Next.js, TypeScript, Tailwind CSS, shadcn/ui,
Framer Motion, Prisma e PostgreSQL.

## Desenvolvimento

```bash
npm install
cp .env.example .env
npm run dev
```

Configure `DATABASE_URL` no arquivo `.env` antes de executar migrations.

## Scripts

- `npm run dev` inicia o servidor local
- `npm run build` gera a build de produção
- `npm run lint` executa o lint
- `npm run db:generate` gera o Prisma Client
- `npm run db:migrate` cria/aplica migrations locais
- `npm run db:deploy` aplica migrations em produção
- `npm run db:studio` abre o Prisma Studio
