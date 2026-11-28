---
layout: post
title: "A IA Abre o Pull Request. Quem Recebe?"
description: "Agentes de IA já transformam uma issue em pull request em minutos. Veja como a automação de pull requests muda as recompensas em open source, o que ainda precisa de um desenvolvedor e como o Gitpay decide quem recebe."
meta_description: "Como a automação de pull requests com IA muda as recompensas em open source: o que os agentes fazem bem, o que ainda precisa de um desenvolvedor e como o Gitpay paga o autor humano do pull request mesclado."
lang: br
categories: [AI, Open Source]
slug: pull-requests-com-ia-e-recompensas
permalink: /br/pull-requests-com-ia-e-recompensas/
reading_time: 6 min
---

Coloque uma label em uma issue, espere alguns minutos, e aparece um pull request. Isso não é mais demonstração. Agentes de código leem uma issue, encontram os arquivos certos, escrevem uma mudança e abrem um pull request, às vezes antes de o mantenedor terminar o café.

Então, se um bot consegue fazer isso, por que pagar uma recompensa a um desenvolvedor?

Porque abrir o pull request nunca foi a parte difícil.

## O que a automação de pull requests faz bem

A gente faz essa experiência no próprio repositório do Gitpay. Coloque a label `AIPR`, `AutoPR` ou `Code Generation` em uma issue, e um workflow do GitHub Actions pede a um modelo que crie um rascunho de pull request.

Em issues pequenas e bem descritas, os rascunhos costumam ser um bom começo:

- um erro de digitação ou mudança de texto em alguns arquivos;
- uma chave de tradução faltando;
- uma refatoração pequena, com um padrão claro a seguir;
- a primeira versão de um teste.

O ponto em comum: a issue já diz exatamente o que é estar pronto, e a mudança é pequena o bastante para conferir de relance.

## Onde ela para

A maioria das issues que valem uma recompensa não é assim. Elas precisam de alguém que decida *qual* correção é a certa, não só produza *uma* correção. Sozinho, um rascunho automático costuma:

- resolver a issue como foi escrita, e esquecer o caso que a issue não mencionou;
- passar nos testes que existem, e quebrar um comportamento que nenhum teste cobre;
- parecer plausível no diff, e falhar quando você roda o app de verdade;
- ficar sem resposta quando alguém na revisão pergunta "por que essa abordagem?".

Nada disso é motivo para evitar IA. É motivo para colocar uma pessoa no comando do resultado.

## A regra que mantém as recompensas justas

O Gitpay paga a recompensa à **conta do GitHub que é autora do pull request mesclado**. Antes de pagar, ele confere no GitHub que quem reivindica a recompensa abriu o pull request, que ele foi mesclado no repositório da issue, que cita a issue e que a issue está fechada.

Um rascunho aberto por `github-actions[bot]` não tem uma pessoa por trás, então não pode reivindicar nada. Isso é de propósito. O dinheiro vai para quem pega o rascunho (ou começa do zero), acerta o trabalho, testa, responde à revisão e abre o pull request com a própria conta.

Os desenvolvedores podem usar a ferramenta que quiserem, agentes de IA inclusive. Eles só precisam assumir o resultado.

## O que isso significa para os mantenedores

A IA deixa os pull requests baratos de abrir, então a revisão vira o gargalo. No Gitpay, o merge é a aprovação, por isso alguns hábitos importam mais do que nunca:

1. **Escreva issues com critérios de aceite e um plano de teste.** Eles ajudam agentes e pessoas, e deixam um pull request errado fácil de identificar.
2. **Adicione um `AGENTS.md` ao seu repositório** com como compilar, testar e rodar o lint. Contexto melhor, pull requests melhores.
3. **Revise pull requests escritos por IA como qualquer outro.** Rode o código. Peça ao autor para explicar o que não estiver claro.
4. **Use automação para rascunhos, e recompensas para resultados.** Deixe um bot fazer a primeira tentativa em uma issue pequena. Coloque uma recompensa nas issues em que você precisa de alguém para acertar.

Uma recompensa é como você paga pela parte que um agente não faz: julgamento, testes com uso real, iteração e responsabilidade. E você só paga quando o trabalho é mesclado.

## O que isso significa para os contribuidores

Se você resolve recompensas, a IA é uma vantagem real, quando bem usada:

- leia você mesmo a issue e o guia de contribuição do projeto antes;
- dê ao seu agente o `AGENTS.md` ou o `CLAUDE.md` do repositório;
- rode os testes e o app localmente;
- revise cada linha, e corte o que você não consegue explicar;
- escreva você mesmo a descrição do pull request, com `Fixes #123`;
- abra o pull request com a conta do GitHub conectada ao Gitpay.

Um pull request revisado vale mais que cinco rápidos. Os mantenedores veem todas as soluções enviadas para uma issue, e lembram de quem manda trabalho que dá para mesclar.

## Resumindo

A IA abre o pull request. Um desenvolvedor recebe por acertar o trabalho. É assim que as recompensas funcionam no Gitpay, e é por isso que elas continuam fazendo sentido quando metade do código é escrita por um modelo.

Leia o guia completo: [Trabalhando com IA](/docs/br/working-with-ai/).
