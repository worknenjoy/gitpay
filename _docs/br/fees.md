---
layout: doc
lang: br
title: Taxas e preços
subtitle: Todas as taxas que o Gitpay cobra, com exemplos. Sem mensalidade, sem taxa de adesão.
description: As taxas do Gitpay em solicitações de pagamento e recompensas, planos open source e privado, saques, reembolsos e disputas, com exemplos.
tags: fees, pricing, payments, bounties, payment-requests
---

Entrar no Gitpay é grátis. Você só paga uma taxa quando o dinheiro circula.

<div class="stat-row">
<div class="stat"><b>5%</b><span>por pagamento de solicitação</span></div>
<div class="stat"><b>8%</b><span>em recompensas open source</span></div>
<div class="stat"><b>0%</b><span>em recompensas de US$ 5.000 ou mais</span></div>
<div class="stat"><b>18%</b><span>em recompensas de issues privadas</span></div>
</div>

## Solicitações de pagamento

| Tipo de link | Taxa do Gitpay | Mais |
|---|---|---|
| **Cobrança direta**, todos os links novos | 5% do valor que o cliente pagou | A taxa do processador |
| **Links antigos** | 8% do valor depois da taxa do processador | — |

**Exemplo:** seu cliente paga US$ 180 em um link novo.

| | |
|---|---|
| Cliente pagou | US$ 180,00 |
| Taxa de plataforma (5%) | −US$ 9,00 |
| Taxa de processamento | Depende do método de pagamento e do país do cliente |
| **Você recebe** | US$ 171,00 menos a taxa de processamento |

A taxa de processamento exata de cada pagamento está nos detalhes do pagamento, em **Solicitações de pagamento → Pagamentos**.

## Recompensas

| Plano | Para | Taxa do patrocinador |
|---|---|---|
| **Open source** | Repositórios públicos | 8% somados à recompensa |
| **Open source**, US$ 5.000 ou mais | Repositórios públicos | Nenhuma |
| **Privado** | Repositórios privados | 18% somados à recompensa |

Quando a recompensa é paga, o contribuidor recebe **92%** dela.

**Exemplo:** uma recompensa open source de US$ 100.

| | |
|---|---|
| Patrocinador paga | US$ 108,00 (US$ 100 + 8%) |
| Contribuidor recebe | US$ 92,00 (92% de US$ 100) |

{% include diagram.html name="bounty-fees" %}

As ofertas seguem os mesmos planos: quando uma oferta é aceita, a taxa do plano é somada ao que o dono paga.

## Carteiras

Adicionar fundos a uma carteira não tem taxa. A taxa do plano da recompensa vale quando você financia uma issue com a carteira.

## Saques

O Gitpay não cobra pelos saques. A Whop pode cobrar uma taxa de saque, que depende do método e do país.

## Reembolsos e disputas

- **Reembolsos:** a taxa de processamento e a taxa do Gitpay em uma solicitação de pagamento não são devolvidas, porque o processador também não as devolve. Nas recompensas, a taxa somada no financiamento não é reembolsada.
- **Disputas em solicitações antigas:** o valor contestado, a taxa de plataforma de 8% e a taxa de disputa do processador são registrados no seu [saldo das solicitações de pagamento](/docs/br/payment-request-balance/).
- **Disputas em cobranças diretas** são tratadas na sua conta Whop, com as taxas da Whop.

## Próximos passos

{% include related.html pages="payments,payouts,disputes-and-refunds" %}
