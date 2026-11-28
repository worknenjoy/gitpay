---
layout: doc
lang: br
title: O que é o Gitpay?
subtitle: Uma plataforma de pagamentos para trabalho entregue via Git. Financie issues e pague contribuidores quando o trabalho é mesclado, ou envie um link de pagamento pelo trabalho que você entregou.
description: O Gitpay é uma plataforma open source de pagamentos para trabalho. Conheça as duas formas de o dinheiro circular no Gitpay, recompensas e solicitações de pagamento, quem usa cada uma e quanto custam.
tags: getting-started, payments, payment-requests, bounties
redirect_from:
  - /docs/br/collections/
---

O Gitpay liga os pagamentos ao trabalho que está sendo feito. São dois produtos, e você pode usar um ou os dois com a mesma conta.

<div class="card-grid two">
<div class="link-card product-card"><span class="card-icon">{% include icon.html name='code' %}</span><strong>Recompensas</strong><span>Dinheiro em uma issue do GitHub, pago a quem tiver o pull request que a resolve, quando ele for mesclado. Dois lados:</span><div class="role-row"><a href="/docs/br/getting-started-sponsor/"><b>Patrocinadores financiam</b><span>Empresas, mantenedores, quem quer a issue resolvida</span></a><a href="/docs/br/getting-started-contributor/"><b>Contribuidores recebem</b><span>Desenvolvedores que resolvem a issue com um pull request mesclado</span></a></div></div>
<div class="link-card product-card"><span class="card-icon">{% include icon.html name='receipt' %}</span><strong>Solicitações de pagamento</strong><span>Um link de pagamento pelo trabalho que você já entregou. Dois lados:</span><div class="role-row"><a href="/docs/br/getting-started-service-provider/"><b>Prestadores enviam o link</b><span>Freelancers e quem vende um serviço digital</span></a><a href="/docs/br/checkout/"><b>Clientes pagam</b><span>Com cartão, sem precisar de conta no Gitpay</span></a></div></div>
</div>

## Recompensas

Uma recompensa é dinheiro atrelado a uma issue. Uma empresa, um mantenedor ou qualquer pessoa que queira ver a issue resolvida (um **patrocinador**) a financia. Os contribuidores veem a recompensa no Gitpay, resolvem a issue e abrem um pull request no GitHub, como fariam normalmente.

Quando o pull request é mesclado e a issue é fechada, o contribuidor envia o pull request ao Gitpay como **solução**. O Gitpay confere no GitHub e paga o contribuidor automaticamente. Ninguém precisa aprovar o pagamento à mão: **o merge é a aprovação**.

{% include diagram.html name="bounty-flow" caption="Uma recompensa, do financiamento ao saque." %}

Toda recompensa tem dois lados:

| | Patrocinadores | Contribuidores |
|---|---|---|
| **Quem** | Empresas, mantenedores, quem quer uma issue resolvida | Desenvolvedores que resolvem issues |
| **O que fazem** | Importam uma issue e a financiam, agora ou com um compromisso de pagar depois | Encontram uma issue financiada, abrem um pull request e enviam como solução |
| **Dinheiro** | Pagam a recompensa mais a taxa do plano | Recebem 92% da recompensa quando o pull request é mesclado |
| **Comece aqui** | [Comece como patrocinador](/docs/br/getting-started-sponsor/) | [Comece como contribuidor](/docs/br/getting-started-contributor/) |

Os patrocinadores podem pagar agora, e o Gitpay guarda o dinheiro até uma solução ser mesclada, ou se comprometer a pagar depois, e nada é cobrado até uma solução ser aceita.

## Solicitações de pagamento

Uma solicitação de pagamento é um link com título, descrição e preço, fixo ou escolhido pelo cliente. Você envia pelo canal que já usa com o cliente: e-mail, chat, mensagem direta. Ele paga em um checkout seguro, e o dinheiro vai para a sua conta de saque, descontadas as taxas.

Você não precisa de site, loja nem repositório no GitHub. As solicitações de pagamento funcionam para qualquer serviço digital: desenvolvimento, design, ilustração, consultoria, redação, vídeo, mentoria. Se o trabalho for um pull request mesclado, você pode [importá-lo](/docs/br/delivering-work/) e o Gitpay publica o link de pagamento no pull request para você.

Leia [Crie uma solicitação de pagamento](/docs/br/service-provider/).

## Lado a lado

| | Recompensas | Solicitações de pagamento |
|---|---|---|
| **O que é** | Dinheiro atrelado a uma issue do GitHub | Um link de pagamento que você envia a um cliente |
| **Quem recebe** | O autor do pull request mesclado que resolve a issue | Quem criou o link |
| **Quando** | Quando a solução é mesclada e a issue é fechada | Quando o cliente paga |
| **Taxa** | 8% somados para o patrocinador (zero a partir de US$ 5.000; 18% em issues privadas), e o contribuidor recebe 92% | 5% de cada pagamento, mais a taxa de processamento |
| **Comece aqui** | [Como patrocinador](/docs/br/getting-started-sponsor/) ou [como contribuidor](/docs/br/getting-started-contributor/) | [Como prestador de serviço](/docs/br/getting-started-service-provider/) |

Todos os detalhes das taxas estão em [Taxas e preços](/docs/br/fees/).

## Para quem é o Gitpay

- **Empresas e mantenedores** que querem issues resolvidas por contribuidores de fora e só pagar pelo trabalho mesclado.
- **Desenvolvedores** que querem ganhar dinheiro resolvendo issues reais em projetos open source.
- **Freelancers e prestadores de serviço** que querem um jeito simples de receber pelo trabalho entregue.

Sua conta pode ter vários papéis ao mesmo tempo. Eles mudam o que o seu painel mostra; não limitam o que você pode fazer. Veja [Escolha seu caminho](/docs/br/choose-your-path/).

## Como o dinheiro circula

O Gitpay usa a [Whop](https://whop.com) para checkout, verificação de identidade e saques. Você conecta uma conta de saque Whop uma vez, e todo pagamento que recebe, de recompensas ou de solicitações de pagamento, cai nesse saldo. De lá você saca para uma conta bancária, um cartão de débito ou uma carteira USDC, em mais de 100 países.

<div class="callout note" markdown="1">

**Open source.** O próprio Gitpay é open source, sob a licença MIT. O código está em [github.com/worknenjoy/gitpay](https://github.com/worknenjoy/gitpay), e a seção [Desenvolvedores](/docs/br/architecture/) explica como ele é construído.

</div>

## Próximos passos

{% include related.html pages="how-it-works,choose-your-path,fees" %}
