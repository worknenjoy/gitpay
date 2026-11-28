---
layout: doc
lang: br
title: Reembolsos e disputas
subtitle: Como reembolsar um pagamento, o que acontece quando um cliente contesta uma cobrança e como funcionam os reembolsos de recompensas.
description: Como funcionam reembolsos e disputas no Gitpay em solicitações de pagamento e recompensas, quem paga cada taxa e como evitar chargebacks.
tags: refunds, disputes, payment-requests, bounties
---

Um **reembolso** é dinheiro devolvido a quem pagou. Uma **disputa**, ou chargeback, é quando o pagador pede ao banco para reverter um pagamento com cartão. Disputas custam mais do que reembolsos, então, se um cliente está insatisfeito, reembolsar costuma ser melhor para os dois lados.

## Reembolse um pagamento de solicitação

1. Vá em **Solicitações de pagamento → Pagamentos** e abra o pagamento.
2. Selecione **Reembolso** e confirme.

O cliente recebe de volta **o valor que pagou, sem as taxas**. A taxa de processamento e a taxa de plataforma do Gitpay não são devolvidas, porque o processador também não as devolve. Na prática, o cliente recebe o seu valor líquido daquele pagamento.

O cliente recebe um e-mail de confirmação, e o status do pagamento muda para **Reembolsado**.

{% include screenshot.html src="/assets/img/docs/pr-payment-refunded.webp" alt="Detalhes do pagamento com o status Reembolsado e o histórico mostrando pagamento concluído e pagamento reembolsado." caption="Um pagamento reembolsado." narrow="true" %}

### De onde sai o reembolso

- **Pagamentos com cobrança direta,** todos os links novos: do seu saldo Whop. Nada é registrado no saldo das solicitações de pagamento.
- **Links antigos:** o Gitpay faz o reembolso e registra qualquer custo no seu [saldo das solicitações de pagamento](/docs/br/payment-request-balance/).

## Disputas em solicitações de pagamento

### Pagamentos com cobrança direta

Sua conta Whop é a responsável pela venda, então as disputas são abertas contra a sua conta e tratadas na Whop, com as taxas de disputa da Whop. O Gitpay avisa você por e-mail quando a Whop informa uma disputa ou um alerta antecipado de disputa.

Para responder, envie à Whop as suas evidências: o acordo por escrito com o cliente (preço e escopo), o trabalho entregue e a conversa de vocês.

### Links antigos

O Gitpay trata a disputa e registra o custo no seu saldo das solicitações de pagamento:

```text
valor contestado + taxa de plataforma (8%) + taxa de disputa (US$ 15 na Whop, ou a taxa da Stripe)
```

Se a disputa for ganha, o valor é creditado de volta. Um saldo negativo é recuperado dos seus próximos pagamentos.

### Como evitar disputas

- Combine por escrito preço, escopo e política de reembolso antes de enviar o link.
- Envie os links em particular para quem vai pagar.
- Guarde a prova de entrega.
- Reembolse rápido quando não puder entregar.

## Reembolsos de recompensas

| Situação | O que acontece |
|---|---|
| Uma solução foi mesclada mas ninguém reivindicou a recompensa | O Gitpay manda e-mail ao autor do pull request todo dia 26. Depois de dois lembretes, a próxima execução reembolsa os patrocinadores. |
| Você financiou a issue errada | Em **Pagamentos**, transfira o pagamento para outra issue. |
| Qualquer outro caso, como uma issue abandonada | Escreva para [contact@gitpay.me](mailto:contact@gitpay.me) com o link da issue. |

Os reembolsos voltam para a forma de pagamento original, ou para a sua carteira se você pagou com ela. A taxa somada no financiamento não é reembolsada.

## Próximos passos

{% include related.html pages="payment-request-balance,fees,support" %}
