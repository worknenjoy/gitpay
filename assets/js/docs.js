/* Gitpay Docs — search, table of contents, mobile navigation, copy buttons, blog filters. No dependencies. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var lang = (document.documentElement.lang || 'en').indexOf('pt') === 0 ? 'br' : 'en';

  function slugify(text) {
    return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-').replace(/-+/g, '-');
  }

  /* Headings: ids, anchors, table of contents */
  var article = $('[data-article] .prose') || $('.post-shell .prose');
  var tocBoxes = $$('[data-toc]');
  if (article) {
    var seen = {};
    var heads = $$('h2, h3', article).filter(function (h) { return !h.closest('.callout, .card-grid, .no-toc'); });
    heads.forEach(function (h) {
      if (!h.id) {
        var base = slugify(h.textContent) || 'section';
        var id = base, n = 1;
        while (seen[id] || document.getElementById(id)) { id = base + '-' + (++n); }
        h.id = id;
      }
      seen[h.id] = true;
      var a = document.createElement('a');
      a.className = 'heading-anchor'; a.href = '#' + h.id; a.setAttribute('aria-label', 'Link'); a.textContent = '#';
      h.appendChild(a);
    });
    tocBoxes.forEach(function (box) {
      if (heads.length < 2) { box.parentNode.style.visibility = 'hidden'; return; }
      var title = document.createElement('p'); title.className = 'toc-title'; title.textContent = box.getAttribute('data-title');
      var ul = document.createElement('ul'); ul.className = 'toc-list';
      heads.forEach(function (h) {
        var li = document.createElement('li'); li.className = 'toc-' + h.tagName.toLowerCase();
        var a = document.createElement('a'); a.href = '#' + h.id;
        a.textContent = h.firstChild && h.firstChild.nodeType === 3 ? h.childNodes[0].textContent : h.textContent.replace(/#$/, '');
        li.appendChild(a); ul.appendChild(li);
      });
      box.appendChild(title); box.appendChild(ul);
    });
    if ('IntersectionObserver' in window && tocBoxes.length) {
      var links = $$('.toc-list a');
      var current = null;
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { current = e.target.id; } });
        links.forEach(function (l) { l.classList.toggle('is-active', l.getAttribute('href') === '#' + current); });
      }, { rootMargin: '-80px 0px -70% 0px' });
      heads.forEach(function (h) { obs.observe(h); });
    }
  }

  /* Wrap tables so wide ones scroll on small screens */
  $$('.prose table').forEach(function (table) {
    if (table.parentNode.classList.contains('table-wrap')) return;
    var wrap = document.createElement('div'); wrap.className = 'table-wrap';
    table.parentNode.insertBefore(wrap, table); wrap.appendChild(table);
  });

  /* Copy buttons on code blocks */
  $$('.prose pre').forEach(function (pre) {
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'copy-button';
    var label = lang === 'br' ? 'Copiar' : 'Copy', done = lang === 'br' ? 'Copiado' : 'Copied';
    btn.textContent = label;
    btn.addEventListener('click', function () {
      var code = pre.querySelector('code') || pre;
      var text = code.innerText;
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(function () {
        btn.textContent = done; setTimeout(function () { btn.textContent = label; }, 1600);
      }).catch(function () {});
    });
    pre.appendChild(btn);
  });

  /* Mobile navigation */
  var toggle = $('[data-nav-toggle]');
  if (toggle) {
    if (!$('[data-sidebar]')) { toggle.addEventListener('click', function () { window.location.href = (lang === 'br' ? '/docs/br/' : '/docs/en/') + 'getting-started/'; }); }
    else {
      var setNav = function (open) { document.body.classList.toggle('nav-open', open); toggle.setAttribute('aria-expanded', open ? 'true' : 'false'); };
      toggle.addEventListener('click', function () { setNav(!document.body.classList.contains('nav-open')); });
      $$('[data-nav-close]').forEach(function (el) { el.addEventListener('click', function () { setNav(false); }); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false); });
      var active = $('.docs-sidebar .is-active[aria-current]');
      if (active && active.scrollIntoView) { active.scrollIntoView({ block: 'center' }); window.scrollTo(0, 0); }
    }
  }

  /* Search */
  var dialog = $('[data-search-dialog]');
  if (dialog) {
    var input = $('[data-search-input]', dialog);
    var list = $('[data-search-results]', dialog);
    var index = null, selected = -1;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var norm = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
    var load = function () {
      if (index) return Promise.resolve(index);
      return fetch(list.getAttribute('data-index')).then(function (r) { return r.json(); }).then(function (d) {
        index = d.filter(function (x) { return !x.lang || x.lang === lang; }).map(function (x) {
          x._t = norm(x.title); x._b = norm((x.section || '') + ' ' + (x.tags || '') + ' ' + (x.excerpt || '')); return x;
        });
        return index;
      });
    };
    var render = function (q) {
      selected = -1;
      if (!q) { list.innerHTML = '<li class="result-empty">' + esc(list.getAttribute('data-hint')) + '</li>'; return; }
      var terms = norm(q).split(/\s+/).filter(Boolean);
      var res = index.map(function (x) {
        var score = 0;
        for (var i = 0; i < terms.length; i++) {
          var t = terms[i], inT = x._t.indexOf(t), inB = x._b.indexOf(t);
          if (inT < 0 && inB < 0) return null;
          score += (inT === 0 ? 12 : inT > 0 ? 8 : 0) + (inB >= 0 ? 2 : 0);
        }
        if (x.type === 'doc') score += 3;
        return { x: x, s: score };
      }).filter(Boolean).sort(function (a, b) { return b.s - a.s; }).slice(0, 12);
      if (!res.length) { list.innerHTML = '<li class="result-empty">' + esc(list.getAttribute('data-empty')) + '</li>'; return; }
      list.innerHTML = res.map(function (r) {
        return '<li><a href="' + esc(r.x.url) + '"><span class="result-title">' + esc(r.x.title) + '</span><span class="result-meta">' + esc(r.x.section || '') + '</span></a></li>';
      }).join('');
    };
    var open = function () {
      dialog.hidden = false; document.body.style.overflow = 'hidden';
      input.value = ''; input.focus();
      load().then(function () { render(''); });
    };
    var close = function () { dialog.hidden = true; document.body.style.overflow = ''; };
    $$('[data-search-open]').forEach(function (b) { b.addEventListener('click', open); });
    $$('[data-search-close]', dialog).forEach(function (b) { b.addEventListener('click', close); });
    input.addEventListener('input', function () { load().then(function () { render(input.value.trim()); }); });
    input.addEventListener('keydown', function (e) {
      var items = $$('a', list);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); if (!items.length) return;
        selected = (selected + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items.forEach(function (a, i) { a.classList.toggle('is-selected', i === selected); });
        items[selected].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        var target = items[selected] || items[0]; if (target) window.location.href = target.href;
      }
    });
    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      if (e.key === 'Escape' && !dialog.hidden) close();
      else if ((e.key === '/' || (e.key === 'k' && (e.metaKey || e.ctrlKey))) && dialog.hidden && tag !== 'input' && tag !== 'textarea') { e.preventDefault(); open(); }
    });
  }

  /* Blog filters */
  var chips = $$('[data-filter]');
  if (chips.length) {
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = chip.getAttribute('data-filter');
        chips.forEach(function (c) { c.classList.toggle('is-active', c === chip); c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
        $$('[data-topics]').forEach(function (card) {
          card.hidden = f !== '*' && (' ' + card.getAttribute('data-topics') + ' ').indexOf(' ' + f + ' ') < 0;
        });
      });
    });
  }
})();
