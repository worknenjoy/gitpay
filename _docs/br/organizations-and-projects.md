---
layout: doc
lang: br
title: Organizações e projetos
subtitle: Toda issue importada pertence a um projeto, e todo projeto a uma organização, cada um com sua página pública.
description: Como funcionam as organizações e os projetos no Gitpay, como eles são criados ao importar uma issue e como os contribuidores navegam por eles.
tags: organizations, projects, maintainer, explore
---

O Gitpay espelha a estrutura do seu provedor Git. Um repositório do GitHub é um **projeto**, e o dono dele, um usuário ou uma organização, é uma **organização** no Gitpay.

## Como são criados

Você não cria à mão. Quando você importa a primeira issue de um repositório, o Gitpay cria:

- a **organização**, com o nome do dono do repositório;
- o **projeto**, com o nome do repositório e suas linguagens de programação.

As próximas issues do mesmo repositório entram no mesmo projeto.

## Páginas públicas

Cada organização e cada projeto tem uma página pública que lista suas issues no Gitpay, com recompensas e estados. Compartilhe com a sua comunidade: é a lista de tudo pelo que as pessoas podem ser pagas para trabalhar.

## Navegue por eles

O **Explorar** tem abas de issues, projetos e organizações. Os projetos podem ser filtrados por linguagem de programação, para os contribuidores encontrarem trabalho nas linguagens que conhecem.

{% include screenshot.html src="/assets/img/docs/explore.webp" alt="A página Explorar issues com filtros de visibilidade, status, labels e linguagens, e uma tabela de issues." caption="Explorar issues, com filtros." url="gitpay.me/#/profile/explore" %}

## Seus projetos

Com o papel **Mantenedor**, seu painel lista seus projetos e organizações, e **Minhas tarefas** mostra as issues que você importou deles.

## Próximos passos

{% include related.html pages="getting-started-maintainer,explore,maintainer" %}
