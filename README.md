# ArenaSync — Landing page

Landing page da Fase 2 do projeto de Marketing Digital para o ArenaSync.

## Banco de dados de leads

O formulário envia os dados a `POST /api/leads`. Para salvar leads, configure `DATABASE_URL` em `.env.local` usando a URL de conexão PostgreSQL disponível para o ambiente. O exemplo de formato está em `.env.example`.

Os leads são persistidos no PostgreSQL por Prisma. Antes de iniciar a aplicação, configure `DATABASE_URL` em `.env.local` usando a URL de conexão disponível para o ambiente; o formato está em `.env.example`. Para criar a tabela em um banco novo, aplique as migrações versionadas:

```bash
pnpm prisma migrate deploy
```

Cada registro guarda nome, e-mail, WhatsApp, nome da arena quando informado, perfil de interesse, plano selecionado, finalidade e data de consentimento. O Prisma Client é gerado automaticamente na instalação das dependências.

## Rodar localmente

Depois de configurar `.env.local`:

```bash
pnpm dev
```

O formulário também oferece uma lista CSV em branco para organização da partida. O download é liberado depois que os campos e o consentimento forem enviados e salvos no PostgreSQL.
