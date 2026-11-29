---
layout: doc
lang: br
title: Encontre recompensas
subtitle: Navegue por issues financiadas, projetos e organizações, e escolha o trabalho que combina com você.
description: Como encontrar issues financiadas no Gitpay com o Explorar, filtrar por status, labels e linguagens, e ler a página de uma issue antes de começar.
tags: contributor, explore, bounties, issues
---

## Explorar

O **Explorar** lista todas as issues públicas do Gitpay. As abas alternam entre issues, projetos e organizações.

{% include screenshot.html src="/assets/img/docs/explore.webp" alt="Explorar issues com filtros de visibilidade, status, labels e linguagens." caption="O Explorar, com filtros de status, labels e linguagens." url="gitpay.me/#/profile/explore" %}

Filtre por:

- **Status**, para ver só issues **Financiadas**, com dinheiro já guardado;
- **Labels**, como `good first issue` ou `help wanted`;
- **Linguagens**, para combinar com as linguagens que você usa.

## Leia a página da issue

Antes de começar, a página da issue diz o que você precisa saber.

{% include screenshot.html src="/assets/img/docs/issue-funded.webp" alt="A página de uma issue com estado Financiado, visibilidade Pública, prazo em 22 dias, recompensa de US$ 350 paga com antecedência, 3 patrocinadores e os passos para resolver a issue." caption="Uma issue financiada. O dinheiro está guardado pelo Gitpay, então vai ser pago." url="gitpay.me/#/task/1234" %}

- **Estado:** procure **Financiado**. **Criado** significa que ainda não há recompensa.
- **Recompensa:** o total e o detalhe por patrocinador. O dinheiro fica guardado pelo Gitpay até uma solução ser mesclada.
- **Prazo:** até quando o dono precisa de uma solução, com os dias restantes.
- **Pull requests:** confira na issue do GitHub se já há pull requests abertos, para não duplicar o trabalho de alguém.
- **Resolver este problema:** os três passos: abrir um pull request, enviar aqui, receber.

| Estado | O que significa para você |
|---|---|
| **Criado** | Sem recompensa. Você ainda pode resolver e depois [importar seu pull request mesclado](/docs/br/delivering-work/) como solicitação de pagamento. |
| **Financiado** | O dinheiro está guardado para quem resolver. |
| **Reivindicado** | Uma solução foi aceita. |
| **Concluído** | A recompensa foi paga. |
| **Fechado** | Não está mais disponível. |

## E-mails semanais

O Gitpay envia um e-mail semanal com novas recompensas, para você não precisar conferir todo dia. Você pode desligar as notificações nas suas preferências.

## Próximos passos

{% include related.html pages="contributor,pull-requests,working-with-ai" %}
