---
layout: doc
lang: br
title: Como o Gitpay funciona
subtitle: O que acontece com o dinheiro, passo a passo, em uma recompensa e em uma solicitação de pagamento.
description: Uma explicação passo a passo de como funcionam as recompensas e as solicitações de pagamento no Gitpay, onde o dinheiro fica, o que o Gitpay confere e quando as pessoas recebem.
tags: getting-started, bounties, payment-requests, how-it-works
---

O Gitpay tem duas formas de movimentar dinheiro. As duas terminam do mesmo jeito: o dinheiro cai no saldo de saque de quem fez o trabalho, e a pessoa saca para o banco.

## Uma recompensa, passo a passo

{% include diagram.html name="bounty-flow" caption="Oito passos, de uma issue financiada ao dinheiro no banco do contribuidor." %}

1. **Um patrocinador financia uma issue.** Qualquer pessoa pode importar uma issue pública do GitHub para o Gitpay e adicionar uma recompensa. O patrocinador paga com cartão, fatura ou carteira pré-paga, ou se compromete a pagar depois.
2. **O Gitpay guarda a recompensa.** O dinheiro pago antecipadamente fica com o Gitpay. A issue aparece como **Financiada**, então os contribuidores sabem que o dinheiro está lá.
3. **Um contribuidor abre um pull request.** Ele trabalha no GitHub como sempre e cita a issue na descrição, por exemplo `Fixes #123`.
4. **O mantenedor faz o merge.** A revisão de código acontece no GitHub, não no Gitpay. Quando o pull request é mesclado, o GitHub fecha a issue.
5. **O contribuidor envia a solução.** Na página da issue, ele seleciona **Enviar solução** e cola a URL do pull request, ou escolhe entre os seus pull requests.
6. **O Gitpay confere no GitHub.** Ele confirma que o contribuidor está conectado com a conta do GitHub que é autora do pull request, que ele foi mesclado no repositório da issue, que cita a issue e que a issue está fechada.
7. **A recompensa é transferida.** Se tudo estiver certo, 92% da recompensa paga vai automaticamente para o saldo de saque do contribuidor, e a issue fica **Reivindicada**, depois **Concluída**.
8. **O contribuidor saca.** Ele solicita um saque para o banco, cartão de débito ou carteira USDC.

<div class="callout tip" markdown="1">

**O merge é a aprovação.** Não existe botão de "liberar pagamento". Quando um pull request que resolve a issue é mesclado e passa nas verificações, o contribuidor recebe. Os mantenedores devem revisar o pull request antes do merge, do mesmo jeito que fariam sem recompensa.

</div>

Saiba mais em [Como as recompensas são pagas](/docs/br/releasing-bounties/).

### E se ninguém resolver a issue?

Uma recompensa paga antecipadamente pode ser reembolsada ou transferida para outra issue. Um compromisso de pagar depois nunca é cobrado. Se um pull request for mesclado mas o autor nunca enviar a solução, o Gitpay manda um lembrete todo dia 26. Depois de dois lembretes, a recompensa é reembolsada aos patrocinadores. Veja [Reembolsos e disputas](/docs/br/disputes-and-refunds/).

## Uma solicitação de pagamento, passo a passo

{% include diagram.html name="payment-request-flow" caption="Seis passos, de um link de pagamento ao dinheiro no seu banco." %}

1. **Você cria um link de pagamento** com título, descrição e preço, ou deixa o cliente escolher o valor.
2. **Você envia** ao seu cliente por e-mail, chat ou mensagem direta.
3. **Seu cliente paga** em um checkout seguro. Ele não precisa de conta no Gitpay.
4. **As taxas saem da mesma cobrança.** O pagamento é cobrado na sua própria conta Whop, e a taxa de plataforma de 5% do Gitpay é separada na mesma cobrança. A Whop desconta a taxa de processamento.
5. **O restante cai no seu saldo.** Pagamentos com cartão costumam ficar pendentes por 1 a 4 dias antes de poderem ser sacados.
6. **Você solicita um saque** quando quiser, ou configura saques automáticos.

Leia [Crie uma solicitação de pagamento](/docs/br/service-provider/).

## Onde o dinheiro está em cada momento

| Momento | Recompensa | Solicitação de pagamento |
|---|---|---|
| Antes de alguém pagar | Nada é cobrado | Nada é cobrado |
| Depois que o pagador paga | Guardado pelo Gitpay | No saldo Whop do vendedor (pendente, depois disponível) |
| Depois que o trabalho é aceito | Transferido para o saldo Whop do contribuidor | Já está no saldo do vendedor |
| Depois de um saque | No banco, cartão ou carteira de quem recebeu | No banco, cartão ou carteira do vendedor |

## Quem confere o quê

O Gitpay é uma camada de pagamento. Ele não revisa código nem julga se o trabalho foi entregue como combinado.

- **Nas recompensas**, o GitHub é a fonte da verdade. O mantenedor decide o que é mesclado, e o Gitpay paga quando o merge e as verificações confirmam.
- **Nas solicitações de pagamento**, o acordo é entre você e seu cliente. O Gitpay processa o pagamento. Combine por escrito o preço, a entrega e a política de reembolso antes de enviar o link.

## Próximos passos

{% include related.html pages="getting-started-sponsor,getting-started-contributor,getting-started-service-provider" %}
