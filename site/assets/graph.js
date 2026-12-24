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
      focusHint: 'Đang bật "chỉ hiện quanh nút đang chọn": chọn một nút thì sơ đồ sẽ chỉ giữ nút đó và các nút nối với nó.',
      ids: 'Mã định danh', lessons: 'Bài đọc', rels: 'Quan hệ', source: 'Nguồn',
      note: 'Ghi chú', refs: 'Tài liệu', checked: 'Đã đối chiếu bản gốc', unchecked: 'Chưa đối chiếu bản gốc',
      takenFrom: 'Trích từ bài đọc', takenPaper: 'Trích thẳng từ bài báo · bài đọc', evidence: 'Bằng chứng từ', fromAbstract: 'chỉ đọc được phần tóm tắt', nodes: 'nút', edges: 'quan hệ', refsN: 'tài liệu',
      from: 'Từ', to: 'Đến', rel: 'Quan hệ', drag: 'Kéo để sắp xếp lại.', close: 'Đóng'
    },
    en: {
      nav: 'Graph', title: 'Knowledge graph', lead: 'The concepts of one phase and the relations between them. Click a node for its identifiers, its readings and the source of each relation.',
      kinds: 'Node types', search: 'Search nodes…', reset: 'Show everything again', view: 'View',
      viewMap: 'Map', viewTable: 'Relation table', focus: 'Show only around the selected node',
      none: 'No node matches.', pick: 'No node selected.',
      pickHint: 'Click a node on the map, or search by name.',
      focusHint: '"Show only around the selected node" is on: pick a node and the map keeps only that node and its neighbours.',
      ids: 'Identifiers', lessons: 'Readings', rels: 'Relations', source: 'Source',
      note: 'Note', refs: 'References', checked: 'Checked against the source', unchecked: 'Not checked against the source',
      takenFrom: 'Taken from the reading', takenPaper: 'Taken directly from the paper · reading', evidence: 'Evidence from', fromAbstract: 'abstract only', nodes: 'nodes', edges: 'relations', refsN: 'references',
      from: 'From', to: 'To', rel: 'Relation', drag: 'Drag to rearrange.', close: 'Close'
    }
  };
  function t(k) { return T[lang()][k] || T.en[k] || k; }

  var COLOR = {
    drug: '#0b7a83', gene: '#d42a5b', mutation: '#b4530a', mechanism: '#6b3fa0',
    concept: '#2f6f3e', method: '#1f5fa8', lineage: '#8a6d1f', phenotype: '#a3253f',
    hostgene: '#0f766e', cell: '#3b82c4', mediator: '#c2489a', bacterial: '#7a4b1e',
    structure: '#d97706', risk: '#5b6470', vaccine: '#16a34a', model: '#8b911a'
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
  // Bảng từ viết tắt dùng chung của trang, nếu có: gõ cách nào cũng ra cùng khái niệm.
  function expand(q) {
    var out = [q];
    var groups = window.TB_ALIASES;
    if (!groups || !groups.length) return out;
    for (var i = 0; i < groups.length; i++) {
      for (var j = 0; j < groups[i].length; j++) {
        if (norm(groups[i][j]) === q) {
          groups[i].forEach(function (x) { out.push(norm(x)); });
          return out;
        }
      }
    }
    return out;
  }

  function matches(n) {
    if (!state.q) return true;
    var q = norm(state.q);
    var hay = norm([n.id, n.short, L(n.label), n.label.en, n.label.vi].concat(n.aliases || []).join(' '));
    var qs = expand(q);
    for (var i = 0; i < qs.length; i++) if (qs[i] && hay.indexOf(qs[i]) >= 0) return true;
    return false;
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

  /* ---------- bố cục ----------
     Toạ độ của từng nút đã được scripts/build_graph.py tính sẵn và lưu trong
     graph-data.js, nên trang không chạy mô phỏng lực nữa. Ở đây chỉ việc trải
     các nút đang hiện ra vừa khung hình. */
  function place(nodes, w, h) {
    var pad = 46, x0 = 1, x1 = 0, y0 = 1, y1 = 0, pos = {};
    nodes.forEach(function (n) {
      var x = typeof n.x === 'number' ? n.x : Math.random();
      var y = typeof n.y === 'number' ? n.y : Math.random();
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    });
    var sx = (x1 - x0) || 1, sy = (y1 - y0) || 1;
    nodes.forEach(function (n) {
      var x = typeof n.x === 'number' ? n.x : 0.5;
      var y = typeof n.y === 'number' ? n.y : 0.5;
      pos[n.id] = {
        x: pad + (x - x0) / sx * (w - 2 * pad),
        y: pad * 0.6 + (y - y0) / sy * (h - 1.2 * pad)
      };
    });
    return pos;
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
    if (L(e.evidence)) h += '<p class="kg-evi">' + esc(t('evidence')) + ': <b>' + esc(L(e.evidence)) + '</b></p>';
    h += '<p class="kg-prov"><span class="kg-flag ' + (e.checked_against_source ? 'ok' : 'warn') + '">' +
      esc(e.checked_against_source ? t('checked') : t('unchecked')) + '</span> ' +
      esc(t(e.taken_from === 'bai-bao' ? 'takenPaper' : 'takenFrom')) + ' ' + (e.lessons || []).map(function (id) {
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
      el.innerHTML = '<p class="kg-empty"><b>' + esc(t('pick')) + '</b><br>' + esc(t('pickHint')) +
        (state.focus ? '<br>' + esc(t('focusHint')) : '') + '</p>';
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

  function paintSelection() {
    if (!sim) return;
    var id = state.sel;
    $$('#kg-svg .kg-node').forEach(function (el) {
      el.classList.toggle('on', el.dataset.id === id);
      el.classList.toggle('kg-quiet', !(el.dataset.id === id || el.dataset.loud === '1'));
    });
    sim.lines.forEach(function (ln) {
      ln.el.classList.toggle('on', ln.a === id || ln.b === id);
    });
  }

  function select(id) {
    state.sel = id;
    var g = graph();
    panel(g);
    // Khi đang bật "chỉ hiện quanh nút đang chọn" thì phải vẽ lại sơ đồ với
    // tập nút mới; các trường hợp còn lại chỉ tô màu, không dựng lại gì.
    if (state.focus) { render(); return; }
    paintSelection();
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
          esc(L(b.label)) + '</td><td>' + esc(L(e.note)) +
          (L(e.evidence) ? '<p class="kg-evi">' + esc(t('evidence')) + ': <b>' + esc(L(e.evidence)) + '</b></p>' : '') + '</td><td>' +
          (e.cites || []).map(function (k) { return refHtml(g, k); }).join('<br>') +
          '<br><span class="kg-flag ' + (e.checked_against_source ? 'ok' : 'warn') + '">' +
          esc(e.checked_against_source ? t('checked') : t('unchecked')) + '</span></td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  function render() {
    var g = graph();
    var main = $('#main');
    if (!main) return;
    // Dựng lại phần nội dung làm trang tụt lên đầu; ghi nhớ vị trí cuộn rồi trả lại.
    var keepScroll = window.pageYOffset || document.documentElement.scrollTop || 0;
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
    if (keepScroll) {
      window.scrollTo(0, keepScroll);
      requestAnimationFrame(function () { window.scrollTo(0, keepScroll); });
    }
  }

  function startMap(g, nodes, edges) {
    var svg = $('#kg-svg');
    var box = svg.parentNode.getBoundingClientRect();
    var w = Math.max(320, Math.round(box.width * (box.width > 820 ? 0.66 : 1)) - 8);
    var hgt = Math.max(440, Math.min(760, Math.round(window.innerHeight * 0.74)));
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + hgt);
    svg.style.height = hgt + 'px';
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    sim = null;
    if (!nodes.length) return;

    var pos = place(nodes, w, hgt);
    var deg = {};
    edges.forEach(function (e) { deg[e.source] = (deg[e.source] || 0) + 1; deg[e.target] = (deg[e.target] || 0) + 1; });

    var NS = 'http://www.w3.org/2000/svg';
    var frag = document.createDocumentFragment();
    var lines = [], byNode = {};
    edges.forEach(function (e) {
      var a = pos[e.source], b = pos[e.target];
      if (!a || !b) return;
      var ln = document.createElementNS(NS, 'line');
      ln.setAttribute('class', 'kg-link');
      ln.setAttribute('x1', a.x.toFixed(1)); ln.setAttribute('y1', a.y.toFixed(1));
      ln.setAttribute('x2', b.x.toFixed(1)); ln.setAttribute('y2', b.y.toFixed(1));
      frag.appendChild(ln);
      var rec = { el: ln, a: e.source, b: e.target };
      lines.push(rec);
      (byNode[e.source] = byNode[e.source] || []).push(rec);
      (byNode[e.target] = byNode[e.target] || []).push(rec);
    });

    var groups = {}, labels = {}, texts = {};
    nodes.forEach(function (n) {
      labels[n.id] = { name: L(n.label), kind: L(g.node_types[n.type]), short: n.short || '' };
      var p = pos[n.id];
      var r = 6 + Math.min(7, (deg[n.id] || 0));
      var gEl = document.createElementNS(NS, 'g');
      gEl.setAttribute('class', 'kg-node');
      gEl.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ')');
      gEl.setAttribute('tabindex', '0');
      gEl.setAttribute('role', 'button');
      gEl.setAttribute('aria-label', L(n.label));
      gEl.dataset.id = n.id;
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', r);
      c.setAttribute('fill', COLOR[n.type] || '#555');
      gEl.appendChild(c);
      var tx = document.createElementNS(NS, 'text');
      tx.setAttribute('x', 0);
      tx.setAttribute('y', r + 12);
      // Ghi tên đầy đủ, không ghi tên viết tắt, để tìm bằng mắt được ngay.
      var label = L(n.label);
      tx.textContent = label.length > 30 ? label.slice(0, 29) + '…' : label;
      gEl.appendChild(tx);
      frag.appendChild(gEl);
      groups[n.id] = gEl;
      texts[n.id] = tx;
    });
    var view = document.createElementNS(NS, 'g');
    view.setAttribute('class', 'kg-viewport');
    view.appendChild(frag);
    svg.appendChild(view);
    placeLabels(nodes, pos, deg, groups, texts, w, hgt);
    sim = { svg: svg, pos: pos, lines: lines, byNode: byNode, groups: groups, w: w, h: hgt,
            labels: labels, tip: makeTip(svg.parentNode), texts: texts, nodes: nodes, deg: deg,
            view: view, k: 1, tx: 0, ty: 0 };
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      var mine = sim;
      document.fonts.ready.then(function () {
        if (sim !== mine) return;
        placeLabels(mine.nodes, mine.pos, mine.deg, mine.groups, mine.texts, mine.w, mine.h);
        paintSelection();
      });
    }
    bindNodes(svg);
    if (state.sel && groups[state.sel]) paintSelection();
  }

  /* Đặt nhãn sao cho không chồng lên nhau. Bề rộng chữ được đo trực tiếp trên
     trang, vì mỗi máy một phông chữ, ước lượng theo số ký tự thì sai. Mỗi nút
     thử bốn chỗ: dưới, trên, phải, trái; hết chỗ thì ẩn nhãn, trỏ chuột vào vẫn
     xem được tên. */
  function placeLabels(nodes, pos, deg, groups, texts, w, h, offX, offY) {
    offX = offX || 0; offY = offY || 0;
    var boxes = [], size = {};
    // Đặt lại trước khi tính, vì hàm này được gọi lần nữa sau khi phông chữ của
    // trang tải xong (lúc đó bề rộng chữ mới đúng).
    nodes.forEach(function (n) {
      var tx = texts[n.id], gEl = groups[n.id];
      if (!tx || !gEl) return;
      var r = 6 + Math.min(7, (deg[n.id] || 0));
      tx.setAttribute('x', 0);
      tx.setAttribute('y', r + 12);
      // Phải đặt bằng style, vì quy tắc text-anchor trong graph.css thắng thuộc tính.
      tx.style.textAnchor = '';
      gEl.classList.remove('kg-quiet');
      // Đo kích thước chữ thật trên trang; ước lượng theo số ký tự thì sai, vì
      // mỗi máy một phông chữ.
      var bw = 0, up = 8, hh = 12;
      try {
        bw = tx.getComputedTextLength();
        var bb = tx.getBBox();
        up = (r + 12) - bb.y;
        hh = bb.height;
      } catch (e) { bw = (tx.textContent || '').length * 5.4; }
      size[n.id] = { w: bw || (tx.textContent || '').length * 5.4, up: up, h: hh };
      var p = pos[n.id];
      boxes.push({ x1: p.x - r - 1, x2: p.x + r + 1, y1: p.y - r - 1, y2: p.y + r + 1 });
    });
    function free(b) {
      for (var i = 0; i < boxes.length; i++) {
        var o = boxes[i];
        if (b.x1 < o.x2 && b.x2 > o.x1 && b.y1 < o.y2 && b.y2 > o.y1) return false;
      }
      return true;
    }
    nodes.slice().sort(function (a, b) { return (deg[b.id] || 0) - (deg[a.id] || 0); })
      .forEach(function (n) {
        var p = pos[n.id], r = 6 + Math.min(7, (deg[n.id] || 0)), m = size[n.id];
        if (!m) return;
        var halfW = m.w / 2 + 2;
        function box(dx, dy, anchor) {
          var x1 = anchor === 'middle' ? p.x + dx - halfW
                 : anchor === 'start' ? p.x + dx - 2 : p.x + dx - m.w - 2;
          var y1 = p.y + dy - m.up - 1;
          return { x1: x1, x2: x1 + (anchor === 'middle' ? halfW * 2 : m.w + 4),
                   y1: y1, y2: y1 + m.h + 2, dx: dx, dy: dy, anchor: anchor };
        }
        // Thử bốn chỗ đặt nhãn quanh nút: dưới, trên, phải, trái.
        var cand = [box(0, r + 11, 'middle'), box(0, -r - 4, 'middle'),
                    box(r + 4, 3.5, 'start'), box(-r - 4, 3.5, 'end')];
        var tx = texts[n.id], gEl = groups[n.id];
        for (var i = 0; i < cand.length; i++) {
          var c = cand[i];
          if (c.x1 < offX + 2 || c.x2 > offX + w - 2 || c.y1 < offY + 2 || c.y2 > offY + h - 2) continue;
          if (!free(c)) continue;
          boxes.push(c);
          tx.setAttribute('x', c.dx);
          tx.setAttribute('y', c.dy);
          tx.style.textAnchor = c.anchor;
          gEl.dataset.loud = '1';
          return;
        }
        gEl.classList.add('kg-quiet');
        gEl.dataset.loud = '0';
      });
  }

  function makeTip(stage) {
    var el = stage.querySelector('.kg-tip');
    if (!el) {
      el = document.createElement('div');
      el.className = 'kg-tip';
      el.hidden = true;
      stage.appendChild(el);
    }
    return el;
  }

  function showTip(id, ev) {
    if (!sim || !sim.tip) return;
    var info = sim.labels[id];
    if (!info) return;
    var box = sim.svg.getBoundingClientRect();
    var stage = sim.svg.parentNode.getBoundingClientRect();
    sim.tip.innerHTML = '<b>' + esc(info.name) + '</b>' +
      (info.short ? '<span>' + esc(info.short) + '</span>' : '') +
      '<i>' + esc(info.kind) + '</i>';
    sim.tip.hidden = false;
    var x = ev.clientX - stage.left + 14;
    var y = ev.clientY - stage.top + 14;
    var tw = sim.tip.offsetWidth, th = sim.tip.offsetHeight;
    if (x + tw > box.right - stage.left) x = ev.clientX - stage.left - tw - 14;
    if (y + th > box.bottom - stage.top) y = ev.clientY - stage.top - th - 14;
    sim.tip.style.left = Math.max(0, x) + 'px';
    sim.tip.style.top = Math.max(0, y) + 'px';
  }

  function hideTip() { if (sim && sim.tip) sim.tip.hidden = true; }

  // Đổi toạ độ con trỏ sang toạ độ của sơ đồ, có tính mức phóng to.
  function toGraph(ev) {
    var r = sim.svg.getBoundingClientRect();
    var x = (ev.clientX - r.left) / r.width * sim.w;
    var y = (ev.clientY - r.top) / r.height * sim.h;
    return [(x - sim.tx) / sim.k, (y - sim.ty) / sim.k];
  }

  function applyView() {
    sim.view.setAttribute('transform',
      'translate(' + sim.tx.toFixed(2) + ',' + sim.ty.toFixed(2) + ') scale(' + sim.k.toFixed(3) + ')');
    // Giữ cỡ chữ không đổi trên màn hình, rồi xếp lại nhãn: phóng to thì chỗ
    // rộng ra nên hiện được nhiều tên hơn.
    sim.view.style.fontSize = (9.5 / sim.k).toFixed(2) + 'px';
    clearTimeout(sim.relabel);
    sim.relabel = setTimeout(function () {
      if (!sim) return;
      placeLabels(sim.nodes, sim.pos, sim.deg, sim.groups, sim.texts,
                  sim.w / sim.k, sim.h / sim.k, -sim.tx / sim.k, -sim.ty / sim.k);
      paintSelection();
    }, 120);
  }

  function moveNode(id, x, y) {
    var p = sim.pos[id];
    p.x = x; p.y = y;
    sim.groups[id].setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')');
    (sim.byNode[id] || []).forEach(function (ln) {
      if (ln.a === id) { ln.el.setAttribute('x1', x.toFixed(1)); ln.el.setAttribute('y1', y.toFixed(1)); }
      if (ln.b === id) { ln.el.setAttribute('x2', x.toFixed(1)); ln.el.setAttribute('y2', y.toFixed(1)); }
    });
  }

  function bindNodes(svg) {
    var drag = null, frame = 0, pending = null;
    var down = null;
    svg.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      var el = ev.target.closest ? ev.target.closest('.kg-node') : null;
      if (el) { ev.preventDefault(); select(el.dataset.id); }
    });
    svg.addEventListener('pointermove', function (ev) {
      var el = ev.target.closest ? ev.target.closest('.kg-node') : null;
      if (el) showTip(el.dataset.id, ev); else hideTip();
    });
    svg.addEventListener('pointerleave', hideTip);
    svg.addEventListener('focusin', function (ev) {
      var el = ev.target.closest ? ev.target.closest('.kg-node') : null;
      if (!el || !sim) return;
      var p = sim.pos[el.dataset.id], box = sim.svg.getBoundingClientRect();
      showTip(el.dataset.id, { clientX: box.left + p.x / sim.w * box.width,
                               clientY: box.top + p.y / sim.h * box.height });
    });
    svg.addEventListener('focusout', hideTip);
    svg.addEventListener('pointerdown', function (ev) {
      var el = ev.target.closest ? ev.target.closest('.kg-node') : null;
      if (!el) return;
      drag = el.dataset.id;
      down = { id: el.dataset.id, x: ev.clientX, y: ev.clientY };
      svg.setPointerCapture(ev.pointerId);
    });
    svg.addEventListener('pointermove', function (ev) {
      if (!drag || !sim) return;
      pending = toGraph(ev);
      if (frame) return;
      frame = requestAnimationFrame(function () {
        frame = 0;
        if (drag && pending) moveNode(drag, pending[0], pending[1]);
      });
    });
    function stop(ev) {
      // Bấm chuột mà gần như không xê dịch thì tính là chọn nút. Không dùng sự
      // kiện click vì khi đã bắt con trỏ (setPointerCapture) thì click không
      // còn trỏ vào nút nữa.
      if (down && ev && ev.clientX !== undefined &&
          Math.abs(ev.clientX - down.x) < 5 && Math.abs(ev.clientY - down.y) < 5) {
        select(down.id);
      }
      down = null;
      drag = null; pending = null;
      if (frame) { cancelAnimationFrame(frame); frame = 0; }
      if (ev && ev.pointerId !== undefined && svg.hasPointerCapture && svg.hasPointerCapture(ev.pointerId)) {
        svg.releasePointerCapture(ev.pointerId);
      }
    }
    svg.addEventListener('pointerup', stop);
    svg.addEventListener('pointercancel', stop);

    // Lăn chuột để phóng to, giữ nguyên điểm dưới con trỏ.
    svg.addEventListener('wheel', function (ev) {
      if (!sim) return;
      ev.preventDefault();
      var r = svg.getBoundingClientRect();
      var cx = (ev.clientX - r.left) / r.width * sim.w;
      var cy = (ev.clientY - r.top) / r.height * sim.h;
      var k2 = Math.min(6, Math.max(0.5, sim.k * (ev.deltaY < 0 ? 1.15 : 1 / 1.15)));
      sim.tx = cx - (cx - sim.tx) * (k2 / sim.k);
      sim.ty = cy - (cy - sim.ty) * (k2 / sim.k);
      sim.k = k2;
      applyView();
    }, { passive: false });

    // Kéo trên nền để di chuyển cả sơ đồ.
    var pan = null;
    svg.addEventListener('pointerdown', function (ev) {
      if (ev.target.closest && ev.target.closest('.kg-node')) return;
      pan = { x: ev.clientX, y: ev.clientY, tx: sim ? sim.tx : 0, ty: sim ? sim.ty : 0 };
      svg.classList.add('kg-panning');
    });
    svg.addEventListener('pointermove', function (ev) {
      if (!pan || !sim) return;
      var r = svg.getBoundingClientRect();
      sim.tx = pan.tx + (ev.clientX - pan.x) / r.width * sim.w;
      sim.ty = pan.ty + (ev.clientY - pan.y) / r.height * sim.h;
      sim.view.setAttribute('transform',
        'translate(' + sim.tx.toFixed(2) + ',' + sim.ty.toFixed(2) + ') scale(' + sim.k.toFixed(3) + ')');
    });
    function endPan() {
      if (pan) { pan = null; svg.classList.remove('kg-panning'); if (sim) applyView(); }
    }
    svg.addEventListener('pointerup', endPan);
    svg.addEventListener('pointercancel', endPan);
    svg.addEventListener('pointerleave', endPan);
  }

  function wire(g) {
    var q = $('#kg-q');
    if (q) {
      var timer = 0;
      q.addEventListener('input', function () {
        state.q = q.value;
        clearTimeout(timer);
        timer = setTimeout(function () {
          var at = q.selectionStart;
          render();
          var q2 = $('#kg-q');
          if (q2) { q2.focus(); try { q2.setSelectionRange(at, at); } catch (e) {} }
        }, 220);
      });
    }
    var sel = $('#kg-graph');
    if (sel) sel.addEventListener('change', function () { 
      // Mỗi giai đoạn có loại nút riêng, nên đổi giai đoạn thì bỏ hết bộ lọc cũ.
      state.gid = sel.value; state.sel = null; state.hidden = {}; state.q = '';
      render();
    });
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
    // Địa chỉ dạng #/graph/phase-03 mở thẳng đồ thị của giai đoạn đó.
    var want = (location.hash || '').split('/')[2];
    if (want && want !== state.gid && G.some(function (x) { return x.id === want; })) {
      state.gid = want; state.sel = null; state.hidden = {}; state.q = '';
    }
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
