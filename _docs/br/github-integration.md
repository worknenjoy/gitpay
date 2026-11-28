---
layout: doc
lang: br
title: Integração com o GitHub
subtitle: Como o Gitpay faz login com o GitHub, lê issues e pull requests, verifica soluções e comenta no GitHub.
description: Como o Gitpay se integra ao GitHub, login via OAuth e acesso a repositórios privados, leitura de issues e pull requests, verificação de soluções e os comentários que o Gitpay publica.
tags: developers, github, oauth, bot
---

O Gitpay não precisa de um GitHub App instalado no seu repositório. Ele funciona via OAuth e a API REST do GitHub.

## Login e permissões

| Fluxo | Rota | Usado para |
|---|---|---|
| Entrar com o GitHub | `/authorize/github` | Login, e vincular a identidade do GitHub usada para conferir autores de pull requests |
| Conectar o GitHub a uma conta existente | `/connect/github` | Quem se cadastrou com e-mail |
| Repositórios privados | `/authorize/github/private` | Importar issues de repositórios privados |
| Desconectar | `/authorize/github/disconnect` | Remover o vínculo |

Comentar em um pull request em nome do usuário, nos [pull requests importados](/docs/br/delivering-work/), exige uma permissão extra que o Gitpay pede na primeira vez. O fluxo de importação privada assina o parâmetro de estado, então o ID do usuário não pode ser forjado no retorno.

## O que o Gitpay lê

- **Issues:** título, corpo, estado, labels e responsáveis, quando uma issue é importada e sempre que o estado é sincronizado.
- **Pull requests:** autor, estado do merge, repositório de destino e corpo, quando uma solução é verificada ou um pull request é importado.

Uma tarefa diária sincroniza os estados das issues, então uma issue fechada no GitHub é fechada no Gitpay.

## Verificação das soluções

Quando um contribuidor envia uma solução, o Gitpay confere que:

1. o usuário tem uma conta do GitHub conectada;
2. essa conta é a autora do pull request;
3. o pull request foi mesclado no repositório da issue;
4. o pull request cita a issue;
5. a issue está fechada.

Se tudo passar, a recompensa é transferida. Veja [Como as recompensas são pagas](/docs/br/releasing-bounties/).

## Comentários que o Gitpay publica

Os comentários só são publicados em produção, e só em issues do GitHub. O código fica em `src/bot/`.

| Quando | Comentário |
|---|---|
| Uma issue é importada | Liga a issue à página dela no Gitpay. |
| Uma recompensa é registrada | Informa o valor da recompensa, com um link. |
| Toda semana, em issues fechadas com recompensa não paga | Lembra o autor do pull request de reivindicar a recompensa. |
| Um usuário importa o próprio pull request e escolhe publicar | Publicado **pela conta do próprio usuário**, com o preço e um link de pagamento. |

## Bitbucket

Issues também podem ser importadas do Bitbucket, e os usuários podem entrar com o Bitbucket. A verificação de soluções e os comentários são só para o GitHub.

## Próximos passos

{% include related.html pages="architecture,background-jobs,environment" %}
