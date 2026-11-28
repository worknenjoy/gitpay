---
layout: doc
lang: br
title: Importe issues e projetos
subtitle: Traga uma issue do GitHub ou do Bitbucket para o Gitpay colando a URL.
description: Como importar issues do GitHub e do Bitbucket para o Gitpay, importar de repositórios privados, escolher a visibilidade e manter as issues sincronizadas.
tags: maintainer, import, issues, github, bitbucket
---

Qualquer pessoa pode importar uma issue pública. Mantenedores costumam importar as issues em que querem ajuda; patrocinadores importam as issues que querem financiar.

## Importe uma issue

1. Selecione **Importar → Importar tarefa** na barra superior.
2. Cole a URL da issue, por exemplo `https://github.com/dono/repo/issues/123`.
3. Escolha **Github** ou **Bitbucket** e selecione **Inserir**.

{% include screenshot.html src="/assets/img/docs/import-issue.webp" alt="A janela de importação com o campo de URL, as caixas privada e não listada e os botões Github e Bitbucket." caption="Importando uma issue." narrow="true" %}

O Gitpay lê o título, a descrição, o estado e as labels no provedor e cria a página da issue. Ele também cria as páginas do projeto e da organização, e lista as linguagens do repositório.

Cada issue só pode ser importada uma vez. Se alguém já importou, você vai ver o aviso de que a issue já foi importada, e pode financiar a página existente.

## Repositórios privados

Marque **privada** para importar de um repositório privado do GitHub. O Gitpay pede autorização para ler seus repositórios privados e depois importa a issue. Issues privadas usam o plano **Privado**, com taxa de 18% nas recompensas.

## Visibilidade

| Opção | O que significa |
|---|---|
| **Público** | Aparece no Explorar e na busca. |
| **Não listado** | Fica fora do Explorar e da busca. Quem tiver o link ainda consegue abrir. |

Escolha **não listada** ao importar, ou mude depois pelo menu de visibilidade da issue.

## Mantenha as issues sincronizadas

O Gitpay lê o estado da issue no GitHub: quando uma issue é fechada no GitHub, ela é fechada no Gitpay também. O Gitpay confere esse estado de novo antes de pagar uma recompensa, então feche as issues no GitHub como você faria normalmente. Usar `Fixes #123` no pull request fecha a issue no merge.

## Comentários no GitHub

Quando uma issue do GitHub é importada, e de novo quando uma recompensa é adicionada, o Gitpay comenta na issue do GitHub com um link para a página do Gitpay. Veja [Integração com o GitHub](/docs/br/github-integration/) para todos os comentários que o Gitpay pode publicar.

## Encontre suas issues

**Minhas tarefas** tem abas para **Minhas issues importadas**, issues em que você está trabalhando, **Patrocínio** e issues que você segue.

{% include screenshot.html src="/assets/img/docs/my-issues.webp" alt="A página Minhas tarefas com abas de issues importadas, issues em que estou trabalhando e seguindo, e uma tabela de issues." caption="Minhas tarefas." url="gitpay.me/#/profile/tasks" %}

## Próximos passos

{% include related.html pages="sponsor,organizations-and-projects,validating-work" %}
