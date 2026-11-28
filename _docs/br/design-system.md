---
layout: doc
lang: br
title: Design system
subtitle: As cores, a tipografia e os componentes que fazem o Gitpay parecer o Gitpay, e onde encontrá-los no Storybook.
description: O design system do Gitpay, a paleta de cores, a tipografia, a design library atômica e o Storybook, e como adicionar componentes.
tags: developers, design-system, storybook, ui
---

Toda tela do app do Gitpay é montada a partir de uma única biblioteca de componentes, documentada no Storybook. Esta documentação usa as mesmas cores e tipografia.

<div class="card-grid two">
<a class="link-card" href="/storybook/"><span class="card-icon">{% include icon.html name='components' %}</span><strong>Abrir o Storybook</strong><span>Todos os componentes e páginas, com exemplos ao vivo e controles.</span><span class="card-more">Ver componentes →</span></a>
<a class="link-card" href="https://github.com/worknenjoy/gitpay/tree/master/frontend/src/components/design-library"><span class="card-icon">{% include icon.html name='github' %}</span><strong>Código no GitHub</strong><span>A design library em <code>frontend/src/components/design-library</code>.</span><span class="card-more">Ver o código →</span></a>
</div>

## Cores

<div class="swatches">
<div class="swatch"><i style="background:#2c5c46"></i><div><b>Verde Gitpay</b><code>#2c5c46</code></div></div>
<div class="swatch"><i style="background:#16bfb4"></i><div><b>Turquesa</b><code>#16bfb4</code></div></div>
<div class="swatch"><i style="background:#d0722a"></i><div><b>Laranja</b><code>#d0722a</code></div></div>
<div class="swatch"><i style="background:#353a42"></i><div><b>Tinta</b><code>#353a42</code></div></div>
<div class="swatch"><i style="background:#e2e5ea"></i><div><b>Linha</b><code>#e2e5ea</code></div></div>
<div class="swatch"><i style="background:#f1f0ea"></i><div><b>Creme</b><code>#f1f0ea</code></div></div>
</div>

- **Verde** é para as ações principais: Adicionar recompensa, Criar, Enviar solução.
- **Turquesa** é a cor da marca, usada nos momentos de marca.
- **Laranja** é o destaque: dinheiro em movimento, ações da conta, realces.
- **Tinta** é para o texto, e a barra superior escura usa um quase preto.

A paleta é definida em `frontend/src/styleguide/styles/palette.js` e aplicada pelo tema do MUI.

## Tipografia

Roboto e Inter, com títulos em peso médio e texto a 14px no app. Esta documentação usa Inter em um tamanho maior para a leitura.

## Estrutura atômica

A biblioteca segue o design atômico:

| Nível | O que contém | Exemplos |
|---|---|---|
| **Átomos** | As menores peças | Botões, badges, chips de status, campos, ícones |
| **Moléculas** | Pequenos grupos de átomos | Cartões, gavetas, diálogos, tabelas, cabeçalhos |
| **Organismos** | Seções inteiras | Formulários, o checkout, layouts, a barra superior |
| **Templates** | Esqueletos de página | Layouts base público e privado |
| **Páginas** | Telas completas com dados simulados | A página da issue, os painéis, as configurações de saque |

O código das funcionalidades em `frontend/src/components/areas/` liga esses componentes ao Redux e à API.

## Adicione um componente

1. Coloque no nível certo em `design-library/`.
2. Escreva uma story ao lado, com os estados que importam: padrão, carregando, vazio, erro.
3. Deixe os dados de fora: receba props, e deixe `areas/` buscar e conectar.
4. Use React Intl em todo texto.

## Os prints desta documentação

Os prints do app nesta documentação vêm das stories de página do Storybook, que usam dados simulados. Eles mostram exatamente o que o app mostra, sem a conta real de ninguém.

## Próximos passos

{% include related.html pages="contributing,architecture,testing" %}
