---
layout: doc
lang: br
title: Comece como prestador de serviço
subtitle: Do cadastro ao primeiro pagamento em cerca de 15 minutos. A maior parte é a verificação de identidade.
description: Crie uma conta no Gitpay, configure os saques com a Whop, crie sua primeira solicitação de pagamento e receba com cartão. Um guia rápido para freelancers e prestadores de serviço.
tags: getting-started, service-provider, payment-requests
---

As solicitações de pagamento são para quem entrega trabalho digital: desenvolvimento, design, ilustração, consultoria, redação, vídeo. Você envia um link, seu cliente paga com cartão, e o dinheiro cai no seu saldo de saque.

<div class="stat-row">
<div class="stat"><b>5%</b><span>de taxa de plataforma por pagamento</span></div>
<div class="stat"><b>Sem conta</b><span>para o seu cliente</span></div>
<div class="stat"><b>100+</b><span>países para saque</span></div>
</div>

## 1. Crie sua conta

Cadastre-se em [gitpay.me](https://gitpay.me) com e-mail e senha, ou com GitHub ou Bitbucket. Se usar e-mail, abra o link de verificação que o Gitpay envia antes de continuar.

Você não precisa do GitHub para solicitações de pagamento. Ele só é necessário para [importar um pull request](/docs/br/delivering-work/).

## 2. Escolha o papel Prestador

No seu perfil, selecione **Fornecedor**, "você presta um serviço e precisa solicitar pagamentos", e salve. Seu painel passa a mostrar seus links de pagamento, a receita e as reivindicações.

## 3. Configure os saques

Você não consegue criar uma solicitação de pagamento antes de ativar a conta de saque, porque o Gitpay cria o checkout na sua própria conta.

1. Abra as **Configurações de pagamento** e escolha a aba **Whop**.
2. Escolha o seu país. Ele define a moeda do saque.
3. Selecione **Configurar em Whop**, verifique sua identidade e adicione um método de saque: transferência bancária, cartão de débito ou USDC.
4. De volta ao Gitpay, o status mostra **PAYOUTS ACTIVE** quando a Whop aprovar a conta e houver um método de saque cadastrado.

Detalhes e solução de problemas: [Configure seus saques](/docs/br/whop-payout-setup/).

## 4. Crie sua primeira solicitação de pagamento

1. Vá em **Solicitações de pagamento → Links de pagamento** e selecione **Criar solicitação de pagamento**.
2. Digite um título, uma descrição e um valor em dólares, ou ative o **Montante personalizado** para o cliente escolher.
3. Confirme. O Gitpay gera o link de pagamento.

{% include screenshot.html src="/assets/img/docs/pr-new.webp" alt="A gaveta de nova solicitação de pagamento com abas de informações básicas, configurações e anexos, e campos de título, descrição e valor." caption="Criando uma solicitação de pagamento." narrow="true" %}

Cada campo e configuração está explicado em [Crie uma solicitação de pagamento](/docs/br/service-provider/).

## 5. Envie o link e receba

Copie o link e envie ao cliente pelo canal que vocês já usam. Quando ele pagar:

- você recebe um e-mail com o valor e o nome e o e-mail do cliente;
- o pagamento aparece em **Solicitações de pagamento → Pagamentos**, com as taxas e o seu valor líquido;
- o dinheiro cai no seu saldo Whop. Pagamentos com cartão costumam ficar **pendentes** por 1 a 4 dias antes de ficarem **disponíveis**.

Depois, solicite um saque: [Saques](/docs/br/payouts/).

{% include screenshot.html src="/assets/img/docs/dash-provider.webp" alt="O painel do prestador de serviço com receita total, pagamentos, clientes e links de pagamento, além dos pagamentos recebidos e da lista de primeiros passos." caption="O painel do prestador de serviço." url="gitpay.me/#/profile" %}

<div class="callout warning" markdown="1">

**Combine os termos antes.** O Gitpay processa o pagamento; ele não sabe o que você combinou de entregar. Combine por escrito o preço, a entrega e a sua política de reembolso antes de enviar o link. Se um cliente contestar a cobrança, esse acordo e a prova de entrega são a sua evidência. Veja [Reembolsos e disputas](/docs/br/disputes-and-refunds/).

</div>

## Próximos passos

{% include related.html pages="service-provider,checkout,fees" %}
