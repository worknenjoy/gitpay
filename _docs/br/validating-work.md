---
layout: doc
lang: br
title: Avalie candidaturas e ofertas
subtitle: Coordene quem trabalha em quê. Você não precisa atribuir ninguém, mas isso evita trabalho duplicado.
description: Como os mantenedores lidam com candidaturas, atribuições e ofertas no Gitpay, e por que o merge do pull request é a aprovação para o pagamento.
tags: maintainer, applications, offers, review
---

Uma recompensa é paga ao autor do pull request mesclado que resolve a issue, seja quem for. Candidaturas e atribuições servem para coordenar, e evitar que duas pessoas passem uma semana na mesma correção.

## Candidaturas

Quando um contribuidor se candidata para trabalhar em uma issue, ele aparece na lista de interessados da issue, com a mensagem e a data de entrega sugerida. Você pode:

- **atribuir** a issue a ele;
- **sugerir outra data**, se a dele não funcionar;
- **mandar uma mensagem** para tirar dúvidas antes.

O contribuidor atribuído vê a issue em **Minhas tarefas**, nas issues em que está trabalhando. Para desfazer uma atribuição, remova o responsável da issue.

## Ofertas

Uma oferta é um contribuidor propondo um valor de recompensa e um prazo, muitas vezes em uma issue ainda sem recompensa, ou quando ele acha que o trabalho é maior do que a recompensa atual. As ofertas ficam em **Ofertas**, na issue.

{% include screenshot.html src="/assets/img/docs/offers-list.webp" alt="Uma oferta na lista, com o contribuidor, o valor, o status e os botões Rejeitar e Aceitar." caption="Uma oferta, com Rejeitar e Aceitar." %}

Se você **aceitar** uma oferta, o Gitpay cria um pedido com esse valor, mais a taxa do plano, para você pagar. O contribuidor recebe quando a solução dele for mesclada, como em qualquer recompensa. Se você **rejeitar**, o contribuidor é avisado.

## Mensagens

Os contribuidores podem mandar mensagem para quem importou a issue pela página dela. As mensagens são enviadas por e-mail, e o endereço de quem envia fica oculto.

{% include screenshot.html src="/assets/img/docs/message-importer.webp" alt="A janela de mensagem com assuntos: dúvida sobre a issue, pedir para adicionar recompensa, estou trabalhando nela, pagamento ou saque, outro." caption="Os contribuidores falam com o importador sem ver o e-mail dele." narrow="true" %}

Mantenha a discussão técnica na issue do GitHub, onde os outros mantenedores podem ver.

## Revisando o trabalho

A revisão de código acontece no GitHub. O Gitpay não pede que você aprove o pagamento: quando você mescla o pull request e a issue é fechada, o contribuidor envia a solução e recebe automaticamente.

<div class="callout warning" markdown="1">

**O merge é a aprovação.** Antes de mesclar um pull request em uma issue financiada, confirme que ele resolve mesmo a issue. Depois do merge, com a issue fechada, o autor pode reivindicar a recompensa.

</div>

## Soluções sem recompensa

Se uma issue não tem recompensa, um contribuidor ainda pode enviar uma solução e pedir pagamento a você. Você recebe o pedido com a solução e pode financiar a issue para pagá-lo.

## Próximos passos

{% include related.html pages="releasing-bounties,offers,sponsor" %}
