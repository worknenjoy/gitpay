---
layout: doc
lang: br
title: Como contribuir
subtitle: Como contribuir com código, traduções e documentação para o Gitpay, e ser pago por isso em algumas issues.
description: Como contribuir com o Gitpay, o projeto open source, da escolha de uma issue e do fluxo de pull request a traduções, documentação e recompensas.
tags: developers, contributing, open-source, translations
---

O Gitpay é construído de forma aberta em [github.com/worknenjoy/gitpay](https://github.com/worknenjoy/gitpay), sob a licença MIT. Contribuições de qualquer tamanho são bem-vindas.

## Escolha no que trabalhar

- Navegue pelas [issues no GitHub](https://github.com/worknenjoy/gitpay/issues).
- Algumas issues do próprio Gitpay são financiadas no Gitpay. Elas são pagas como qualquer recompensa: veja [Envie uma solução](/docs/br/pull-requests/).
- Para uma mudança maior, abra uma issue antes para combinar a abordagem.

## O fluxo

1. Faça um fork do repositório e crie uma branch a partir da `master`.
2. Faça a sua mudança, com testes. Veja [Testes](/docs/br/testing/).
3. Rode `npm run lint-fix` e `npm run typecheck`.
4. Abra um pull request que cite a issue, por exemplo `Fixes #123`, e preencha o template.
5. Confira se o CI está verde antes de pedir revisão.

## Convenções de código

- **TypeScript** no código novo, com `async`/`await`.
- **Dois espaços** de indentação. ESLint e Prettier cuidam do resto.
- **Dinheiro passa por `getPaymentProvider()`**, nunca direto pelo SDK de um provedor.
- **Novas tarefas agendadas vão para o Inngest**, não para o `cron.ts`. Veja [Tarefas agendadas](/docs/br/background-jobs/).
- **Componentes de interface vão para a design library**, com uma story no Storybook. Veja [Design system](/docs/br/design-system/).

## Agentes de IA e automação

- O `AGENTS.md` e o `CLAUDE.md` na raiz do repositório descrevem o projeto, os comandos e as convenções para agentes de código com IA. Mantenha esses arquivos atualizados quando mudar a forma de compilar ou testar.
- Três workflows experimentais do GitHub Actions criam um rascunho de pull request a partir de uma issue quando ela recebe uma label: **`AIPR`** (`.github/workflows/AIPR.yml`), **`AutoPR`** (`autopr.yml`) e **`Code Generation`** (`chatgpt-code-generation.yml`). Um comentário em um pull request também pode disparar esses workflows.
- Esses rascunhos são abertos por um bot, então não podem reivindicar recompensa. Trate como ponto de partida: revise, teste e termine o trabalho, e abra o pull request com a sua própria conta.

Veja [Trabalhando com IA](/docs/br/working-with-ai/).

## Traduções

O app está em inglês e português.

- **Textos da interface** usam React Intl. Escreva a mensagem em inglês no código com um ID e rode `npm run translate` em `frontend/`. Não edite os arquivos de tradução gerados à mão.
- **O português** chega pelo [Crowdin](https://crowdin.com), configurado em `crowdin.yml`.
- **Os e-mails** usam os textos do servidor em `locales/`.

## Documentação

Esta documentação é um site Jekyll na branch `gh-pages`.

- Toda página tem **Editar esta página no GitHub** no fim.
- As páginas em inglês ficam em `_docs/en/` e as em português em `_docs/br/`, com o mesmo nome de arquivo. Atualize as duas, ou abra uma issue para a tradução.
- A barra lateral é `_data/navigation_docs.yml`.
- O texto dos diagramas fica em `_data/diagrams.yml`, em inglês e português. O layout fica em `_scripts/diagrams/specs.js`; rode `node _scripts/diagrams/build.js` depois de mudá-lo.

## Relate um bug

Abra uma issue com um resumo curto, os passos para reproduzir, o que você esperava e o que aconteceu. Relate problemas de segurança em particular para [contact@gitpay.me](mailto:contact@gitpay.me).

## Próximos passos

{% include related.html pages="configuration,testing,design-system" %}
