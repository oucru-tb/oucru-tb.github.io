/* Suy luận nhiều bước trên đồ thị kiến thức.
   Chọn hai khái niệm, trang tìm các đường đi hai hoặc ba bước nối chúng và hiện
   từng bước kèm câu trích nguyên văn của bài báo. Mỗi bước là một quan hệ có
   thật trong đồ thị; trang không tự suy ra bước nào.

   Trang chạy hoàn toàn trong trình duyệt, không gọi Claude. */
(function () {
  'use strict';
  var MAX_PATHS = 8, HUB = 40;

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  function lang() {
    try { return JSON.parse(localStorage.getItem('tb-lang-v2')) || 'vi'; } catch (e) { return 'vi'; }
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function bare(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  }

  /* Quan hệ mang nghĩa phủ định: một đường đi chứa bước này không đọc được
     thành chuỗi liên tục. */
  var NEGATIVE = { misses: 1, not_predict: 1, not_model: 1, no_effect: 1, no_effect_full: 1,
    no_resistance: 1, not_recommended: 1, not_noninferior: 1, poor_penetrates: 1, outside: 1 };
  /* Quan hệ chỉ nói hai thứ đi cùng nhau, không nói cái này sinh ra cái kia. */
  var LOOSE = { associated: 1, modulates: 1, found_in: 1, enriched_in: 1, located_in: 1,
    part_of: 1, contains: 1, confused_with: 1, graded_by: 1, uses: 1, evaluated_in: 1 };

  var T = {
    vi: {
      nav: 'Đường đi', title: 'Suy luận nhiều bước trên đồ thị',
      lead: 'Chọn hai khái niệm. Trang tìm các đường đi hai hoặc ba bước nối chúng trong đồ thị và hiện câu trích của bài báo ở từng bước. Trang chạy trong trình duyệt, không gửi gì ra ngoài.',
      from: 'Từ khái niệm', to: 'Đến khái niệm', steps: 'Số bước tối đa',
      s2: '2 bước', s3: '3 bước', run: 'Tìm đường đi', swap: 'Đảo chiều', clear: 'Xóa',
      pick: 'Gõ vài chữ rồi chọn trong danh sách',
      examples: 'Thử một cặp có sẵn',
      noFrom: 'Chưa nhận ra khái niệm đầu. Hãy chọn một tên trong danh sách.',
      noTo: 'Chưa nhận ra khái niệm cuối. Hãy chọn một tên trong danh sách.',
      same: 'Hai ô đang là cùng một khái niệm.',
      none: 'Không có đường đi nào trong giới hạn số bước. Đồ thị chưa đầy đủ, nên điều này không có nghĩa là hai khái niệm không liên quan.',
      found: 'Tìm được {n} đường đi.', direct: 'Hai khái niệm này đã có quan hệ nối thẳng, xem bước 1 bên dưới.',
      path: 'Đường đi', step: 'Bước', via: 'qua',
      backward: 'Đường đi chạy ngược chiều quan hệ này.',
      warnTitle: 'Nối các bước lại không tạo thành một kết luận mới.',
      warnText: 'Mỗi bước là một quan hệ riêng, trích từ một bài báo riêng, thường trên những quần thể hoặc mô hình khác nhau. Đường đi chỉ cho thấy đồ thị nối hai khái niệm qua những bước nào, không chứng minh bước đầu dẫn tới bước cuối.',
      flagLoose: 'bước chỉ nói hai thứ đi cùng nhau',
      flagNeg: 'bước mang nghĩa phủ định, chuỗi bị đứt ở đây',
      flagAbstract: 'chỉ có tóm tắt', flagHuman: 'chờ người duyệt', flagOnce: 'chưa đọc lại lần hai',
      flagHub: 'đi qua một khái niệm rất rộng',
      quality: 'Mức chắc chắn', qOk: 'Mọi bước đều là quan hệ trực tiếp, có câu trích',
      qLoose: 'Có bước chỉ nói hai thứ đi cùng nhau', qNeg: 'Có bước phủ định, không đọc thành chuỗi liên tục',
      evidence: 'Bằng chứng', reads: 'Bài đọc', openR: 'Mở bài đọc',
      note: 'Quan hệ do máy trích từ bài báo, chưa có người chuyên môn duyệt. Hãy đọc câu trích và hướng dẫn hiện hành trước khi sử dụng.',
      loading: 'Đang tải đồ thị…', fail: 'Không tải được đồ thị (assets/graph-data.js).'
    },
    en: {
      nav: 'Paths', title: 'Multi-step reasoning on the graph',
      lead: 'Choose two concepts. The page finds the two- or three-step paths joining them in the graph and shows the paper quotation at each step. It runs in your browser and sends nothing out.',
      from: 'From concept', to: 'To concept', steps: 'Steps at most',
      s2: '2 steps', s3: '3 steps', run: 'Find paths', swap: 'Swap', clear: 'Clear',
      pick: 'Type a few letters, then pick from the list',
      examples: 'Try a ready-made pair',
      noFrom: 'The first concept was not recognised. Pick a name from the list.',
      noTo: 'The second concept was not recognised. Pick a name from the list.',
      same: 'Both boxes hold the same concept.',
      none: 'No path within that number of steps. The graph is incomplete, so this does not mean the two concepts are unrelated.',
      found: '{n} paths found.', direct: 'These two concepts are already joined directly; see step 1 below.',
      path: 'Path', step: 'Step', via: 'via',
      backward: 'The path runs against the direction of this relation.',
      warnTitle: 'Joining the steps does not make a new claim.',
      warnText: 'Each step is its own relation, quoted from its own paper, often in a different population or model. A path shows how the graph connects the two concepts, not that the first step leads to the last.',
      flagLoose: 'this step only says the two go together',
      flagNeg: 'this step is negative; the chain breaks here',
      flagAbstract: 'abstract only', flagHuman: 'awaiting a reviewer', flagOnce: 'not read a second time',
      flagHub: 'passes through a very broad concept',
      quality: 'How solid', qOk: 'Every step is a direct relation with a quotation',
      qLoose: 'A step only says the two go together', qNeg: 'A negative step, so the chain does not read as continuous',
      evidence: 'Evidence', reads: 'Readings', openR: 'Open the reading',
      note: 'Relations are extracted from papers by machine and not reviewed by a specialist. Read the quotation and current guidelines before use.',
      loading: 'Loading the graph…', fail: 'Could not load the graph (assets/graph-data.js).'
    }
  };
  function t(k) { var v = T[lang()][k]; return v === undefined ? (T.en[k] === undefined ? k : T.en[k]) : v; }

  var EXAMPLES = [
    ['mut:rpoB_S450L', 'method:xpert'], ['mut:Rv0678_lof', 'drug:bdq'],
    ['bact:esx1', 'struct:granuloma'], ['gene:rpoB', 'pheno:active']
  ];

  var G = null, loading = false, state = { from: '', to: '', steps: 3, out: null, msg: '' };

  function label(id) { var n = G.nodeById[id]; return n ? (n.label[lang()] || n.label.en) : id; }
  function relName(k) { var r = G.rel_types[k]; return r ? (r[lang()] || r.en) : k; }

  function prepare(g) {
    G = g;
    G.nodeById = {};
    g.nodes.forEach(function (n) { G.nodeById[n.id] = n; });
    G.adj = {};
    g.edges.forEach(function (e) {
      if (!e.check || !e.check.quote || !e.checked_against_source) return;
      (G.adj[e.source] = G.adj[e.source] || []).push({ e: e, to: e.target, back: false });
      if (e.target !== e.source) (G.adj[e.target] = G.adj[e.target] || []).push({ e: e, to: e.source, back: true });
    });
    G.names = g.nodes.map(function (n) {
      return { id: n.id, text: n.label[lang()] || n.label.en, bare: bare(n.label.vi + ' ' + n.label.en + ' ' + (n.aliases || []).join(' ')) };
    }).sort(function (a, b) { return a.text.localeCompare(b.text); });
  }

  /* Ô nhập là tên khái niệm; chấp nhận cả khi người dùng gõ gần đúng. */
  function resolve(text) {
    var s = bare(String(text || '').trim());
    if (!s) return '';
    var exact = G.names.filter(function (n) { return bare(n.text) === s; });
    if (exact.length) return exact[0].id;
    var hit = G.names.filter(function (n) { return n.bare.indexOf(s) >= 0; });
    hit.sort(function (a, b) { return a.text.length - b.text.length; });
    return hit.length ? hit[0].id : '';
  }

  /* Mọi đường đi không lặp nút, dài tối đa `max` bước. */
  function paths(from, to, max) {
    var out = [], seen = {};
    function walk(at, used, steps) {
      (G.adj[at] || []).forEach(function (link) {
        if (out.length >= 400 || seen[link.e.id] > 6) return;
        if (used.nodes.indexOf(link.to) >= 0) return;
        var way = used.steps.concat([link]);
        if (link.to === to) {
          way.forEach(function (w) { seen[w.e.id] = (seen[w.e.id] || 0) + 1; });
          out.push(way);
          return;
        }
        if (steps + 1 >= max) return;
        walk(link.to, { nodes: used.nodes.concat([link.to]), steps: way }, steps + 1);
      });
    }
    walk(from, { nodes: [from], steps: [] }, 0);
    out.forEach(function (way) {
      var bad = 0;
      way.forEach(function (w) {
        if (NEGATIVE[w.e.rel]) bad += 3;
        if (LOOSE[w.e.rel]) bad += 1.5;
        if ((w.e.check || {}).kind === 'abstract') bad += 0.7;
        if (w.e.human_check) bad += 0.7;
        if (w.e.second_read === false) bad += 0.3;
      });
      for (var i = 0; i < way.length - 1; i++) {
        if ((G.adj[way[i].to] || []).length > HUB) bad += 1.2;
      }
      way.cost = bad + way.length * 1.2;
    });
    out.sort(function (a, b) { return a.cost - b.cost; });
    /* Không hiện nhiều đường đi chỉ khác nhau ở một nút giữa. */
    var keep = [], usedMid = {};
    out.forEach(function (way) {
      if (keep.length >= MAX_PATHS) return;
      var mids = way.slice(0, -1).map(function (w) { return w.to; }).join('>');
      if (usedMid[mids]) return;
      usedMid[mids] = 1;
      keep.push(way);
    });
    return keep;
  }

  /* ---------- vẽ ---------- */
  function lessonLinks(ids) {
    return (ids || []).slice(0, 4).map(function (id) {
      return '<a href="#/lesson/' + esc(id) + '" title="' + esc(t('openR')) + '">' + esc(id) + '</a>';
    }).join(', ');
  }
  function refLine(e) {
    var r = (G.refs || {})[(e.check || {}).ref] || {}, links = [];
    if (r.pmid) links.push('<a href="https://pubmed.ncbi.nlm.nih.gov/' + encodeURIComponent(r.pmid) + '/" target="_blank" rel="noopener">PMID ' + esc(r.pmid) + '</a>');
    if (r.doi) links.push('<a href="https://doi.org/' + encodeURI(r.doi) + '" target="_blank" rel="noopener">DOI</a>');
    var who = [r.authors, r.title, (r.journal || '') + ' ' + (r.year || '')].filter(Boolean).join('. ');
    return esc(who) + (links.length ? ' · ' + links.join(' · ') : '');
  }
  function stepFlags(w, last) {
    var out = [];
    if (NEGATIVE[w.e.rel]) out.push(t('flagNeg'));
    else if (LOOSE[w.e.rel]) out.push(t('flagLoose'));
    if ((w.e.check || {}).kind === 'abstract') out.push(t('flagAbstract'));
    if (w.e.human_check) out.push(t('flagHuman'));
    if (w.e.second_read === false) out.push(t('flagOnce'));
    if (!last && (G.adj[w.to] || []).length > HUB) out.push(t('flagHub'));
    return out.map(function (x) { return '<span class="kg-flag">' + esc(x) + '</span>'; }).join(' ');
  }
  function stepHtml(w, i, last) {
    var e = w.e, note = (e.note || {})[lang()] || (e.note || {}).en || '';
    /* Quan hệ luôn được viết đúng chiều của đồ thị; khi đường đi chạy ngược
       chiều quan hệ thì nói rõ, để câu không bị đọc sai. */
    return '<li class="pt-step"><p class="pt-link"><span class="pt-n">' + esc(t('step')) + ' ' + (i + 1) + '</span> ' +
      '<b>' + esc(label(e.source)) + '</b> <span class="kg-soft">' + esc(relName(e.rel)) + '</span> <b>' + esc(label(e.target)) + '</b></p>' +
      (w.back ? '<p class="kg-soft">' + esc(t('backward')) + '</p>' : '') +
      (note ? '<p>' + esc(note) + '</p>' : '') +
      '<blockquote class="kg-quote">' + esc(e.check.quote) + '</blockquote>' +
      '<p class="kg-ref">' + refLine(e) + '</p>' +
      ((e.evidence || {})[lang()] ? '<p class="kg-evi">' + esc(t('evidence')) + ': ' + esc(e.evidence[lang()]) + '</p>' : '') +
      (stepFlags(w, last) ? '<p class="pt-flags">' + stepFlags(w, last) + '</p>' : '') +
      (e.lessons && e.lessons.length ? '<p class="kg-soft">' + esc(t('reads')) + ': ' + lessonLinks(e.lessons) + '</p>' : '') +
      '</li>';
  }
  function pathHtml(way, n, from) {
    var chain = [label(from)].concat(way.map(function (w) { return label(w.to); })).map(esc).join(' <span class="kg-soft">›</span> ');
    var neg = way.some(function (w) { return NEGATIVE[w.e.rel]; });
    var loose = way.some(function (w) { return LOOSE[w.e.rel]; });
    var how = neg ? t('qNeg') : loose ? t('qLoose') : t('qOk');
    return '<section class="pt-path"><h2>' + esc(t('path')) + ' ' + n + ' <span class="kg-soft">· ' +
      way.length + ' ' + esc(t('step')).toLowerCase() + '</span></h2>' +
      '<p class="pt-chain">' + chain + '</p>' +
      '<p class="kg-soft">' + esc(t('quality')) + ': ' + esc(how) + '</p>' +
      '<ol class="pt-steps">' + way.map(function (w, i) { return stepHtml(w, i, i === way.length - 1); }).join('') + '</ol></section>';
  }

  function resultHtml() {
    if (state.msg) return '<p class="kg-flag">' + esc(state.msg) + '</p>';
    if (!state.out) return '';
    var ways = state.out.ways;
    if (!ways.length) return '<p class="kg-empty">' + esc(t('none')) + '</p>';
    var direct = ways.some(function (w) { return w.length === 1; });
    return '<div class="pt-warn"><p><b>' + esc(t('warnTitle')) + '</b></p><p>' + esc(t('warnText')) + '</p></div>' +
      '<p class="kg-soft">' + esc(t('found').replace('{n}', ways.length)) + (direct ? ' ' + esc(t('direct')) : '') + '</p>' +
      ways.map(function (w, i) { return pathHtml(w, i + 1, state.out.from); }).join('') +
      '<p class="kg-flag pt-foot">' + esc(t('note')) + '</p>';
  }

  function render() {
    var opts = G.names.map(function (n) { return '<option value="' + esc(n.text) + '"></option>'; }).join('');
    $('#main').innerHTML =
      '<header class="page-head kg-head"><h1>' + esc(t('title')) + '</h1><p>' + esc(t('lead')) + '</p></header>' +
      '<form class="pt-form" id="pt-form"><div class="pt-fields">' +
      '<label>' + esc(t('from')) + '<input id="pt-from" list="pt-names" autocomplete="off" value="' + esc(state.from) + '" placeholder="' + esc(t('pick')) + '"></label>' +
      '<label>' + esc(t('to')) + '<input id="pt-to" list="pt-names" autocomplete="off" value="' + esc(state.to) + '" placeholder="' + esc(t('pick')) + '"></label>' +
      '<label>' + esc(t('steps')) + '<select id="pt-steps">' +
      '<option value="2"' + (state.steps === 2 ? ' selected' : '') + '>' + esc(t('s2')) + '</option>' +
      '<option value="3"' + (state.steps === 3 ? ' selected' : '') + '>' + esc(t('s3')) + '</option></select></label>' +
      '</div><datalist id="pt-names">' + opts + '</datalist>' +
      '<div class="pt-actions"><button type="submit" class="btn primary">' + esc(t('run')) + '</button>' +
      '<button type="button" class="kg-btn" id="pt-swap">' + esc(t('swap')) + '</button>' +
      '<button type="button" class="kg-btn" id="pt-clear">' + esc(t('clear')) + '</button></div></form>' +
      '<p class="kg-soft pt-ex">' + esc(t('examples')) + ': ' + EXAMPLES.filter(function (p) {
        return G.nodeById[p[0]] && G.nodeById[p[1]];
      }).map(function (p, i) {
        return '<button type="button" class="vf-chip" data-ex="' + i + '">' + esc(label(p[0])) + ' › ' + esc(label(p[1])) + '</button>';
      }).join(' ') + '</p>' +
      '<div id="pt-result">' + resultHtml() + '</div>';
    $('#pt-form').addEventListener('submit', function (ev) { ev.preventDefault(); run(); });
    $('#pt-swap').addEventListener('click', function () {
      var a = $('#pt-from').value; $('#pt-from').value = $('#pt-to').value; $('#pt-to').value = a;
    });
    $('#pt-clear').addEventListener('click', function () {
      state = { from: '', to: '', steps: state.steps, out: null, msg: '' };
      $('#pt-from').value = ''; $('#pt-to').value = ''; $('#pt-result').innerHTML = ''; $('#pt-from').focus();
    });
    $$('.pt-ex .vf-chip').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = EXAMPLES.filter(function (x) { return G.nodeById[x[0]] && G.nodeById[x[1]]; })[Number(b.dataset.ex)];
        $('#pt-from').value = label(p[0]); $('#pt-to').value = label(p[1]);
        run();
      });
    });
  }

  function run() {
    state.from = $('#pt-from').value;
    state.to = $('#pt-to').value;
    state.steps = Number($('#pt-steps').value) || 3;
    var a = resolve(state.from), b = resolve(state.to);
    state.out = null; state.msg = '';
    if (!a) state.msg = t('noFrom');
    else if (!b) state.msg = t('noTo');
    else if (a === b) state.msg = t('same');
    else state.out = { from: a, to: b, ways: paths(a, b, state.steps) };
    $('#pt-result').innerHTML = resultHtml();
    var first = $('.pt-warn') || $('.kg-flag');
    if (first) first.scrollIntoView({ block: 'nearest' });
  }

  /* ---------- gắn vào thanh điều hướng và địa chỉ ---------- */
  function here() { return /^#\/paths(\/|$)/.test(location.hash || ''); }
  function addNav() {
    var nav = $('#nav');
    if (!nav) return;
    var a = $('#nav a.pt-nav');
    if (!a) {
      a = document.createElement('a');
      a.className = 'pt-nav';
      a.href = '#/paths';
      nav.appendChild(a);
    }
    a.textContent = t('nav');
    a.className = 'pt-nav' + (here() ? ' active' : '');
  }
  function route() {
    addNav();
    if (!here()) return;
    if (!G) {
      $('#main').innerHTML = '<p class="kg-empty">' + esc(t('loading')) + '</p>';
      if (loading) return;
      loading = true;
      var go = window.TB_ASK_GRAPH ? window.TB_ASK_GRAPH.load() : Promise.reject();
      go.then(function (ok) {
        loading = false;
        if (!ok || !window.TB_GRAPH) throw new Error('no graph');
        prepare(window.TB_GRAPH);
        route();
      }).catch(function () {
        loading = false;
        if (here()) $('#main').innerHTML = '<p class="kg-empty">' + esc(t('fail')) + '</p>';
      });
      return;
    }
    render();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', function () { setTimeout(route, 0); });
  $$('.lang-switch button').forEach(function (b) {
    b.addEventListener('click', function () { setTimeout(function () { if (G) prepare(window.TB_GRAPH); route(); }, 0); });
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(route, 0); });
  else setTimeout(route, 0);
})();
