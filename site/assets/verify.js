/* Kiểm chứng một câu khẳng định với đồ thị kiến thức.
   Trang chạy hoàn toàn trong trình duyệt: không gọi Claude, không gửi câu hỏi ra
   ngoài. Trang chỉ đối chiếu câu người dùng gõ với các quan hệ đã có trong đồ thị
   và hiện câu trích nguyên văn của bài báo, để người đọc tự đánh giá.

   Cách làm: nhận ra các khái niệm có tên trong câu (dùng assets/ask-graph.js),
   nhận ra loại quan hệ mà câu đang khẳng định qua một bảng từ khóa, rồi so với
   các quan hệ nối hai khái niệm đó trong đồ thị. Đây là so khớp từ ngữ, không
   phải hiểu câu, nên trang luôn hiện bằng chứng và nói rõ điều đó. */
(function () {
  'use strict';
  var HERE = (document.currentScript && document.currentScript.src) || 'assets/verify.js';
  var MAX_SHOW = 12;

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

  /* Loại quan hệ mà một câu có thể đang khẳng định, nhận ra qua từ khóa.
     Mỗi dòng: từ khóa (đã bỏ dấu) → các loại quan hệ cùng nghĩa. */
  var CUES = [
    [/gay khang|khang thuoc|khang lai|confers? resistance|resistant to/, ['confers']],
    [/khang cheo|cross.?resistance/, ['cross_res']],
    [/bu tru|compensat/, ['compensates']],
    [/phat hien|chan doan duoc|detects?|identif/, ['detects']],
    [/bo sot|khong phat hien|misses|fails to detect/, ['misses']],
    [/do luong|do duoc|measures?|quantif/, ['measures']],
    [/du bao|tien luong|predicts?|prognost/, ['predicts']],
    [/lam tang nguy co|tang nguy co|increases? (the )?risk|raises? (the )?risk/, ['increases_risk']],
    [/lam giam nguy co|giam nguy co|lowers? (the )?risk|reduces? (the )?risk/, ['decreases_risk']],
    [/phong ngua|du phong|ngan ngua|prevents?/, ['prevents']],
    [/dieu tri|chua tri|treats?/, ['treats']],
    [/khuyen cao|recommended/, ['recommended_for']],
    [/khong kem hon|non.?inferior/, ['noninferior']],
    [/tot hon|vuot troi|superior|outperform/, ['better_than']],
    [/cai thien|improves?/, ['improves']],
    [/lam giam|reduces?|lowers?/, ['reduces']],
    [/tham tot|tham vao|penetrat/, ['penetrates']],
    [/tham kem|poor penetrat/, ['poor_penetrates']],
    [/uc che|inhibits?|blocks?/, ['inhibits']],
    [/hoat hoa|activates?/, ['activates']],
    [/duoc hoat hoa boi|activated by/, ['activated_by']],
    [/tac dong len dich|nham vao|targets?/, ['targets']],
    [/can thiet cho|bat buoc|required for|essential for/, ['required_for']],
    [/gay ra|dan den|causes?|leads? to/, ['causes']],
    [/thuc day|promotes?|enhances?/, ['promotes']],
    [/han che|kiem soat|limits?|restricts?/, ['limits']],
    [/dieu hoa|regulates?/, ['regulates']],
    [/anh huong den|modulates?/, ['modulates']],
    [/lien quan( voi| den)?|associated with|linked to/, ['associated']],
    [/mo phong|tai hien|models?|recapitulat/, ['models']],
    [/thuong gap hon o|enriched in/, ['enriched_in']],
    [/giup phan biet|distinguish/, ['distinguishes']],
    [/de nham voi|mistaken for|confused with/, ['confused_with']],
    [/tiet ra|secretes?/, ['secretes']],
    [/bom ra ngoai|exports?|efflux/, ['exports']],
    [/thuoc ve|la mot phan|part of/, ['part_of']],
    [/co the tien trien|progress(es)? to/, ['progresses_to']],
    [/tuong tac|interacts? with/, ['interacts']],
    [/bi han che boi|limited by/, ['limited_by']],
    [/duoc danh gia trong|evaluated in/, ['evaluated_in']],
    [/duoc dung tren|used on/, ['used_on']],
    [/nam trong|located in/, ['located_in']]
  ];

  /* Hai loại quan hệ nói ngược nhau. Giống bảng trong scripts/build_gaps.py. */
  var OPPOSITE = [
    ['detects', 'misses'], ['predicts', 'not_predict'], ['models', 'not_model'],
    ['increases_risk', 'decreases_risk'], ['increases_risk', 'no_effect'], ['increases_risk', 'not_predict'],
    ['decreases_risk', 'no_effect'], ['decreases_risk', 'no_effect_full'],
    ['prevents', 'no_effect'], ['prevents', 'no_effect_full'], ['confers', 'no_resistance'],
    ['recommended_for', 'not_recommended'], ['noninferior', 'not_noninferior'],
    ['limits', 'promotes'], ['inhibits', 'activates'], ['inhibits', 'promotes'],
    ['activates', 'no_effect'], ['improves', 'no_effect'], ['reduces', 'promotes'],
    ['penetrates', 'poor_penetrates'], ['treats', 'not_recommended'], ['required_for', 'no_effect']
  ];
  function opposites(rel) {
    var out = [];
    OPPOSITE.forEach(function (p) {
      if (p[0] === rel) out.push(p[1]);
      if (p[1] === rel) out.push(p[0]);
    });
    return out;
  }
  /* Câu đang phủ định: "không gây kháng", "does not detect". */
  var NEG = /(^| )(khong|chua|chang|it khi|hiem khi)( |$)|(^| )(does not|do not|did not|is not|are not|was not|were not|no longer|fails? to|never|cannot|can.?t)( |$)/;

  var T = {
    vi: {
      nav: 'Kiểm chứng', title: 'Kiểm chứng một câu khẳng định',
      lead: 'Gõ một câu khẳng định về bệnh lao. Trang đối chiếu câu đó với các quan hệ trong đồ thị kiến thức và hiện câu trích nguyên văn của bài báo. Trang chạy trong trình duyệt, không gửi câu của bạn ra ngoài.',
      ph: 'Ví dụ: Đột biến katG S315T gây kháng isoniazid.',
      run: 'Kiểm chứng', clear: 'Xóa',
      examples: 'Thử một câu có sẵn',
      how: 'Cách trang làm việc',
      howText: 'Trang nhận ra tên các khái niệm có trong câu, đoán loại quan hệ mà câu đang khẳng định qua từ khóa, rồi tìm các quan hệ nối những khái niệm đó trong đồ thị. Đây là so khớp từ ngữ, không phải hiểu câu. Kết luận bên dưới chỉ nói đồ thị có gì, không nói câu đúng hay sai. Hãy đọc câu trích và bài báo gốc trước khi sử dụng.',
      concepts: 'Khái niệm nhận ra được', claimed: 'Quan hệ câu đang khẳng định', claimedNo: 'không đoán được, nên trang hiện mọi quan hệ giữa các khái niệm này',
      negated: 'câu ở dạng phủ định',
      vSupport: 'Đồ thị ủng hộ câu này', vAgainst: 'Đồ thị nói ngược lại',
      vBoth: 'Đồ thị có cả hai chiều', vRelated: 'Đồ thị có nhắc tới, nhưng chưa đủ để kết luận',
      vNone: 'Đồ thị không có dữ liệu về câu này',
      sSupport: 'Ủng hộ', sAgainst: 'Ngược lại', sRelated: 'Liên quan',
      dSupport: 'Các quan hệ sau nói cùng chiều với câu.',
      dAgainst: 'Các quan hệ sau nói ngược chiều với câu.',
      dBoth: 'Hai nghiên cứu cho kết quả khác nhau về cùng một cặp khái niệm. Hãy đọc cả hai câu trích.',
      dRelated: 'Đồ thị có quan hệ giữa các khái niệm này nhưng không đúng ý câu đang khẳng định.',
      dNoneOne: 'Chỉ nhận ra một khái niệm trong câu. Hãy viết câu có hai khái niệm, ví dụ một thuốc và một kết cục.',
      dNoneZero: 'Không nhận ra khái niệm nào của đồ thị trong câu. Hãy dùng tên thuốc, tên gen, tên xét nghiệm hoặc tên thể bệnh.',
      dNonePair: 'Hai khái niệm này chưa có quan hệ nào nối thẳng trong đồ thị. Đồ thị chưa đầy đủ, nên điều này không có nghĩa là câu sai.',
      gaps: 'Xem các chỗ trống của đồ thị',
      conflict: 'Cặp khái niệm này có hai quan hệ trái chiều trong đồ thị.',
      reverse: 'Đồ thị ghi quan hệ này theo chiều ngược lại.',
      quote: 'Câu trích', evidence: 'Bằng chứng', reads: 'Bài đọc', openR: 'Mở bài đọc',
      abstract: 'chỉ có tóm tắt', human: 'chờ người duyệt', once: 'chưa đọc lại lần hai',
      note: 'Quan hệ do máy trích từ bài báo, chưa có người chuyên môn duyệt. Hãy đối chiếu câu trích và hướng dẫn hiện hành trước khi sử dụng.',
      more: 'Còn {n} quan hệ nữa giữa các khái niệm này, xem ở mục Đồ thị.',
      loading: 'Đang tải đồ thị…', fail: 'Không tải được đồ thị (assets/graph-data.js).'
    },
    en: {
      nav: 'Check a claim', title: 'Check a claim against the graph',
      lead: 'Type a statement about tuberculosis. The page matches it against the relations in the knowledge graph and shows the words of the paper behind each one. It runs in your browser and sends nothing out.',
      ph: 'For example: katG S315T confers resistance to isoniazid.',
      run: 'Check', clear: 'Clear',
      examples: 'Try a ready-made claim',
      how: 'How this page works',
      howText: 'The page finds the names of concepts in your sentence, guesses from keywords which relation the sentence asserts, and looks for relations joining those concepts in the graph. This is word matching, not understanding. The verdict below says only what the graph holds, not whether the sentence is true. Read the quotation and the paper before you use it.',
      concepts: 'Concepts found', claimed: 'Relation the sentence asserts', claimedNo: 'not recognised, so every relation between these concepts is shown',
      negated: 'the sentence is negative',
      vSupport: 'The graph supports this', vAgainst: 'The graph says the opposite',
      vBoth: 'The graph holds both sides', vRelated: 'The graph touches on this but does not settle it',
      vNone: 'The graph holds nothing on this',
      sSupport: 'Supports', sAgainst: 'Opposes', sRelated: 'Related',
      dSupport: 'These relations point the same way as the sentence.',
      dAgainst: 'These relations point the other way.',
      dBoth: 'Two studies disagree on the same pair of concepts. Read both quotations.',
      dRelated: 'The graph joins these concepts, but not in the way the sentence asserts.',
      dNoneOne: 'Only one concept was found. Write a sentence with two, such as a drug and an outcome.',
      dNoneZero: 'No concept of the graph was found in the sentence. Use a drug, gene, test or disease name.',
      dNonePair: 'No relation joins these two concepts in the graph. The graph is incomplete, so this does not mean the sentence is wrong.',
      gaps: 'See the gaps in the graph',
      conflict: 'This pair of concepts carries two relations that disagree.',
      reverse: 'The graph records this relation the other way round.',
      quote: 'Quotation', evidence: 'Evidence', reads: 'Readings', openR: 'Open the reading',
      abstract: 'abstract only', human: 'awaiting a reviewer', once: 'not read a second time',
      note: 'Relations are extracted from papers by machine and not reviewed by a specialist. Check the quotation and current guidelines before use.',
      more: '{n} more relations join these concepts; see the Graph page.',
      loading: 'Loading the graph…', fail: 'Could not load the graph (assets/graph-data.js).'
    }
  };
  function t(k) { var v = T[lang()][k]; return v === undefined ? (T.en[k] === undefined ? k : T.en[k]) : v; }

  var EXAMPLES = [
    { vi: 'Đột biến katG S315T gây kháng isoniazid.', en: 'katG S315T confers resistance to isoniazid.' },
    { vi: 'Xpert MTB/RIF bỏ sót lao ở người có kết quả soi đờm âm tính.', en: 'Xpert MTB/RIF misses smear-negative tuberculosis.' },
    { vi: 'Nhiễm HIV làm tăng nguy cơ mắc lao.', en: 'HIV infection raises the risk of tuberculosis.' },
    { vi: 'Vaccine BCG không phòng ngừa lao phổi ở người lớn.', en: 'BCG does not prevent pulmonary tuberculosis in adults.' }
  ];

  var G = null, loading = false, state = { q: '', done: null };

  function nodeOf(id) { return G.nodeById[id]; }
  function label(id) { var n = nodeOf(id); return n ? (n.label[lang()] || n.label.en) : id; }
  function relName(k) { var r = G.rel_types[k]; return r ? (r[lang()] || r.en) : k; }

  function prepare(g) {
    G = g;
    G.nodeById = {};
    g.nodes.forEach(function (n) { G.nodeById[n.id] = n; });
    G.byPair = {};
    g.edges.forEach(function (e) {
      if (!e.check || !e.check.quote) return;
      var key = [e.source, e.target].sort().join('|');
      (G.byPair[key] = G.byPair[key] || []).push(e);
    });
  }

  /* Loại quan hệ mà câu đang khẳng định, và câu có ở dạng phủ định không. */
  function claimOf(text) {
    var s = ' ' + bare(text).replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
    var rels = [];
    CUES.forEach(function (c) {
      if (c[0].test(s)) c[1].forEach(function (r) { if (rels.indexOf(r) < 0) rels.push(r); });
    });
    return { rels: rels, neg: NEG.test(s) };
  }

  /* Một quan hệ đứng về phía nào so với câu. */
  function side(e, claim) {
    /* Bảng OPPOSITE đã lo phần phủ định của loại quan hệ (phát hiện / bỏ sót),
       nên ở đây chỉ xét câu có phủ định hay không. */
    var neg = claim.neg;
    if (!claim.rels.length) return 'related';
    var want = claim.rels, against = [];
    want.forEach(function (r) { opposites(r).forEach(function (o) { if (against.indexOf(o) < 0) against.push(o); }); });
    if (want.indexOf(e.rel) >= 0) return neg ? 'against' : 'support';
    if (against.indexOf(e.rel) >= 0) return neg ? 'support' : 'against';
    return 'related';
  }

  /* Tìm thêm khái niệm bằng chính nhãn trong đồ thị. assets/ask-graph.js bỏ qua
     vài tên quá thông dụng như "lao", nên câu kiểu "HIV làm tăng nguy cơ mắc
     lao" chỉ còn một khái niệm; chỗ này bù lại, và chỉ dùng khi còn thiếu. */
  /* Vài cách gọi thông dụng mà nhãn trong đồ thị không có. */
  var EXTRA = {
    'pheno:active': ['benh lao', 'mac lao', 'bi lao', 'lao hoat dong', 'active tuberculosis', 'active tb'],
    'pheno:ltbi': ['lao tiem an', 'nhiem lao tiem an', 'latent tuberculosis'],
    'pheno:death': ['tu vong', 'death', 'mortality'],
    'struct:granuloma': ['u hat', 'granuloma']
  };

  function byLabel(text) {
    var s = ' ' + bare(text).replace(/[^a-z0-9]+/g, ' ').trim() + ' ', out = [];
    G.nodes.forEach(function (n) {
      var names = [n.label.vi, n.label.en].concat(n.aliases || []).concat(EXTRA[n.id] || []);
      for (var i = 0; i < names.length; i++) {
        var w = bare(names[i] || '').replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
        if (w.length >= 4 && s.indexOf(' ' + w + ' ') >= 0) { out.push({ id: n.id, len: w.length }); return; }
      }
    });
    out.sort(function (a, b) { return b.len - a.len; });
    return out.map(function (x) { return x.id; });
  }

  function check(text) {
    var ids = [];
    try { ids = (window.TB_ASK_GRAPH && window.TB_ASK_GRAPH.concepts(text)) || []; } catch (e) { ids = []; }
    byLabel(text).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); });
    ids = ids.slice(0, 6);
    var claim = claimOf(text);
    var out = { q: text, ids: ids, claim: claim, rows: [], extra: 0, pairs: [], verdict: 'none', conflict: false };
    if (ids.length < 2) return out;
    for (var i = 0; i < ids.length; i++) {
      for (var j = i + 1; j < ids.length; j++) {
        var key = [ids[i], ids[j]].sort().join('|'), group = G.byPair[key] || [];
        if (group.length) out.pairs.push({ a: ids[i], b: ids[j], n: group.length });
        group.forEach(function (e) { out.rows.push({ e: e, side: side(e, claim) }); });
      }
    }
    /* Cặp khái niệm mang hai quan hệ trái chiều: luôn báo, dù câu nói gì. */
    out.conflict = out.rows.some(function (r) {
      return out.rows.some(function (o) {
        return o !== r && [o.e.source, o.e.target].sort().join('|') === [r.e.source, r.e.target].sort().join('|') &&
          (opposites(r.e.rel).indexOf(o.e.rel) >= 0 || (r.e.see_also || []).indexOf(o.e.id) >= 0);
      });
    });
    var rank = { support: 0, against: 1, related: 2 };
    out.rows.sort(function (a, b) { return rank[a.side] - rank[b.side]; });
    if (out.rows.length > MAX_SHOW) { out.extra = out.rows.length - MAX_SHOW; out.rows = out.rows.slice(0, MAX_SHOW); }
    var has = { support: 0, against: 0, related: 0 };
    out.rows.forEach(function (r) { has[r.side]++; });
    out.verdict = !out.rows.length ? 'none'
      : has.support && has.against ? 'both'
      : has.support ? 'support' : has.against ? 'against' : 'related';
    return out;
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
  function flags(e) {
    var out = [];
    if ((e.check || {}).kind === 'abstract') out.push(t('abstract'));
    if (e.human_check) out.push(t('human'));
    if (e.second_read === false) out.push(t('once'));
    return out.map(function (x) { return '<span class="kg-flag">' + esc(x) + '</span>'; }).join(' ');
  }
  function rowHtml(r, ids) {
    var e = r.e, rev = ids.indexOf(e.source) < 0 && ids.indexOf(e.target) >= 0;
    var note = (e.note || {})[lang()] || (e.note || {}).en || '';
    return '<li class="vf-row vf-' + r.side + '">' +
      '<p class="vf-head"><span class="vf-tag">' + esc(t(r.side === 'support' ? 'sSupport' : r.side === 'against' ? 'sAgainst' : 'sRelated')) + '</span> ' +
      '<b>' + esc(label(e.source)) + '</b> <span class="kg-soft">' + esc(relName(e.rel)) + '</span> <b>' + esc(label(e.target)) + '</b></p>' +
      (rev ? '<p class="kg-soft">' + esc(t('reverse')) + '</p>' : '') +
      (note ? '<p>' + esc(note) + '</p>' : '') +
      '<blockquote class="kg-quote">' + esc(e.check.quote) + '</blockquote>' +
      '<p class="kg-ref">' + refLine(e) + '</p>' +
      ((e.evidence || {})[lang()] ? '<p class="kg-evi">' + esc(t('evidence')) + ': ' + esc(e.evidence[lang()]) + '</p>' : '') +
      (flags(e) ? '<p class="vf-flags">' + flags(e) + '</p>' : '') +
      (e.lessons && e.lessons.length ? '<p class="kg-soft">' + esc(t('reads')) + ': ' + lessonLinks(e.lessons) + '</p>' : '') +
      '</li>';
  }

  function resultHtml(r) {
    var why = r.verdict === 'none'
      ? (r.ids.length === 0 ? t('dNoneZero') : r.ids.length === 1 ? t('dNoneOne') : t('dNonePair'))
      : t('d' + r.verdict.charAt(0).toUpperCase() + r.verdict.slice(1));
    var h = '<section class="vf-out" aria-live="polite"><p class="vf-verdict vf-v-' + r.verdict + '">' +
      esc(t('v' + r.verdict.charAt(0).toUpperCase() + r.verdict.slice(1))) + '</p><p>' + esc(why) + '</p>';
    if (r.conflict && r.verdict !== 'both') h += '<p class="kg-flag">' + esc(t('conflict')) + '</p>';
    h += '<p class="kg-soft">' + esc(t('concepts')) + ': ' +
      (r.ids.length ? r.ids.map(function (i) { return esc(label(i)); }).join(', ') : '—') + '. ' +
      esc(t('claimed')) + ': ' +
      (r.claim.rels.length ? r.claim.rels.map(function (k) { return esc(relName(k)); }).join(', ') : esc(t('claimedNo'))) +
      (r.claim.neg ? ' (' + esc(t('negated')) + ')' : '') + '.</p>';
    if (r.rows.length) {
      h += '<ul class="vf-rows">' + r.rows.map(function (x) { return rowHtml(x, r.ids); }).join('') + '</ul>';
      if (r.extra) h += '<p class="kg-soft">' + esc(t('more').replace('{n}', r.extra)) + '</p>';
      h += '<p class="kg-flag vf-foot">' + esc(t('note')) + '</p>';
    } else {
      h += '<p><a href="#/gaps">' + esc(t('gaps')) + ' →</a></p>';
    }
    return h + '</section>';
  }

  function render() {
    $('#main').innerHTML =
      '<header class="page-head kg-head"><h1>' + esc(t('title')) + '</h1><p>' + esc(t('lead')) + '</p></header>' +
      '<form class="vf-form" id="vf-form"><label class="vf-label" for="vf-q">' + esc(t('title')) + '</label>' +
      '<textarea id="vf-q" rows="2" maxlength="400" placeholder="' + esc(t('ph')) + '">' + esc(state.q) + '</textarea>' +
      '<div class="vf-actions"><button type="submit" class="btn primary">' + esc(t('run')) + '</button>' +
      '<button type="button" class="kg-btn" id="vf-clear">' + esc(t('clear')) + '</button></div></form>' +
      '<p class="kg-soft vf-ex">' + esc(t('examples')) + ': ' + EXAMPLES.map(function (x, i) {
        return '<button type="button" class="vf-chip" data-ex="' + i + '">' + esc(x[lang()] || x.en) + '</button>';
      }).join(' ') + '</p>' +
      '<div id="vf-result"></div>' +
      '<details class="vf-how"><summary>' + esc(t('how')) + '</summary><p>' + esc(t('howText')) + '</p></details>';
    if (state.done) $('#vf-result').innerHTML = resultHtml(state.done);
    $('#vf-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      run($('#vf-q').value);
    });
    $('#vf-clear').addEventListener('click', function () {
      state = { q: '', done: null };
      $('#vf-q').value = ''; $('#vf-result').innerHTML = ''; $('#vf-q').focus();
    });
    $$('.vf-chip').forEach(function (b) {
      b.addEventListener('click', function () {
        var x = EXAMPLES[Number(b.dataset.ex)];
        $('#vf-q').value = x[lang()] || x.en;
        run($('#vf-q').value);
      });
    });
  }

  function run(text) {
    text = String(text || '').replace(/\s+/g, ' ').trim();
    if (text.length < 5) return;
    state.q = text;
    state.done = check(text);
    $('#vf-result').innerHTML = resultHtml(state.done);
    var out = $('.vf-out');
    if (out) out.scrollIntoView({ block: 'nearest' });
  }


  /* Câu hỏi hay câu khẳng định. Khung hỏi đáp dùng hàm này để biết khi nào nên
     tra thẳng trong đồ thị thay vì hỏi Claude. */
  var ASK = /(^| )(gi|nao|sao|the nao|bao nhieu|bao lau|khi nao|o dau|ai|lieu|co phai|phai khong|khong\?|vi sao|ra sao|cach nao|lam sao)( |$)|(^| )(what|how|why|which|when|who|where|whose|whether|does|do|did|is|are|was|were|can|could|should|would|will|may|might)( |$)/;
  function looksLikeClaim(text) {
    var s = String(text || '').trim();
    if (!s || /\?\s*$/.test(s)) return false;
    var b = ' ' + bare(s).replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
    if (ASK.test(b)) return false;
    return b.trim().split(' ').length >= 4;
  }

  /* Dùng cho khung hỏi đáp: tải đồ thị rồi trả về kết quả kiểm chứng. */
  function api(text) {
    var go = G ? Promise.resolve(true) : (window.TB_ASK_GRAPH ? window.TB_ASK_GRAPH.load() : Promise.reject());
    return go.then(function (ok) {
      if (!G) {
        if (!ok || !window.TB_GRAPH) throw new Error('no graph');
        prepare(window.TB_GRAPH);
      }
      var out = check(text);
      return { out: out, html: resultHtml(out), verdict: out.verdict, rows: out.rows.length };
    });
  }
  window.TB_VERIFY = { looksLikeClaim: looksLikeClaim, check: api, href: '#/check' };

  /* ---------- gắn vào thanh điều hướng và địa chỉ ---------- */
  function here() { return /^#\/check(\/|$)/.test(location.hash || ''); }
  function route() {
    if (!here()) return;
    if (!G) {
      if (window.TB_GRAPH && window.TB_ASK_GRAPH) {
        window.TB_ASK_GRAPH.load().then(function () { prepare(window.TB_GRAPH); route(); });
        return;
      }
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
  $$('.lang-switch button').forEach(function (b) { b.addEventListener('click', function () { setTimeout(route, 0); }); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(route, 0); });
  else setTimeout(route, 0);
})();
