---
layout: doc
lang: br
title: Reivindicações
subtitle: Uma reivindicação é o registro do dinheiro devido a você, de uma recompensa que você resolveu ou de uma solicitação de pagamento que foi paga.
description: O que são as reivindicações no Gitpay, como são criadas para recompensas e solicitações de pagamento, os status e como uma reivindicação vira um saque.
tags: claims, payouts, contributor, payment-requests
---

Uma **reivindicação** é criada quando há dinheiro devido a você:

- **em recompensas,** quando a sua solução é aceita e a recompensa é transferida para você;
- **em solicitações de pagamento,** quando um cliente paga um dos seus links.

As reivindicações ficam em **Receber pagamentos → Minhas Reivindicações**, em duas abas: uma para recompensas e outra para solicitações de pagamento. Abra uma para ver o valor, a forma de transferência, o status e a issue ou solicitação de pagamento de origem.

{% include screenshot.html src="/assets/img/docs/claims-summary.webp" alt="Um resumo de reivindicações com os totais de recompensas e de solicitações de pagamento." caption="O resumo das suas reivindicações no painel." %}

## Da reivindicação à conta bancária

{% include diagram.html name="money-path" %}

1. **Reivindicação:** o dinheiro é atribuído a você.
2. **Transferência:** ele vai para a sua conta de saque, o seu saldo Whop.
3. **Saque:** você tira o dinheiro para o banco, cartão ou carteira. Veja [Saques](/docs/br/payouts/).

Nas solicitações de pagamento com cobrança direta, que são todas as novas, os passos 1 e 2 acontecem no momento do pagamento: o dinheiro é cobrado direto na sua conta Whop.

## Status das reivindicações de solicitações de pagamento

| Status | Significado |
|---|---|
| **Pendente** | O cliente pagou, mas o dinheiro ainda está sendo liquidado. O Gitpay tenta a transferência toda noite até o valor ficar disponível, normalmente 1 a 4 dias em cartão. Vale para solicitações de pagamento antigas. |
| **Criado** | A transferência para a sua conta Whop foi feita. |
| **Revertido** | O pagamento foi reembolsado depois da transferência. |

## Por que não tenho reivindicações?

- **Sem conta de saque ativa:** a página de reivindicações pede que você a ative. Veja [Configure seus saques](/docs/br/whop-payout-setup/).
- **A solução ainda não foi aceita:** confira as verificações da solução na página da issue. Veja [Envie uma solução](/docs/br/pull-requests/).

## Próximos passos

{% include related.html pages="payouts,payments,whop-payout-setup" %}
