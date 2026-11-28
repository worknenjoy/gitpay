---
layout: doc
lang: br
title: Provedores de pagamento
subtitle: Uma interface PaymentProvider, com conectores para Whop e Stripe. Como o dinheiro entra e sai por cada um.
description: Como funciona a camada de provedores de pagamento do Gitpay, a interface PaymentProvider, os conectores Whop e Stripe, os fluxos de entrada e saída, a cobrança direta e a configuração.
tags: developers, payments, whop, stripe, providers
---

Toda movimentação de dinheiro passa por um `PaymentProvider` abstrato. O código de domínio pede um provedor e chama esse provedor; ele nunca chama o SDK de um provedor direto. Isso mantém recompensas, solicitações de pagamento e saques iguais, seja qual for o provedor por trás.

```text
src/providers/
├── PaymentProvider.ts          # o conector abstrato
├── registry.ts                 # getPaymentProvider()
├── stripe/StripePaymentProvider.ts
├── whop/WhopPaymentProvider.ts
└── webhooks/WebhookEventRegistry.ts
```

## Escolhendo um provedor

O padrão da plataforma é definido com `PAYMENT_PROVIDER`:

```bash
PAYMENT_PROVIDER=whop   # ou stripe (o padrão quando não definido)
```

Os registros guardam o provedor que os criou, então um order antigo pago pela Stripe é reembolsado pela Stripe:

```ts
import { getPaymentProvider } from '../providers/registry'

const provider = getPaymentProvider(order.provider) // usa PAYMENT_PROVIDER como padrão
await provider.createInvoice({ purpose: 'bounty_order', amount, currency: 'usd', customerEmail })
```

O build do frontend injeta `PAYMENT_PROVIDER`, `STRIPE_PUBKEY` e `WHOP_COMPANY_ID`, então refaça o build do frontend depois de mudá-los.

## Entrada de dinheiro

| Fluxo | Whop | Stripe |
|---|---|---|
| Recompensa com cartão | Configuração de checkout e redirecionamento hospedado | Elements e charges |
| Recompensa por fatura | Faturas da Whop | Faturas da Stripe |
| Solicitação de pagamento, valor fixo | Produto e plano na empresa do vendedor | Produto, preço e link de pagamento |
| Solicitação de pagamento, valor livre | Página do Gitpay com um checkout embutido de uso único | Link de pagamento com preço escolhido pelo cliente |
| Recarga de carteira | Fatura da Whop | Fatura da Stripe |

### Cobrança direta

As novas solicitações de pagamento na Whop são criadas na **empresa conectada do vendedor**, com a parte do Gitpay cobrada na mesma transação via `application_fee_amount`. O vendedor é o responsável pela venda.

A taxa fica gravada na linha como `platform_fee_percent` quando a solicitação é criada: 5% na cobrança direta, 8% nos links antigos em que o Gitpay é o responsável pela venda. Sempre leia com `getPlatformFeePercent(paymentRequest)`, nunca das constantes, porque reembolsos, disputas e e-mails precisam usar a taxa realmente cobrada.

### Valor livre na Whop

Os planos da Whop têm preço fixo, então uma solicitação com valor livre cria só um produto. O `payment_url` dela aponta para uma página do Gitpay, `/#/payment-requests/:id/pay`. Essa página coleta o valor, chama `POST /payment-requests-public/:id/checkout` para criar um checkout de uso único com aquele valor exato e o renderiza inline com o Whop Elements. A checagem de link ativo acontece nesse endpoint, antes de qualquer checkout ser criado.

## Saída de dinheiro

| Fluxo | Whop | Stripe |
|---|---|---|
| Pagar uma recompensa ao contribuidor | Transferência para `User.whop_account_id` | Transferência para `User.account_id` |
| Repasse ao vendedor depois de um pagamento, links antigos | Transferência do saldo da plataforma | Transferência com a cobrança como origem |
| Saque do usuário | `POST /payouts/request` cria um saque na Whop | `POST /payouts/request` cria um payout do Connect |

Na Whop, o dinheiro sempre circula assim:

```text
checkout → saldo da plataforma → transferência → empresa conectada → saque
```

## Cadastro de conta na Whop

1. O usuário escolhe um país, e `POST /user/account` cria uma empresa na Whop com `parent_company_id = WHOP_COMPANY_ID`, guardando o ID em `Users.whop_account_id`.
2. O Gitpay pede um link de cadastro (`account_links`, `use_case: account_onboarding`).
3. O usuário faz a verificação de identidade e adiciona um método de saque na Whop. Os dados bancários nunca passam pelo Gitpay.
4. A Whop redireciona para `GET /user/account/verification/return`, ou `/refresh` se o link expirou, e a API devolve o navegador ao app.

`GET /user/account` retorna `provider` e `active`. `active` só é verdadeiro quando o provedor aprovou a conta para saques **e** ela tem um método de saque.

<div class="callout note" markdown="1">

**Desenvolvimento local com a Whop.** A Whop exige URLs de retorno com `https://`. Exponha a API com um túnel, por exemplo `ngrok http 3000`, defina `WHOP_API_HOST` com a URL do túnel e mantenha `FRONTEND_HOST=http://localhost:8082`. Defina `WHOP_SANDBOX=true` para usar o sandbox.

</div>

## Adicionando um provedor

1. Implemente `PaymentProvider` em `src/providers/<nome>/`.
2. Registre em `src/providers/registry.ts`.
3. Mapeie os eventos de webhook dele no [registro de webhooks](/docs/br/webhooks/).
4. Adicione testes com mocks HTTP, seguindo `test/api/webhooks/whop/`.

A referência completa, com todos os eventos de webhook e casos-limite, está em [`docs/payments-providers.md`](https://github.com/worknenjoy/gitpay/blob/master/docs/payments-providers.md) no repositório.

## Próximos passos

{% include related.html pages="webhooks,environment,data-model" %}
