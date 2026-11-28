---
layout: doc
lang: br
title: Revise e mescle o trabalho
subtitle: A revisão de código acontece no GitHub. O Gitpay paga quando você faz o merge, então veja o que conferir antes.
description: Como os mantenedores revisam pull requests em issues financiadas no Gitpay, acompanham as soluções enviadas, falam com contribuidores, e por que o merge do pull request é a aprovação para o pagamento.
tags: maintainer, review, pull-requests, solutions
---

Uma recompensa é paga ao autor do pull request mesclado que resolve a issue, seja quem for. Você não aprova pagamentos no Gitpay. Você revisa e mescla no GitHub, como já faz.

## Veja quem está trabalhando nela

A página da issue mostra todas as soluções enviadas para ela, com o estado de cada pull request e o status de pagamento. Contribuidores que querem combinar antes podem mandar mensagem para você pela página da issue.

{% include screenshot.html src="/assets/img/docs/solutions-sent.webp" alt="A gaveta de soluções enviadas com dois pull requests: um mesclado e pronto para pagar, outro aberto e aguardando merge." caption="Soluções enviadas para uma issue, com o status de cada uma." narrow="true" %}

## Mensagens

Os contribuidores podem mandar mensagem para quem importou a issue. As mensagens chegam por e-mail, e o endereço de quem envia fica oculto até você responder.

{% include screenshot.html src="/assets/img/docs/message-importer.webp" alt="A janela de mensagem com assuntos: dúvida sobre a issue, pedir para adicionar recompensa, estou trabalhando nela, pagamento ou saque, outro." caption="Os contribuidores falam com o importador sem ver o e-mail dele." narrow="true" %}

Mantenha a discussão técnica na issue do GitHub, onde os outros mantenedores podem ver.

## Antes do merge

<div class="callout warning" markdown="1">

**O merge é a aprovação.** Depois que um pull request em uma issue financiada é mesclado e a issue é fechada, o autor pode reivindicar a recompensa. Não existe uma segunda etapa no Gitpay.

</div>

Confira que:

- o pull request resolve mesmo a issue, de acordo com os critérios de aceite que você escreveu;
- os testes passam, e a mudança funciona quando você roda;
- ele foi aberto pela conta do GitHub do próprio contribuidor, não por um bot (pull requests de bots não podem reivindicar recompensa);
- a descrição cita a issue, por exemplo `Fixes #123`, para a issue fechar no merge.

Pull requests escritos por IA passam pela mesma revisão que qualquer outro. Veja [Trabalhando com IA](/docs/br/working-with-ai/).

## Soluções sem recompensa

Se uma issue não tem recompensa, um contribuidor ainda pode enviar uma solução e pedir pagamento a você. Você recebe o pedido com a solução e pode financiar a issue para pagá-lo.

## Próximos passos

{% include related.html pages="releasing-bounties,working-with-ai,sponsor" %}
