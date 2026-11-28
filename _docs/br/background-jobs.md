---
layout: doc
lang: br
title: Tarefas agendadas
subtitle: As tarefas que rodam em horários fixos, e como elas estão migrando do cron no processo para o Inngest.
description: As tarefas agendadas do Gitpay, o que cada uma faz e quando roda, e como adicionar novas tarefas com o Inngest atrás da variável INNGEST_ENABLED.
tags: developers, cron, inngest, jobs
---

Parte do trabalho acontece com hora marcada: tentar transferências de novo, sincronizar estados de issues, lembrar contribuidores. Hoje o Gitpay roda essas tarefas no próprio processo com `cron`, e está migrando uma a uma para o [Inngest](https://www.inngest.com).

## As tarefas

| Tarefa | Horário (do servidor) | O que faz |
|---|---|---|
| Manutenção diária | Todo dia às 00:00 | Tenta de novo as transferências pendentes de solicitações de pagamento, expira orders antigos do PayPal e sincroniza as estatísticas públicas (se o Inngest não for o dono). |
| Sincronizar estados das issues | Todo dia às 01:00 | Lê o estado das issues no GitHub e atualiza o Gitpay. |
| Sincronizar saques da Whop | A cada hora | Atualiza o status dos saques a partir da Whop. |
| Recompensas da semana | Domingos às 08:05 | Envia por e-mail as novas recompensas da semana. |
| Últimas issues | Quintas às 08:05 | Envia por e-mail as issues mais recentes. |
| Fechadas e não pagas | Domingos às 08:05 | Comenta nas issues do GitHub fechadas com recompensa não paga. |
| Recompensas não reivindicadas | Todo dia 26 | Lembra os autores de pull requests mesclados de reivindicar; depois de dois lembretes, reembolsa os patrocinadores. |

As tarefas legadas ficam em `src/crons/cron.ts`.

## Inngest

As funções do Inngest ficam em `src/inngest/functions/` e rodam dentro da API em `/api/inngest`. O Inngest só guarda eventos e estado, mantém a agenda e chama esse endpoint.

| Função | Gatilhos | Substitui |
|---|---|---|
| `sync-stats` | cron `0 0 * * *` UTC, e o evento `stats/sync.requested` | A sincronização de estatísticas no cron diário |

Tudo fica atrás de `INNGEST_ENABLED`:

- **não definido ou `false`:** `/api/inngest` não é montado e o cron legado roda todas as tarefas;
- **`true`:** o Inngest assume as tarefas migradas, e o cron legado as pula, para nada rodar duas vezes.

### Rode o Inngest localmente

```bash
# .env
INNGEST_ENABLED=true
INNGEST_DEV=1

npm run start:dev
npx inngest-cli@latest dev -u http://localhost:3000/api/inngest
```

Abra `http://localhost:8288`, encontre `sync-stats` em **Functions** e execute.

### Adicione uma função

1. Crie em `src/inngest/functions/`, exportando o handler separado para poder testá-lo com um `step` falso.
2. Registre em `src/inngest/index.ts`.
3. Se ela substitui uma tarefa do cron, pule essa tarefa em `cron.ts` quando `isInngestEnabled()` for verdadeiro.

Novas tarefas agendadas e fluxos de ciclo de vida vão para o Inngest, não para o `cron.ts`. O guia completo está em [`docs/inngest.md`](https://github.com/worknenjoy/gitpay/blob/master/docs/inngest.md).

## Próximos passos

{% include related.html pages="webhooks,environment,testing" %}
