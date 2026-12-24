/* Tìm quan hệ trong đồ thị kiến thức cho phần hỏi đáp (ask.js).
   Trình duyệt chỉ chọn MÃ quan hệ; phần chạy trên Cloudflare tự tải nội dung các
   quan hệ đó từ trang web. Không tìm được khái niệm nào thì trả về danh sách rỗng,
   và câu hỏi được trả lời từ bài đọc như trước. */
(function () {
  'use strict';
  var HERE = (document.currentScript && document.currentScript.src) || 'assets/ask-graph.js';
  var MAX = 18;

  function bare(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D'); }
  /* Whole words between spaces; Vietnamese marks and capitals are kept. */
  function words(s) {
    return ' ' + String(s || '').normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim() + ' ';
  }

  /* What a question asks for: words (no marks) → kinds of concept, kinds of relation. */
  var HINTS = [
    [/ (dot bien|gen|gene|genes|mutations?) /, ['gene', 'mutation'], ['confers', 'no_resistance']],
    [/ (thuoc|drugs?|khang sinh) /, ['drug'], []],
    [/ (phac do|regimens?) /, ['regimen'], []],
    [/ (xet nghiem|chan doan|tests?|assays?|diagnos\w+) /, ['method'], ['detects', 'misses', 'measures', 'used_on', 'recommended_for', 'distinguishes']],
    [/ (phat hien|bo sot|detects?|miss|misses) /, ['method'], ['detects', 'misses']],
    [/ (vaccine|vaccines|vac xin|vacxin) /, ['vaccine'], ['prevents']],
    [/ (te bao|cells?) /, ['cell'], []],
    [/ (thu nghiem|trials?) /, ['trial'], ['evaluated_in', 'noninferior', 'not_noninferior', 'better_than']],
    [/ (dong|lineages?) /, ['lineage'], ['enriched_in']],
    [/ (nguy co|risks?) /, ['risk'], ['increases_risk', 'decreases_risk', 'no_effect_full']],
    [/ (khang|resist\w*) /, [], ['confers', 'no_resistance', 'cross_res', 'masks', 'compensates']],
    [/ (khang cheo|cross resistance) /, [], ['cross_res']],
    [/ (bu tru|compensat\w+) /, [], ['compensates']],
    [/ (co che|dich tac dong|tac dong len|mechanisms?|targets?) /, ['mechanism'], ['targets', 'mechanism', 'activated_by', 'inhibits']],
    [/ (hoat hoa|activat\w+) /, [], ['activated_by', 'activates']],
    [/ (dieu tri|treat\w*) /, [], ['treats', 'recommended_for', 'not_recommended', 'improves']],
    [/ (tham|xam nhap|penetrat\w+) /, [], ['penetrates', 'poor_penetrates']],
    [/ (tuong tac|interact\w*) /, [], ['interacts', 'limits', 'reduces']],
    [/ (phong ngua|du phong|prevent\w*) /, [], ['prevents', 'decreases_risk']],
    [/ (khong kem|non inferior\w*|noninferior\w*) /, [], ['noninferior', 'not_noninferior']],
    [/ (gay ra|causes?) /, [], ['causes', 'promotes']]
  ];
  /* Shorter names readers use that the graph's own labels do not hold. */
  var EXTRA = {
    'spec:stool': ['mẫu phân', 'xét nghiệm phân', 'bệnh phẩm phân'],
    'struct:granuloma': ['u hạt', 'granulomas'], 'vac:m72': ['M72', 'vaccine M72', 'vắc xin M72']
  };
  /* Everyday words that are also a label ("phân" in "phân tích"). */
  var PLAIN = { 'phân': 1, 'gù': 1, 'máu': 1, 'người': 1, 'thỏ': 1, 'khỉ': 1 };
  /* A label such as "Vaccine BCG" is also known by what follows the first words. */
  var LEAD = /^(vaccine|định típ|phác đồ|thử nghiệm|đột biến|gen|xét nghiệm|kỹ thuật|phương pháp)\s+(?=\S*[A-Z0-9])/i;
  var STOP = {};
  ('the and for with are that this what how why which when who does can not from into than '
   + 'nao gi sao the nhung cac cho cua voi trong khi khong duoc mot bao nhieu lam den nguoi benh lao tuberculosis '
   + 'thuoc gen dot bien xet nghiem phac do hay hoac ra').split(' ').forEach(function (w) { STOP[w] = 1; });

  var G = null, NAMES = [], EDGES = {}, BY = {}, TEXT = {}, DF = {}, DEG = {};

  function prepare(g) {
    G = g; NAMES = []; EDGES = {}; BY = {}; TEXT = {}; DF = {}; DEG = {};
    var groups = (window.TB_ALIASES || []).map(function (a) { return a.map(function (x) { return words(x).toLowerCase(); }); });
    g.nodes.forEach(function (n) {
      EDGES[n.id] = [];
      var raw = [n.short].concat(n.aliases || []);
      ['vi', 'en'].forEach(function (k) {
        var s = String(n.label[k] || '').replace(/\([^)]*\)/g, ' ');
        raw.push(s); raw.push(s.trim().replace(LEAD, ''));
        s.split(/\s+hay\s+|\s+\/\s+/).forEach(function (x) { raw.push(x); });
      });
      raw = raw.concat(EXTRA[n.id] || []);
      if (n.ids && n.ids.locus) raw.push(n.ids.locus);
      var seen = {}, add = function (w, exact) {
        var t = w.trim(); if (t.length < 2 || seen[w] || PLAIN[t.toLowerCase()]) return; seen[w] = 1;
        NAMES.push({ id: n.id, type: n.type, w: w, low: w.toLowerCase(), bare: bare(w.toLowerCase()), exact: exact });
      };
      raw.forEach(function (x) {
        if (!x) return;
        var w = words(x), t = w.trim();
        /* Two letters ("AM", "NO") only count when typed exactly so. */
        add(w, t.length <= 2);
        if (t.length < 3) return;
        groups.forEach(function (a) { if (a.indexOf(w.toLowerCase()) > -1) a.forEach(function (y) { add(y, false); }); });
      });
    });
    NAMES.sort(function (a, b) { return b.w.length - a.w.length; });
    var label = {}; g.nodes.forEach(function (n) { label[n.id] = n.label.vi + ' ' + n.label.en + ' ' + (n.aliases || []).join(' '); });
    g.edges.forEach(function (e) {
      /* The question box shows the words of a paper, so a relation needs them. */
      if (!e.check || !e.check.quote || !e.checked_against_source) return;
      BY[e.id] = e; EDGES[e.source].push(e); if (e.target !== e.source) EDGES[e.target].push(e);
      var set = {};
      bare(words([e.note.vi, e.note.en, e.check.quote, label[e.source], label[e.target]].join(' ')).toLowerCase()).trim().split(' ').forEach(function (w) { set[w] = 1; });
      TEXT[e.id] = set;
      for (var k in set) DF[k] = (DF[k] || 0) + 1;
    });
    g.nodes.forEach(function (n) { DEG[n.id] = EDGES[n.id].length; });
  }

  /* Concepts named in the question, longest name first. */
  function concepts(q) {
    var w = words(q), low = w.toLowerCase(), marked = bare(low) !== low, b = bare(low), found = {}, rest = b, i, n, text;
    var spans = [];
    for (i = 0; i < NAMES.length; i++) {
      n = NAMES[i];
      text = n.exact ? w : marked ? low : b;
      var name = n.exact ? n.w : marked ? n.low : n.bare, at = text.indexOf(name);
      if (at < 0) continue;
      /* Unless in capitals, these are also common Vietnamese words (đợt, làm, mắc, lại, nét). */
      if (/^ (dot|lam|vot|mac|lai|net|fair) $/.test(name) && w.indexOf(name.toUpperCase()) < 0) continue;
      var free = spans.every(function (s) { return at + name.length - 1 <= s[0] || at >= s[1] - 1 || (at === s[0] && name.length === s[1] - s[0]) ||
          /* "kháng rifampicin" names the resistance and the drug. */
          (n.type === 'drug' && s[2] === 'phenotype' && at >= s[0] && at + name.length <= s[1]); });
      if (!free) continue;
      spans.push([at, at + name.length, n.type]);
      found[n.id] = 1;
      rest = rest.split(n.bare).join('  ');
    }
    return { ids: Object.keys(found), rest: rest, all: b };
  }

  function pick(q) {
    if (!G) return [];
    var c = concepts(q), on = {}, total = Object.keys(BY).length;
    if (!c.ids.length) return [];
    c.ids.forEach(function (id) { on[id] = 1; });
    var types = {}, rels = {};
    HINTS.forEach(function (h) { if (h[0].test(c.all)) { h[1].forEach(function (t) { types[t] = 1; }); h[2].forEach(function (r) { rels[r] = 1; }); } });
    var type = {}; G.nodes.forEach(function (n) { type[n.id] = n.type; });
    /* The kind already named is not the kind asked for: "đột biến Rv0678 … thuốc nào". */
    var left = {}, own = {}; c.ids.forEach(function (id) { own[type[id]] = 1; if (type[id] === 'gene' || type[id] === 'mutation') own.gene = own.mutation = 1; });
    Object.keys(types).forEach(function (k) { if (!own[k]) left[k] = 1; });
    if (Object.keys(left).length) types = left;
    var toks = {}; c.rest.trim().split(/\s+/).forEach(function (w) { if (w.length > 2 && !STOP[w]) toks[w] = 1; });
    var idf = function (n) { return Math.log(1 + total / (1 + n)); };
    var score = {}, why = {};

    function plus(e, far) {
      var s = 0, w;
      for (w in toks) if (TEXT[e.id][w]) s += 0.35 * idf(DF[w]);
      if (rels[e.rel]) s += 3;
      if (far && types[type[far]]) s += 2.5;
      if (e.second_read === false) s -= 0.4;
      return s;
    }
    function put(e, s) { if (!(score[e.id] >= s)) score[e.id] = s; }

    c.ids.forEach(function (id) {
      EDGES[id].forEach(function (e) {
        var far = e.source === id ? e.target : e.source, s = idf(DEG[id]);
        if (on[far]) s += idf(DEG[far]) + 4;
        put(e, s + plus(e, far)); why[e.id] = far;
      });
    });
    /* Two concepts joined through a third: keep both halves together. */
    var i, j;
    for (i = 0; i < c.ids.length; i++) for (j = i + 1; j < c.ids.length; j++) {
      var near = {};
      EDGES[c.ids[i]].forEach(function (e) { var x = e.source === c.ids[i] ? e.target : e.source; if (!on[x] && DEG[x] < 60) (near[x] = near[x] || []).push(e); });
      EDGES[c.ids[j]].forEach(function (e) {
        var x = e.source === c.ids[j] ? e.target : e.source;
        (near[x] || []).forEach(function (f) { var s = 1.5 + 0.5 * idf(DEG[x]); put(e, score[e.id] + s); put(f, score[f.id] + s); });
      });
    }
    /* One step further when the question asks for another kind of concept,
       such as mutation → drug → test. */
    var first = Object.keys(score).sort(function (a, b) { return score[b] - score[a]; }).slice(0, 10);
    first.forEach(function (id) {
      if (!rels[BY[id].rel]) return;
      var x = why[id]; if (on[x]) return;
      EDGES[x].forEach(function (e) {
        var y = e.source === x ? e.target : e.source;
        if (score[e.id] !== undefined || !types[type[y]] || type[y] === type[x] || own[type[y]] || !rels[e.rel]) return;
        put(e, Math.min(score[id] - 0.1, 0.5 * score[id] + plus(e, y)));
      });
    });

    var out = Object.keys(score).sort(function (a, b) { return score[b] - score[a] || (a < b ? -1 : 1); });
    var best = out.length ? score[out[0]] : 0;
    out = out.filter(function (id) { return score[id] >= 0.4 * best; }).slice(0, MAX);
    /* Never show one side of a disagreement alone. */
    out.slice().forEach(function (id) { (BY[id].see_also || []).forEach(function (o) { if (BY[o] && out.indexOf(o) < 0) out.push(o); }); });
    return out.slice(0, MAX + 6);
  }

  var wait = null;
  function load() {
    if (G) return Promise.resolve(true);
    if (window.TB_GRAPH) { prepare(window.TB_GRAPH); return Promise.resolve(true); }
    if (wait) return wait;
    wait = new Promise(function (done) {
      var s = document.createElement('script');
      s.src = HERE.replace(/ask-graph\.js/, 'graph-data.js');
      s.onload = function () { try { prepare(window.TB_GRAPH); done(true); } catch (e) { G = null; done(false); } };
      s.onerror = function () { wait = null; done(false); };
      document.body.appendChild(s);
    });
    return wait;
  }
  window.TB_ASK_GRAPH = { load: load, pick: pick, concepts: function (q) { return concepts(q).ids; } };
})();
