---
layout: doc
lang: br
title: Saques
subtitle: Leve o dinheiro do seu saldo Whop para o banco, cartão de débito ou carteira USDC, quando quiser ou de forma automática.
description: Como solicitar um saque no Gitpay, configurar saques automáticos, acompanhar o status dos saques e entender como o dinheiro chega ao seu saldo.
tags: payouts, whop, withdrawals
---

Um saque leva o dinheiro do seu saldo Whop para o método de saque que você configurou na Whop. Você precisa de uma conta de saque ativa antes; veja [Configure seus saques](/docs/br/whop-payout-setup/).

## Como o dinheiro chega ao seu saldo

| Origem | Quando chega ao saldo Whop |
|---|---|
| Solicitação de pagamento, cobrança direta | No pagamento, como **pendente**. Pagamentos com cartão costumam ficar **disponíveis** em 1 a 4 dias. |
| Solicitação de pagamento, links antigos | Quando o Gitpay transfere o seu valor líquido, depois que o dinheiro dele é liquidado. O Gitpay tenta de novo toda noite. |
| Recompensa | Quando a sua solução é aceita e o Gitpay transfere a recompensa. |

Só o saldo **disponível** pode ser sacado.

## Solicite um saque

1. Vá em **Receber pagamentos → Meus Pagamentos**.
2. Selecione **Solicitar pagamento**.
3. Digite o valor, ou selecione **Usar saldo total**.
4. Confirme que concorda em sacar esse valor para o seu método de saque na Whop.

{% include screenshot.html src="/assets/img/docs/payout-request.webp" alt="A gaveta de novo saque mostrando o saldo disponível, o botão de usar o saldo total, o campo de valor e a caixa de confirmação." caption="Solicitando um saque." narrow="true" %}

O Gitpay cria um saque na Whop. A Whop pode cobrar uma taxa de saque, que depende do método e do país. O Gitpay não cobra nada nos saques.

## Saques automáticos

Em vez de solicitar cada saque, a Whop pode sacar seu saldo automaticamente: todo dia, toda semana ou todo mês. Configure na própria Whop, pela opção de gerenciar na Whop. O Gitpay mostra a agenda e a data da próxima execução no seu painel.

{% include screenshot.html src="/assets/img/docs/whop-withdrawal.webp" alt="O portal da Whop com o saldo total, o botão de saque, um menu com saques automáticos e um saque concluído para um banco." caption="Saques e saques automáticos no portal da Whop." %}

## Acompanhe seus saques

**Meus Pagamentos** lista todos os saques, do mais recente ao mais antigo, com valor, status, método, data de criação e data de chegada. Abra um para ver o número de referência. O Gitpay consulta a Whop a cada hora para atualizar os status.

| Status | Significado |
|---|---|
| **Pendente** | Solicitado, ainda não enviado. |
| **Em trânsito** | A caminho do seu banco. |
| **Pago** | Chegou. |
| **Falhou** | Não deu certo. Confira o seu método de saque na Whop e tente de novo. |
| **Cancelado** | Cancelado antes de ser enviado. |

{% include screenshot.html src="/assets/img/docs/payout-details.webp" alt="Detalhes do saque: status concluído, método Whop, valor, ID do saque e data de criação." caption="Os detalhes de um saque." narrow="true" %}

## Reivindicações e saques

Uma **reivindicação** é dinheiro devido a você: uma recompensa paga ou uma solicitação de pagamento que foi paga. Um **saque** é o dinheiro saindo do saldo para o banco. Você pode ter reivindicações sem saques, se ainda não sacou. Veja [Reivindicações](/docs/br/claims/).

## Contas antigas na Stripe

Se você ainda tem uma conta de saque na Stripe, os saques seguem a agenda definida nas configurações de saque da conta bancária: automática (diária, semanal ou mensal) ou manual.

## Próximos passos

{% include related.html pages="claims,whop-payout-setup,disputes-and-refunds" %}
