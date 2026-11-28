---
layout: doc
lang: br
title: Modelo de dados
subtitle: Os principais models Sequelize por trás das recompensas, solicitações de pagamento e carteiras, e como eles se relacionam.
description: O modelo de dados do Gitpay, os models Sequelize de usuários, tasks, orders, soluções, transferências, saques, solicitações de pagamento e carteiras, e como se conectam.
tags: developers, data-model, sequelize, postgresql
---

Os models ficam em `src/models/`, um arquivo por model. As migrações estão em `src/db/migrations/` e os dados de seed em `src/db/seeders/`.

{% include diagram.html name="data-model" caption="Os principais models, agrupados por produto." %}

## Pessoas e estrutura

| Model | O que é |
|---|---|
| `User` | Uma conta. Guarda os papéis (via `Type`), os provedores de login e os IDs das contas de saque na Whop e na Stripe. |
| `Type` | Um papel: Contribuidor, Financiamento, Mantenedor, Prestador. |
| `Organization` | O dono de um repositório. Tem vários projetos. |
| `Project` | Um repositório. Tem várias tasks, e linguagens de programação via `ProjectProgrammingLanguage`. |
| `Label`, `ProgrammingLanguage` | Labels e linguagens das issues, usadas nos filtros. |
| `Member`, `Role` | Participação e permissões em uma task. |

## Recompensas

| Model | O que é |
|---|---|
| `Task` | Uma issue importada. No app, se chama issue. Guarda a URL, o provedor, o estado, o valor, o prazo e a visibilidade. |
| `Order` | Um pagamento para a recompensa de uma task: cartão, fatura, carteira ou pagar depois. Ligado a um `Plan`. |
| `Plan`, `PlanSchema` | O plano de taxa aplicado a um order: open source (8%), open source a partir de US$ 5.000 (0%), privado (18%), além dos planos de reembolso. |
| `Assign` | Um contribuidor atribuído a uma task. |
| `Offer` | Legado: ofertas de recompensa de contribuidores. As ofertas não fazem mais parte do app. |
| `TaskSolution` | Um pull request enviado como solução, com o resultado de cada verificação. |
| `Transfer` | Uma recompensa transferida para a conta de saque do contribuidor. |
| `Payout` | Dinheiro saindo do saldo de saque de um usuário para o banco. |
| `History` | O histórico de mudanças de estado de uma task. |
| `Coupon` | Um código de desconto para pagamentos com cartão. |

## Solicitações de pagamento

| Model | O que é |
|---|---|
| `PaymentRequest` | Um link de pagamento. Guarda o título, o valor ou a indicação de valor livre, as configurações, os recursos no provedor e `platform_fee_percent`, gravado na criação. |
| `PaymentRequestCustomer` | O cliente que pagou. |
| `PaymentRequestPayment` | Um pagamento em um link, com bruto, taxas, líquido e status. |
| `PaymentRequestTransfer` | A transferência ao vendedor em links antigos, e a reivindicação mostrada a ele. |
| `PaymentRequestBalance`, `PaymentRequestBalanceTransaction` | O extrato do vendedor com custos de reembolsos e disputas em links antigos. |

## Carteiras

| Model | O que é |
|---|---|
| `Wallet` | Um saldo pré-pago. O saldo é calculado a partir das recargas. |
| `WalletOrder` | Uma recarga, paga por fatura. |

## Estatísticas da plataforma

`PlatformPublicStats` guarda os totais públicos mostrados no site. Ele é atualizado todo dia pela tarefa `sync-stats`. Veja [Tarefas agendadas](/docs/br/background-jobs/).

## Convenções

- A lógica de negócio não consulta models direto nos controllers. Leituras ficam em `src/queries/`, escritas em `src/mutations/`.
- Campos sensíveis do usuário ficam fora dos escopos padrão; use o escopo `selfView` só para o dono da conta.

## Próximos passos

{% include related.html pages="architecture,payment-providers,webhooks" %}
