---
layout: doc
lang: br
title: Fluxo de trabalho com Git
subtitle: O Gitpay não muda o jeito como você trabalha com Git. Este é o fluxo que passa nas verificações do Gitpay de primeira.
description: O fluxo de Git e GitHub para resolver uma issue financiada no Gitpay, do fork e da branch a um pull request que cita e fecha a issue.
tags: contributor, git, github, pull-requests
---

O Gitpay só lê o seu pull request no GitHub para decidir se a recompensa pode ser paga. Siga o guia de contribuição do próprio projeto, e tenha estes passos em mente.

## 1. Fork e branch

Se você não tem acesso de escrita ao repositório, faça um fork e clone o seu fork:

```bash
git clone https://github.com/<seu-usuario>/<repo>.git
cd <repo>
git remote add upstream https://github.com/<dono>/<repo>.git
git fetch upstream
git checkout -b fix-123-descricao-curta upstream/main
```

Use a branch padrão do projeto, `main`, `master` ou a que ele usar.

## 2. Commit e push

```bash
git add .
git commit -m "Corrige loop de redirecionamento no login (#123)"
git push origin fix-123-descricao-curta
```

## 3. Abra o pull request contra o repositório original

Abra o pull request da branch do seu fork **para o repositório original**, aquele a que a issue pertence. Um pull request mesclado no seu próprio fork não conta.

Na descrição, cite a issue com uma palavra-chave de fechamento:

```text
Fixes #123
```

`Closes #123`, `Resolves #123` ou a URL completa da issue também funcionam. A palavra-chave faz duas coisas que o Gitpay confere: cita a issue, e faz o GitHub fechar a issue quando o pull request é mesclado.

## 4. Depois do merge

Confirme que a issue está fechada e envie a URL do pull request no Gitpay. Veja [Envie uma solução](/docs/br/pull-requests/).

## Checklist

- Conectado ao Gitpay com a mesma conta do GitHub que abriu o pull request
- Pull request aberto contra o repositório original
- A descrição cita a issue, com `Fixes #123` ou a URL da issue
- Pull request mesclado
- Issue fechada
- Solução enviada no Gitpay

## Próximos passos

{% include related.html pages="pull-requests,claims,faq-contributor" %}
