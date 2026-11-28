---
layout: doc
lang: br
title: Envie uma solução
subtitle: Envie seu pull request mesclado ao Gitpay. Se ele passar nas verificações, a recompensa é transferida para você automaticamente.
description: Como enviar um pull request como solução no Gitpay, as cinco verificações que o Gitpay faz no GitHub, os status de pagamento e como corrigir uma verificação que falhou.
tags: contributor, pull-requests, solutions, bounties
---

Quando o seu pull request resolve uma issue financiada, você o envia ao Gitpay como **solução**. O Gitpay confere no GitHub e, se estiver tudo certo, paga você.

## Envie uma solução

1. Abra a issue no Gitpay e selecione **Enviar solução**.
2. Cole a URL do pull request, ou escolha em **Meus pull requests** se você estiver conectado ao GitHub.
3. O Gitpay faz as verificações e mostra o resultado de cada uma.
4. Selecione **Enviar solução**.

{% include screenshot.html src="/assets/img/docs/solution-checklist.webp" alt="A lista de verificação da solução com tudo aprovado: recompensa disponível, conectado ao GitHub, autor do pull request, mesclado, issue fechada, issue citada." caption="Uma solução que passa em todas as verificações." %}

Você pode enviar a solução antes do merge. Ela aparece como **Aguardando fusão**, e você pode editá-la para refazer as verificações depois do merge.

## As verificações

{% include diagram.html name="solution-check" %}

| Verificação | Como passar |
|---|---|
| **Você está conectado ao GitHub** | Entre no Gitpay com o GitHub. |
| **Você é o autor do pull request** | Envie um pull request que você abriu, com a conta do GitHub com que entrou. |
| **O pull request foi mesclado** | Ele precisa ter sido mesclado, não só fechado, no **mesmo repositório** da issue. |
| **A issue é citada** | Mencione a issue na descrição: `Fixes #123` ou a URL completa da issue. |
| **A issue está fechada no GitHub** | `Fixes #123` fecha a issue automaticamente no merge. |

O Gitpay também mostra se **a recompensa está disponível**. Se ainda não houver recompensa, você pode enviar a solução mesmo assim e pedir pagamento ao mantenedor.

## Status de pagamento

| Status | Significado |
|---|---|
| **Pronto para pagar** | Todas as verificações passaram. A recompensa é transferida. |
| **Aguardando fusão** | O pull request ainda não foi mesclado. O pagamento acontece no merge. |
| **Não elegível** | Uma ou mais verificações falharam. |

Quando a recompensa é transferida, você recebe 92% do valor pago no seu saldo de saque, e uma reivindicação aparece em **Minhas Reivindicações**. Veja [Reivindicações](/docs/br/claims/).

A aba **Soluções** da issue lista todas as soluções enviadas, com o estado do pull request e o status de pagamento.

{% include screenshot.html src="/assets/img/docs/solutions-sent.webp" alt="A gaveta de soluções enviadas com dois pull requests: um mesclado e pronto para pagar, outro aberto e aguardando merge." caption="Soluções enviadas para uma issue." narrow="true" %}

## Se algo falhar

- **Aviso de que a sua conta precisa ser atualizada para receber pagamentos:** sua conta de saque não está ativa. Termine de [configurar seus saques](/docs/br/whop-payout-setup/) e depois edite e reenvie a solução.
- **Uma verificação que deveria passar falhou:** compare o seu pull request com a tabela acima. As causas mais comuns são um pull request mesclado em um fork em vez do repositório original, e uma descrição que não cita a issue.

## Se você esquecer de enviar

Se o seu pull request foi mesclado e você nunca enviou a solução, o Gitpay manda um e-mail todo dia 26. Depois de dois lembretes, a recompensa é reembolsada aos patrocinadores. Envie assim que o seu pull request for mesclado.

## Próximos passos

{% include related.html pages="claims,payouts,git-workflow" %}
