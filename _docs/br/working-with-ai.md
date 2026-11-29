---
layout: doc
lang: br
title: Trabalhando com IA
subtitle: Como as ferramentas de código com IA se encaixam nas recompensas e solicitações de pagamento, e a regra que mantém os pagamentos justos.
description: Como usar agentes de código com IA para resolver recompensas no Gitpay, como os mantenedores podem revisar pull requests escritos por IA e por que quem recebe é o autor humano do pull request mesclado.
tags: ai, agents, pull-requests, contributors, maintainers
---

As ferramentas de código com IA já fazem parte de como o software é escrito. Você pode usá-las no Gitpay. Algumas coisas mudam quando um agente escreve parte do código, e uma regra não muda.

## A regra: o Gitpay paga o autor

Uma recompensa é paga à **conta do GitHub que é autora do pull request mesclado**. O Gitpay confere isso no GitHub antes de pagar. Veja [Envie uma solução](/docs/br/pull-requests/).

Isso significa:

- **Abra o pull request com a sua própria conta do GitHub,** a conectada ao Gitpay. Você pode deixar uma IA escrever o código, mas o autor é você.
- **Um pull request aberto por uma conta de bot não pode reivindicar recompensa.** Alguns agentes e automações abrem pull requests com identidade própria, como `github-actions[bot]`. Esses não passam na verificação de autor. Pegue o trabalho, revise e abra o pull request você mesmo.
- **Você é responsável pelo que envia.** O mantenedor está mesclando o seu trabalho, não o da ferramenta.

## Para contribuidores

A IA pode deixar você mais rápido. Ela não substitui saber o que você está enviando.

1. **Leia você mesmo a issue e o guia de contribuição do projeto** antes de qualquer prompt. Confira as **Soluções** na página da issue, para não duplicar o trabalho de outra pessoa.
2. **Dê ao agente o contexto do projeto.** Muitos repositórios têm um `AGENTS.md` ou `CLAUDE.md` com comandos e convenções. O repositório do próprio Gitpay tem os dois.
3. **Rode os testes e o app localmente.** Um pull request que não compila desperdiça o tempo do mantenedor e não vai ser mesclado.
4. **Revise cada linha.** Tire o que você não entende. Deixe a mudança do tamanho que a issue precisa.
5. **Escreva você mesmo a descrição do pull request:** o que mudou, como você testou e `Fixes #123`. Diga que usou IA se o projeto pedir.
6. **Respeite as regras do projeto.** Alguns projetos não aceitam contribuições geradas por IA. Siga essas regras.

<div class="callout warning" markdown="1">

**Um bom pull request vale mais que cinco rápidos.** Os mantenedores veem todos os pull requests abertos para uma issue. Pull requests fracos e sem revisão são fechados, e deixam o mantenedor menos disposto a mesclar o seu próximo.

</div>

## Para mantenedores

A IA deixa os pull requests baratos de abrir. A revisão virou o gargalo, e no Gitpay **o merge é a aprovação**: depois que um pull request em uma issue financiada é mesclado e a issue fecha, o autor pode reivindicar a recompensa.

- **Escreva issues com critérios de aceite e um plano de teste.** Eles ajudam agentes e pessoas, e deixam um pull request errado fácil de identificar.
- **Adicione um `AGENTS.md` ao seu repositório** com como compilar, testar e rodar o lint. Contexto melhor gera pull requests melhores.
- **Revise pull requests escritos por IA com o mesmo cuidado de qualquer outro.** Rode o código. Peça ao autor para explicar uma mudança que não estiver clara.
- **Use IA você mesmo para rascunhos.** Um rascunho de uma automação não pode reivindicar recompensa, porque nenhuma pessoa é a autora. Um desenvolvedor pode pegar o rascunho, terminar, testar e assumir o trabalho.

{% include related.html pages="maintainer,validating-work,releasing-bounties" %}

## Por que as recompensas ainda precisam de desenvolvedores

Um agente consegue escrever um patch. Ele não consegue se responsabilizar por ele. Alguém ainda precisa entender o código, decidir qual é a correção certa, testar contra o uso real, responder aos comentários da revisão e responder pela mudança depois do merge.

É isso que uma recompensa paga: uma pessoa que entrega uma mudança mesclada e funcionando, com as ferramentas que ela escolher. Veja [O fluxo do mantenedor](/docs/br/maintainer/#por-que-os-desenvolvedores-ainda-importam).

## IA no repositório do próprio Gitpay

O repositório do Gitpay faz experiências com pull requests escritos por IA. Adicionar uma label a uma issue, como `AIPR`, `AutoPR` ou `Code Generation`, inicia um workflow do GitHub Actions que cria um rascunho de pull request. Esses rascunhos são abertos por um bot, então são um ponto de partida para um contribuidor, não uma reivindicação. Veja [Como contribuir](/docs/br/contributing/#agentes-de-ia-e-automação).

## Solicitações de pagamento

Entregar trabalho feito com ajuda de IA não tem problema. Combine com o seu cliente o que você vai entregar e como, e confira o resultado antes de enviar o link. A solicitação de pagamento é pelo trabalho, e você responde por ele.

## Próximos passos

{% include related.html pages="pull-requests,git-workflow,contributing" %}
