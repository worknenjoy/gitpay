---
layout: doc
lang: br
title: Configure seus saques
subtitle: Conecte uma conta de saque Whop uma vez para receber dinheiro de solicitações de pagamento e recompensas.
description: Como configurar uma conta de saque Whop no Gitpay, verificar sua identidade, adicionar um método de saque, entender o status da conta e resolver problemas comuns.
tags: payouts, whop, account, verification
---

Para receber dinheiro no Gitpay, de solicitações de pagamento ou de recompensas, você precisa de uma conta de saque ativa. O Gitpay usa a [Whop](https://whop.com) para isso. A Whop verifica sua identidade, cuida dos formulários fiscais e envia o dinheiro para a sua conta bancária, cartão de débito ou carteira USDC. O Gitpay nunca guarda seus dados bancários.

{% include screenshot.html src="/assets/img/docs/payout-provider.webp" alt="O cartão de saque Whop: saques para mais de 100 países e 30 moedas, transferência bancária, cartão de débito ou USDC, identidade e formulários fiscais tratados na Whop, e o botão Configurar em Whop." caption="A Whop é o provedor de saque das novas contas." %}

## Configure sua conta

1. Abra as **Configurações de pagamento** e escolha a aba **Whop**.
2. **Escolha seu país** e continue. O país define a moeda do saque. O Gitpay cria uma conta Whop para você, dentro da plataforma Gitpay, com o seu nome e e-mail.
   - Se já existir uma conta Whop para o seu e-mail verificado, o Gitpay pergunta se você quer vinculá-la.
3. Selecione **Configurar em Whop**. Na Whop você:
   - verifica sua identidade, com nome legal e documentos;
   - adiciona um método de saque: transferência bancária, cartão de débito ou USDC.
4. Ao terminar, a Whop leva você de volta ao Gitpay com a confirmação de que a verificação foi enviada.

## Status da conta

{% include screenshot.html src="/assets/img/docs/payout-active.webp" alt="Configurações de saque com o status Payouts active, um aviso de que tudo o que a Whop precisa está em ordem e as seções de identidade, método de saque e agenda." caption="Uma conta de saque ativa." url="gitpay.me/#/profile/payout-settings" %}

| Status | Significado | O que fazer |
|---|---|---|
| **PAYOUTS ACTIVE** | Verificada, com método de saque cadastrado. Você pode criar solicitações de pagamento e receber recompensas. | Nada. |
| **VERIFICATION REQUIRED** | A Whop ainda precisa de informações suas. | Selecione **Completar verificação** e termine na Whop. |
| **PENDING** | Você enviou tudo e a Whop está analisando. | Espere, ou selecione **Verificar status no Whop**. |
| **REJECTED** | A Whop encontrou um problema na conta. | Selecione **Resolver em Whop**. |

Sua conta só fica ativa quando **as duas** coisas são verdade: a Whop aprovou a conta para saques, e ela tem pelo menos um método de saque. Só a verificação não basta.

{% include screenshot.html src="/assets/img/docs/payout-pending.webp" alt="Configurações de saque com o status Pending e um aviso de que a Whop ainda não ativou a conta para saques." caption="Uma conta pendente. A Whop ainda está analisando." url="gitpay.me/#/profile/payout-settings" %}

Se o seu link de verificação expirar, abra as configurações de saque de novo e continue. O que você já enviou fica guardado.

## O que você vê no Gitpay

- **Identidade e empresa:** seu nome legal, e-mail, tipo de conta e empresa Whop.
- **Método de saque:** os métodos cadastrados na Whop. Os dados bancários ficam só na Whop.
- **Agenda de saques:** saques manuais ou automáticos.
- **Saldos:** **Disponível** pode ser sacado agora, **Pendente** ainda está sendo liquidado, **Reserva** fica retido pela Whop.

Para mudar o método de saque, a agenda ou os dados de identidade, use a opção de gerenciar na Whop.

{% include screenshot.html src="/assets/img/docs/payout-method.webp" alt="Configurações de saque mostrando a seção de método de saque, com contas bancárias gerenciadas na Whop." caption="Os métodos de saque são gerenciados na Whop." url="gitpay.me/#/profile/payout-settings" %}

## Desconecte

**Desconectar conta Whop** remove o vínculo entre o Gitpay e a sua empresa na Whop. A Whop mantém seus dados bancários e de identidade. Você pode reconectar depois escolhendo um país de novo.

## Stripe e PayPal

Antes da Whop, o Gitpay fazia saques pelo Stripe Connect e pelo PayPal.

- **Stripe:** não dá mais para criar contas de saque na Stripe. As existentes continuam pagando na agenda delas até serem migradas para a Whop; o suporte vai entrar em contato sobre a migração.
- **PayPal:** não pode mais ser adicionado. Use a Whop, que atende os mesmos países.

## Próximos passos

{% include related.html pages="payouts,countries,payments" %}
