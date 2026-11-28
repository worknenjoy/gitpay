---
layout: doc
lang: br
title: Crie uma solicitação de pagamento
subtitle: Um link de pagamento reutilizável, com título, descrição e preço. Todos os campos e configurações explicados.
description: Como criar, enviar e gerenciar solicitações de pagamento no Gitpay, incluindo valores livres, instruções de entrega, listagem no perfil e edição de links.
tags: service-provider, payment-requests, payment-links
---

Uma solicitação de pagamento é um link de pagamento reutilizável. Você cria no Gitpay, envia ao cliente, e ele paga com cartão. Sua conta de saque precisa estar ativa antes; veja [Comece como prestador de serviço](/docs/br/getting-started-service-provider/).

{% include diagram.html name="payment-request-flow" %}

## Crie uma solicitação de pagamento

Vá em **Solicitações de pagamento → Links de pagamento → Criar solicitação de pagamento**.

### Informações básicas

| Campo | O que faz |
|---|---|
| **Título** | Aparece para o cliente no checkout. Dê o nome do serviço, por exemplo "Design de logo, 3 propostas". |
| **Descrição** | Aparece para o cliente. Descreva o que ele está pagando. |
| **Valor** | O preço em dólares. Não é usado quando o **Montante personalizado** está ativo. |
| **Montante personalizado** | O cliente digita o valor. Use quando o preço varia por cliente, para gorjetas ou para sinal. |

### Configurações

{% include screenshot.html src="/assets/img/docs/pr-settings.webp" alt="A aba de configurações com as opções desativar após pagamento, enviar e-mail com instruções e listar no perfil." caption="Configurações da solicitação de pagamento." narrow="true" %}

| Configuração | Padrão | O que faz |
|---|---|---|
| **Desativar após pagamento** | Desligado | O link para de aceitar pagamentos depois do primeiro. Use para trabalhos avulsos. |
| **Enviar e-mail com instruções após o pagamento** | Desligado | Depois de pagar, o cliente recebe um e-mail com as instruções que você escreveu: próximos passos, detalhes da entrega, como falar com você. |
| **Listar no perfil** | Desligado | Mostra o link no seu perfil público do Gitpay, para qualquer visitante pagar. |
| **Ativo** | Ligado | Quando desligado, o link não pode ser pago. |

**Anexar arquivos**, para entregar arquivos automaticamente depois do pagamento, aparece como em breve.

### Ao salvar

O Gitpay cria o produto e o checkout na sua conta Whop e entrega o link. A taxa de plataforma em vigor nesse momento, hoje 5%, fica gravada no link e vale para todo pagamento que ele receber, mesmo que a taxa do Gitpay mude depois.

## Envie

Copie o link e envie em particular para quem vai pagar: por e-mail, chat, mensagem direta, ou junto da fatura que você já manda. Seu cliente não precisa de conta no Gitpay. Veja [O que seu cliente vê](/docs/br/checkout/).

## Depois de um pagamento

Você recebe um e-mail com o valor e os dados do cliente. Em **Solicitações de pagamento → Pagamentos**, abra um pagamento para ver:

- **Valor pago pelo cliente:** o valor bruto;
- **Taxa de processamento:** a taxa do processador;
- **Taxa de plataforma (5%):** a taxa do Gitpay;
- **Montante líquido:** o que você recebe. Aparece como **Pendente** até a Whop informar o valor final.

{% include screenshot.html src="/assets/img/docs/pr-payment-details.webp" alt="Detalhes do pagamento: cliente pagou US$ 100, taxa de processamento, taxa de plataforma de 5%, valor líquido, status Pago, e-mail do cliente e ID do pagamento." caption="O detalhamento de um pagamento." narrow="true" %}

## Gerencie seus links

Em **Links de pagamento**, use as ações de qualquer link para:

- editar o **título** e a **descrição**;
- ligar ou desligar o link, por exemplo se ele foi enviado para a pessoa errada;
- mudar configurações como **Listar no perfil** ou o e-mail de instruções.

Não dá para mudar o valor, nem trocar entre valor fixo e livre, em um link existente. Crie um novo e desative o antigo.

## Mostre seus links no perfil

Links com **Listar no perfil** ativado aparecem no seu perfil público, com o preço, quantas vezes foram pagos e um botão para pagar. Compartilhe o link do seu perfil como uma vitrine simples.

{% include screenshot.html src="/assets/img/docs/profile-provider.webp" alt="Um perfil público com uma lista de links de pagamento, cada um com título, descrição, preço, número de pagamentos e botão de pagar." caption="Links de pagamento listados em um perfil público." url="gitpay.me/#/users/alexandremagno" %}

## Peça pagamento por um pull request

Se o trabalho é um pull request no GitHub, importe-o em vez de preencher o formulário, e publique o link como comentário no pull request. Veja [Importe um pull request mesclado](/docs/br/delivering-work/).

## Boas práticas

- Envie os links em particular. Um link público pode ser pago por qualquer pessoa.
- Combine por escrito preço, escopo e política de reembolso antes de enviar o link.
- Guarde a prova de entrega até o pagamento não poder mais ser contestado.
- Use **Desativar após pagamento** em trabalhos avulsos, para o link não ser pago duas vezes por engano.

## Próximos passos

{% include related.html pages="checkout,payments,disputes-and-refunds" %}
