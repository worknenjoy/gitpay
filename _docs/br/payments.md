---
layout: doc
lang: br
title: Como os pagamentos funcionam
subtitle: Para onde vai o dinheiro em solicitações de pagamento e recompensas, quem o guarda e quando ele se move.
description: Como o dinheiro circula no Gitpay em solicitações de pagamento e recompensas, cobrança direta versus links antigos, onde os fundos ficam, moedas e prazos de liquidação.
tags: payments, fees, payment-requests, bounties
redirect_from:
  - /docs/br/pages/
  - /docs/br/posts/
---

## Solicitações de pagamento

### Cobrança direta: toda nova solicitação de pagamento

Toda solicitação de pagamento que você cria hoje é uma **cobrança direta** na sua própria conta Whop.

1. O cliente paga no checkout.
2. A Whop cobra o pagamento na sua conta e, na mesma cobrança, envia a taxa de plataforma ao Gitpay.
3. O restante cai no seu saldo Whop, descontada a taxa de processamento da Whop.

{% include diagram.html name="payment-request-fees" caption="Um pagamento de US$ 180 com cobrança direta." %}

Na cobrança direta, **sua conta Whop é a responsável pela venda** (merchant of record): reembolsos e disputas desse pagamento são tratados na sua conta. Veja [Reembolsos e disputas](/docs/br/disputes-and-refunds/).

### Solicitações de pagamento antigas

Links criados antes da cobrança direta continuam funcionando do jeito antigo, com o Gitpay como responsável pela venda:

1. O cliente paga na conta do Gitpay.
2. O processador desconta a taxa dele.
3. O Gitpay fica com 8% do que sobra e transfere o restante para a sua conta Whop.

Se um pagamento com cartão ainda não foi liquidado, a transferência espera. O Gitpay tenta de novo toda noite até o dinheiro ficar disponível, então a reivindicação pode aparecer como **Pendente** por alguns dias.

### A taxa é fixa por link

A taxa de plataforma fica gravada em cada solicitação de pagamento quando ela é criada. Se a taxa do Gitpay mudar, os links existentes mantêm a taxa original. Para passar um link para a taxa atual, crie um novo.

## Recompensas

### O que o patrocinador paga

A taxa do plano é somada à recompensa e aparece antes do pagamento: 8% para open source, zero a partir de US$ 5.000, 18% para issues privadas. Veja [Taxas e preços](/docs/br/fees/).

### Onde o dinheiro fica

Quando um patrocinador paga com antecedência, o Gitpay guarda o dinheiro até uma solução ser mesclada. A issue mostra **Financiado**, ou **Fatura pendente** até a fatura ser paga. Compromissos aparecem como **A pagar mais tarde** e não são cobrados até uma solução ser aceita.

### O que o contribuidor recebe

Quando uma solução é aceita, o Gitpay transfere **92% da recompensa paga** para a conta de saque do contribuidor. Se vários patrocinadores financiaram a issue, os valores pagos são somados.

{% include diagram.html name="bounty-fees" caption="Uma recompensa open source de US$ 100." %}

## Moedas

Solicitações de pagamento e recompensas são cobradas em **dólares (USD)**. Você recebe o saque na moeda do país que escolheu ao configurar os saques. Veja [Países e moedas](/docs/br/countries/).

## Prazos

| Etapa | Prazo típico |
|---|---|
| Pagamento com cartão pendente no saldo Whop | 1 a 4 dias |
| Transferência da recompensa depois que a solução é aceita | Imediata, com a conta de saque ativa |
| Saque para o banco | Depende do método de saque e do país |

## Próximos passos

{% include related.html pages="fees,payouts,disputes-and-refunds" %}
