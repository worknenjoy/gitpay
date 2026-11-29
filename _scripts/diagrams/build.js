#!/usr/bin/env node
/*
 * Builds one Liquid SVG template per diagram: _includes/diagrams/<name>.svg
 * The layout comes from specs.js. Every word comes from _data/diagrams.yml at
 * build time on GitHub Pages, in the page's language, so text edits need no build.
 * Run this only after changing the layout: node _scripts/diagrams/build.js
 * Every diagram uses the same visual language as the Gitpay app: white cards on a warm
 * background, Gitpay green for platform steps, orange for money, dark for GitHub.
 */
const fs = require('fs');
const path = require('path');
const specs = require('./specs');

const C = {
  ink: '#1b1f24', ink2: '#353a42', muted: '#5f6670', faint: '#8a9099', line: '#d5d9df',
  green: '#2c5c46', green50: '#eef5f1', green100: '#cfe3d8',
  orange: '#d0722a', orange700: '#a9561a', orange50: '#fbf1e8', orange100: '#f2d6bf',
  teal: '#0e9a90', teal50: '#e6f8f6', teal100: '#bfe9e4',
  white: '#ffffff', cream: '#f6f5f0', dark: '#1b1f24'
};
const KIND = {
  person: { fill: C.white, stroke: C.line, title: C.ink, sub: C.muted, accent: C.ink2 },
  gitpay: { fill: C.green50, stroke: C.green100, title: C.green, sub: '#4a7563', accent: C.green },
  money: { fill: C.orange50, stroke: C.orange100, title: C.orange700, sub: '#9b6a45', accent: C.orange },
  github: { fill: C.white, stroke: C.dark, title: C.ink, sub: C.muted, accent: C.dark },
  ext: { fill: C.white, stroke: C.line, title: C.ink, sub: C.muted, accent: C.faint },
  teal: { fill: C.teal50, stroke: C.teal100, title: '#0b6f68', sub: '#3f8580', accent: C.teal },
  dark: { fill: C.dark, stroke: '#2c3531', title: '#ffffff', sub: '#b6c1bb', accent: '#16bfb4' }
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');


const ICONS = {
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  merge: '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',
  pr: '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" x2="6" y1="9" y2="21"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  bank: '<path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  server: '<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/>',
  db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/><path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
  browser: '<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M2 8h20M6 5.5h.01M9 5.5h.01"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  issue: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1.5"/>',
  receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  slack: '<rect width="3" height="8" x="13" y="2" rx="1.5"/><path d="M19 8.5V10h1.5A1.5 1.5 0 1 0 19 8.5"/><rect width="3" height="8" x="8" y="14" rx="1.5"/><path d="M5 15.5V14H3.5A1.5 1.5 0 1 0 5 15.5"/><rect width="8" height="3" x="14" y="13" rx="1.5"/><path d="M15.5 19H14v1.5a1.5 1.5 0 1 0 1.5-1.5"/><rect width="8" height="3" x="2" y="8" rx="1.5"/><path d="M8.5 5H10V3.5A1.5 1.5 0 1 0 8.5 5"/>'
};


// Liquid that writes the lines of a "|"-separated label, vertically centred in a box.
function nodeText(n, k, tx) {
  const h = n.h || 70;
  const v = `d.nodes.${n.id}`;
  const id = n.id.replace(/[^a-z0-9]/gi, '');
  return [
    `{%- assign tl_${id} = ${v}.title | split: '|' -%}`,
    n.hasSub ? `{%- assign sl_${id} = ${v}.sub | split: '|' -%}` : `{%- assign sl_${id} = '' | split: '|' -%}`,
    `{%- assign th_${id} = tl_${id}.size | times: 19 -%}{%- assign sh_${id} = sl_${id}.size | times: 16 -%}`,
    `{%- assign ty_${id} = ${h} | minus: th_${id} | minus: sh_${id} | divided_by: 2 | plus: ${n.y + 13} -%}`,
    `{%- for l in tl_${id} -%}<text x="${tx}" y="{{ forloop.index0 | times: 19 | plus: ty_${id} }}" font-size="15" font-weight="600" fill="${k.title}">{{ l | strip | xml_escape }}</text>{%- endfor -%}`,
    `{%- for l in sl_${id} -%}<text x="${tx}" y="{{ forloop.index0 | times: 16 | plus: ty_${id} | plus: th_${id} | minus: 1 }}" font-size="12.5" fill="${k.sub}">{{ l | strip | xml_escape }}</text>{%- endfor -%}`
  ].join('');
}

function node(n) {
  const k = KIND[n.kind || 'ext'];
  const w = n.w || 180, h = n.h || 70, r = n.r || 12;
  const out = [];
  out.push(`<g>`);
  out.push(`<rect x="${n.x}" y="${n.y}" width="${w}" height="${h}" rx="${r}" fill="${k.fill}" stroke="${k.stroke}" stroke-width="${n.kind === 'github' ? 1.5 : 1}"/>`);
  let tx = n.x + 16;
  if (n.icon) {
    const iy = n.y + (n.hasSub ? 14 : (h - 28) / 2);
    out.push(`<rect x="${n.x + 12}" y="${iy}" width="28" height="28" rx="8" fill="${n.kind === 'dark' ? '#26302b' : '#ffffff'}" stroke="${n.kind === 'dark' ? '#26302b' : k.stroke}"/>`);
    out.push(`<g transform="translate(${n.x + 18} ${iy + 6}) scale(0.667)" fill="none" stroke="${k.accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[n.icon] || ''}</g>`);
    tx = n.x + 50;
  }
  if (n.step) {
    out.push(`<circle cx="${n.x + w - 2}" cy="${n.y + 2}" r="11" fill="${k.accent === C.faint ? C.ink2 : k.accent}"/>`);
    out.push(`<text x="${n.x + w - 2}" y="${n.y + 6}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">${n.step}</text>`);
  }
  out.push(nodeText(n, k, tx));
  out.push(`</g>`);
  return out.join('');
}

function anchor(n, side) {
  const w = n.w || 180, h = n.h || 70;
  switch (side) {
    case 'l': return [n.x, n.y + h / 2];
    case 'r': return [n.x + w, n.y + h / 2];
    case 't': return [n.x + w / 2, n.y];
    case 'b': return [n.x + w / 2, n.y + h];
    default: return [n.x + w / 2, n.y + h / 2];
  }
}

function edge(e, nodes) {
  const a = nodes[e.from], b = nodes[e.to];
  const [x1, y1] = anchor(a, e.fromSide || 'r');
  const [x2, y2] = anchor(b, e.toSide || 'l');
  const color = e.color === 'money' ? C.orange : e.color === 'green' ? C.green : '#9aa1aa';
  let d;
  if (e.path === 'elbow') {
    const mx = e.mid != null ? e.mid : (x1 + x2) / 2;
    d = `M${x1} ${y1} H${mx} V${y2} H${x2}`;
  } else if (e.path === 'elbowv') {
    const my = e.mid != null ? e.mid : (y1 + y2) / 2;
    d = `M${x1} ${y1} V${my} H${x2} V${y2}`;
  } else {
    d = `M${x1} ${y1} L${x2} ${y2}`;
  }
  const dash = e.dashed ? ' stroke-dasharray="5 5"' : '';
  const mk = e.color === 'money' ? 'arrow-money' : e.color === 'green' ? 'arrow-green' : 'arrow';
  const both = e.both ? ` marker-start="url(#${mk}-start)"` : '';
  let s = `<path d="${d}" fill="none" stroke="${color}" stroke-width="1.6"${dash} marker-end="url(#${mk})"${both}/>`;
  if (e.hasLabel) {
    const lx = e.lx != null ? e.lx : (x1 + x2) / 2, ly = e.ly != null ? e.ly : (y1 + y2) / 2 - 8;
    const key = `${e.from}-${e.to}`;
    const id = key.replace(/[^a-z0-9]/gi, '');
    const fill = e.color === 'money' ? C.orange700 : C.muted;
    s += `{%- assign el_${id} = d.edges['${key}'] | split: '|' -%}{%- assign mx_${id} = 0 -%}{%- for l in el_${id} -%}{%- if l.size > mx_${id} -%}{%- assign mx_${id} = l.size -%}{%- endif -%}{%- endfor -%}` +
      `{%- assign bw_${id} = mx_${id} | times: 6.3 | plus: 14 -%}{%- assign bh_${id} = el_${id}.size | times: 15 | plus: 6 -%}{%- assign hb_${id} = bh_${id} | divided_by: 2.0 -%}` +
      `<rect x="{{ bw_${id} | divided_by: 2.0 | minus: ${lx} | times: -1 }}" y="{{ bh_${id} | divided_by: 2.0 | plus: 4 | minus: ${ly} | times: -1 }}" width="{{ bw_${id} }}" height="{{ bh_${id} }}" rx="6" fill="${C.cream}"/>` +
      `{%- for l in el_${id} -%}<text x="${lx}" y="{{ forloop.index0 | times: 15 | plus: ${ly + 8} | minus: hb_${id} }}" text-anchor="middle" font-size="11.5" font-weight="500" fill="${fill}">{{ l | strip | xml_escape }}</text>{%- endfor -%}`;
  }
  return s;
}

function group(g) {
  let s = `<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="16" fill="${g.fill || 'none'}" stroke="${g.stroke || '#d9d6cb'}" stroke-dasharray="${g.solid ? '0' : '6 6'}"/>`;
  s += `<text x="${g.x + 16}" y="${g.y + 22}" font-size="11.5" font-weight="700" letter-spacing="0.08em" fill="${g.color || C.faint}">{{ d.groups.${g.id} | upcase | xml_escape }}</text>`;
  return s;
}

function render(spec) {
  const { width, height } = spec;
  const nodes = {};
  for (const n of spec.nodes) nodes[n.id] = n;
  const marker = (id, color) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${color}"/></marker><marker id="${id}-start" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${color}"/></marker>`;
  const uid = spec.name.replace(/[^a-z0-9]/g, '');
  let body = '';
  for (const g of spec.groups || []) body += group(g);
  for (const e of spec.edges || []) body += edge(e, nodes);
  for (const n of spec.nodes) body += node(n);
  for (const t of spec.texts || []) {
    body += `<text x="${t.x}" y="${t.y}" font-size="${t.size || 12}" font-weight="${t.weight || 500}" fill="${t.color || C.muted}" text-anchor="${t.anchor || 'start'}">{{ d.texts.${t.id} | xml_escape }}</text>`;
  }
  let svg = `{%- comment -%}Generated by _scripts/diagrams/build.js from specs.js. Text comes from _data/diagrams.yml. Set d to site.data.diagrams[lang]['${spec.name}'] before including.{%- endcomment -%}` +
    `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${uid}-t ${uid}-d" font-family="Inter, Roboto, system-ui, sans-serif">` +
    `<title id="${uid}-t">{{ d.title | xml_escape }}</title><desc id="${uid}-d">{{ d.desc | xml_escape }}</desc>` +
    `<defs>${marker('arrow', '#9aa1aa')}${marker('arrow-money', C.orange)}${marker('arrow-green', C.green)}</defs>` + body + `</svg>`;
  svg = svg.replace(/id="arrow/g, `id="${uid}-arrow`).replace(/url\(#arrow/g, `url(#${uid}-arrow`);
  return svg;
}

const outRoot = path.join(__dirname, '..', '..', '_includes', 'diagrams');
fs.rmSync(path.join(outRoot, 'en'), { recursive: true, force: true });
fs.rmSync(path.join(outRoot, 'br'), { recursive: true, force: true });
fs.mkdirSync(outRoot, { recursive: true });
for (const spec of specs) fs.writeFileSync(path.join(outRoot, spec.name + '.svg'), render(spec) + '\n');
console.log(`Built ${specs.length} diagram templates.`);
