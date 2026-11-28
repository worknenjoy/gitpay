---
layout: doc
lang: br
title: O fluxo do mantenedor
subtitle: Resolva issues do seu projeto com contribuidores de fora, financiadas por você ou por patrocinadores.
description: Como mantenedores usam o Gitpay, da importação e do financiamento de issues à coordenação dos contribuidores e ao merge do trabalho que é pago.
tags: maintainer, workflow, bounties, open-source
---

Você não instala nada no repositório. Você importa as issues em que quer ajuda, coloca dinheiro nelas (ou deixa patrocinadores fazerem isso) e continua revisando e mesclando no GitHub, como sempre.

## O fluxo

1. **Importe** as issues em que quer ajuda. → [Importe issues e projetos](/docs/br/getting-started-maintainer/)
2. **Financie** as issues, ou convide patrocinadores. → [Financie uma issue](/docs/br/sponsor/)
3. **Divulgue.** **Postar no GitHub** adiciona um comentário na issue do GitHub com o link para a página do Gitpay, para quem navega pelo repositório ver a recompensa.
4. **Coordene** com os contribuidores por mensagens, e acompanhe as soluções enviadas. → [Revise e mescle o trabalho](/docs/br/validating-work/)
5. **Revise e mescle** o pull request no GitHub.
6. O contribuidor **envia a solução** e recebe automaticamente. → [Como as recompensas são pagas](/docs/br/releasing-bounties/)

## Por que os desenvolvedores ainda importam

Ferramentas de código com IA rascunham um patch em minutos. Elas não conseguem assumir o resultado. Para uma issue que importa para você, ainda é preciso alguém que:

- entenda o seu código e os seus usuários, e escolha a correção certa, não só uma correção;
- teste contra o uso real, além do que os testes cobrem;
- responda aos comentários da revisão e ajuste até ficar pronto;
- responda pela mudança depois do merge.

É isso que uma recompensa paga. Os desenvolvedores no Gitpay usam as ferramentas que os deixam mais rápidos, IA inclusive, e só recebem quando o trabalho é mesclado. Você paga por resultado, não por horas nem por tentativas.

Todo contribuidor no Gitpay tem um perfil público com as issues que resolveu e o trabalho mesclado, as habilidades e se está aberto a novos trabalhos, para você ver o histórico de um desenvolvedor antes do merge.

{% include screenshot.html src="/assets/img/docs/profile-contributor.webp" alt="O perfil público de um contribuidor com país, data de entrada, issues resolvidas, o selo de aberto a oportunidades e as abas de serviços e recompensas." caption="O perfil público de um contribuidor mostra o histórico dele no Gitpay." url="gitpay.me/#/users/alexandremagno" %}

Leia [Trabalhando com IA](/docs/br/working-with-ai/) para saber como revisar pull requests escritos por IA.

## Escreva issues que são resolvidas

Os contribuidores decidem só pela issue se vão encará-la. Antes de financiar uma:

- descreva o comportamento esperado e como você vai testar;
- coloque links para o código ou os arquivos relevantes;
- diga o que está fora do escopo;
- aponte o guia de contribuição e o estilo de código;
- defina um prazo, se o tempo importa.

Uma definição clara de pronto significa menos pull requests recusados, e uma recompensa paga com antecedência atrai mais contribuidores do que um compromisso.

## Defina um prazo

Na issue, defina até quando você precisa de uma solução: em uma semana, 15 dias, 20 dias, um mês ou uma data específica. O prazo aparece na página da issue com os dias restantes.

{% include screenshot.html src="/assets/img/docs/deadline.webp" alt="A gaveta de prazo da tarefa com opções de uma semana, quinze dias, vinte dias e um mês, e um campo de data." caption="Definindo um prazo." url="gitpay.me/#/task/1234" narrow="true" %}

## Seu painel

Com o papel **Mantenedor**, seu painel mostra quanto você pagou aos contribuidores, suas issues abertas e quem está trabalhando nelas, as issues fechadas e seus projetos.

{% include screenshot.html src="/assets/img/docs/dash-maintainer.webp" alt="O painel do mantenedor com valor pago a contribuidores, saldo da carteira, recompensas abertas, projetos e a lista de issues abertas." caption="O painel do mantenedor." url="gitpay.me/#/profile" %}

<div class="callout tip" markdown="1">

**O merge é a aprovação.** Quando um pull request em uma issue financiada é mesclado e a issue é fechada, o contribuidor pode reivindicar a recompensa. Revise com o mesmo cuidado de qualquer outro pull request.

</div>

## Próximos passos

{% include related.html pages="getting-started-maintainer,validating-work,faq-maintainer" %}
