---
layout: doc
lang: br
title: Testes
subtitle: Testes do backend com Mocha, do frontend com Jest, ponta a ponta com Playwright, e as verificações que todo pull request roda.
description: Como rodar os testes de backend, frontend e ponta a ponta do Gitpay, o lint e a checagem de tipos, e como os testes simulam GitHub, Whop e Stripe.
tags: developers, testing, mocha, jest, playwright
---

## As suítes

| Suíte | Ferramenta | Onde | Rodar |
|---|---|---|---|
| Backend | Mocha | `test/` | `npm run test` |
| Frontend | Jest | `frontend/src/` | `cd frontend && npm run test` |
| Ponta a ponta | Playwright | `playwright/` | `npm run test:e2e` |
| Só Whop | Mocha | `test/api/webhooks/whop/` e relacionados | `npm run test:whop` |

## Testes do backend

Os testes do backend rodam contra o banco `gitpay_test`:

```bash
npm run migrate:test:dev
npm run test
```

Para rodar um arquivo:

```bash
cross-env NODE_ENV=test NODE_OPTIONS="--import tsx" \
  mocha --extension ts,js --timeout 30000 --exit "test/caminho/do/arquivo.test.ts"
```

As factories de dados de teste ficam em `test/factories/`. As APIs externas, como GitHub, Whop e Stripe, são simuladas com `nock`, então os testes nunca chamam serviços reais. Com `NODE_ENV=test`, as assinaturas dos webhooks não são verificadas, então os testes podem enviar eventos direto.

## Testes ponta a ponta

O Playwright roda o app real contra servidores simulados do GitHub e da Whop, em `playwright/github-stub-server.ts` e `playwright/whop-stub-server.ts`, com dados de seed. Os testes cobrem fluxos como importar um pull request e pagar uma solicitação de pagamento na Whop.

## Lint e tipos

```bash
npm run lint          # ESLint
npm run lint-fix      # corrige o que der
npm run typecheck     # TypeScript
npm run format        # Prettier
```

## Integração contínua

O CircleCI roda em todo pull request: compila a API, migra e popula um banco PostgreSQL de testes, roda os testes do backend, os testes do frontend e os testes ponta a ponta com Playwright. Confirme que eles passam localmente antes do push.

## Escreva um bom teste

- Toda correção de bug vem com um teste que teria pegado o bug.
- Em dinheiro, confira valores exatos, incluindo taxas, e teste os dois provedores quando o caminho do código for diferente.
- Em webhooks, teste que o handler é idempotente: o mesmo evento entregue duas vezes não pode pagar duas vezes.

## Próximos passos

{% include related.html pages="contributing,configuration,webhooks" %}
