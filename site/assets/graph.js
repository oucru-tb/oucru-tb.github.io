/* Đồ thị kiến thức. Tệp này đứng riêng: nó tự thêm mục vào thanh điều hướng và
   tự vẽ vào #main khi địa chỉ là #/graph, nên không cần sửa app.js. */
(function () {
  'use strict';
  var G = window.TB_GRAPHS || [];
  if (!G.length) return;

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  function lang() {
    try { return JSON.parse(localStorage.getItem('tb-lang-v2')) || 'vi'; } catch (e) { return 'vi'; }
  }
  function L(o) { var l = lang(); return o ? (o[l] || o.en || o.vi || '') : ''; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var T = {
    vi: {
      nav: 'Đồ thị', title: 'Đồ thị kiến thức', lead: 'Các khái niệm của một giai đoạn và quan hệ giữa chúng. Bấm vào một nút để xem mã định danh, bài đọc liên quan và nguồn của từng quan hệ.',
      kinds: 'Loại nút', search: 'Tìm nút…', reset: 'Hiện lại tất cả', view: 'Cách xem',
      viewMap: 'Sơ đồ', viewTable: 'Bảng quan hệ', focus: 'Chỉ hiện quanh nút đang chọn',
      none: 'Không có nút nào khớp.', pick: 'Chưa chọn nút nào.',
      pickHint: 'Bấm vào một nút trên sơ đồ, hoặc tìm theo tên.',
      ids: 'Mã định danh', lessons: 'Bài đọc', rels: 'Quan hệ', source: 'Nguồn',
      note: 'Ghi chú', refs: 'Tài liệu', checked: 'Đã đối chiếu bản gốc', unchecked: 'Chưa đối chiếu bản gốc',
      takenFrom: 'Trích từ bài đọc', fromAbstract: 'chỉ đọc được phần tóm tắt', nodes: 'nút', edges: 'quan hệ', refsN: 'tài liệu',
      from: 'Từ', to: 'Đến', rel: 'Quan hệ', drag: 'Kéo để sắp xếp lại.', close: 'Đóng'
    },
    en: {
      nav: 'Graph', title: 'Knowledge graph', lead: 'The concepts of one phase and the relations between them. Click a node for its identifiers, its readings and the source of each relation.',
      kinds: 'Node types', search: 'Search nodes…', reset: 'Show everything again', view: 'View',
      viewMap: 'Map', viewTable: 'Relation table', focus: 'Show only around the selected node',
      none: 'No node matches.', pick: 'No node selected.',
      pickHint: 'Click a node on the map, or search by name.',
      ids: 'Identifiers', lessons: 'Readings', rels: 'Relations', source: 'Source',
      note: 'Note', refs: 'References', checked: 'Checked against the source', unchecked: 'Not checked against the source',
      takenFrom: 'Taken from the reading', fromAbstract: 'abstract only', nodes: 'nodes', edges: 'relations', refsN: 'references',
      from: 'From', to: 'To', rel: 'Relation', drag: 'Drag to rearrange.', close: 'Close'
    }
  };
  function t(k) { return T[lang()][k] || T.en[k] || k; }

  var COLOR = {
    drug: '#0b7a83', gene: '#d42a5b', mutation: '#b4530a', mechanism: '#6b3fa0',
    concept: '#2f6f3e', method: '#1f5fa8', lineage: '#8a6d1f', phenotype: '#a3253f',
    hostgene: '#0f766e'
  };

  var state = { gid: G[0].id, sel: null, hidden: {}, q: '', view: 'map', focus: false };
  var sim = null;

  function graph() {
    for (var i = 0; i < G.length; i++) if (G[i].id === state.gid) return G[i];
    return G[0];
  }
  function nodeById(g, id) {
    for (var i = 0; i < g.nodes.length; i++) if (g.nodes[i].id === id) return g.nodes[i];
    return null;
  }
  function norm(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  }
  function matches(n) {
    if (!state.q) return true;
    var q = norm(state.q);
    var hay = [n.id, n.short, L(n.label), n.label.en, n.label.vi].concat(n.aliases || []).join(' ');
    return norm(hay).indexOf(q) >= 0;
  }
  function visibleNodes(g) {
    var keep = g.nodes.filter(function (n) { return !state.hidden[n.type] && matches(n); });
    if (state.focus && state.sel) {
      var near = {};
      near[state.sel] = 1;
      g.edges.forEach(function (e) {
        if (e.source === state.sel) near[e.target] = 1;
        if (e.target === state.sel) near[e.source] = 1;
      });
      keep = keep.filter(function (n) { return near[n.id]; });
    }
    return keep;
  }

  /* ---------- bố cục: lò xo và lực đẩy, chạy nguội dần ---------- */
  function layout(nodes, edges, w, h) {
    var pos = {};
    nodes.forEach(function (n, i) {
      var a = (i / nodes.length) * Math.PI * 2;
      pos[n.id] = { x: w / 2 + Math.cos(a) * w * 0.33, y: h / 2 + Math.sin(a) * h * 0.33, vx: 0, vy: 0 };
    });
    var deg = {};
    edges.forEach(function (e) { deg[e.source] = (deg[e.source] || 0) + 1; deg[e.target] = (deg[e.target] || 0) + 1; });
    return { pos: pos, deg: deg, alpha: 1 };
  }
  function tick(st, nodes, edges, w, h) {
    var pos = st.pos, i, j, a, b, dx, dy, d, f;
    for (i = 0; i < nodes.length; i++) {
      a = pos[nodes[i].id];
      for (j = i + 1; j < nodes.length; j++) {
        b = pos[nodes[j].id];
        dx = b.x - a.x; dy = b.y - a.y;
        d = Math.sqrt(dx * dx + dy * dy) || 0.01;
        if (d > 360) continue;
        f = 3400 / (d * d);
        dx /= d; dy /= d;
        a.vx -= dx * f; a.vy -= dy * f;
        b.vx += dx * f; b.vy += dy * f;
      }
    }
    edges.forEach(function (e) {
      a = pos[e.source]; b = pos[e.target];
      if (!a || !b) return;
      dx = b.x - a.x; dy = b.y - a.y;
      d = Math.sqrt(dx * dx + dy * dy) || 0.01;
      f = (d - 110) * 0.016;
      dx /= d; dy /= d;
      a.vx += dx * f; a.vy += dy * f;
      b.vx -= dx * f; b.vy -= dy * f;
    });
    nodes.forEach(function (n) {
      var p = pos[n.id];
      p.vx += (w / 2 - p.x) * 0.0016;
      p.vy += (h / 2 - p.y) * 0.0016;
      if (n.id === st.dragging) { p.vx = 0; p.vy = 0; return; }
      p.x += p.vx * st.alpha; p.y += p.vy * st.alpha;
      p.vx *= 0.82; p.vy *= 0.82;
      p.x = Math.max(48, Math.min(w - 48, p.x));
      p.y = Math.max(26, Math.min(h - 28, p.y));
    });
    st.alpha *= 0.985;
  }

  /* ---------- vẽ ---------- */
  function draw(svg, st, nodes, edges) {
    var pos = st.pos, out = [];
    edges.forEach(function (e) {
      var a = pos[e.source], b = pos[e.target];
      if (!a || !b) return;
      var on = state.sel && (e.source === state.sel || e.target === state.sel);
      out.push('<line class="kg-link' + (on ? ' on' : '') + '" x1="' + a.x.toFixed(1) + '" y1="' + a.y.toFixed(1) +
        '" x2="' + b.x.toFixed(1) + '" y2="' + b.y.toFixed(1) + '"></line>');
    });
    nodes.forEach(function (n) {
      var p = pos[n.id];
      var r = 6 + Math.min(7, (st.deg[n.id] || 0));
      var on = state.sel === n.id;
      var label = n.short || L(n.label);
      if (label.length > 22) label = label.slice(0, 21) + '…';
      // Khi sơ đồ đông nút, chỉ ghi tên những nút nhiều quan hệ và nút đang chọn,
      // để nhãn không chồng lên nhau. Di chuột hoặc bấm vào nút vẫn xem được tên.
      var show = on || nodes.length <= 45 || (st.deg[n.id] || 0) >= 5;
      out.push('<g class="kg-node' + (on ? ' on' : '') + (show ? '' : ' kg-quiet') +
        '" data-id="' + esc(n.id) + '" transform="translate(' +
        p.x.toFixed(1) + ',' + p.y.toFixed(1) + ')" tabindex="0" role="button" aria-label="' + esc(L(n.label)) + '">' +
        '<circle r="' + r + '" fill="' + (COLOR[n.type] || '#555') + '"></circle>' +
        '<title>' + esc(L(n.label)) + '</title>' +
        '<text y="' + (r + 12) + '">' + esc(label) + '</text></g>');
    });
    svg.innerHTML = out.join('');
  }

  function idsHtml(n) {
    var ids = n.ids || {}, rows = [];
    if (ids.locus) rows.push(['Rv', ids.locus, 'https://mycobrowser.epfl.ch/genes/' + ids.locus]);
    if (ids.uniprot) rows.push(['UniProt', ids.uniprot, 'https://www.uniprot.org/uniprotkb/' + ids.uniprot]);
    if (ids.chembl) rows.push(['ChEMBL', ids.chembl, 'https://www.ebi.ac.uk/chembl/compound_report_card/' + ids.chembl + '/']);
    if (ids.atc) rows.push(['ATC', ids.atc, '']);
    if (ids.hgnc) rows.push(['HGNC', ids.hgnc, 'https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:' + ids.hgnc]);
    if (ids.ncbi_gene) rows.push(['NCBI Gene', ids.ncbi_gene, 'https://www.ncbi.nlm.nih.gov/gene/' + ids.ncbi_gene]);
    if (!rows.length) return '';
    return '<h4>' + esc(t('ids')) + '</h4><ul class="kg-ids">' + rows.map(function (r) {
      return '<li><span>' + esc(r[0]) + '</span> ' + (r[2] ? '<a href="' + esc(r[2]) + '" target="_blank" rel="noopener">' + esc(r[1]) + '</a>' : esc(r[1])) + '</li>';
    }).join('') + '</ul>';
  }

  function refHtml(g, key) {
    var r = g.refs[key];
    if (!r) return esc(key);
    var links = [];
    if (r.pmid) links.push('<a href="https://pubmed.ncbi.nlm.nih.gov/' + esc(r.pmid) + '/" target="_blank" rel="noopener">PMID ' + esc(r.pmid) + '</a>');
    if (r.doi) links.push('<a href="https://doi.org/' + esc(r.doi) + '" target="_blank" rel="noopener">DOI</a>');
    var au = String(r.authors || '').replace(/\.+$/, '');
    return esc(au) + '. ' + esc(r.title) + '. <i>' + esc(r.journal) + '</i> ' + esc(r.year) +
      (links.length ? '. ' + links.join(' · ') : '');
  }

  function edgeHtml(g, e, fromId) {
    var other = nodeById(g, e.source === fromId ? e.target : e.source);
    var rel = L(g.rel_types[e.rel]);
    var dir = e.source === fromId ? '→' : '←';
    var h = '<li class="kg-rel"><p class="kg-rel-head"><span class="kg-dir">' + dir + '</span> ' +
      esc(rel) + ' <button type="button" class="kg-jump" data-id="' + esc(other.id) + '">' + esc(L(other.label)) + '</button></p>';
    var note = L(e.note);
    if (note) h += '<p class="kg-note">' + esc(note) + '</p>';
    h += '<p class="kg-prov"><span class="kg-flag ' + (e.checked_against_source ? 'ok' : 'warn') + '">' +
      esc(e.checked_against_source ? t('checked') : t('unchecked')) + '</span> ' +
      esc(t('takenFrom')) + ' ' + (e.lessons || []).map(function (id) {
        return '<a href="#/lesson/' + esc(id) + '">' + esc(id) + '</a>';
      }).join(', ') + '</p>';
    if ((e.cites || []).length) {
      h += '<ul class="kg-refs">' + e.cites.map(function (k) {
        return '<li>' + refHtml(g, k) + '</li>';
      }).join('') + '</ul>';
    }
    var c = e.check || {};
    if (c.quote) {
      h += '<blockquote class="kg-quote">' + esc(c.quote) +
        '<cite>' + esc(c.ref || '') + (c.kind === 'abstract' ? esc(' · ' + t('fromAbstract')) : '') + '</cite></blockquote>';
    } else if (c.review_note) {
      h += '<p class="kg-review">' + esc(c.review_note) + '</p>';
    }
    return h + '</li>';
  }

  function panel(g) {
    var el = $('#kg-panel');
    if (!el) return;
    if (!state.sel) {
      el.innerHTML = '<p class="kg-empty"><b>' + esc(t('pick')) + '</b><br>' + esc(t('pickHint')) + '</p>';
      return;
    }
    var n = nodeById(g, state.sel);
    if (!n) { el.innerHTML = ''; return; }
    var rels = g.edges.filter(function (e) { return e.source === n.id || e.target === n.id; });
    var h = '<div class="kg-head"><p class="kg-kind" style="color:' + (COLOR[n.type] || '#555') + '">' +
      esc(L(g.node_types[n.type])) + '</p><h3>' + esc(L(n.label)) + '</h3></div>';
    if (L(n.note)) h += '<p class="kg-note">' + esc(L(n.note)) + '</p>';
    h += idsHtml(n);
    if ((n.lessons || []).length) {
      h += '<h4>' + esc(t('lessons')) + '</h4><p class="kg-lessons">' + n.lessons.map(function (id) {
        return '<a href="#/lesson/' + esc(id) + '">' + esc(id) + '</a>';
      }).join(' ') + '</p>';
    }
    h += '<h4>' + esc(t('rels')) + ' (' + rels.length + ')</h4><ul class="kg-rels">' +
      rels.map(function (e) { return edgeHtml(g, e, n.id); }).join('') + '</ul>';
    el.innerHTML = h;
    $$('.kg-jump', el).forEach(function (b) {
      b.addEventListener('click', function () { select(b.dataset.id); });
    });
  }

  function select(id) {
    state.sel = id;
    var g = graph();
    panel(g);
    if (state.focus) { render(); return; }
    $$('#kg-svg .kg-node').forEach(function (el) {
      el.classList.toggle('on', el.dataset.id === id);
    });
    $$('#kg-svg .kg-link').forEach(function (el) { el.classList.remove('on'); });
    if (sim) draw($('#kg-svg'), sim, sim.nodes, sim.edges);
  }

  function tableHtml(g) {
    var vis = {};
    visibleNodes(g).forEach(function (n) { vis[n.id] = 1; });
    var rows = g.edges.filter(function (e) { return vis[e.source] && vis[e.target]; });
    return '<div class="kg-table-wrap"><table class="kg-table"><thead><tr><th>' + esc(t('from')) + '</th><th>' +
      esc(t('rel')) + '</th><th>' + esc(t('to')) + '</th><th>' + esc(t('note')) + '</th><th>' +
      esc(t('source')) + '</th></tr></thead><tbody>' + rows.map(function (e) {
        var a = nodeById(g, e.source), b = nodeById(g, e.target);
        return '<tr><td>' + esc(L(a.label)) + '</td><td>' + esc(L(g.rel_types[e.rel])) + '</td><td>' +
          esc(L(b.label)) + '</td><td>' + esc(L(e.note)) + '</td><td>' +
          (e.cites || []).map(function (k) { return refHtml(g, k); }).join('<br>') +
          '<br><span class="kg-flag ' + (e.checked_against_source ? 'ok' : 'warn') + '">' +
          esc(e.checked_against_source ? t('checked') : t('unchecked')) + '</span></td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  function render() {
    var g = graph();
    var main = $('#main');
    if (!main) return;
    var nodes = visibleNodes(g);
    var vis = {};
    nodes.forEach(function (n) { vis[n.id] = 1; });
    var edges = g.edges.filter(function (e) { return vis[e.source] && vis[e.target]; });

    var h = '<div class="page-head"><div class="crumbs"><a href="#/">TB</a> / ' + esc(t('title')) +
      '</div><h1>' + esc(t('title')) + '</h1><p>' + esc(t('lead')) + '</p></div>';
    h += '<div class="kg-bar">';
    if (G.length > 1) {
      h += '<select id="kg-graph">' + G.map(function (x) {
        return '<option value="' + esc(x.id) + '"' + (x.id === state.gid ? ' selected' : '') + '>' +
          esc(x.phase + ' · ' + L(x.title)) + '</option>';
      }).join('') + '</select>';
    } else {
      h += '<p class="kg-which">' + esc(g.phase + ' · ' + L(g.title)) + '</p>';
    }
    h += '<input id="kg-q" type="search" value="' + esc(state.q) + '" placeholder="' + esc(t('search')) + '">';
    h += '<span class="kg-views"><button type="button" class="kg-view' + (state.view === 'map' ? ' on' : '') +
      '" data-view="map">' + esc(t('viewMap')) + '</button><button type="button" class="kg-view' +
      (state.view === 'table' ? ' on' : '') + '" data-view="table">' + esc(t('viewTable')) + '</button></span>';
    h += '<label class="kg-check"><input type="checkbox" id="kg-focus"' + (state.focus ? ' checked' : '') + '> ' +
      esc(t('focus')) + '</label>';
    h += '<button type="button" id="kg-reset" class="kg-reset">' + esc(t('reset')) + '</button>';
    h += '</div>';
    h += '<div class="kg-kinds">' + Object.keys(g.node_types).map(function (k) {
      return '<label class="kg-kind-chip' + (state.hidden[k] ? ' off' : '') + '" data-kind="' + esc(k) + '">' +
        '<i style="background:' + (COLOR[k] || '#555') + '"></i>' + esc(L(g.node_types[k])) + '</label>';
    }).join('') + '</div>';
    h += '<p class="kg-count">' + nodes.length + ' ' + esc(t('nodes')) + ' · ' + edges.length + ' ' +
      esc(t('edges')) + ' · ' + Object.keys(g.refs).length + ' ' + esc(t('refsN')) + '</p>';
    h += '<p class="kg-intro">' + esc(L(g.intro)) + ' ' + esc(L(g.identifiers)) + '</p>';

    if (state.view === 'table') {
      h += tableHtml(g);
      main.innerHTML = h;
    } else {
      h += '<div class="kg-stage"><svg id="kg-svg" role="img" aria-label="' + esc(t('title')) + '"></svg>' +
        '<aside id="kg-panel" class="kg-panel"></aside></div>';
      main.innerHTML = h;
      startMap(g, nodes, edges);
      panel(g);
    }
    wire(g);
    document.title = t('title') + ' | ' + (lang() === 'vi' ? 'Bệnh lao từ cơ bản' : 'Tuberculosis from Scratch');
  }

  function startMap(g, nodes, edges) {
    var svg = $('#kg-svg');
    var box = svg.parentNode.getBoundingClientRect();
    var w = Math.max(320, Math.round(box.width * (box.width > 820 ? 0.62 : 1)) - 8);
    var hgt = Math.max(420, Math.min(680, Math.round(window.innerHeight * 0.68)));
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + hgt);
    svg.style.height = hgt + 'px';
    if (!nodes.length) { svg.innerHTML = ''; return; }
    var st = layout(nodes, edges, w, hgt);
    st.nodes = nodes; st.edges = edges; st.w = w; st.h = hgt;
    sim = st;
    var steps = 0;
    (function loop() {
      if (sim !== st || !document.body.contains(svg)) return;
      for (var k = 0; k < 2; k++) tick(st, nodes, edges, w, hgt);
      draw(svg, st, nodes, edges);
      steps++;
      if (st.alpha > 0.02 && steps < 700) requestAnimationFrame(loop);
      else bindNodes(svg, st);
    })();
    bindNodes(svg, st);
  }

  function bindNodes(svg, st) {
    svg.onclick = function (ev) {
      var g = ev.target.closest ? ev.target.closest('.kg-node') : null;
      if (g) select(g.dataset.id);
    };
    svg.onkeydown = function (ev) {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      var g = ev.target.closest ? ev.target.closest('.kg-node') : null;
      if (g) { ev.preventDefault(); select(g.dataset.id); }
    };
    var drag = null;
    svg.onpointerdown = function (ev) {
      var g = ev.target.closest ? ev.target.closest('.kg-node') : null;
      if (!g) return;
      drag = g.dataset.id;
      st.dragging = drag;
      svg.setPointerCapture(ev.pointerId);
    };
    svg.onpointermove = function (ev) {
      if (!drag) return;
      var r = svg.getBoundingClientRect();
      var p = st.pos[drag];
      p.x = (ev.clientX - r.left) / r.width * st.w;
      p.y = (ev.clientY - r.top) / r.height * st.h;
      st.alpha = Math.max(st.alpha, 0.35);
      draw(svg, st, st.nodes, st.edges);
    };
    svg.onpointerup = svg.onpointercancel = function () {
      drag = null; st.dragging = null;
      if (st.alpha > 0.02) {
        (function loop() {
          if (sim !== st) return;
          tick(st, st.nodes, st.edges, st.w, st.h);
          draw(svg, st, st.nodes, st.edges);
          if (st.alpha > 0.02) requestAnimationFrame(loop);
        })();
      }
    };
  }

  function wire(g) {
    var q = $('#kg-q');
    if (q) {
      q.addEventListener('input', function () {
        state.q = q.value;
        var at = q.selectionStart;
        render();
        var q2 = $('#kg-q');
        if (q2) { q2.focus(); try { q2.setSelectionRange(at, at); } catch (e) {} }
      });
    }
    var sel = $('#kg-graph');
    if (sel) sel.addEventListener('change', function () { state.gid = sel.value; state.sel = null; render(); });
    $$('.kg-kind-chip').forEach(function (el) {
      el.addEventListener('click', function () {
        var k = el.dataset.kind;
        state.hidden[k] = !state.hidden[k];
        render();
      });
    });
    $$('.kg-view').forEach(function (b) {
      b.addEventListener('click', function () { state.view = b.dataset.view; render(); });
    });
    var f = $('#kg-focus');
    if (f) f.addEventListener('change', function () { state.focus = f.checked; render(); });
    var r = $('#kg-reset');
    if (r) r.addEventListener('click', function () {
      state.hidden = {}; state.q = ''; state.focus = false; state.sel = null; render();
    });
  }

  /* ---------- gắn vào thanh điều hướng và địa chỉ ---------- */
  function addNav() {
    var nav = $('#nav');
    if (!nav || $('#nav a.kg-nav')) return;
    var a = document.createElement('a');
    a.className = 'kg-nav';
    a.href = '#/graph';
    a.textContent = t('nav');
    if ((location.hash || '').indexOf('#/graph') === 0) a.className += ' active';
    nav.appendChild(a);
  }

  function route() {
    addNav();
    if ((location.hash || '').indexOf('#/graph') !== 0) { sim = null; return; }
    render();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', function () { setTimeout(route, 0); });
  $$('.lang-switch button').forEach(function (b) {
    b.addEventListener('click', function () { setTimeout(route, 0); });
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(route, 0); });
  else setTimeout(route, 0);
})();
