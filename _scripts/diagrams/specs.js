/* Diagram layout: positions, sizes, colors and icons. All text lives in _data/diagrams.yml. */
module.exports = [
  {
    name: 'bounty-flow', width: 960, height: 360,
    nodes: [
      {id: 'a', x: 20, y: 40, w: 195, h: 88, kind: 'money', icon: 'coins', step: 1, hasSub: true},
      {id: 'b', x: 265, y: 40, w: 195, h: 88, kind: 'gitpay', icon: 'lock', step: 2, hasSub: true},
      {id: 'c', x: 510, y: 40, w: 195, h: 88, kind: 'github', icon: 'pr', step: 3, hasSub: true},
      {id: 'd', x: 755, y: 40, w: 195, h: 88, kind: 'github', icon: 'merge', step: 4, hasSub: true},
      {id: 'e', x: 755, y: 230, w: 195, h: 88, kind: 'person', icon: 'send', step: 5, hasSub: true},
      {id: 'f', x: 510, y: 230, w: 195, h: 88, kind: 'gitpay', icon: 'check', step: 6, hasSub: true},
      {id: 'g', x: 265, y: 230, w: 195, h: 88, kind: 'money', icon: 'coins', step: 7, hasSub: true},
      {id: 'h', x: 20, y: 230, w: 195, h: 88, kind: 'ext', icon: 'bank', step: 8, hasSub: true}
    ],
    edges: [
      {from: 'a', to: 'b', color: 'money', hasLabel: false},
      {from: 'b', to: 'c', hasLabel: false},
      {from: 'c', to: 'd', hasLabel: false},
      {from: 'd', to: 'e', fromSide: 'b', toSide: 't', hasLabel: false},
      {from: 'e', to: 'f', fromSide: 'l', toSide: 'r', hasLabel: false},
      {from: 'f', to: 'g', fromSide: 'l', toSide: 'r', color: 'money', hasLabel: false},
      {from: 'g', to: 'h', fromSide: 'l', toSide: 'r', color: 'money', hasLabel: false}
    ],
    texts: [
      {x: 480, y: 182, anchor: 'middle', size: 12, color: '#8a9099', id: 't1'}
    ]
  },
  {
    name: 'payment-request-flow', width: 960, height: 310,
    nodes: [
      {id: 'a', x: 20, y: 40, w: 270, h: 84, kind: 'gitpay', icon: 'link', step: 1, hasSub: true},
      {id: 'b', x: 345, y: 40, w: 270, h: 84, kind: 'person', icon: 'send', step: 2, hasSub: true},
      {id: 'c', x: 670, y: 40, w: 270, h: 84, kind: 'ext', icon: 'card', step: 3, hasSub: true},
      {id: 'd', x: 670, y: 190, w: 270, h: 84, kind: 'money', icon: 'receipt', step: 4, hasSub: true},
      {id: 'e', x: 345, y: 190, w: 270, h: 84, kind: 'money', icon: 'wallet', step: 5, hasSub: true},
      {id: 'f', x: 20, y: 190, w: 270, h: 84, kind: 'ext', icon: 'bank', step: 6, hasSub: true}
    ],
    edges: [
      {from: 'a', to: 'b', hasLabel: false},
      {from: 'b', to: 'c', hasLabel: false},
      {from: 'c', to: 'd', fromSide: 'b', toSide: 't', color: 'money', hasLabel: false},
      {from: 'd', to: 'e', fromSide: 'l', toSide: 'r', color: 'money', hasLabel: false},
      {from: 'e', to: 'f', fromSide: 'l', toSide: 'r', color: 'money', hasLabel: false}
    ]
  },
  {
    name: 'issue-states', width: 960, height: 220,
    nodes: [
      {id: 'a', x: 20, y: 52, w: 170, h: 60, kind: 'ext', hasSub: true},
      {id: 'b', x: 270, y: 52, w: 170, h: 60, kind: 'money', hasSub: true},
      {id: 'c', x: 520, y: 52, w: 170, h: 60, kind: 'gitpay', hasSub: true},
      {id: 'd', x: 770, y: 52, w: 170, h: 60, kind: 'gitpay', hasSub: true},
      {id: 'e', x: 270, y: 150, w: 170, h: 54, kind: 'ext', hasSub: true}
    ],
    edges: [
      {from: 'a', to: 'b', ly: 30, hasLabel: true},
      {from: 'b', to: 'c', ly: 30, hasLabel: true},
      {from: 'c', to: 'd', ly: 30, hasLabel: true},
      {from: 'b', to: 'e', fromSide: 'b', toSide: 't', dashed: true, hasLabel: false}
    ]
  },
  {
    name: 'bounty-fees', width: 960, height: 250,
    nodes: [
      {id: 'a', x: 20, y: 85, w: 210, h: 80, kind: 'money', icon: 'card', hasSub: true},
      {id: 'b', x: 370, y: 30, w: 210, h: 74, kind: 'gitpay', icon: 'lock', hasSub: true},
      {id: 'c', x: 370, y: 150, w: 210, h: 66, kind: 'ext', hasSub: true},
      {id: 'd', x: 730, y: 30, w: 210, h: 74, kind: 'money', icon: 'user', hasSub: true},
      {id: 'e', x: 730, y: 150, w: 210, h: 66, kind: 'ext', hasSub: true}
    ],
    edges: [
      {from: 'a', to: 'b', path: 'elbow', mid: 300, color: 'money', hasLabel: false},
      {from: 'a', to: 'c', path: 'elbow', mid: 300, hasLabel: false},
      {from: 'b', to: 'd', color: 'money', hasLabel: true},
      {from: 'b', to: 'e', path: 'elbow', mid: 655, hasLabel: false}
    ],
    texts: [
      {x: 20, y: 240, size: 12, color: '#8a9099', id: 't1'}
    ]
  },
  {
    name: 'payment-request-fees', width: 960, height: 230,
    nodes: [
      {id: 'a', x: 20, y: 75, w: 220, h: 80, kind: 'money', icon: 'card', hasSub: true},
      {id: 'b', x: 400, y: 20, w: 240, h: 60, kind: 'ext', hasSub: true},
      {id: 'c', x: 400, y: 95, w: 240, h: 60, kind: 'ext', hasSub: true},
      {id: 'd', x: 720, y: 150, w: 220, h: 66, kind: 'money', icon: 'wallet', hasSub: true}
    ],
    edges: [
      {from: 'a', to: 'b', path: 'elbow', mid: 320, hasLabel: false},
      {from: 'a', to: 'c', path: 'elbow', mid: 320, hasLabel: false},
      {from: 'a', to: 'd', path: 'elbow', mid: 320, color: 'money', fromSide: 'r', toSide: 'l', hasLabel: false}
    ]
  },
  {
    name: 'money-path', width: 960, height: 130,
    nodes: [
      {id: 'a', x: 20, y: 30, w: 270, h: 70, kind: 'gitpay', icon: 'receipt', step: 1, hasSub: true},
      {id: 'b', x: 345, y: 30, w: 270, h: 70, kind: 'money', icon: 'wallet', step: 2, hasSub: true},
      {id: 'c', x: 670, y: 30, w: 270, h: 70, kind: 'ext', icon: 'bank', step: 3, hasSub: true}
    ],
    edges: [
      {from: 'a', to: 'b', color: 'money', hasLabel: false},
      {from: 'b', to: 'c', color: 'money', hasLabel: false}
    ]
  },
  {
    name: 'architecture', width: 960, height: 470,
    groups: [
      {x: 690, y: 20, w: 250, h: 430, id: 'g1'}
    ],
    nodes: [
      {id: 'web', x: 20, y: 60, w: 250, h: 84, kind: 'teal', icon: 'browser', hasSub: true},
      {id: 'sb', x: 20, y: 170, w: 250, h: 70, kind: 'ext', icon: 'layers', hasSub: true},
      {id: 'jobs', x: 20, y: 330, w: 250, h: 84, kind: 'ext', icon: 'clock', hasSub: true},
      {id: 'api', x: 340, y: 150, w: 280, h: 110, kind: 'dark', icon: 'server', hasSub: true},
      {id: 'db', x: 340, y: 340, w: 280, h: 74, kind: 'gitpay', icon: 'db', hasSub: true},
      {id: 'whop', x: 710, y: 50, w: 210, h: 62, kind: 'money', icon: 'coins', hasSub: true},
      {id: 'stripe', x: 710, y: 128, w: 210, h: 62, kind: 'ext', icon: 'card', hasSub: true},
      {id: 'gh', x: 710, y: 214, w: 210, h: 62, kind: 'github', icon: 'github', hasSub: true},
      {id: 'mail', x: 710, y: 300, w: 210, h: 62, kind: 'ext', icon: 'mail', hasSub: true},
      {id: 'slack', x: 710, y: 378, w: 210, h: 56, kind: 'ext', icon: 'slack', hasSub: true}
    ],
    edges: [
      {from: 'web', to: 'api', path: 'elbow', mid: 305, lx: 305, ly: 128, lw: 9, hasLabel: true},
      {from: 'sb', to: 'web', fromSide: 't', toSide: 'b', dashed: true, hasLabel: false},
      {from: 'jobs', to: 'api', path: 'elbow', mid: 305, hasLabel: false},
      {from: 'api', to: 'db', fromSide: 'b', toSide: 't', both: true, hasLabel: false},
      {from: 'api', to: 'whop', path: 'elbow', mid: 660, color: 'money', lx: 660, ly: 140, lw: 10, hasLabel: true},
      {from: 'api', to: 'stripe', path: 'elbow', mid: 660, hasLabel: false},
      {from: 'api', to: 'gh', path: 'elbow', mid: 660, both: true, hasLabel: false},
      {from: 'api', to: 'mail', path: 'elbow', mid: 660, hasLabel: false},
      {from: 'api', to: 'slack', path: 'elbow', mid: 660, hasLabel: false}
    ]
  },
  {
    name: 'data-model', width: 960, height: 520,
    groups: [
      {x: 245, y: 14, w: 700, h: 232, id: 'g1'},
      {x: 245, y: 262, w: 700, h: 120, id: 'g2'},
      {x: 245, y: 398, w: 470, h: 108, id: 'g3'}
    ],
    nodes: [
      {id: 'user', x: 20, y: 210, w: 190, h: 90, kind: 'dark', icon: 'user', hasSub: true},
      {id: 'org', x: 20, y: 40, w: 190, h: 64, kind: 'ext', hasSub: true},
      {id: 'task', x: 265, y: 46, w: 200, h: 64, kind: 'gitpay', hasSub: true},
      {id: 'order', x: 500, y: 46, w: 200, h: 64, kind: 'money', hasSub: true},
      {id: 'transfer', x: 735, y: 46, w: 190, h: 64, kind: 'money', hasSub: true},
      {id: 'assign', x: 265, y: 150, w: 200, h: 64, kind: 'ext', hasSub: true},
      {id: 'sol', x: 500, y: 150, w: 200, h: 64, kind: 'github', hasSub: true},
      {id: 'payout', x: 735, y: 150, w: 190, h: 64, kind: 'ext', hasSub: true},
      {id: 'pr', x: 265, y: 296, w: 200, h: 66, kind: 'gitpay', hasSub: true},
      {id: 'prp', x: 500, y: 296, w: 200, h: 66, kind: 'money', hasSub: true},
      {id: 'prt', x: 735, y: 296, w: 190, h: 66, kind: 'money', hasSub: true},
      {id: 'wallet', x: 265, y: 430, w: 200, h: 62, kind: 'gitpay', hasSub: true},
      {id: 'wo', x: 500, y: 430, w: 200, h: 62, kind: 'money', hasSub: true}
    ],
    edges: [
      {from: 'org', to: 'task', path: 'elbow', mid: 237, hasLabel: false},
      {from: 'user', to: 'task', path: 'elbow', mid: 237, fromSide: 'r', hasLabel: false},
      {from: 'task', to: 'order', color: 'money', hasLabel: false},
      {from: 'order', to: 'transfer', color: 'money', hasLabel: false},
      {from: 'task', to: 'assign', fromSide: 'b', toSide: 't', hasLabel: false},
      {from: 'task', to: 'sol', path: 'elbowv', mid: 130, fromSide: 'b', toSide: 't', hasLabel: false},
      {from: 'transfer', to: 'payout', fromSide: 'b', toSide: 't', color: 'money', hasLabel: false},
      {from: 'user', to: 'pr', path: 'elbow', mid: 237, fromSide: 'r', hasLabel: false},
      {from: 'pr', to: 'prp', color: 'money', hasLabel: false},
      {from: 'prp', to: 'prt', color: 'money', hasLabel: false},
      {from: 'user', to: 'wallet', path: 'elbow', mid: 237, fromSide: 'r', hasLabel: false},
      {from: 'wallet', to: 'wo', hasLabel: false}
    ]
  },
  {
    name: 'webhook-flow', width: 960, height: 170,
    nodes: [
      {id: 'a', x: 20, y: 40, w: 165, h: 86, kind: 'money', icon: 'bolt', hasSub: true},
      {id: 'b', x: 205, y: 40, w: 200, h: 86, kind: 'dark', hasSub: true},
      {id: 'c', x: 425, y: 40, w: 160, h: 86, kind: 'ext', icon: 'shield', hasSub: true},
      {id: 'd', x: 605, y: 40, w: 160, h: 86, kind: 'gitpay', icon: 'layers', hasSub: true},
      {id: 'e', x: 785, y: 40, w: 155, h: 86, kind: 'gitpay', icon: 'db', hasSub: true}
    ],
    edges: [
      {from: 'a', to: 'b', color: 'money', hasLabel: false},
      {from: 'b', to: 'c', hasLabel: false},
      {from: 'c', to: 'd', hasLabel: false},
      {from: 'd', to: 'e', hasLabel: false}
    ]
  },
  {
    name: 'solution-check', width: 960, height: 130,
    nodes: [
      {id: 'a', x: 20, y: 30, w: 168, h: 66, kind: 'github', icon: 'github', step: 1, hasSub: false},
      {id: 'b', x: 208, y: 30, w: 168, h: 66, kind: 'github', icon: 'user', step: 2, hasSub: false},
      {id: 'c', x: 396, y: 30, w: 168, h: 66, kind: 'github', icon: 'merge', step: 3, hasSub: false},
      {id: 'd', x: 584, y: 30, w: 168, h: 66, kind: 'github', icon: 'link', step: 4, hasSub: false},
      {id: 'e', x: 772, y: 30, w: 168, h: 66, kind: 'gitpay', icon: 'check', step: 5, hasSub: false}
    ]
  },
  {
    name: 'hero', width: 520, height: 470,
    nodes: [
      {id: 'a', x: 16, y: 44, w: 230, h: 64, kind: 'dark', icon: 'issue', hasSub: true},
      {id: 'b', x: 16, y: 134, w: 230, h: 64, kind: 'dark', icon: 'merge', hasSub: true},
      {id: 'c', x: 16, y: 224, w: 230, h: 64, kind: 'dark', icon: 'check', hasSub: true},
      {id: 'g', x: 16, y: 314, w: 230, h: 64, kind: 'dark', icon: 'coins', hasSub: true},
      {id: 'd', x: 274, y: 44, w: 230, h: 64, kind: 'dark', icon: 'link', hasSub: true},
      {id: 'e', x: 274, y: 134, w: 230, h: 64, kind: 'dark', icon: 'card', hasSub: true},
      {id: 'f', x: 274, y: 224, w: 230, h: 64, kind: 'dark', icon: 'wallet', hasSub: true},
      {id: 'h', x: 274, y: 314, w: 230, h: 64, kind: 'dark', icon: 'bank', hasSub: true}
    ],
    edges: [
      {from: 'a', to: 'b', fromSide: 'b', toSide: 't', color: 'green', hasLabel: false},
      {from: 'b', to: 'c', fromSide: 'b', toSide: 't', color: 'green', hasLabel: false},
      {from: 'c', to: 'g', fromSide: 'b', toSide: 't', color: 'green', hasLabel: false},
      {from: 'd', to: 'e', fromSide: 'b', toSide: 't', color: 'money', hasLabel: false},
      {from: 'e', to: 'f', fromSide: 'b', toSide: 't', color: 'money', hasLabel: false},
      {from: 'f', to: 'h', fromSide: 'b', toSide: 't', color: 'money', hasLabel: false}
    ],
    texts: [
      {x: 18, y: 26, size: 11.5, weight: 700, color: '#16bfb4', id: 't1'},
      {x: 276, y: 26, size: 11.5, weight: 700, color: '#e39457', id: 't2'},
      {x: 18, y: 420, size: 12.5, color: '#8d9993', id: 't3'},
      {x: 18, y: 442, size: 12.5, color: '#8d9993', id: 't4'}
    ]
  }
];
