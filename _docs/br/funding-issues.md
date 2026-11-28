---
layout: doc
lang: br
title: Formas de pagamento
subtitle: Pague uma recompensa com cartão, fatura ou carteira, ou se comprometa a pagar depois.
description: As formas de os patrocinadores pagarem recompensas no Gitpay, cartão, fatura, carteira e pagar depois, e como gerenciar faturas, transferências e status de pagamento.
tags: sponsor, payments, invoice, wallet, card
redirect_from:
  - /docs/br/usage/
---

| Forma | Cobrança | Ideal para |
|---|---|---|
| **Cartão de crédito** | Agora | Financiar uma issue na hora |
| **Fatura** | Quando você paga a fatura, por transferência bancária | Empresas que pagam contra fatura |
| **Carteira** | Agora, com fundos adicionados antes | Financiar várias issues com um só saldo |
| **Pagar mais tarde** | Quando uma solução é aceita | Issues que você não tem certeza se serão resolvidas |

## Cartão de crédito

Cobrado agora em um checkout seguro. A recompensa é financiada na hora e aparece como **Pago com antecedência**. Se tiver um código de desconto, adicione o cupom.

## Fatura

Para empresas que pagam por transferência bancária. O Gitpay envia por e-mail uma fatura com a recompensa mais a taxa. A issue mostra **Fatura pendente** até o pagamento chegar, e depois muda para pago.

{% include screenshot.html src="/assets/img/docs/add-bounty-invoice.webp" alt="A gaveta Adicionar recompensa com Fatura selecionada, um aviso para atualizar as configurações de fatura e os dados de cobrança que vão aparecer na fatura." caption="O pagamento por fatura usa os dados das suas configurações de fatura." narrow="true" %}

Antes da primeira fatura, preencha as **Configurações de Fatura** da sua conta: o nome, a razão social e o endereço impressos na fatura.

{% include screenshot.html src="/assets/img/docs/invoice-settings.webp" alt="A página de configurações de fatura com dados pessoais ou da empresa e campos de endereço." caption="Configurações de fatura." url="gitpay.me/#/profile/invoice-settings" %}

Suas faturas ficam em **Pagamentos**, onde você pode **Baixar fatura** ou **Pagar fatura**.

## Carteira

Uma carteira guarda fundos que você adiciona antes, para financiar várias issues sem pagar cada uma separadamente. A gaveta mostra o saldo da carteira e o total a pagar com a taxa. Veja [Carteiras](/docs/br/wallets/).

{% include screenshot.html src="/assets/img/docs/add-bounty-wallet.webp" alt="A gaveta Adicionar recompensa com Carteira selecionada, mostrando o saldo e um botão para pagar com ela." caption="Pagando com a carteira." narrow="true" %}

## Pagar mais tarde

Um compromisso: nada é cobrado agora. Na issue, aparece como **A pagar mais tarde**. Quando uma solução é aceita, você recebe o pedido de pagamento e escolhe cartão, fatura ou carteira nesse momento.

Compromissos são úteis quando você não tem certeza se a issue será resolvida. Os contribuidores veem a diferença entre dinheiro pago e prometido, então uma recompensa paga com antecedência atrai contribuidores com mais confiança.

## Gerencie seus pagamentos

**Pagamentos** lista todos os pagamentos de recompensas com o status. Lá você pode:

- abrir os detalhes do pagamento;
- **Baixar fatura** ou **Pagar fatura**;
- transferir a recompensa para outra issue.

| Status | Significado |
|---|---|
| **Aberto** | Criado, aguardando pagamento. |
| **Pagamento concluído** | Pago. |
| **Pagamento falhou** | A cobrança não passou. Tente de novo ou use outra forma. |
| **Pagamento cancelado** | Cancelado antes de ser pago. |
| **Pagamento expirado** | Não foi pago a tempo. |
| **Pagamento reembolsado** | Reembolsado para você. |

## PayPal

O PayPal não é mais oferecido para novas recompensas. Pagamentos antigos com PayPal continuam na sua lista.

## Próximos passos

{% include related.html pages="wallets,sponsor,disputes-and-refunds" %}
