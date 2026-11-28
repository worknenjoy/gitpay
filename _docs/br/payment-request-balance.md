---
layout: doc
lang: br
title: Saldo das solicitações de pagamento
subtitle: Onde o Gitpay registra custos de reembolsos e disputas em solicitações de pagamento antigas, e como eles são recuperados.
description: O que é o saldo das solicitações de pagamento no Gitpay, a quais solicitações ele se aplica, o que é debitado em reembolsos e disputas e como um saldo negativo é recuperado.
tags: service-provider, payment-requests, balance, disputes, refunds
---

O saldo das solicitações de pagamento é um extrato dos custos de reembolsos e disputas. Ele fica em **Solicitações de pagamento → Disputas / reembolsos**.

## A quais solicitações ele se aplica

| Solicitação de pagamento | Responsável pela venda | Usa o saldo? |
|---|---|---|
| **Cobrança direta**, todo link criado hoje | Sua conta Whop | Não. Reembolsos e disputas são resolvidos na sua conta Whop. |
| **Links antigos**, criados antes da cobrança direta | Gitpay | Sim. O Gitpay trata o reembolso ou a disputa e registra o custo aqui. |

Se todos os seus links usam cobrança direta, esta página fica vazia.

## O que é registrado

Nas solicitações de pagamento antigas:

| Evento | O que é debitado |
|---|---|
| **Reembolso** | O valor que o Gitpay não consegue recuperar do processador naquele pagamento. |
| **Disputa aberta** | O valor contestado, mais a taxa de plataforma de 8%, mais a taxa de disputa do processador (US$ 15 na Whop, ou a taxa da Stripe). |
| **Disputa ganha** | O valor é creditado de volta. |
| **Alerta antecipado de disputa** | A taxa de alerta da Whop, quando a Whop cobra. Você é avisado por e-mail assim que o alerta chega. |

Cada linha mostra o pagamento, o motivo e o valor.

## Como um saldo negativo é recuperado

Um saldo negativo é descontado dos seus próximos pagamentos em links antigos antes de eles serem transferidos para você. Se um novo pagamento cobre a dívida, ela é quitada na hora. Se cobre só uma parte, o restante espera até a próxima transferência dar certo.

## Como evitar esses custos

- Reembolse rápido quando não puder entregar. Um reembolso custa menos do que uma disputa.
- Combine por escrito preço, escopo e política de reembolso.
- Guarde a prova de entrega.
- Crie links novos: eles usam cobrança direta, e você trata reembolsos e disputas na sua própria conta.

## Próximos passos

{% include related.html pages="disputes-and-refunds,payments,fees" %}
