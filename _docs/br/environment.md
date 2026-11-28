---
layout: doc
lang: br
title: Variáveis de ambiente
subtitle: Todas as variáveis do .env.example, para que servem e quais funcionalidades precisam delas.
description: Referência das variáveis de ambiente do Gitpay para hosts, provedores de login, provedores de pagamento, e-mail, Slack, Inngest e banco de dados.
tags: developers, configuration, environment
---

Copie `.env.example` para `.env` e preencha o que precisar. Nunca faça commit do `.env`.

## Hosts

| Variável | Para que serve |
|---|---|
| `FRONTEND_HOST` | URL pública do web app, usada em e-mails e redirecionamentos. Localmente, `http://localhost:8082`. |
| `API_HOST` | URL pública da API. Localmente, `http://localhost:3000`. |
| `WHOP_API_HOST` | Uma URL `https://` para os retornos da Whop, como um túnel do ngrok, no desenvolvimento local. |
| `PORT` | Porta em que a API escuta. O padrão é `3000`. |

## Provedores de login

| Variável | Para que serve |
|---|---|
| `GITHUB_ID`, `GITHUB_SECRET` | App OAuth do GitHub. Necessário para login com GitHub, importação privada e verificação de soluções. |
| `BITBUCKET_ID`, `BITBUCKET_SECRET` | OAuth do Bitbucket. |
| `GOOGLE_ID`, `GOOGLE_SECRET` | Login com Google. |
| `FACEBOOK_ID`, `FACEBOOK_SECRET` | Login com Facebook. |
| `SECRET_PHRASE` | Segredo usado para assinar tokens. Use um valor longo e aleatório. |
| `GOOGLE_RECAPTCHA_SITE_KEY` | reCAPTCHA no cadastro. |

## Pagamentos

| Variável | Para que serve |
|---|---|
| `PAYMENT_PROVIDER` | `whop` ou `stripe`. O padrão é `stripe`. |
| `WHOP_API_KEY` | Chave de API da empresa do negócio da plataforma. |
| `WHOP_COMPANY_ID` | A empresa da plataforma, `biz_…`. As empresas conectadas são criadas dentro dela. |
| `WHOP_APP_ID` | O ID do app na Whop. |
| `WHOP_WEBHOOK_SECRET` | Verifica `POST /webhooks/whop`. |
| `WHOP_SANDBOX` | `true` para usar o sandbox da Whop. |
| `STRIPE_KEY`, `STRIPE_PUBKEY` | Chaves secreta e pública da Stripe. |
| `STRIPE_WEBHOOK_SECRET_PLATFORM`, `STRIPE_WEBHOOK_SECRET_CONNECT` | Verificam os webhooks da Stripe. |
| `PAYPAL_HOST` | Host da API legada do PayPal. |

O build do frontend lê `PAYMENT_PROVIDER`, `STRIPE_PUBKEY` e `WHOP_COMPANY_ID`. Refaça o build depois de mudá-las.

## E-mail e notificações

| Variável | Para que serve |
|---|---|
| `SENDGRID_API_KEY` | Envia os e-mails transacionais. |
| `MAILCHIMP_API_KEY`, `MAILCHIMP_LIST_ID` | Inscrições na newsletter. |
| `SLACK_WEBHOOK_URL`, `SLACK_TOKEN`, `SLACK_CHANNEL_ID` | Notificações no Slack da equipe. |
| `SLACK_CHANNEL_INVITE_LINK` | O link de convite da comunidade mostrado no app. |

## Tarefas agendadas

| Variável | Para que serve |
|---|---|
| `INNGEST_ENABLED` | `true` para montar `/api/inngest` e deixar o Inngest assumir as tarefas migradas. |
| `INNGEST_DEV` | `1` para usar o Inngest Dev Server local. |
| `INNGEST_EVENT_KEY`, `INNGEST_SIGNING_KEY` | Chaves do Inngest Cloud, em produção. |

## Banco de dados com Docker

| Variável | Para que serve |
|---|---|
| `POSTGRES_PASSWORD`, `POSTGRES_DB`, `POSTGRES_PORT` | Usadas pelo `docker-compose`. |

## Próximos passos

{% include related.html pages="configuration,payment-providers,background-jobs" %}
