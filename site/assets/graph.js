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
      takenFrom: 'Trích từ bài đọc', fromAbstract: 'chỉ đọc được phần tóm tắt', nodes: 'nút', edges: 'quan hệ', refsN: 'tài liệu',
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

    // Chọn những nhãn hiện được mà không chồng lên nhau: ưu tiên nút nhiều quan
    // hệ. Nút không hiện nhãn vẫn xem được tên ngay khi trỏ chuột vào.
    var loudSet = {}, boxes = [];
    // Các vòng tròn cũng là vật cản, để nhãn không đè lên nút khác.
    nodes.forEach(function (n) {
      var p = pos[n.id], r = 6 + Math.min(7, (deg[n.id] || 0));
      boxes.push({ x1: p.x - r, x2: p.x + r, y1: p.y - r, y2: p.y + r });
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
        var p = pos[n.id];
        var txt = L(n.label);
        if (txt.length > 30) txt = txt.slice(0, 29) + '…';
        var wide = txt.length * 2.7 + 4, r = 6 + Math.min(7, (deg[n.id] || 0));
        // Thử bốn chỗ đặt nhãn quanh nút: dưới, trên, phải, trái.
        var cand = [
          { anchor: 'middle', dx: 0, dy: r + 12, x1: p.x - wide, x2: p.x + wide, y1: p.y + r + 3, y2: p.y + r + 16 },
          { anchor: 'middle', dx: 0, dy: -r - 6, x1: p.x - wide, x2: p.x + wide, y1: p.y - r - 16, y2: p.y - r - 3 },
          { anchor: 'start', dx: r + 5, dy: 4, x1: p.x + r + 4, x2: p.x + r + 5 + wide * 2, y1: p.y - 7, y2: p.y + 7 },
          { anchor: 'end', dx: -r - 5, dy: 4, x1: p.x - r - 5 - wide * 2, x2: p.x - r - 4, y1: p.y - 7, y2: p.y + 7 }
        ];
        for (var i = 0; i < cand.length; i++) {
          var c = cand[i];
          if (c.x1 < 2 || c.x2 > w - 2 || c.y1 < 2 || c.y2 > hgt - 2) continue;
          if (!free(c)) continue;
          boxes.push(c);
          loudSet[n.id] = c;
          return;
        }
      });

    var groups = {}, labels = {};
    nodes.forEach(function (n) {
      labels[n.id] = { name: L(n.label), kind: L(g.node_types[n.type]), short: n.short || '' };
      var p = pos[n.id];
      var r = 6 + Math.min(7, (deg[n.id] || 0));
      var spot = loudSet[n.id], loud = !!spot;
      var gEl = document.createElementNS(NS, 'g');
      gEl.setAttribute('class', 'kg-node' + (loud ? '' : ' kg-quiet'));
      gEl.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ')');
      gEl.setAttribute('tabindex', '0');
      gEl.setAttribute('role', 'button');
      gEl.setAttribute('aria-label', L(n.label));
      gEl.dataset.id = n.id;
      gEl.dataset.loud = loud ? '1' : '0';
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', r);
      c.setAttribute('fill', COLOR[n.type] || '#555');
      gEl.appendChild(c);
      var tx = document.createElementNS(NS, 'text');
      tx.setAttribute('x', spot ? spot.dx : 0);
      tx.setAttribute('y', spot ? spot.dy : r + 12);
      if (spot && spot.anchor !== 'middle') tx.setAttribute('text-anchor', spot.anchor);
      // Ghi tên đầy đủ, không ghi tên viết tắt, để tìm bằng mắt được ngay.
      var label = L(n.label);
      tx.textContent = label.length > 30 ? label.slice(0, 29) + '…' : label;
      gEl.appendChild(tx);
      frag.appendChild(gEl);
      groups[n.id] = gEl;
    });
    svg.appendChild(frag);
    sim = { svg: svg, pos: pos, lines: lines, byNode: byNode, groups: groups, w: w, h: hgt,
            labels: labels, tip: makeTip(svg.parentNode) };
    bindNodes(svg);
    if (state.sel && groups[state.sel]) paintSelection();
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
    svg.addEventListener('click', function (ev) {
      var el = ev.target.closest ? ev.target.closest('.kg-node') : null;
      if (el) select(el.dataset.id);
    });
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
      svg.setPointerCapture(ev.pointerId);
    });
    svg.addEventListener('pointermove', function (ev) {
      if (!drag || !sim) return;
      var r = svg.getBoundingClientRect();
      pending = [(ev.clientX - r.left) / r.width * sim.w, (ev.clientY - r.top) / r.height * sim.h];
      if (frame) return;
      frame = requestAnimationFrame(function () {
        frame = 0;
        if (drag && pending) moveNode(drag, pending[0], pending[1]);
      });
    });
    function stop(ev) {
      drag = null; pending = null;
      if (frame) { cancelAnimationFrame(frame); frame = 0; }
      if (ev && ev.pointerId !== undefined && svg.hasPointerCapture && svg.hasPointerCapture(ev.pointerId)) {
        svg.releasePointerCapture(ev.pointerId);
      }
    }
    svg.addEventListener('pointerup', stop);
    svg.addEventListener('pointercancel', stop);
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
