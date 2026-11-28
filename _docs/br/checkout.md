---
layout: doc
lang: br
title: O que seu cliente vê
subtitle: O checkout do lado do seu cliente, com valor fixo e valor livre.
description: O que um cliente vê ao abrir um link de pagamento do Gitpay, como funcionam valor fixo e valor livre, como ele paga e o que acontece depois do pagamento.
tags: service-provider, payment-requests, checkout, customers
---

Seu cliente não precisa de conta no Gitpay, nem saber o que é o Gitpay. Ele abre o seu link, vê o que está pagando e paga.

## Valor fixo

O link abre um checkout seguro com o seu título, descrição e preço. O cliente informa o e-mail e os dados do cartão e paga.

## Valor livre

O link abre uma página do Gitpay com o seu título e descrição. O cliente digita o valor, continua e paga em um checkout embutido na mesma página, sem sair dela.

{% include screenshot.html src="/assets/img/docs/checkout-amount.webp" alt="A página de confirmação de pagamento com o título da solicitação, um campo de valor e o aviso de que os pagamentos são processados com segurança pela Whop." caption="Uma página de pagamento com valor livre." url="gitpay.me/#/payment-requests/42/pay" %}

## Formas de pagamento

Os clientes pagam com cartão. Dependendo do país e do dispositivo, o checkout também pode oferecer outras formas, como o Apple Pay. Os pagamentos são processados pela Whop.

## Depois de pagar

- O cliente vê uma confirmação.
- Se você ativou o envio de e-mail com instruções, ele recebe suas instruções por e-mail: próximos passos, detalhes da entrega, como falar com você.
- Você recebe um e-mail com o valor e o nome e o e-mail do cliente.

## Se o link não puder ser pago

O checkout não aceita pagamento quando o link está desligado, ou quando **Desativar após pagamento** está ativo e ele já foi pago. Envie um novo link ao cliente.

## O que dizer ao cliente

Uma mensagem curta funciona melhor:

```text
Oi Ana, aqui está o link do design de logo que combinamos (US$ 180, 3 propostas, 2 revisões):
https://gitpay.me/...
Você pode pagar com cartão, sem precisar criar conta.
```

## Próximos passos

{% include related.html pages="service-provider,payments,disputes-and-refunds" %}
