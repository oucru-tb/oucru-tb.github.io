/* Đồ thị kiến thức: một bản đồ chấm chung cho mọi giai đoạn và một bảng quan hệ
   có phân trang. Tệp này đứng riêng: nó tự thêm mục vào thanh điều hướng, tự vẽ
   vào #main khi địa chỉ là #/graph, và chỉ tải graph-data.js khi mở trang đó. */
(function () {
  'use strict';
  var HERE = (document.currentScript && document.currentScript.src) || 'assets/graph.js';
  var ROWS = 15, PANEL_ROWS = 8;

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  function lang() {
    try { return JSON.parse(localStorage.getItem('tb-lang-v2')) || 'vi'; } catch (e) { return 'vi'; }
  }
  function L(o) { return o ? (o[lang()] || o.en || o.vi || '') : ''; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  }
  function num(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, lang() === 'vi' ? '.' : ','); }

  var T = {
    vi: {
      nav: 'Đồ thị', title: 'Bản đồ kiến thức về bệnh lao',
      lead: 'Mỗi chấm là một khái niệm, các chấm cùng chủ đề nằm cạnh nhau. Trỏ vào một chấm để xem thông tin và các quan hệ; bấm để xem đầy đủ kèm câu trích từ bài báo.',
      search: 'Tìm khái niệm, tên viết tắt…', allPhases: 'Tất cả giai đoạn', phase: 'Giai đoạn', reset: 'Đặt lại',
      nodes: 'khái niệm', edges: 'quan hệ', fit: 'Vừa khung', zoomIn: 'Phóng to', zoomOut: 'Thu nhỏ', close: 'Đóng',
      more: 'và {n} quan hệ khác. Bấm vào chấm để xem hết.', click: 'Bấm vào chấm để xem câu trích.',
      ids: 'Mã định danh', lessons: 'Bài đọc', rels: 'Quan hệ', table: 'Bảng quan hệ', from: 'Từ', rel: 'Quan hệ', to: 'Đến', note: 'Nội dung và nguồn',
      prev: '← Trước', next: 'Sau →', page: 'Trang', of: 'trên', only: 'Đang xem riêng', none: 'Không có quan hệ nào khớp.', noNode: 'Không có khái niệm nào khớp.',
      quote: 'Câu trích và tài liệu', evidence: 'Bằng chứng từ', unchecked: 'Chưa đối chiếu bản gốc', abstract: 'trích từ phần tóm tắt',
      second: 'Quan hệ này mới được trích một lần, chưa được đọc lại lần hai.', review: 'Các quan hệ do máy trích từ bài báo và bài đọc, chưa có người chuyên môn duyệt.',
      conflict: 'Các nghiên cứu cho kết quả khác nhau, cần đọc cùng bối cảnh.', missing: 'Chưa có trong đồ thị: bài', loading: 'Đang tải đồ thị…',
      fail: 'Không tải được dữ liệu đồ thị (assets/graph-data.js).', mapLabel: 'Bản đồ các khái niệm. Dùng phím mũi tên để chuyển giữa các chấm, phím Enter để chọn.', other: 'Nguồn khác',
      whoCat: 'Tra trong danh mục đột biến của WHO →'
    },
    en: {
      nav: 'Graph', title: 'Tuberculosis knowledge map',
      lead: 'Each dot is a concept, and dots on the same topic sit together. Hover over a dot for its details and relations; click it for the full list with quotations from the papers.',
      search: 'Search concepts, abbreviations…', allPhases: 'All phases', phase: 'Phase', reset: 'Reset',
      nodes: 'concepts', edges: 'relations', fit: 'Fit', zoomIn: 'Zoom in', zoomOut: 'Zoom out', close: 'Close',
      more: 'and {n} more relations. Click the dot to see them all.', click: 'Click the dot to see the quotations.',
      ids: 'Identifiers', lessons: 'Readings', rels: 'Relations', table: 'Relation table', from: 'From', rel: 'Relation', to: 'To', note: 'Statement and source',
      prev: '← Previous', next: 'Next →', page: 'Page', of: 'of', only: 'Showing only', none: 'No relation matches.', noNode: 'No concept matches.',
      quote: 'Quotation and references', evidence: 'Evidence from', unchecked: 'Not checked against the source', abstract: 'quoted from the abstract',
      second: 'Extracted once; not yet given a second read.', review: 'Relations were extracted from the papers and readings by machine and have not been reviewed by a specialist.',
      conflict: 'Studies disagree here; read these in context.', missing: 'Not in the graph yet: readings', loading: 'Loading the graph…',
      fail: 'Could not load the graph data (assets/graph-data.js).', mapLabel: 'Map of concepts. Use the arrow keys to move between dots and Enter to select.', other: 'Another source',
      whoCat: 'Look this up in the WHO mutation catalogue →'
    }
  };
  function t(k) { return T[lang()][k] || T.en[k] || k; }

  var G = null, byId = {}, edgesOf = {}, loading = false;
  var state = { q: '', phase: '', off: {}, sel: null, page: 1, ppage: 1 };
  var on = {}, rows = [];          // chấm đang khớp bộ lọc; quan hệ đang khớp bộ lọc
  var map = null;                  // trạng thái của bản đồ đang vẽ

  /* ---------- dữ liệu ---------- */
  function prepare() {
    G = window.TB_GRAPH;
    G.nodes.forEach(function (n) {
      byId[n.id] = n;
      edgesOf[n.id] = [];
      n.hay = ' ' + norm([n.id.split(':')[1], n.short, n.label.en, n.label.vi].concat(n.aliases || [])
        .concat(Object.keys(n.ids || {}).map(function (k) { return n.ids[k]; })).join(' | ')) + ' ';
    });
    G.edges.forEach(function (e) {
      edgesOf[e.source].push(e);
      edgesOf[e.target].push(e);
      e.ph = {};
      e.lessons.forEach(function (l) { e.ph[l.slice(0, 2)] = 1; });
    });
  }
  // Bảng từ viết tắt dùng chung của trang, nếu có: gõ cách nào cũng ra cùng khái niệm.
  // Tên khác được khớp theo nguyên từ, để "tst" không khớp với một đoạn giữa từ khác.
  function matcher(q) {
    q = norm(q).trim();
    if (!q) return function () { return true; };
    var more = [];
    (window.TB_ALIASES || []).forEach(function (g) {
      var names = g.map(norm);
      if (names.indexOf(q) >= 0) more = more.concat(names);
    });
    var res = more.map(function (x) {
      return new RegExp('(^|[^a-z0-9])' + x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z0-9]|$)');
    });
    // Khớp từ đầu mỗi từ, để "inh" không ra "sinh học", "kinh tế". Từ rất ngắn phải khớp trọn từ,
    // trừ khi không có từ nào như vậy.
    var safe = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    var start = new RegExp('(^|[^a-z0-9])' + safe), whole = new RegExp('(^|[^a-z0-9])' + safe + '([^a-z0-9]|$)');
    var main = q.length <= 3 && G.nodes.some(function (n) { return whole.test(n.hay); }) ? whole : start;
    return function (n) {
      return main.test(n.hay) || res.some(function (r) { return r.test(n.hay); });
    };
  }
  function filter() {
    var hit = matcher(state.q), ok = {}, q = norm(state.q).trim();
    on = {};
    var topicOk = function (id) { return !state.off[byId[id].topic]; };
    G.nodes.forEach(function (n) { if (hit(n)) ok[n.id] = 1; });
    var base = G.edges.filter(function (e) {
      return (!state.phase || e.ph[state.phase]) && topicOk(e.source) && topicOk(e.target);
    });
    rows = base.filter(function (e) {
      return (!q || ok[e.source] || ok[e.target]) && (!state.sel || e.source === state.sel || e.target === state.sel);
    });
    if (state.phase) base.forEach(function (e) { [e.source, e.target].forEach(function (i) { if (ok[i]) on[i] = 1; }); });
    else G.nodes.forEach(function (n) { if (ok[n.id] && topicOk(n.id)) on[n.id] = 1; });
  }
  // Quan hệ của một chấm, theo giai đoạn và chủ đề đang chọn (không theo ô tìm kiếm).
  function relsOf(id) {
    return edgesOf[id].filter(function (e) {
      var o = byId[e.source === id ? e.target : e.source];
      return (!state.phase || e.ph[state.phase]) && !state.off[o.topic];
    });
  }

  /* ---------- các mẩu HTML dùng chung ---------- */
  function color(n) { return G.topics[n.topic].color[document.documentElement.dataset.theme === 'dark' ? 1 : 0]; }
  function kick(n) {
    return '<p class="kg-kick"><i style="background:' + color(n) + '"></i>' + esc(L(G.topics[n.topic])) + '</p>';
  }
  function refHtml(k) {
    var r = G.refs[k];
    if (!r) return '';
    var a = [];
    if (r.pmid) a.push('<a href="https://pubmed.ncbi.nlm.nih.gov/' + esc(r.pmid) + '/" target="_blank" rel="noopener">PMID ' + esc(r.pmid) + '</a>');
    if (r.doi) a.push('<a href="https://doi.org/' + esc(encodeURI(r.doi)) + '" target="_blank" rel="noopener">DOI</a>');
    return '<p class="kg-ref">' + esc(String(r.authors || '').replace(/\.+$/, '')) + '. ' + esc(r.title) + '. <i>' +
      esc(r.journal) + '</i> ' + esc(r.year) + (a.length ? '. ' + a.join(' · ') : '') + '</p>';
  }
  function support(x) {
    var c = x.check || {}, h = '';
    if (c.quote) h += '<blockquote class="kg-quote">' + esc(c.quote) + '</blockquote>';
    else if (c.review_note) h += '<p class="kg-evi">' + esc(c.review_note) + '</p>';
    if (c.kind === 'abstract') h += '<p class="kg-evi">(' + esc(t('abstract')) + ')</p>';
    return h + (x.cites || []).map(refHtml).join('');
  }
  function noteHtml(e) {
    var h = '<p>' + esc(L(e.note)) + '</p>';
    if (L(e.evidence)) h += '<p class="kg-evi">' + esc(t('evidence')) + ': ' + esc(L(e.evidence)) + '</p>';
    if (e.see_also) h += '<p><span class="kg-flag">' + esc(t('conflict')) + '</span></p>';
    if (!e.checked_against_source) h += '<p><span class="kg-flag">' + esc(t('unchecked')) + '</span></p>';
    h += '<details class="kg-src"><summary>' + esc(t('quote')) + (e.more ? ' (' + (1 + e.more.length) + ')' : '') + '</summary>' + support(e) + (e.second_read === false ? '<p class="kg-evi">' + esc(t('second')) + '</p>' : '') +
      (e.more || []).map(function (m) {
        return '<p class="kg-evi"><b>' + esc(t('other')) + ':</b> ' + esc(L(m.note)) + '</p>' + support(m);
      }).join('') + '</details>';
    return h;
  }
  function lessonLinks(list) {
    return list.map(function (id) { return '<a href="#/lesson/' + esc(id) + '">' + esc(id) + '</a>'; }).join(' ');
  }
  function jump(id) {
    return '<button type="button" class="kg-jump" data-id="' + esc(id) + '">' + esc(L(byId[id].label)) + '</button>';
  }
  function pager(cls, page, pages) {
    if (pages < 2) return '';
    return '<div class="kg-pager" data-pager="' + cls + '"><button type="button" class="kg-btn" data-go="-1"' + (page < 2 ? ' disabled' : '') + '>' +
      esc(t('prev')) + '</button><label>' + esc(t('page')) + ' <input type="number" min="1" max="' + pages + '" value="' + page + '"> ' +
      esc(t('of')) + ' ' + num(pages) + '</label><button type="button" class="kg-btn" data-go="1"' + (page >= pages ? ' disabled' : '') + '>' +
      esc(t('next')) + '</button></div>';
  }
  function wirePager(root, page, pages, go) {
    var p = $('.kg-pager', root);
    if (!p) return;
    $$('button', p).forEach(function (b) { b.addEventListener('click', function () { go(page + Number(b.dataset.go), b.dataset.go); }); });
    $('input', p).addEventListener('change', function () {
      go(Math.max(1, Math.min(pages, Math.round(Number(this.value)) || 1)), 'in');
    });
  }
  // Sau khi dựng lại phần có phân trang, trả tiêu điểm về đúng nút vừa bấm.
  function refocus(root, which) {
    if (!which) return;
    var el = which === 'in' ? $('.kg-pager input', root) : $('.kg-pager button[data-go="' + which + '"]', root);
    if (el && el.disabled) el = $('.kg-pager button:not(:disabled)', root);
    if (el) el.focus({ preventScroll: true });
  }

  /* ---------- bảng quan hệ ---------- */
  function drawTable(which) {
    var el = $('#kg-table');
    if (!el) return;
    var pages = Math.max(1, Math.ceil(rows.length / ROWS));
    state.page = Math.max(1, Math.min(pages, state.page));
    // Giữ chiều cao cũ khi chuyển trang, nếu không trang cuối ngắn hơn sẽ kéo cửa sổ nhảy đi.
    el.style.minHeight = which ? el.offsetHeight + 'px' : '';
    var h = '<div class="kg-tablehead"><h2>' + esc(t('table')) + '</h2><span class="kg-soft">' + num(rows.length) + ' ' + esc(t('edges')) + '</span>';
    if (state.sel) h += '<span class="kg-only">' + esc(t('only')) + ': <b>' + esc(L(byId[state.sel].label)) + '</b> <button type="button" class="kg-btn" id="kg-unsel" aria-label="' + esc(t('close')) + '">×</button></span>';
    h += '</div>';
    if (!rows.length) h += '<p class="kg-empty">' + esc(t('none')) + '</p>';
    else {
      h += '<div class="kg-table-wrap"><table class="kg-table"><thead><tr>' + ['from', 'rel', 'to', 'note', 'lessons'].map(function (k) {
        return '<th scope="col">' + esc(t(k)) + '</th>';
      }).join('') + '</tr></thead><tbody>' + rows.slice((state.page - 1) * ROWS, state.page * ROWS).map(function (e) {
        return '<tr data-e="' + esc(e.id) + '"><td>' + jump(e.source) + '</td><td> ' + esc(L(G.rel_types[e.rel])) + ' </td><td>' + jump(e.target) +
          '</td><td>' + noteHtml(e) + '</td><td>' + lessonLinks(e.lessons) + '</td></tr>';
      }).join('') + '</tbody></table></div>' + pager('table', state.page, pages);
    }
    el.innerHTML = h;
    wirePager(el, state.page, pages, function (p, w) { state.page = p; drawTable(w); });
    refocus(el, which);
    $$('.kg-jump', el).forEach(function (b) { b.addEventListener('click', function () { select(b.dataset.id); }); });
    var u = $('#kg-unsel');
    if (u) u.addEventListener('click', function () { select(null); });
  }

  /* ---------- bảng chi tiết của chấm đang chọn ---------- */
  function drawPanel(which) {
    var el = $('#kg-panel');
    if (!el) return;
    var n = state.sel && byId[state.sel];
    el.hidden = !n;
    if (!n) { el.innerHTML = ''; return; }
    var rels = relsOf(n.id), pages = Math.max(1, Math.ceil(rels.length / PANEL_ROWS));
    state.ppage = Math.max(1, Math.min(pages, state.ppage));
    var ids = n.ids || {}, links = [];
    [['locus', 'Rv', 'https://mycobrowser.epfl.ch/genes/'], ['uniprot', 'UniProt', 'https://www.uniprot.org/uniprotkb/'],
     ['chembl', 'ChEMBL', 'https://www.ebi.ac.uk/chembl/compound_report_card/'], ['atc', 'ATC', ''],
     ['hgnc', 'HGNC', 'https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:'],
     ['ncbi_gene', 'NCBI Gene', 'https://www.ncbi.nlm.nih.gov/gene/']].forEach(function (d) {
      var v = ids[d[0]];
      if (v) links.push('<li><span>' + d[1] + '</span> ' + (d[2] ? '<a href="' + esc(d[2] + v) + '" target="_blank" rel="noopener">' + esc(v) + '</a>' : esc(v)) + '</li>');
    });
    var h = '<button type="button" class="kg-btn kg-close" aria-label="' + esc(t('close')) + '">×</button>' + kick(n) +
      '<h3>' + esc(L(n.label)) + '</h3><p class="kg-soft">' + esc(L(G.node_types[n.type])) + '</p>';
    if (L(n.note)) h += '<p>' + esc(L(n.note)) + '</p>';
    if (links.length) h += '<h4>' + esc(t('ids')) + '</h4><ul class="kg-ids">' + links.join('') + '</ul>';
    // Nút gen và đột biến dẫn sang trang tra cứu danh mục đột biến của WHO.
    if (n.type === 'mutation' || n.type === 'gene') {
      h += '<p><a href="#/mutations/' + encodeURIComponent(n.label.en.split(' ')[0] === n.label.en ? n.label.en : n.label.en.split(' (')[0]) +
        '">' + esc(t('whoCat')) + '</a></p>';
    }
    h += '<h4>' + esc(t('lessons')) + '</h4><p>' + lessonLinks(n.lessons) + '</p>';
    h += '<h4 id="kg-prels">' + esc(t('rels')) + ' (' + num(rels.length) + ')</h4><ul class="kg-rels">' +
      rels.slice((state.ppage - 1) * PANEL_ROWS, state.ppage * PANEL_ROWS).map(function (e) {
        var name = '<b>' + esc(L(n.label)) + '</b>';
        return '<li><p>' + (e.source === n.id ? name : jump(e.source)) + ' <span class="kg-soft">' + esc(L(G.rel_types[e.rel])) + '</span> ' +
          (e.target === n.id ? name : jump(e.target)) + '</p>' + noteHtml(e) + '</li>';
      }).join('') + '</ul>' + pager('panel', state.ppage, pages);
    el.innerHTML = h;
    // Chỉ cuộn trong bảng này, không cuộn cả trang.
    el.scrollTop = which ? Math.max(0, $('#kg-prels').offsetTop - 12) : 0;
    wirePager(el, state.ppage, pages, function (p, w) { state.ppage = p; drawPanel(w); });
    refocus(el, which);
    $('.kg-close', el).addEventListener('click', function () { select(null); });
    $$('.kg-jump', el).forEach(function (b) { b.addEventListener('click', function () { select(b.dataset.id); }); });
  }

  function select(id) {
    state.sel = id;
    state.page = state.ppage = 1;
    filter();
    drawPanel();
    drawTable();
    if (map) { map.hover = null; map.edge = null; hideCard(); if (id) reveal(id); draw(); }
  }

  /* ---------- bản đồ chấm ---------- */
  function setupMap() {
    var cv = $('#kg-map'), w = cv.parentNode.clientWidth;
    var hgt = Math.round(w > 820 ? Math.max(500, Math.min(760, window.innerHeight * 0.82)) : Math.max(270, w * 0.78));
    var r = window.devicePixelRatio || 1, old = map;
    cv.width = Math.round(w * r); cv.height = Math.round(hgt * r); cv.style.height = hgt + 'px';
    var x1 = 0, y1 = 0;
    G.nodes.forEach(function (n) { x1 = Math.max(x1, n.x); y1 = Math.max(y1, n.y); });
    var pad = 26, s = Math.min((w - 2 * pad) / x1, (hgt - 2 * pad) / y1);
    map = { cv: cv, c: cv.getContext('2d'), w: w, h: hgt, r: r, s: s, ox: (w - x1 * s) / 2, oy: (hgt - y1 * s) / 2,
            k: 1, tx: 0, ty: 0, hover: null, edge: null, font: getComputedStyle(document.body).fontFamily };
    if (old && old.w === w) { map.k = old.k; map.tx = old.tx; map.ty = old.ty; }
  }
  function px(n) { return (map.ox + n.x * map.s) * map.k + map.tx; }
  function py(n) { return (map.oy + n.y * map.s) * map.k + map.ty; }
  function radius(n) {
    var d = edgesOf[n.id].length;
    return Math.max(2.6, map.s * (0.27 + 0.17 * Math.min(1, Math.sqrt(d / 40)))) * Math.pow(map.k, 0.85);
  }
  var queued = 0;
  function redraw() { if (!queued) queued = requestAnimationFrame(function () { queued = 0; draw(); }); }

  function draw() {
    if (!map) return;
    var c = map.c, css = getComputedStyle(document.documentElement);
    var ink = css.getPropertyValue('--ink').trim(), card = css.getPropertyValue('--card').trim(), rule = css.getPropertyValue('--rule').trim();
    var focus = map.hover || state.sel, near = {}, lines = [];
    if (focus) {
      near[focus] = 1;
      relsOf(focus).forEach(function (e) {
        var o = e.source === focus ? e.target : e.source;
        near[o] = 1;
        lines.push({ e: e, a: byId[focus], b: byId[o] });
      });
    }
    map.lines = lines;
    map.cv.style.touchAction = map.k > 1 ? 'none' : 'pan-y';   // đã phóng to thì vuốt là kéo bản đồ
    c.setTransform(map.r, 0, 0, map.r, 0, 0);
    c.clearRect(0, 0, map.w, map.h);
    lines.forEach(function (l) {
      var hot = map.edge && map.edge.e === l.e;
      c.beginPath(); c.moveTo(px(l.a), py(l.a)); c.lineTo(px(l.b), py(l.b));
      c.strokeStyle = hot ? ink : color(l.b); c.globalAlpha = hot ? 1 : 0.55; c.lineWidth = hot ? 2.5 : 1.3; c.stroke();
    });
    c.globalAlpha = 1;
    G.nodes.forEach(function (n) {
      var x = px(n), y = py(n), r = radius(n);
      if (x < -r || y < -r || x > map.w + r || y > map.h + r) return;
      c.beginPath(); c.arc(x, y, r, 0, 6.2832);
      c.globalAlpha = focus && !near[n.id] ? 0.22 : 1;
      c.fillStyle = on[n.id] || near[n.id] ? color(n) : rule;
      c.fill();
      if (n.id === focus || n.id === state.sel) { c.globalAlpha = 1; c.lineWidth = 2.5; c.strokeStyle = ink; c.stroke(); }
    });
    c.globalAlpha = 1;
    c.lineJoin = 'round'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var used = [];
    function free(b) {
      return !used.some(function (o) { return b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]; });
    }
    function text(s, x, y, size, weight, halo, alpha) {
      c.font = weight + ' ' + size + 'px ' + map.font;
      c.globalAlpha = alpha || 1; c.lineWidth = halo; c.strokeStyle = card; c.strokeText(s, x, y);
      c.fillStyle = ink; c.fillText(s, x, y); c.globalAlpha = 1;
    }
    // Tên chủ đề: in đậm, đè lên cụm, như tên vùng trên bản đồ. Ẩn khi đang xem quan hệ của một chấm.
    if (!focus && map.k < 2.6) {
      var size = map.w > 820 ? 19 : 12.5;
      c.font = '700 ' + size + 'px ' + map.font;
      Object.keys(G.topics).forEach(function (k) {
        if (state.off[k]) return;
        var ns = G.nodes.filter(function (n) { return n.topic === k; }), sx = 0, sy = 0;
        ns.forEach(function (n) { sx += px(n); sy += py(n); });
        var x = sx / ns.length, y = sy / ns.length, words = L(G.topics[k]).split(' '), out = [''], lim = map.w > 820 ? 210 : 100;
        if (x < 0 || y < 0 || x > map.w || y > map.h) return;
        words.forEach(function (w) {
          var cur = out[out.length - 1], tryIt = cur ? cur + ' ' + w : w;
          if (cur && c.measureText(tryIt).width > lim) out.push(w); else out[out.length - 1] = tryIt;
        });
        var wd = Math.max.apply(null, out.map(function (s) { return c.measureText(s).width; })), lh = size * 1.22;
        x = Math.max(wd / 2 + 6, Math.min(map.w - wd / 2 - 6, x));
        used.push([x - wd / 2 - 4, y - out.length * lh / 2 - 3, x + wd / 2 + 4, y + out.length * lh / 2 + 3]);
        out.forEach(function (s, i) { text(s, x, y + (i - (out.length - 1) / 2) * lh, size, 700, 5); });
      });
    }
    // Tên từng chấm: khi có chấm đang xem, khi đang tìm, hoặc khi phóng to đủ rộng.
    var few = Object.keys(on).length, narrow = (state.q || state.phase) && few <= 60;
    if (focus || narrow || map.k >= 1.8) {
      G.nodes.filter(function (n) { return focus ? near[n.id] : on[n.id]; })
        .sort(function (a, b) { return (b.id === focus) - (a.id === focus) || edgesOf[b.id].length - edgesOf[a.id].length; })
        .forEach(function (n) {
          var x = px(n), y = py(n), r = radius(n), s = L(n.label).replace(/\s*\([^)]*\)\s*$/, '');
          if (x < 0 || y < 0 || x > map.w || y > map.h) return;
          if (s.length > 34) s = s.slice(0, 33) + '…';
          var fs = n.id === focus ? 14 : 12;
          c.font = (n.id === focus ? 700 : 500) + ' ' + fs + 'px ' + map.font;
          var wd = c.measureText(s).width;
          var spots = [[x, y + r + fs * 0.75], [x, y - r - fs * 0.75], [x + r + 5 + wd / 2, y], [x - r - 5 - wd / 2, y]];
          for (var i = 0; i < 4; i++) {
            var p = spots[i], b = [p[0] - wd / 2 - 2, p[1] - fs * 0.62, p[0] + wd / 2 + 2, p[1] + fs * 0.62];
            if (b[0] < 2 || b[2] > map.w - 2 || b[1] < 2 || b[3] > map.h - 2 || !free(b)) continue;
            used.push(b);
            text(s, p[0], p[1], fs, n.id === focus ? 700 : 500, 4);
            break;
          }
        });
    }
  }

  function nodeAt(x, y) {
    var best = null, bd = 1e9, near = {};
    if (state.sel) selLines().forEach(function (l) { near[l.a.id] = near[l.b.id] = 1; });
    G.nodes.forEach(function (n) {
      if (!on[n.id] && !near[n.id]) return;
      var d = Math.hypot(px(n) - x, py(n) - y);
      if (d < bd) { bd = d; best = n; }
    });
    return best && bd <= Math.max(9, radius(best) + 3) ? best.id : null;
  }
  function selLines() {
    return relsOf(state.sel).map(function (e) {
      return { e: e, a: byId[state.sel], b: byId[e.source === state.sel ? e.target : e.source] };
    });
  }
  function linked(id) { return !!id && selLines().some(function (l) { return l.b.id === id; }); }
  function edgeAt(x, y) {
    var best = null, bd = 6;
    if (!state.sel) return null;
    selLines().forEach(function (l) {
      var ax = px(l.a), ay = py(l.a), dx = px(l.b) - ax, dy = py(l.b) - ay;
      var u = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
      var d = Math.hypot(ax + u * dx - x, ay + u * dy - y);
      if (d < bd) { bd = d; best = l; }
    });
    return best;
  }

  function hideCard() { var el = $('#kg-card'); if (el) el.hidden = true; }
  function showCard(html, x, y) {
    var el = $('#kg-card');
    el.innerHTML = html;
    el.hidden = false;
    var w = el.offsetWidth, h = el.offsetHeight, W = map.w, H = map.h;
    var left = x + 18 + w <= W ? x + 18 : x - 18 - w;
    if (left < 6) left = Math.max(6, Math.min(W - w - 6, x - w / 2));
    el.style.left = left + 'px';
    el.style.top = Math.max(6, Math.min(H - h - 6, y - h / 3)) + 'px';
  }
  function nodeCard(n) {
    var rels = relsOf(n.id), top = rels.slice(0, 5);
    var h = kick(n) + '<h3>' + esc(L(n.label)) + '</h3><p class="kg-soft">' + esc(L(G.node_types[n.type])) + ' · ' + num(rels.length) + ' ' + esc(t('edges')) + '</p>';
    if (L(n.note)) h += '<p>' + esc(L(n.note)) + '</p>';
    h += '<ul class="kg-mini">' + top.map(function (e) {
      var out = e.source === n.id, o = byId[out ? e.target : e.source], r = esc(L(G.rel_types[e.rel]));
      return '<li>' + (out ? '<span class="kg-soft">' + r + '</span> <b>' + esc(L(o.label)) + '</b>'
                           : '<b>' + esc(L(o.label)) + '</b> <span class="kg-soft">' + r + ' ' + (lang() === 'vi' ? 'khái niệm này' : 'this') + '</span>') + '</li>';
    }).join('') + '</ul><p class="kg-soft">' + esc(rels.length > 5 ? t('more').replace('{n}', num(rels.length - 5)) : t('click')) + '</p>';
    return h;
  }
  function edgeCard(e) {
    return '<p><b>' + esc(L(byId[e.source].label)) + '</b> <span class="kg-soft">' + esc(L(G.rel_types[e.rel])) + '</span> <b>' +
      esc(L(byId[e.target].label)) + '</b></p><p>' + esc(L(e.note)) + '</p>' + (L(e.evidence) ? '<p class="kg-evi">' + esc(t('evidence')) + ': ' + esc(L(e.evidence)) + '</p>' : '') +
      (e.cites || []).slice(0, 2).map(function (k) { var r = G.refs[k]; return r ? '<p class="kg-ref">' + esc(r.authors) + ' ' + esc(r.year) + '. <i>' + esc(r.journal) + '</i></p>' : ''; }).join('');
  }

  function clamp() {
    var mx = map.w * (map.k - 1), my = map.h * (map.k - 1), slack = map.k > 1 ? 120 : 0;
    map.tx = Math.max(-mx - slack, Math.min(slack, map.tx));
    map.ty = Math.max(-my - slack, Math.min(slack, map.ty));
  }
  function zoom(f, x, y) {
    var k = Math.max(1, Math.min(8, map.k * f));
    if (x == null) { x = map.w / 2; y = map.h / 2; }
    map.tx = x - (x - map.tx) * (k / map.k);
    map.ty = y - (y - map.ty) * (k / map.k);
    map.k = k;
    clamp(); hideCard(); redraw();
  }
  // Nếu chấm được chọn nằm ngoài khung hoặc bị bảng chi tiết che, dời bản đồ cho thấy chấm.
  function reveal(id) {
    var n = byId[id], x = px(n), y = py(n), right = map.w > 820 ? map.w - 400 : map.w;
    if (x > right - 20) map.tx -= x - right * 0.6;
    if (x < 20) map.tx += right * 0.4 - x;
    if (y < 20 || y > map.h - 20) map.ty += map.h / 2 - y;
  }

  function bindMap() {
    var cv = map.cv, down = null, lastScroll = 0;
    function at(ev) { var b = cv.getBoundingClientRect(); return [ev.clientX - b.left, ev.clientY - b.top]; }
    function hover(ev) {
      var p = at(ev), id = nodeAt(p[0], p[1]), l = null;
      // Khi đang chọn một chấm, đường nối của nó được ưu tiên hơn các chấm mờ nằm dưới đường.
      if (state.sel && id !== state.sel && !linked(id)) { l = edgeAt(p[0], p[1]); if (l) id = null; }
      if (id !== map.hover || (l && l.e) !== (map.edge && map.edge.e)) {
        map.hover = id; map.edge = l;
        cv.classList.toggle('kg-over', !!(id || l));
        redraw();
      }
      if (id) showCard(nodeCard(byId[id]), px(byId[id]), py(byId[id]));
      else if (l) showCard(edgeCard(l.e), p[0], p[1]);
      else hideCard();
    }
    cv.addEventListener('pointerdown', function (ev) {
      if (ev.button) return;
      var p = at(ev);
      down = { x: p[0], y: p[1], tx: map.tx, ty: map.ty, moved: false, touch: ev.pointerType === 'touch' };
    });
    window.addEventListener('pointermove', cv.kgMove = function (ev) {
      if (!down) return;
      var p = at(ev), dx = p[0] - down.x, dy = p[1] - down.y;
      if (!down.moved && Math.hypot(dx, dy) < 6) return;
      down.moved = true;
      if (map.k <= 1) return;
      map.tx = down.tx + dx; map.ty = down.ty + dy;
      clamp(); cv.classList.add('kg-grab'); hideCard(); redraw();
    });
    window.addEventListener('pointerup', cv.kgUp = function (ev) {
      if (!down) return;
      var d = down, p = at(ev);
      down = null;
      cv.classList.remove('kg-grab');
      // Chuột thật luôn xê dịch một hai pixel khi bấm, nên dưới 6 pixel vẫn tính là bấm.
      if (d.moved) return;
      var id = nodeAt(p[0], p[1]);
      if (id) select(id);
      else if (!edgeAt(p[0], p[1]) && state.sel) select(null);
    });
    window.addEventListener('pointercancel', cv.kgCancel = function () { down = null; cv.classList.remove('kg-grab'); });
    cv.addEventListener('pointermove', function (ev) { if (!(down && down.moved) && ev.pointerType !== 'touch') hover(ev); });
    cv.addEventListener('pointerleave', function () { if (map.hover || map.edge) { map.hover = map.edge = null; redraw(); } hideCard(); });
    window.addEventListener('scroll', cv.kgScroll = function () { lastScroll = Date.now(); }, { passive: true });
    cv.addEventListener('wheel', function (ev) {
      // Đang cuộn trang mà con trỏ lướt qua bản đồ, hoặc đã thu nhỏ hết cỡ, thì để trang cuộn tiếp.
      if (Date.now() - lastScroll < 350 || (ev.deltaY > 0 && map.k <= 1)) return;
      ev.preventDefault();
      var p = at(ev);
      zoom(ev.deltaY < 0 ? 1.18 : 1 / 1.18, p[0], p[1]);
    }, { passive: false });
    cv.addEventListener('keydown', function (ev) {
      var dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key];
      if (ev.key === 'Escape') { if (state.sel) select(null); return; }
      if (ev.key === 'Enter' && map.hover) { ev.preventDefault(); select(map.hover); return; }
      if (!dir) return;
      ev.preventDefault();
      var list = G.nodes.filter(function (n) { return on[n.id]; }), cur = byId[map.hover || state.sel], best = null, bd = 1e9;
      if (!list.length) return;
      if (!cur) best = list[0];
      else list.forEach(function (n) {
        var dx = n.x - cur.x, dy = n.y - cur.y, f = dx * dir[0] + dy * dir[1], side = Math.abs(dx * dir[1]) + Math.abs(dy * dir[0]);
        if (n !== cur && f > 0.1 && f + 2 * side < bd) { bd = f + 2 * side; best = n; }
      });
      if (!best) return;
      map.hover = best.id; map.edge = null;
      draw();
      showCard(nodeCard(best), px(best), py(best));
    });
  }
  function unbindMap() {
    if (!map) return;
    var cv = map.cv;
    window.removeEventListener('pointermove', cv.kgMove);
    window.removeEventListener('pointerup', cv.kgUp);
    window.removeEventListener('pointercancel', cv.kgCancel);
    window.removeEventListener('scroll', cv.kgScroll);
    map = null;
  }

  /* ---------- dựng trang ---------- */
  function counts() {
    var el = $('#kg-count'), n = Object.keys(on).length;
    if (el) el.textContent = n || rows.length ? num(n) + ' ' + t('nodes') + ' · ' + num(rows.length) + ' ' + t('edges') : t('noNode');
    var m = $('#kg-missing'), miss = [];
    G.phases.forEach(function (p) { if (!state.phase || p.phase === state.phase) miss = miss.concat(p.missing_lessons || []); });
    if (m) m.textContent = t('review') + (miss.length ? ' ' + t('missing') + ' ' + miss.join(', ') + '.' : '');
  }
  function refresh() { state.page = state.ppage = 1; filter(); counts(); drawPanel(); drawTable(); hideCard(); draw(); }

  function render() {
    var main = $('#main');
    if (!main) return;
    unbindMap();
    var h = '<div class="page-head kg-head"><div class="crumbs"><a href="#/">TB</a> / ' + esc(t('nav')) + '</div><h1>' + esc(t('title')) + '</h1><p>' + esc(t('lead')) + '</p></div>';
    h += '<div class="kg-bar"><input id="kg-q" type="search" autocomplete="off" value="' + esc(state.q) + '" placeholder="' + esc(t('search')) + '" aria-label="' + esc(t('search')) + '">' +
      '<select id="kg-phase" aria-label="' + esc(t('phase')) + '"><option value="">' + esc(t('allPhases')) + '</option>' + G.phases.map(function (p) {
        return '<option value="' + p.phase + '"' + (p.phase === state.phase ? ' selected' : '') + '>' + esc(p.phase + ' · ' + L(p.title)) + '</option>';
      }).join('') + '</select><button type="button" class="kg-btn" id="kg-reset">' + esc(t('reset')) + '</button></div>';
    h += '<div class="kg-topics">' + Object.keys(G.topics).map(function (k) {
      return '<button type="button" class="kg-topic" data-k="' + k + '" aria-pressed="' + !state.off[k] + '"><i style="background:' + color({ topic: k }) + '"></i>' + esc(L(G.topics[k])) + '</button>';
    }).join('') + '</div><p class="kg-count" id="kg-count" aria-live="polite"></p>';
    h += '<div class="kg-stage"><canvas id="kg-map" tabindex="0" role="application" aria-label="' + esc(t('mapLabel')) + '"></canvas>' +
      '<div class="kg-zoom"><button type="button" class="kg-btn" data-z="1.5" aria-label="' + esc(t('zoomIn')) + '">+</button><button type="button" class="kg-btn" data-z="0.667" aria-label="' + esc(t('zoomOut')) + '">−</button><button type="button" class="kg-btn" data-z="0">' + esc(t('fit')) + '</button></div>' +
      '<div id="kg-card" class="kg-card" hidden></div><aside id="kg-panel" class="kg-panel" hidden></aside></div><p class="kg-missing" id="kg-missing"></p><section id="kg-table"></section>';
    main.innerHTML = h;
    document.title = t('title') + ' | ' + (lang() === 'vi' ? 'Bệnh lao từ cơ bản' : 'Tuberculosis from Scratch');
    filter(); counts(); setupMap(); bindMap(); drawPanel(); drawTable(); draw();

    var q = $('#kg-q'), timer = 0;
    q.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { state.q = q.value; state.sel = null; refresh(); }, 180);
    });
    $('#kg-phase').addEventListener('change', function () { state.phase = this.value; state.sel = null; refresh(); });
    $$('.kg-topic').forEach(function (b) {
      b.addEventListener('click', function () {
        state.off[b.dataset.k] = !state.off[b.dataset.k];
        b.setAttribute('aria-pressed', String(!state.off[b.dataset.k]));
        if (state.sel && state.off[byId[state.sel].topic]) state.sel = null;
        refresh();
      });
    });
    $('#kg-reset').addEventListener('click', function () {
      clearTimeout(timer);
      state = { q: '', phase: '', off: {}, sel: null, page: 1, ppage: 1 };
      q.value = ''; $('#kg-phase').value = '';
      $$('.kg-topic').forEach(function (b) { b.setAttribute('aria-pressed', 'true'); });
      map.k = 1; map.tx = map.ty = 0;
      refresh();
    });
    $$('.kg-zoom button').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.dataset.z === '0') { map.k = 1; map.tx = map.ty = 0; hideCard(); draw(); } else zoom(Number(b.dataset.z));
      });
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(redraw);
  }

  /* ---------- gắn vào thanh điều hướng và địa chỉ ---------- */
  function addNav() {
    var nav = $('#nav');
    if (!nav || $('#nav a.kg-nav')) return;
    var a = document.createElement('a');
    a.className = 'kg-nav' + (here() ? ' active' : '');
    a.href = '#/graph';
    a.textContent = t('nav');
    nav.appendChild(a);
  }
  function here() { return /^#\/graph(\/|$)/.test(location.hash || ''); }

  function route() {
    addNav();
    if (!here()) { unbindMap(); return; }
    if (!G) {
      if (window.TB_GRAPH) prepare();
      else {
        $('#main').innerHTML = '<p class="kg-empty">' + esc(t('loading')) + '</p>';
        if (loading) return;
        loading = true;
        var s = document.createElement('script');
        s.src = HERE.replace(/graph\.js/, 'graph-data.js');
        s.onload = function () { loading = false; route(); };
        s.onerror = function () { loading = false; if (here()) $('#main').innerHTML = '<p class="kg-empty">' + esc(t('fail')) + '</p>'; };
        document.body.appendChild(s);
        return;
      }
    }
    // Địa chỉ dạng #/graph/phase-03 mở bản đồ với bộ lọc của giai đoạn đó.
    var want = ((location.hash || '').split('/')[2] || '').replace('phase-', '');
    if (G.phases.some(function (p) { return p.phase === want; })) { state.phase = want; state.sel = null; }
    render();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', function () { setTimeout(route, 0); });
  $$('.lang-switch button').forEach(function (b) { b.addEventListener('click', function () { setTimeout(route, 0); }); });
  var themeBtn = $('#theme-btn');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    setTimeout(function () {
      if (!map) return;
      $$('.kg-topic').forEach(function (b) { $('i', b).style.background = color({ topic: b.dataset.k }); });
      drawPanel(); draw();
    }, 0);
  });
  var rs = 0;
  window.addEventListener('resize', function () {
    clearTimeout(rs);
    rs = setTimeout(function () { if (map && map.cv.parentNode && map.cv.parentNode.clientWidth !== map.w) { setupMap(); hideCard(); draw(); } }, 150);
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(route, 0); });
  else setTimeout(route, 0);
})();
