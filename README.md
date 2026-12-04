# ArenaSync — Landing page

Landing page da Fase 2 do projeto de Marketing Digital para o ArenaSync.

## Banco de dados de leads

O formulário envia os dados a `POST /api/leads`. Para salvar leads, configure `DATABASE_URL` em `.env.local` usando a URL de conexão PostgreSQL disponível para o ambiente. O exemplo de formato está em `.env.example`.

Na primeira submissão válida, o backend cria a tabela `marketing_leads` se ela ainda não existir. Cada registro guarda nome, e-mail, WhatsApp, nome da arena quando informado, perfil de interesse, plano selecionado, finalidade e data de consentimento. A conexão e os comandos SQL ficam no servidor.

## Rodar localmente

Depois de configurar `.env.local`:

```bash
pnpm dev
```

O formulário também oferece uma lista CSV em branco para organização da partida. O download é liberado depois que os campos e o consentimento forem enviados e salvos no PostgreSQL.
