---
layout: doc
lang: br
title: Webhooks
subtitle: Como o Gitpay recebe eventos da Whop e da Stripe, verifica e atualiza pagamentos, saques e disputas.
description: Os endpoints de webhook do Gitpay para Whop e Stripe, a verificação de assinatura, o registro de eventos, os eventos tratados e como testar webhooks localmente.
tags: developers, webhooks, whop, stripe
---

Os pagamentos terminam fora do Gitpay: um cliente paga em um checkout, um banco liquida uma fatura, um saque chega. Os provedores avisam o Gitpay por webhooks, e os webhooks conduzem a maior parte das mudanças de estado ligadas a dinheiro.

{% include diagram.html name="webhook-flow" %}

## Endpoints

| Provedor | Endpoint | Verificado com |
|---|---|---|
| Whop | `POST /webhooks/whop` | Cabeçalhos Standard Webhooks e `WHOP_WEBHOOK_SECRET` |
| Stripe, plataforma | `POST /webhooks/stripe-platform` | `stripe-signature` e `STRIPE_WEBHOOK_SECRET_PLATFORM` |
| Stripe, Connect | `POST /webhooks/stripe-connect` | `STRIPE_WEBHOOK_SECRET_CONNECT` |

As rotas de webhook recebem o corpo cru, montadas antes do parser de JSON, para as assinaturas poderem ser verificadas. Com `NODE_ENV=test`, a verificação é pulada. Tipos de evento não tratados ainda retornam `200`, para os provedores pararem de tentar de novo.

## O registro

`src/providers/webhooks/WebhookEventRegistry.ts` liga um tipo de evento a um handler. Os handlers ficam em `src/modules/webhooks/`, e os registros por provedor em `src/modules/webhooks/register/`.

## Eventos da Whop

| Evento | O que o Gitpay faz |
|---|---|
| `payment.succeeded`, `payment.failed` | Marca orders de recompensas e pagamentos de solicitações como pagos ou com falha, e envia e-mails. |
| `membership.activated`, `membership.went_valid` | Tratados como sinal de pagamento das solicitações quando `payment.succeeded` não chega, o que é comum em compras de planos. |
| `invoice.paid`, `invoice.past_due` | Atualiza faturas de recompensas e recargas de carteira. |
| `withdrawal.created`, `withdrawal.updated` | Atualiza os saques e avisa o usuário. |
| `refund.created`, `refund.updated` | Marca pagamentos de solicitações como reembolsados e registra qualquer débito no saldo. |
| `dispute.created`, `dispute.updated` | Registra as disputas e o resultado no saldo do vendedor, e envia e-mail a ele. |
| `dispute_alert.created` | Envia ao vendedor um aviso antecipado, e registra a taxa de alerta da Whop quando ela cobra. |

## Eventos da Stripe

Os handlers da Stripe cobrem `checkout.session.completed`, `charge.succeeded`, `charge.failed`, `charge.refunded`, os eventos `charge.dispute.*`, os eventos `invoice.*`, `transfer.created`, `transfer.reversed`, os eventos `payout.*` e `balance.available`.

## Configurando a Whop

1. Crie uma chave de API da empresa, dentro do negócio da plataforma, com acesso a empresas, pagamentos, checkout, faturas, transferências, saques e `company:balance:read`.
2. Crie um webhook apontando para `https://<api-host>/webhooks/whop`, com os eventos acima.
3. Guarde o segredo em `WHOP_WEBHOOK_SECRET`.

## Testando localmente

```bash
# Stripe: encaminha eventos para a sua API local
npm run stripe:webhook

# Whop: assina e envia uma disputa, um reembolso ou um alerta sintético
npm run scripts:whop:simulate_dispute -- --type=dispute.created --payment-id=pay_xxx --amount=49.95 --url=http://localhost:3000/webhooks/whop

# Roda os testes de webhook da Whop
npm run test:whop
```

## Próximos passos

{% include related.html pages="payment-providers,background-jobs,testing" %}
