---
layout: doc
lang: br
title: Visão geral do sistema
subtitle: Como o Gitpay é construído, do app em React aos provedores de pagamento, e onde cada parte fica no repositório.
description: A arquitetura do Gitpay, uma plataforma de pagamentos open source feita com React, Node.js, Express, TypeScript, PostgreSQL e uma camada de provedores de pagamento para Whop e Stripe.
tags: developers, architecture, nodejs, react, postgresql
---

O Gitpay é um único repositório, [worknenjoy/gitpay](https://github.com/worknenjoy/gitpay), com uma API em Node.js e um web app em React. Ele é open source, sob a licença MIT.

{% include diagram.html name="architecture" caption="As partes principais do Gitpay e como elas se comunicam." %}

## As partes

| Parte | Tecnologia | Onde |
|---|---|---|
| **Web app** | React 18, MUI, Redux, React Intl, webpack | `frontend/` |
| **Design library** | Componentes de átomos a páginas inteiras, documentados no Storybook | `frontend/src/components/design-library/` |
| **Servidor da API** | Node.js 24, Express 5, TypeScript, Passport | `src/` |
| **Banco de dados** | PostgreSQL via Sequelize, com migrações e seeders | `src/models/`, `src/db/` |
| **Provedores de pagamento** | Uma camada de provedores com conectores para Whop e Stripe | `src/providers/` |
| **Webhooks** | Endpoints assinados para eventos da Whop e da Stripe | `src/app/routes/webhooks.ts`, `src/modules/webhooks/` |
| **Integração com o GitHub** | Login via OAuth, a API REST e comentários nas issues | `src/client/`, `src/bot/` |
| **Tarefas agendadas** | cron no processo, migrando para o Inngest | `src/crons/`, `src/inngest/` |
| **E-mail** | SendGrid, com templates em inglês e português | `src/mail/`, `locales/` |

## Fluxo de uma requisição

1. O web app chama a API via HTTPS com JSON. Requisições autenticadas levam um JWT.
2. As rotas Express em `src/app/routes/` passam a requisição para um controller em `src/app/controllers/`.
3. Os controllers chamam a lógica de negócio em `src/modules/` e `src/services/`, que lê e escreve via `src/queries/` e `src/mutations/`.
4. Tudo o que movimenta dinheiro passa por `getPaymentProvider()`, nunca direto pelo SDK de um provedor. Veja [Provedores de pagamento](/docs/br/payment-providers/).
5. Os provedores devolvem os resultados por webhooks, que atualizam os registros e enviam e-mails. Veja [Webhooks](/docs/br/webhooks/).

## Estrutura do repositório

```text
gitpay/
├── src/
│   ├── app/            # Rotas e controllers Express
│   ├── modules/        # Lógica de negócio por funcionalidade (tasks, orders, payment requests…)
│   ├── services/       # Serviços transversais (pagamentos, saques, issues, transferências)
│   ├── queries/        # Leituras no banco
│   ├── mutations/      # Escritas no banco
│   ├── models/         # Models Sequelize
│   ├── db/             # Migrações e seeders
│   ├── providers/      # PaymentProvider, conectores Stripe e Whop, registro de webhooks
│   ├── client/         # Estratégias de autenticação e clientes de APIs externas
│   ├── bot/            # Comentários que o Gitpay publica no GitHub
│   ├── crons/          # Tarefas agendadas legadas
│   ├── inngest/        # Funções do Inngest
│   ├── mail/           # Templates e envio de e-mails
│   └── scripts/        # Scripts operacionais e de relatórios
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── areas/           # Áreas pública e privada do app
│       │   └── design-library/  # átomos → moléculas → organismos → templates → páginas
│       ├── actions/, reducers/  # Redux
│       └── translations/        # Textos da interface (React Intl)
├── test/               # Testes do backend (Mocha)
├── playwright/         # Testes ponta a ponta com stubs do GitHub e da Whop
├── locales/            # Textos do servidor para e-mails
└── docs/               # Notas para desenvolvedores sobre provedores e tarefas
```

## Autenticação

O Passport cuida do login com e-mail e senha, GitHub, Bitbucket, Google e Facebook. A API emite um JWT que o web app envia em toda requisição autenticada. Conectar o GitHub é obrigatório para enviar soluções de recompensas, porque o Gitpay confere o autor do pull request contra a conta conectada.

## Hospedagem

A API e o web app compilado rodam como um único processo Node.js no Heroku, com Heroku Postgres. A documentação e o Storybook são publicados no GitHub Pages a partir da branch `gh-pages`.

## Próximos passos

{% include related.html pages="data-model,payment-providers,configuration" %}
