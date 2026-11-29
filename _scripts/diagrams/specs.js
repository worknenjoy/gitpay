/* Diagram definitions. Text is given per language: { en, br }. */
const W4 = [20, 265, 510, 755];

module.exports = [
  {
    name: 'bounty-flow',
    width: 960, height: 360,
    title: { en: 'How a bounty is paid', br: 'Como uma recompensa é paga' },
    desc: {
      en: 'A sponsor funds an issue and Gitpay holds the money. A contributor opens a pull request; the maintainer merges it and the issue closes. The contributor sends the pull request to Gitpay as a solution, Gitpay checks it on GitHub and transfers 92% of the bounty, and the contributor withdraws it.',
      br: 'Um patrocinador financia uma issue e o Gitpay guarda o dinheiro. Um contribuidor abre um pull request; o mantenedor mescla e a issue é fechada. O contribuidor envia o pull request ao Gitpay como solução, o Gitpay confere no GitHub e transfere 92% da recompensa, e o contribuidor faz o saque.'
    },
    nodes: [
      { id: 'a', x: W4[0], y: 40, w: 195, h: 88, kind: 'money', icon: 'coins', step: 1, title: { en: 'Sponsor funds the issue', br: 'Patrocinador financia a issue' }, sub: { en: 'Card, invoice or wallet', br: 'Cartão, fatura ou carteira' } },
      { id: 'b', x: W4[1], y: 40, w: 195, h: 88, kind: 'gitpay', icon: 'lock', step: 2, title: { en: 'Gitpay holds the bounty', br: 'O Gitpay guarda a recompensa' }, sub: { en: 'Shown as Funded', br: 'Aparece como Financiada' } },
      { id: 'c', x: W4[2], y: 40, w: 195, h: 88, kind: 'github', icon: 'pr', step: 3, title: { en: 'Contributor opens a pull request', br: 'Contribuidor abre um pull request' }, sub: { en: 'Fixes #123', br: 'Fixes #123' } },
      { id: 'd', x: W4[3], y: 40, w: 195, h: 88, kind: 'github', icon: 'merge', step: 4, title: { en: 'Maintainer merges it', br: 'Mantenedor mescla' }, sub: { en: 'The issue closes on GitHub', br: 'A issue fecha no GitHub' } },
      { id: 'e', x: W4[3], y: 230, w: 195, h: 88, kind: 'person', icon: 'send', step: 5, title: { en: 'Contributor sends the solution', br: 'Contribuidor envia a solução' }, sub: { en: 'Pastes the PR on Gitpay', br: 'Cola o PR no Gitpay' } },
      { id: 'f', x: W4[2], y: 230, w: 195, h: 88, kind: 'gitpay', icon: 'check', step: 6, title: { en: 'Gitpay checks GitHub', br: 'O Gitpay confere no GitHub' }, sub: { en: 'Author, merge, issue closed', br: 'Autor, merge, issue fechada' } },
      { id: 'g', x: W4[1], y: 230, w: 195, h: 88, kind: 'money', icon: 'coins', step: 7, title: { en: '92% is transferred', br: '92% é transferido' }, sub: { en: 'To the contributor\'s balance', br: 'Para o saldo do contribuidor' } },
      { id: 'h', x: W4[0], y: 230, w: 195, h: 88, kind: 'ext', icon: 'bank', step: 8, title: { en: 'Contributor withdraws', br: 'Contribuidor saca' }, sub: { en: 'Bank, card or USDC', br: 'Banco, cartão ou USDC' } }
    ],
    edges: [
      { from: 'a', to: 'b', color: 'money' },
      { from: 'b', to: 'c' },
      { from: 'c', to: 'd' },
      { from: 'd', to: 'e', fromSide: 'b', toSide: 't' },
      { from: 'e', to: 'f', fromSide: 'l', toSide: 'r' },
      { from: 'f', to: 'g', fromSide: 'l', toSide: 'r', color: 'money' },
      { from: 'g', to: 'h', fromSide: 'l', toSide: 'r', color: 'money' }
    ],
    texts: [
      { x: 480, y: 182, anchor: 'middle', size: 12, color: '#8a9099', text: { en: 'No one presses "release": a merged pull request that passes the checks is the approval.', br: 'Ninguém aperta "liberar": um pull request mesclado que passa nas verificações é a aprovação.' } }
    ]
  },
  {
    name: 'payment-request-flow',
    width: 960, height: 310,
    title: { en: 'How a payment request is paid', br: 'Como uma solicitação de pagamento é paga' },
    desc: {
      en: 'You create a payment link and send it to your customer. The customer pays on a secure checkout. Gitpay\'s 5% fee is split off in the same charge, the rest lands in your Whop balance, and you request a payout.',
      br: 'Você cria um link de pagamento e envia ao cliente. O cliente paga em um checkout seguro. A taxa de 5% do Gitpay é separada na mesma cobrança, o restante cai no seu saldo Whop e você solicita o saque.'
    },
    nodes: [
      { id: 'a', x: 20, y: 40, w: 270, h: 84, kind: 'gitpay', icon: 'link', step: 1, title: { en: 'You create a payment link', br: 'Você cria um link de pagamento' }, sub: { en: 'Title, description, amount', br: 'Título, descrição, valor' } },
      { id: 'b', x: 345, y: 40, w: 270, h: 84, kind: 'person', icon: 'send', step: 2, title: { en: 'You send it to your customer', br: 'Você envia ao seu cliente' }, sub: { en: 'Email, chat, DM', br: 'E-mail, chat, mensagem' } },
      { id: 'c', x: 670, y: 40, w: 270, h: 84, kind: 'ext', icon: 'card', step: 3, title: { en: 'Your customer pays', br: 'Seu cliente paga' }, sub: { en: 'Secure checkout, no account needed', br: 'Checkout seguro, sem precisar de conta' } },
      { id: 'd', x: 670, y: 190, w: 270, h: 84, kind: 'money', icon: 'receipt', step: 4, title: { en: 'Fees come off the same charge', br: 'As taxas saem da mesma cobrança' }, sub: { en: '5% platform fee + processing fee', br: 'Taxa de 5% + taxa de processamento' } },
      { id: 'e', x: 345, y: 190, w: 270, h: 84, kind: 'money', icon: 'wallet', step: 5, title: { en: 'The rest lands in your balance', br: 'O restante cai no seu saldo' }, sub: { en: 'Pending for 1–4 days, then available', br: 'Pendente por 1–4 dias, depois disponível' } },
      { id: 'f', x: 20, y: 190, w: 270, h: 84, kind: 'ext', icon: 'bank', step: 6, title: { en: 'You request a payout', br: 'Você solicita o saque' }, sub: { en: 'Bank, debit card or USDC', br: 'Banco, cartão de débito ou USDC' } }
    ],
    edges: [
      { from: 'a', to: 'b' },
      { from: 'b', to: 'c' },
      { from: 'c', to: 'd', fromSide: 'b', toSide: 't', color: 'money' },
      { from: 'd', to: 'e', fromSide: 'l', toSide: 'r', color: 'money' },
      { from: 'e', to: 'f', fromSide: 'l', toSide: 'r', color: 'money' }
    ]
  },
  {
    name: 'issue-states',
    width: 960, height: 220,
    title: { en: 'Issue states', br: 'Estados de uma issue' },
    desc: {
      en: 'An imported issue starts as Created. When a sponsor pays a bounty it becomes Funded. When a solution is accepted it becomes Claimed, and Completed once the bounty is transferred. An issue can be Closed, for example when the bounty is refunded.',
      br: 'Uma issue importada começa como Criada. Quando um patrocinador paga uma recompensa ela fica Financiada. Quando uma solução é aceita fica Reivindicada, e Concluída quando a recompensa é transferida. Uma issue pode ser Fechada, por exemplo quando a recompensa é reembolsada.'
    },
    nodes: [
      { id: 'a', x: 20, y: 52, w: 170, h: 60, kind: 'ext', title: { en: 'Created', br: 'Criada' }, sub: { en: 'Imported, no bounty', br: 'Importada, sem recompensa' } },
      { id: 'b', x: 270, y: 52, w: 170, h: 60, kind: 'money', title: { en: 'Funded', br: 'Financiada' }, sub: { en: 'Money held by Gitpay', br: 'Dinheiro guardado pelo Gitpay' } },
      { id: 'c', x: 520, y: 52, w: 170, h: 60, kind: 'gitpay', title: { en: 'Claimed', br: 'Reivindicada' }, sub: { en: 'Transfer started', br: 'Transferência iniciada' } },
      { id: 'd', x: 770, y: 52, w: 170, h: 60, kind: 'gitpay', title: { en: 'Completed', br: 'Concluída' }, sub: { en: 'Contributor paid', br: 'Contribuidor pago' } },
      { id: 'e', x: 270, y: 150, w: 170, h: 54, kind: 'ext', title: { en: 'Closed', br: 'Fechada' }, sub: { en: 'For example, refunded', br: 'Por exemplo, reembolsada' } }
    ],
    edges: [
      { from: 'a', to: 'b', label: { en: 'bounty paid', br: 'recompensa paga' }, ly: 30 },
      { from: 'b', to: 'c', label: { en: 'solution accepted', br: 'solução aceita' }, ly: 30 },
      { from: 'c', to: 'd', label: { en: 'transfer done', br: 'transferência feita' }, ly: 30 },
      { from: 'b', to: 'e', fromSide: 'b', toSide: 't', dashed: true }
    ]
  },
  {
    name: 'bounty-fees',
    width: 960, height: 250,
    title: { en: 'Where the money goes on a $100 bounty', br: 'Para onde vai o dinheiro em uma recompensa de US$ 100' },
    desc: {
      en: 'On an open source issue, the sponsor pays $108: the $100 bounty plus an 8% fee. When the bounty is paid out, the contributor receives $92, which is 92% of the bounty.',
      br: 'Em uma issue open source, o patrocinador paga US$ 108: a recompensa de US$ 100 mais uma taxa de 8%. Quando a recompensa é paga, o contribuidor recebe US$ 92, ou seja, 92% da recompensa.'
    },
    nodes: [
      { id: 'a', x: 20, y: 85, w: 210, h: 80, kind: 'money', icon: 'card', title: { en: 'Sponsor pays $108', br: 'Patrocinador paga US$ 108' }, sub: { en: '$100 bounty + 8% fee', br: 'US$ 100 + taxa de 8%' } },
      { id: 'b', x: 370, y: 30, w: 210, h: 74, kind: 'gitpay', icon: 'lock', title: { en: '$100 bounty', br: 'Recompensa de US$ 100' }, sub: { en: 'Held until a solution is merged', br: 'Guardada até o merge' } },
      { id: 'c', x: 370, y: 150, w: 210, h: 66, kind: 'ext', title: { en: '$8 sponsor fee', br: 'Taxa de US$ 8 do patrocinador' }, sub: { en: 'Kept by Gitpay', br: 'Fica com o Gitpay' } },
      { id: 'd', x: 730, y: 30, w: 210, h: 74, kind: 'money', icon: 'user', title: { en: 'Contributor gets $92', br: 'Contribuidor recebe US$ 92' }, sub: { en: '92% of the bounty', br: '92% da recompensa' } },
      { id: 'e', x: 730, y: 150, w: 210, h: 66, kind: 'ext', title: { en: '$8 payout fee', br: 'Taxa de US$ 8 no repasse' }, sub: { en: 'Kept by Gitpay', br: 'Fica com o Gitpay' } }
    ],
    edges: [
      { from: 'a', to: 'b', path: 'elbow', mid: 300, color: 'money' },
      { from: 'a', to: 'c', path: 'elbow', mid: 300 },
      { from: 'b', to: 'd', color: 'money', label: { en: 'on merge', br: 'no merge' } },
      { from: 'b', to: 'e', path: 'elbow', mid: 655 }
    ],
    texts: [
      { x: 20, y: 240, size: 12, color: '#8a9099', text: { en: 'No fee for bounties of $5,000 or more. Private issues: 18% sponsor fee.', br: 'Sem taxa para recompensas de US$ 5.000 ou mais. Issues privadas: taxa de 18% para o patrocinador.' } }
    ]
  },
  {
    name: 'payment-request-fees',
    width: 960, height: 230,
    title: { en: 'Where the money goes on a $180 payment', br: 'Para onde vai o dinheiro em um pagamento de US$ 180' },
    desc: {
      en: 'Your customer pays $180. Gitpay\'s 5% platform fee, $9, is split off in the same charge. Whop deducts its processing fee. The rest is your net amount, in your Whop balance.',
      br: 'Seu cliente paga US$ 180. A taxa de plataforma de 5% do Gitpay, US$ 9, é separada na mesma cobrança. A Whop desconta a taxa de processamento. O restante é o seu valor líquido, no seu saldo Whop.'
    },
    nodes: [
      { id: 'a', x: 20, y: 75, w: 220, h: 80, kind: 'money', icon: 'card', title: { en: 'Customer pays $180', br: 'Cliente paga US$ 180' }, sub: { en: 'On your own Whop account', br: 'Na sua própria conta Whop' } },
      { id: 'b', x: 400, y: 20, w: 240, h: 60, kind: 'ext', title: { en: 'Platform fee: $9', br: 'Taxa de plataforma: US$ 9' }, sub: { en: '5%, to Gitpay', br: '5%, para o Gitpay' } },
      { id: 'c', x: 400, y: 95, w: 240, h: 60, kind: 'ext', title: { en: 'Processing fee', br: 'Taxa de processamento' }, sub: { en: 'To Whop, varies by method and country', br: 'Para a Whop, varia por método e país' } },
      { id: 'd', x: 720, y: 150, w: 220, h: 66, kind: 'money', icon: 'wallet', title: { en: 'Your net amount', br: 'Seu valor líquido' }, sub: { en: '$171 minus processing', br: 'US$ 171 menos processamento' } }
    ],
    edges: [
      { from: 'a', to: 'b', path: 'elbow', mid: 320 },
      { from: 'a', to: 'c', path: 'elbow', mid: 320 },
      { from: 'a', to: 'd', path: 'elbow', mid: 320, color: 'money', fromSide: 'r', toSide: 'l' }
    ]
  },
  {
    name: 'money-path',
    width: 960, height: 130,
    title: { en: 'From claim to bank account', br: 'Da reivindicação à conta bancária' },
    desc: {
      en: 'A claim records money owed to you. A transfer moves it into your Whop balance. A payout moves it from your balance to your bank, card or USDC wallet.',
      br: 'Uma reivindicação registra o dinheiro devido a você. Uma transferência leva o valor ao seu saldo Whop. Um saque leva do seu saldo para o banco, cartão ou carteira USDC.'
    },
    nodes: [
      { id: 'a', x: 20, y: 30, w: 270, h: 70, kind: 'gitpay', icon: 'receipt', step: 1, title: { en: 'Claim', br: 'Reivindicação' }, sub: { en: 'The money is assigned to you', br: 'O dinheiro é atribuído a você' } },
      { id: 'b', x: 345, y: 30, w: 270, h: 70, kind: 'money', icon: 'wallet', step: 2, title: { en: 'Transfer', br: 'Transferência' }, sub: { en: 'It moves to your Whop balance', br: 'Vai para o seu saldo Whop' } },
      { id: 'c', x: 670, y: 30, w: 270, h: 70, kind: 'ext', icon: 'bank', step: 3, title: { en: 'Payout', br: 'Saque' }, sub: { en: 'You withdraw it to your bank', br: 'Você saca para o seu banco' } }
    ],
    edges: [
      { from: 'a', to: 'b', color: 'money' },
      { from: 'b', to: 'c', color: 'money' }
    ]
  },
  {
    name: 'architecture',
    width: 960, height: 470,
    title: { en: 'Gitpay system overview', br: 'Visão geral do sistema Gitpay' },
    desc: {
      en: 'A React web app talks to a Node.js and Express API over JSON. The API stores data in PostgreSQL through Sequelize, moves money through a payment provider layer for Whop and Stripe, reads GitHub through OAuth and the REST API, sends email through SendGrid and notifications to Slack. Providers call back through webhooks, and scheduled jobs run through cron or Inngest.',
      br: 'Um web app em React conversa com uma API em Node.js e Express via JSON. A API guarda os dados no PostgreSQL via Sequelize, movimenta dinheiro por uma camada de provedores para Whop e Stripe, lê o GitHub via OAuth e API REST, envia e-mails pelo SendGrid e notificações para o Slack. Os provedores respondem via webhooks, e tarefas agendadas rodam via cron ou Inngest.'
    },
    groups: [
      { x: 690, y: 20, w: 250, h: 430, label: { en: 'External services', br: 'Serviços externos' } }
    ],
    nodes: [
      { id: 'web', x: 20, y: 60, w: 250, h: 84, kind: 'teal', icon: 'browser', title: { en: 'Web app', br: 'Web app' }, sub: { en: 'React 18, MUI, Redux, React Intl', br: 'React 18, MUI, Redux, React Intl' } },
      { id: 'sb', x: 20, y: 170, w: 250, h: 70, kind: 'ext', icon: 'layers', title: { en: 'Design library', br: 'Design library' }, sub: { en: 'Storybook, atoms to pages', br: 'Storybook, de átomos a páginas' } },
      { id: 'jobs', x: 20, y: 330, w: 250, h: 84, kind: 'ext', icon: 'clock', title: { en: 'Scheduled jobs', br: 'Tarefas agendadas' }, sub: { en: 'cron in process, moving to Inngest', br: 'cron no processo, migrando para Inngest' } },
      { id: 'api', x: 340, y: 150, w: 280, h: 110, kind: 'dark', icon: 'server', title: { en: 'API server', br: 'Servidor da API' }, sub: { en: 'Node.js 24, Express 5, TypeScript, Passport', br: 'Node.js 24, Express 5, TypeScript, Passport' } },
      { id: 'db', x: 340, y: 340, w: 280, h: 74, kind: 'gitpay', icon: 'db', title: { en: 'PostgreSQL', br: 'PostgreSQL' }, sub: { en: 'Sequelize models and migrations', br: 'Models e migrações Sequelize' } },
      { id: 'whop', x: 710, y: 50, w: 210, h: 62, kind: 'money', icon: 'coins', title: { en: 'Whop', br: 'Whop' }, sub: { en: 'Checkout, KYC, payouts', br: 'Checkout, KYC, saques' } },
      { id: 'stripe', x: 710, y: 128, w: 210, h: 62, kind: 'ext', icon: 'card', title: { en: 'Stripe', br: 'Stripe' }, sub: { en: 'Older accounts', br: 'Contas antigas' } },
      { id: 'gh', x: 710, y: 214, w: 210, h: 62, kind: 'github', icon: 'github', title: { en: 'GitHub', br: 'GitHub' }, sub: { en: 'OAuth, REST API, comments', br: 'OAuth, API REST, comentários' } },
      { id: 'mail', x: 710, y: 300, w: 210, h: 62, kind: 'ext', icon: 'mail', title: { en: 'SendGrid', br: 'SendGrid' }, sub: { en: 'Transactional email', br: 'E-mails transacionais' } },
      { id: 'slack', x: 710, y: 378, w: 210, h: 56, kind: 'ext', icon: 'slack', title: { en: 'Slack', br: 'Slack' }, sub: { en: 'Team notifications', br: 'Notificações da equipe' } }
    ],
    edges: [
      { from: 'web', to: 'api', path: 'elbow', mid: 305, label: { en: 'JSON over HTTPS', br: 'JSON via HTTPS' }, lx: 305, ly: 128, lw: 9 },
      { from: 'sb', to: 'web', fromSide: 't', toSide: 'b', dashed: true },
      { from: 'jobs', to: 'api', path: 'elbow', mid: 305 },
      { from: 'api', to: 'db', fromSide: 'b', toSide: 't', both: true },
      { from: 'api', to: 'whop', path: 'elbow', mid: 660, color: 'money', label: { en: 'provider layer', br: 'camada de provedores' }, lx: 660, ly: 140, lw: 10 },
      { from: 'api', to: 'stripe', path: 'elbow', mid: 660 },
      { from: 'api', to: 'gh', path: 'elbow', mid: 660, both: true },
      { from: 'api', to: 'mail', path: 'elbow', mid: 660 },
      { from: 'api', to: 'slack', path: 'elbow', mid: 660 }
    ],
  },
  {
    name: 'data-model',
    width: 960, height: 520,
    title: { en: 'Main data model', br: 'Modelo de dados principal' },
    desc: {
      en: 'Users import Tasks (issues), which belong to Projects and Organizations. Orders fund Tasks under a Plan. Contributors are assigned (Assign) and send TaskSolutions; accepted work creates Transfers, and Payouts move money out. Payment requests have payments and transfers. Wallets are topped up with WalletOrders.',
      br: 'Usuários importam Tasks (issues), que pertencem a Projects e Organizations. Orders financiam Tasks sob um Plan. Contribuidores são atribuídos (Assign) e enviam TaskSolutions; trabalho aceito gera Transfers, e Payouts tiram o dinheiro. Solicitações de pagamento têm pagamentos e transferências. Carteiras recebem WalletOrders.'
    },
    groups: [
      { x: 245, y: 14, w: 700, h: 232, label: { en: 'Bounties', br: 'Recompensas' } },
      { x: 245, y: 262, w: 700, h: 120, label: { en: 'Payment requests', br: 'Solicitações de pagamento' } },
      { x: 245, y: 398, w: 470, h: 108, label: { en: 'Wallets', br: 'Carteiras' } }
    ],
    nodes: [
      { id: 'user', x: 20, y: 210, w: 190, h: 90, kind: 'dark', icon: 'user', title: 'User', sub: { en: 'roles, payout account', br: 'papéis, conta de saque' } },
      { id: 'org', x: 20, y: 40, w: 190, h: 64, kind: 'ext', title: 'Organization', sub: { en: 'has many Projects', br: 'tem vários Projects' } },
      { id: 'task', x: 265, y: 46, w: 200, h: 64, kind: 'gitpay', title: 'Task', sub: { en: 'an imported issue', br: 'uma issue importada' } },
      { id: 'order', x: 500, y: 46, w: 200, h: 64, kind: 'money', title: 'Order', sub: { en: 'a bounty payment + Plan', br: 'um pagamento + Plan' } },
      { id: 'transfer', x: 735, y: 46, w: 190, h: 64, kind: 'money', title: 'Transfer', sub: { en: 'bounty to contributor', br: 'recompensa ao contribuidor' } },
      { id: 'assign', x: 265, y: 150, w: 200, h: 64, kind: 'ext', title: 'Assign', sub: { en: 'who is assigned', br: 'quem está atribuído' } },
      { id: 'sol', x: 500, y: 150, w: 200, h: 64, kind: 'github', title: 'TaskSolution', sub: { en: 'a submitted pull request', br: 'um pull request enviado' } },
      { id: 'payout', x: 735, y: 150, w: 190, h: 64, kind: 'ext', title: 'Payout', sub: { en: 'balance to bank', br: 'saldo para o banco' } },
      { id: 'pr', x: 265, y: 296, w: 200, h: 66, kind: 'gitpay', title: 'PaymentRequest', sub: { en: 'a payment link', br: 'um link de pagamento' } },
      { id: 'prp', x: 500, y: 296, w: 200, h: 66, kind: 'money', title: 'PaymentRequestPayment', sub: { en: 'one customer payment', br: 'um pagamento de cliente' } },
      { id: 'prt', x: 735, y: 296, w: 190, h: 66, kind: 'money', title: 'PaymentRequestTransfer', sub: { en: 'claim for the seller', br: 'repasse ao vendedor' } },
      { id: 'wallet', x: 265, y: 430, w: 200, h: 62, kind: 'gitpay', title: 'Wallet', sub: { en: 'prepaid balance', br: 'saldo pré-pago' } },
      { id: 'wo', x: 500, y: 430, w: 200, h: 62, kind: 'money', title: 'WalletOrder', sub: { en: 'a top-up invoice', br: 'uma fatura de recarga' } }
    ],
    edges: [
      { from: 'org', to: 'task', path: 'elbow', mid: 237 },
      { from: 'user', to: 'task', path: 'elbow', mid: 237, fromSide: 'r' },
      { from: 'task', to: 'order', color: 'money' },
      { from: 'order', to: 'transfer', color: 'money' },
      { from: 'task', to: 'assign', fromSide: 'b', toSide: 't' },
      { from: 'task', to: 'sol', path: 'elbowv', mid: 130, fromSide: 'b', toSide: 't' },
      { from: 'transfer', to: 'payout', fromSide: 'b', toSide: 't', color: 'money' },
      { from: 'user', to: 'pr', path: 'elbow', mid: 237, fromSide: 'r' },
      { from: 'pr', to: 'prp', color: 'money' },
      { from: 'prp', to: 'prt', color: 'money' },
      { from: 'user', to: 'wallet', path: 'elbow', mid: 237, fromSide: 'r' },
      { from: 'wallet', to: 'wo' }
    ]
  },
  {
    name: 'webhook-flow',
    width: 960, height: 170,
    title: { en: 'How a webhook is handled', br: 'Como um webhook é tratado' },
    desc: {
      en: 'Whop or Stripe sends an event to a webhook endpoint. The signature is verified, the event registry finds the handler for the event type, and the handler updates records and sends notifications.',
      br: 'A Whop ou a Stripe envia um evento para um endpoint de webhook. A assinatura é verificada, o registro de eventos encontra o handler do tipo de evento, e o handler atualiza os registros e envia notificações.'
    },
    nodes: [
      { id: 'a', x: 20, y: 40, w: 165, h: 86, kind: 'money', icon: 'bolt', title: { en: 'Provider event', br: 'Evento do provedor' }, sub: { en: 'Signed JSON', br: 'JSON assinado' } },
      { id: 'b', x: 205, y: 40, w: 200, h: 86, kind: 'dark', title: 'POST /webhooks/whop', sub: { en: 'Express route', br: 'Rota Express' } },
      { id: 'c', x: 425, y: 40, w: 160, h: 86, kind: 'ext', icon: 'shield', title: { en: 'Verify signature', br: 'Verifica assinatura' }, sub: { en: 'webhook secret', br: 'segredo do webhook' } },
      { id: 'd', x: 605, y: 40, w: 160, h: 86, kind: 'gitpay', icon: 'layers', title: { en: 'Event registry', br: 'Registro de eventos' }, sub: { en: 'type to handler', br: 'tipo para handler' } },
      { id: 'e', x: 785, y: 40, w: 155, h: 86, kind: 'gitpay', icon: 'db', title: { en: 'Handler', br: 'Handler' }, sub: { en: 'records, email, Slack', br: 'registros, e-mail, Slack' } }
    ],
    edges: [
      { from: 'a', to: 'b', color: 'money' }, { from: 'b', to: 'c' }, { from: 'c', to: 'd' }, { from: 'd', to: 'e' }
    ]
  },
  {
    name: 'solution-check',
    width: 960, height: 130,
    title: { en: 'What Gitpay checks before paying', br: 'O que o Gitpay confere antes de pagar' },
    desc: {
      en: 'Before a bounty is paid, Gitpay checks five things on GitHub: you are connected to GitHub, you authored the pull request, it was merged into the issue\'s repository, it references the issue, and the issue is closed.',
      br: 'Antes de pagar uma recompensa, o Gitpay confere cinco coisas no GitHub: você está conectado ao GitHub, você é o autor do pull request, ele foi mesclado no repositório da issue, ele referencia a issue, e a issue está fechada.'
    },
    nodes: [
      { id: 'a', x: 20, y: 30, w: 168, h: 66, kind: 'github', icon: 'github', step: 1, title: { en: 'Connected to GitHub', br: 'Conectado ao GitHub' } },
      { id: 'b', x: 208, y: 30, w: 168, h: 66, kind: 'github', icon: 'user', step: 2, title: { en: 'You authored the PR', br: 'Você é o autor do PR' } },
      { id: 'c', x: 396, y: 30, w: 168, h: 66, kind: 'github', icon: 'merge', step: 3, title: { en: 'Merged in the same repo', br: 'Mesclado no mesmo repo' } },
      { id: 'd', x: 584, y: 30, w: 168, h: 66, kind: 'github', icon: 'link', step: 4, title: { en: 'PR references the issue', br: 'O PR cita a issue' } },
      { id: 'e', x: 772, y: 30, w: 168, h: 66, kind: 'gitpay', icon: 'check', step: 5, title: { en: 'Issue is closed', br: 'A issue está fechada' } }
    ],
    edges: []
  },
  {
    name: 'hero',
    width: 520, height: 470,
    title: { en: 'Two ways money moves on Gitpay', br: 'Duas formas de o dinheiro circular no Gitpay' },
    desc: {
      en: 'Bounties: an issue is funded, a pull request is merged, the contributor claims the bounty, and the contributor gets paid. Payment requests: you send a link, your customer pays, the money is transferred, and you get paid.',
      br: 'Recompensas: uma issue é financiada, um pull request é mesclado, o contribuidor reivindica a recompensa e o contribuidor recebe. Solicitações de pagamento: você envia um link, seu cliente paga, o dinheiro é transferido e você recebe.'
    },
    nodes: [
      { id: 'a', x: 16, y: 44, w: 230, h: 64, kind: 'dark', icon: 'issue', title: { en: 'Issue funded', br: 'Issue financiada' }, sub: { en: '$350 held by Gitpay', br: 'US$ 350 guardados' } },
      { id: 'b', x: 16, y: 134, w: 230, h: 64, kind: 'dark', icon: 'merge', title: { en: 'Pull request merged', br: 'Pull request mesclado' }, sub: 'Fixes #3102' },
      { id: 'c', x: 16, y: 224, w: 230, h: 64, kind: 'dark', icon: 'check', title: { en: 'Contributor claims bounty', br: 'Contribuidor reivindica' }, sub: { en: 'Sends the merged PR', br: 'Envia o PR mesclado' } },
      { id: 'g', x: 16, y: 314, w: 230, h: 64, kind: 'dark', icon: 'coins', title: { en: 'Contributor gets paid', br: 'Contribuidor recebe' }, sub: { en: '92% to their balance', br: '92% no saldo dele' } },
      { id: 'd', x: 274, y: 44, w: 230, h: 64, kind: 'dark', icon: 'link', title: { en: 'Payment link sent', br: 'Link de pagamento enviado' }, sub: { en: 'Logo design, $180', br: 'Design de logo, US$ 180' } },
      { id: 'e', x: 274, y: 134, w: 230, h: 64, kind: 'dark', icon: 'card', title: { en: 'Customer pays', br: 'O cliente paga' }, sub: { en: 'Card, no account', br: 'Cartão, sem conta' } },
      { id: 'f', x: 274, y: 224, w: 230, h: 64, kind: 'dark', icon: 'wallet', title: { en: 'Transfer', br: 'Transferência' }, sub: { en: 'To your Whop balance', br: 'Para o seu saldo Whop' } },
      { id: 'h', x: 274, y: 314, w: 230, h: 64, kind: 'dark', icon: 'bank', title: { en: 'You get paid', br: 'Você recebe' }, sub: { en: 'Payout to 100+ countries', br: 'Saques para 100+ países' } }
    ],
    edges: [
      { from: 'a', to: 'b', fromSide: 'b', toSide: 't', color: 'green' }, { from: 'b', to: 'c', fromSide: 'b', toSide: 't', color: 'green' }, { from: 'c', to: 'g', fromSide: 'b', toSide: 't', color: 'green' },
      { from: 'd', to: 'e', fromSide: 'b', toSide: 't', color: 'money' }, { from: 'e', to: 'f', fromSide: 'b', toSide: 't', color: 'money' }, { from: 'f', to: 'h', fromSide: 'b', toSide: 't', color: 'money' }
    ],
    texts: [
      { x: 18, y: 26, size: 11.5, weight: 700, color: '#16bfb4', text: { en: 'BOUNTIES', br: 'RECOMPENSAS' } },
      { x: 276, y: 26, size: 11.5, weight: 700, color: '#e39457', text: { en: 'PAYMENT REQUESTS', br: 'SOLICITAÇÕES DE PAGAMENTO' } },
      { x: 18, y: 420, size: 12.5, color: '#8d9993', text: { en: 'Fund an issue, merge the fix, the contributor claims and gets paid.', br: 'Financie a issue, mescle a correção, o contribuidor reivindica e recebe.' } },
      { x: 18, y: 442, size: 12.5, color: '#8d9993', text: { en: 'Or send a link for work you delivered.', br: 'Ou envie um link pelo trabalho que você entregou.' } }
    ]
  }
];
