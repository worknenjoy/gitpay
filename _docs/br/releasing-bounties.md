---
layout: doc
lang: br
title: Como as recompensas são pagas
subtitle: Ninguém aperta um botão de liberar. Um pull request mesclado que passa nas verificações do Gitpay dispara o pagamento.
description: O que dispara o pagamento de uma recompensa no Gitpay, as verificações que o Gitpay faz no GitHub, os estados da issue e o que acontece com recompensas não reivindicadas ou não resolvidas.
tags: bounties, payouts, maintainer, sponsor
---

## O que dispara o pagamento

{% include diagram.html name="solution-check" caption="As cinco condições precisam ser verdadeiras para a recompensa ser paga." %}

O contribuidor envia a URL do pull request como solução na página da issue. O Gitpay confere no GitHub:

1. O contribuidor está conectado ao Gitpay com o GitHub.
2. Ele é o autor do pull request, com essa conta do GitHub.
3. O pull request foi mesclado no repositório da issue.
4. O pull request cita a issue.
5. A issue está fechada no GitHub.

Se tudo passar, o Gitpay atribui a issue a ele, se ainda não estava, e transfere a recompensa para a conta de saque dele.

**Para os mantenedores, o merge é a aprovação.** Revise o pull request antes de mesclar.

## O que o contribuidor recebe

92% da recompensa que foi paga. Só o dinheiro efetivamente pago é transferido. Para compromissos marcados como **A pagar mais tarde**, o patrocinador recebe o pedido de pagamento quando a solução é aceita.

Se a conta de saque do contribuidor ainda não estiver ativa, a transferência espera. Ele é avisado para terminar a configuração e enviar a solução de novo.

## Estados da issue

{% include diagram.html name="issue-states" %}

| Estado | Quando |
|---|---|
| **Criado** | Importada, ainda sem recompensa. |
| **Financiado** | Um patrocinador pagou uma recompensa. |
| **Reivindicado** | Uma solução foi aceita e a transferência começou. |
| **Concluído** | A recompensa foi transferida ao contribuidor. |
| **Fechado** | Fechada no Gitpay, por exemplo depois de um reembolso. |

{% include screenshot.html src="/assets/img/docs/issue-paid-out.webp" alt="A página de uma issue no estado Concluído, com a recompensa paga." caption="Uma issue depois que a recompensa foi paga." url="gitpay.me/#/task/1234" %}

## Quando a solução é mesclada mas não reivindicada

Às vezes um pull request é mesclado e a issue fecha, mas o autor nunca envia a solução.

1. Todo dia 26, o Gitpay envia um e-mail ao autor do pull request lembrando de reivindicar a recompensa.
2. Depois de dois lembretes, a próxima execução reembolsa os patrocinadores.

Além disso, toda semana o Gitpay comenta nas issues do GitHub fechadas com recompensa não paga, para o autor ver o lembrete onde trabalha.

## Quando ninguém resolve a issue

Escreva para [contact@gitpay.me](mailto:contact@gitpay.me) com o link da issue para pedir o reembolso, ou transfira a recompensa para outra issue em **Pagamentos**. Veja [Reembolsos e disputas](/docs/br/disputes-and-refunds/).

## Próximos passos

{% include related.html pages="pull-requests,disputes-and-refunds,claims" %}
