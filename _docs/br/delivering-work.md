---
layout: doc
lang: br
title: Importe um pull request mesclado
subtitle: Transforme um pull request seu em uma solicitação de pagamento e publique o link de pagamento no pull request.
description: Como importar um pull request mesclado do GitHub para o Gitpay como solicitação de pagamento, escolher valor fixo ou livre e publicar o link de pagamento como comentário.
tags: contributor, pull-requests, payment-requests, github
---

Você contribuiu com um projeto e quer pedir pagamento, ou deixar as pessoas apoiarem o trabalho. Importe o pull request para o Gitpay: ele vira uma solicitação de pagamento ligada a esse pull request, e o Gitpay pode publicar o link de pagamento como comentário, escrito em seu nome.

Funciona para qualquer pull request mesclado de sua autoria no GitHub, com ou sem recompensa na issue. Se houver recompensa, [envie uma solução](/docs/br/pull-requests/) em vez disso.

## Requisitos

- Sua conta do Gitpay está conectada ao GitHub.
- Você abriu o pull request com essa conta do GitHub.
- O pull request está **mesclado**. Pull requests abertos, ou fechados sem merge, não podem ser importados.
- Sua conta de saque está ativa. Veja [Configure seus saques](/docs/br/whop-payout-setup/).

## Importe um pull request

1. Selecione **Importar → Importar solicitação pull** na barra superior.
2. Cole a URL do pull request, ou escolha entre os seus pull requests.
3. Escolha o valor:
   - **Quantia fixa:** você define o preço, e quem paga paga esse valor.
   - **Montante personalizado:** quem paga escolhe quanto pagar.
4. Continue para revisar a solicitação de pagamento e o comentário.
5. Selecione **Criar e postar** para criar o link e publicar o comentário, ou **Criar** para só criar o link.

{% include screenshot.html src="/assets/img/docs/import-pr-form.webp" alt="A janela de importar pull request com a URL, o pull request mesclado encontrado, valor fixo ou livre e o preço de US$ 240." caption="Escolha um valor fixo ou livre." narrow="true" %}

{% include screenshot.html src="/assets/img/docs/import-pr-review.webp" alt="A etapa de revisão mostrando o valor e uma prévia do comentário que será publicado no pull request." caption="Revise o comentário antes de qualquer publicação." narrow="true" %}

A solicitação de pagamento aparece em **Solicitações de pagamento → Links de pagamento** como qualquer outra, ligada ao pull request. As taxas e os saques são os mesmos de qualquer solicitação de pagamento.

## O comentário no pull request

O comentário é publicado pela **sua própria conta do GitHub**, não por um bot. Ele diz que o pagamento é opcional e traz o preço, ou que qualquer valor é bem-vindo nos valores livres, e um link para pagar.

Para publicar, o Gitpay precisa de permissão para comentar em seu nome em repositórios públicos. Se você ainda não deu essa permissão, o Gitpay leva você ao GitHub para aprovar primeiro. Se você escolheu só **Criar**, pode publicar o comentário depois pela mesma janela, com **Postar no pull request**.

## Erros

| Mensagem | O que fazer |
|---|---|
| Conecte sua conta do GitHub antes de importar | Entre com o GitHub, ou conecte o GitHub à sua conta. |
| O pull request não foi aberto pela sua conta conectada | Você só pode importar os seus próprios pull requests. |
| Só pull requests mesclados podem ser importados | Espere o merge. |
| Não encontramos esse pull request | Confira a URL. Ela é parecida com `https://github.com/dono/repo/pull/123`. |

## Próximos passos

{% include related.html pages="service-provider,checkout,payments" %}
