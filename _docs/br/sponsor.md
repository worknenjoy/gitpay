---
layout: doc
lang: br
title: Financie uma issue
subtitle: Adicione uma recompensa a uma issue, escolha quando e como pagar e veja o que os contribuidores veem.
description: Como adicionar uma recompensa a uma issue no Gitpay, pagar agora ou se comprometer a pagar depois, escolher um plano, definir um prazo e convidar contribuidores e patrocinadores.
tags: sponsor, bounties, funding, fees
---

## Adicione uma recompensa

1. Abra a issue no Gitpay e selecione **Adicionar recompensa**, ou **Adicionar à recompensa** se ela já tiver uma.
2. Escolha um valor ou digite um, em dólares.
3. Escolha quando pagar:
   - **Pago com antecedência:** cobrado agora. O Gitpay guarda o dinheiro e libera quando uma solução é mesclada.
   - **Pagar mais tarde:** nada é cobrado agora. Você paga quando uma solução for aceita.
4. Se for pagar agora, escolha **Cartão de crédito**, **Fatura** ou **Carteira**. Veja [Formas de pagamento](/docs/br/funding-issues/).
5. Confira o total com a taxa e confirme.

{% include screenshot.html src="/assets/img/docs/add-bounty-pay-later.webp" alt="A gaveta Adicionar recompensa com Pagar mais tarde selecionado: nada é cobrado agora, e o patrocinador paga quando uma solução for aceita." caption="Comprometendo-se a pagar depois." url="gitpay.me/#/task/1234" narrow="true" %}

## Planos e taxas

| Plano | Para | Taxa somada |
|---|---|---|
| **Open source** | Projetos públicos | 8% |
| **Open source**, US$ 5.000 ou mais | Projetos públicos | Nenhuma |
| **Privado** | Repositórios privados | 18% |

Uma recompensa open source de US$ 100 custa US$ 108 para você. O contribuidor que resolve a issue recebe 92% da recompensa. Veja [Taxas e preços](/docs/br/fees/).

## O que os contribuidores veem

A página da issue mostra o total da recompensa, com o detalhe por patrocinador:

| Status | O que significa |
|---|---|
| **Pago com antecedência** | Cobrado e guardado pelo Gitpay. |
| **Fatura pendente** | Fatura enviada, ainda não paga. Muda para pago quando o pagamento chega. |
| **A pagar mais tarde** | Compromisso. O patrocinador paga quando uma solução for aceita. |

{% include screenshot.html src="/assets/img/docs/bounty-breakdown.webp" alt="O detalhamento da recompensa: pago com antecedência, a pagar mais tarde, número de patrocinadores e o pagamento e status de cada um." caption="O detalhamento da recompensa, aberto em Ver detalhamento." narrow="true" %}

Você pode financiar de forma anônima; aí você aparece como **Anônimo**. Dinheiro pago com antecedência mostra aos contribuidores que o trabalho vai ser pago com certeza, então atrai mais gente do que um compromisso.

## Vários patrocinadores em uma issue

Qualquer pessoa pode somar a uma recompensa existente. Os valores se acumulam, e o contribuidor recebe 92% do total que foi pago.

## Defina um prazo

O dono da issue pode definir até quando precisa de uma solução. Veja [O fluxo do mantenedor](/docs/br/maintainer/#defina-um-prazo).

## Convide pessoas

Na issue, use:

- **Convidar patrocinador** para pedir que alguém some à recompensa;
- **Convidar contribuidor** para chamar um desenvolvedor para trabalhar nela;
- **Postar no GitHub** para comentar na issue do GitHub com um link para a página do Gitpay.

## Pague por trabalho fora de uma issue

Para pagar uma pessoa específica por um trabalho que ela já entregou, ela pode enviar uma solicitação de pagamento. Veja [Crie uma solicitação de pagamento](/docs/br/service-provider/).

## Próximos passos

{% include related.html pages="funding-issues,wallets,releasing-bounties" %}
