---
layout: doc
lang: br
title: Execute o Gitpay localmente
subtitle: Clone o repositório, configure o banco de dados e rode a API e o web app na sua máquina.
description: Como rodar o Gitpay localmente com Node.js e PostgreSQL ou com Docker, executar migrações e seeds e iniciar a API e o frontend.
tags: developers, setup, local-development, docker
redirect_from:
  - /docs/br/installation/
  - /docs/br/assets/
  - /docs/br/structure/
---

O `README.md` e o `CONTRIBUTING.md` do repositório são a referência se algo aqui for diferente.

## Requisitos

- **Node.js 24**, veja `.nvmrc`, e npm
- **PostgreSQL**, com os bancos `gitpay_dev` e `gitpay_test`
- Ou **Docker** e Docker Compose, no lugar de Node.js e PostgreSQL locais

## Rode com Node.js

```bash
git clone https://github.com/worknenjoy/gitpay.git
cd gitpay
npm install
cd frontend && npm install && cd ..

cp .env.example .env      # depois preencha o que precisar, veja Variáveis de ambiente
npm run create:db:dev     # cria o gitpay_dev, se ainda não existir
npm run migrate:dev       # cria as tabelas
npm run seed:dev          # opcional: dados de exemplo
```

Inicie os dois processos em terminais separados:

```bash
npm run start:dev            # API em http://localhost:3000, recarrega ao salvar
cd frontend && npm run dev   # web app em http://localhost:8082
```

As credenciais do banco ficam em `src/config/config.json`, por ambiente.

## Rode com Docker

```bash
docker-compose up                              # app em http://localhost:8082
docker-compose -f docker-compose.test.yml up   # testes
```

No Linux, use `docker-compose-linux.yml`.

## Comandos do banco

| Comando | O que faz |
|---|---|
| `npm run migrate:dev` | Roda as migrações pendentes |
| `npm run rollback:dev` | Desfaz a última migração |
| `npm run seed:dev` | Carrega os dados de seed |
| `npm run reset:dev` | Apaga e recria tudo. Destrutivo. |
| `npx sequelize migration:create --name <nome>` | Cria uma migração |

Adicione `:test` para rodar contra o banco de testes, por exemplo `npm run migrate:test:dev`.

## O que funciona sem credenciais

Com só o banco local, você navega pelo app, cria conta com e-mail e importa issues públicas. Estas funções precisam de credenciais no `.env`:

| Funcionalidade | Precisa de |
|---|---|
| Login com GitHub, repositórios privados, verificação de soluções | `GITHUB_ID`, `GITHUB_SECRET` |
| Pagamentos com cartão, faturas, saques | Chaves da Whop ou da Stripe, veja [Provedores de pagamento](/docs/br/payment-providers/) |
| E-mails | `SENDGRID_API_KEY` |
| Tarefas agendadas no Inngest | `INNGEST_ENABLED`, `INNGEST_DEV` |

Todas as variáveis estão em [Variáveis de ambiente](/docs/br/environment/).

## Próximos passos

{% include related.html pages="environment,testing,contributing" %}
