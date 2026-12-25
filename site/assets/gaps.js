/* Chỗ trống trong đồ thị kiến thức.
   Tệp này đứng riêng như assets/graph.js và assets/who-cat.js: tự thêm mục vào
   thanh điều hướng, tự vẽ vào #main khi địa chỉ là #/gaps, và chỉ tải
   gaps-data.js khi mở trang đó. Dùng lại lớp CSS kg-* của trang Đồ thị. */
(function () {
  'use strict';
  var HERE = (document.currentScript && document.currentScript.src) || 'assets/gaps.js';
  var ROWS = 20;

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
  function norm(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  }
  function num(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, lang() === 'vi' ? '.' : ','); }

  var T = {
    vi: {
      nav: 'Chỗ trống', title: 'Chỗ trống trong đồ thị kiến thức',
      lead: 'Trang này không trả lời câu hỏi chuyên môn. Trang chỉ ra những chỗ đồ thị còn mỏng, để người biên soạn biết nên đọc thêm bài nào và người duyệt biết nên xem lại quan hệ nào trước.',
      tab1: 'Cặp khái niệm chưa nối', tab2: 'Quan hệ trái chiều', tab3: 'Quan hệ cần củng cố',
      lead1: 'Hai khái niệm cùng nối với nhiều khái niệm thứ ba nhưng chưa có quan hệ nào nối thẳng. Đây có thể là một mối liên hệ chưa được trích, cũng có thể là hai khái niệm vốn không liên quan. Cặp nào còn xuất hiện chung trong một bài đọc thì xếp lên trước.',
      lead2: 'Cùng một cặp khái niệm nhưng hai quan hệ nói ngược nhau. Cặp đã đánh dấu là đã được rà và trang hỏi đáp luôn hiện cả hai chiều. Cặp chưa đánh dấu cần người chuyên môn xem: có thể hai nghiên cứu thật sự khác nhau, cũng có thể một trong hai quan hệ trích sai.',
      lead3: 'Quan hệ chỉ dựa vào một bài báo. Xếp lên trước là quan hệ nằm trong nhiều bài đọc, quan hệ chỉ trích được từ phần tóm tắt, quan hệ chưa đọc lại lần hai, quan hệ đang chờ người chuyên môn xem và quan hệ có bằng chứng từ phòng thí nghiệm hoặc động vật.',
      search: 'Tìm theo tên khái niệm…', allTopics: 'Tất cả chủ đề', allWhy: 'Tất cả lý do', reset: 'Đặt lại',
      rows1: 'cặp', rows2: 'cặp', rows3: 'quan hệ', none: 'Không có mục nào khớp.',
      prev: '← Trước', next: 'Sau →', page: 'Trang', of: 'trên',
      via: 'Cùng nối với', shared: 'khái niệm chung', bothIn: 'Cùng xuất hiện trong bài',
      marked: 'Đã đánh dấu', unmarked: 'Chưa đánh dấu, cần xem lại',
      quote: 'Câu trích', evidence: 'Bằng chứng', reads: 'Bài đọc', openR: 'Mở bài đọc',
      whyAbstract: 'chỉ có tóm tắt', whyHuman: 'chờ người duyệt', whyOnce: 'chưa đọc lại lần hai',
      whyWeak: 'bằng chứng tiền lâm sàng', whyTerm: 'thuật ngữ cần xác nhận',
      note: 'Quan hệ do máy trích, chưa có người chuyên môn duyệt.',
      counts: function (m) {
        return 'Đồ thị có ' + num(m.nodes) + ' khái niệm và ' + num(m.edges) + ' quan hệ. ' +
          num(m.single) + ' quan hệ chỉ dựa vào một bài báo, ' + num(m.abstract) +
          ' quan hệ chỉ trích được từ tóm tắt, ' + num(m.human) + ' quan hệ đang chờ người chuyên môn xem.';
      },
      shown: function (n, all) { return 'Hiện ' + num(n) + ' mục xếp trước nhất trong ' + num(all) + '.'; },
      loading: 'Đang tải dữ liệu…', fail: 'Không tải được dữ liệu (assets/gaps-data.js).'
    },
    en: {
      nav: 'Gaps', title: 'Gaps in the knowledge graph',
      lead: 'This page does not answer clinical questions. It shows where the graph is still thin, so that whoever writes it knows what to read next and whoever reviews it knows which relations to look at first.',
      tab1: 'Concept pairs not joined', tab2: 'Relations that disagree', tab3: 'Relations on one paper',
      lead1: 'Two concepts that both link to many of the same third concepts, with no relation joining them directly. This may be a link nobody has extracted yet, or two concepts that are simply unrelated. Pairs that also appear together in a reading come first.',
      lead2: 'The same pair of concepts carries two relations that say opposite things. A marked pair has been reviewed, and the question box always shows both sides. An unmarked pair needs a specialist: the two studies may genuinely differ, or one relation may be wrong.',
      lead3: 'Relations that rest on a single paper. First come those used in several readings, those quoted from an abstract alone, those not yet read a second time, those awaiting a specialist, and those whose evidence is from the laboratory or from animals.',
      search: 'Search a concept name…', allTopics: 'All topics', allWhy: 'All reasons', reset: 'Reset',
      rows1: 'pairs', rows2: 'pairs', rows3: 'relations', none: 'Nothing matches.',
      prev: '← Previous', next: 'Next →', page: 'Page', of: 'of',
      via: 'Both link to', shared: 'shared concepts', bothIn: 'Together in reading',
      marked: 'Marked', unmarked: 'Not marked, needs review',
      quote: 'Quotation', evidence: 'Evidence', reads: 'Readings', openR: 'Open the reading',
      whyAbstract: 'abstract only', whyHuman: 'awaiting a reviewer', whyOnce: 'not read a second time',
      whyWeak: 'preclinical evidence', whyTerm: 'term to confirm',
      note: 'Relations are extracted by machine and not reviewed by a specialist.',
      counts: function (m) {
        return 'The graph holds ' + num(m.nodes) + ' concepts and ' + num(m.edges) + ' relations. ' +
          num(m.single) + ' rest on a single paper, ' + num(m.abstract) + ' are quoted from an abstract alone, and ' +
          num(m.human) + ' await a specialist.';
      },
      shown: function (n, all) { return 'Showing the ' + num(n) + ' highest-ranked of ' + num(all) + '.'; },
      loading: 'Loading the data…', fail: 'Could not load the data (assets/gaps-data.js).'
    }
  };
  function t(k) { var v = T[lang()][k]; return v === undefined ? (T.en[k] === undefined ? k : T.en[k]) : v; }

  var D = null, rows = [], loading = false;
  var state = { tab: 1, q: '', topic: '', why: '', page: 1 };
  var WHY = { abstract: 'whyAbstract', human: 'whyHuman', once: 'whyOnce', weak: 'whyWeak', term: 'whyTerm' };

  function label(id) {
    var n = D.nodes[id];
    return n ? (n.label[lang()] || n.label.en) : id;
  }
  function relName(k) {
    var r = D.rel_types[k];
    return r ? (r[lang()] || r.en) : k;
  }
  function topicOf(id) { var n = D.nodes[id]; return n ? n.topic : ''; }
  function dot(id) {
    var c = D.topics[topicOf(id)];
    return c ? '<i class="kg-dot" style="background:' + esc(c.color[0]) + '"></i>' : '';
  }
  function hay(r) {
    var s = [r.a, r.b].map(function (x) { return (D.nodes[x] ? D.nodes[x].label.vi + ' ' + D.nodes[x].label.en : x); }).join(' ');
    if (r.note) s += ' ' + r.note + ' ' + (r.note_en || '');
    if (r.rel) s += ' ' + relName(r.rel);
    return norm(s);
  }

  function list() { return state.tab === 1 ? D.pairs : state.tab === 2 ? D.opposite : D.thin; }

  function filter() {
    var q = norm(state.q).replace(/\s+/g, ' ').trim();
    rows = list().filter(function (r) {
      if (state.topic && topicOf(r.a) !== state.topic && topicOf(r.b) !== state.topic) return false;
      if (state.tab === 3 && state.why && (r.why || []).indexOf(state.why) < 0) return false;
      if (!q) return true;
      var h = hay(r);
      return q.split(' ').every(function (w) { return h.indexOf(w) >= 0; });
    });
  }

  function lessonLinks(ids) {
    return (ids || []).map(function (id) {
      return '<a href="#/lesson/' + esc(id) + '" title="' + esc(t('openR')) + '">' + esc(id) + '</a>';
    }).join(', ');
  }
  function refLine(ref) {
    if (!ref || !ref.t) return '';
    var links = [];
    if (ref.pmid) links.push('<a href="https://pubmed.ncbi.nlm.nih.gov/' + encodeURIComponent(ref.pmid) + '/" target="_blank" rel="noopener">PMID ' + esc(ref.pmid) + '</a>');
    if (ref.doi) links.push('<a href="https://doi.org/' + encodeURI(ref.doi) + '" target="_blank" rel="noopener">DOI</a>');
    return esc(ref.t) + (links.length ? ' · ' + links.join(' · ') : '');
  }
  function pairHead(a, b, mid) {
    return '<p class="gp-pair">' + dot(a) + '<b>' + esc(label(a)) + '</b>' +
      '<span class="kg-soft">' + esc(mid) + '</span>' + dot(b) + '<b>' + esc(label(b)) + '</b></p>';
  }

  function rowPair(r) {
    return '<li>' + pairHead(r.a, r.b, ' ? ') +
      '<p class="kg-soft">' + esc(t('via')) + ' ' + r.n + ' ' + esc(t('shared')) + ': ' +
      r.via.map(function (v) { return esc(label(v)); }).join(', ') + '</p>' +
      (r.lessons.length ? '<p class="kg-soft">' + esc(t('bothIn')) + ': ' + lessonLinks(r.lessons) + '</p>' : '') + '</li>';
  }

  function sideOf(id) {
    var e = D.edges[id];
    if (!e) return '';
    return '<div class="gp-side"><p>' + esc(relName(e.rel)) + (e.abstract ? ' <span class="kg-soft">(' + esc(t('whyAbstract')) + ')</span>' : '') + '</p>' +
      (e.note ? '<p>' + esc(lang() === 'vi' ? e.note : (e.note_en || e.note)) + '</p>' : '') +
      (e.quote ? '<blockquote class="kg-quote">' + esc(e.quote) + '</blockquote>' : '') +
      '<p class="kg-ref">' + refLine(e.ref) + '</p>' +
      (e.lessons && e.lessons.length ? '<p class="kg-soft">' + esc(t('reads')) + ': ' + lessonLinks(e.lessons) + '</p>' : '') +
      '</div>';
  }

  function rowOpposite(r) {
    return '<li>' + pairHead(r.a, r.b, ' ↔ ') +
      '<p><span class="kg-flag' + (r.marked ? ' gp-ok' : '') + '">' + esc(r.marked ? t('marked') : t('unmarked')) + '</span></p>' +
      '<div class="gp-two">' + sideOf(r.e) + sideOf(r.f) + '</div></li>';
  }

  function rowThin(r) {
    return '<li>' + pairHead(r.a, r.b, ' ' + relName(r.rel) + ' ') +
      ((r.why || []).length ? '<p class="gp-why">' + r.why.map(function (w) {
        return '<span class="kg-flag">' + esc(t(WHY[w] || w)) + '</span>';
      }).join(' ') + '</p>' : '') +
      (r.note ? '<p>' + esc(lang() === 'vi' ? r.note : (r.note_en || r.note)) + '</p>' : '') +
      (r.quote ? '<blockquote class="kg-quote">' + esc(r.quote) + '</blockquote>' : '') +
      '<p class="kg-ref">' + refLine(r.ref) + '</p>' +
      (r.evidence ? '<p class="kg-evi">' + esc(t('evidence')) + ': ' + esc(lang() === 'vi' ? r.evidence : (r.evidence_en || r.evidence)) + '</p>' : '') +
      (r.human ? '<p class="kg-soft">' + esc(r.human) + '</p>' : '') +
      (r.lessons.length ? '<p class="kg-soft">' + esc(t('reads')) + ': ' + lessonLinks(r.lessons) + '</p>' : '') +
      '</li>';
  }

  function pager(page, pages) {
    if (pages < 2) return '';
    return '<div class="kg-pager"><button type="button" class="kg-btn" data-go="-1"' + (page < 2 ? ' disabled' : '') + '>' +
      esc(t('prev')) + '</button><label>' + esc(t('page')) + ' <input type="number" min="1" max="' + pages + '" value="' + page + '"> ' +
      esc(t('of')) + ' ' + num(pages) + '</label><button type="button" class="kg-btn" data-go="1"' + (page >= pages ? ' disabled' : '') + '>' +
      esc(t('next')) + '</button></div>';
  }

  function drawList(which) {
    var el = $('#gp-list');
    if (!el) return;
    var pages = Math.max(1, Math.ceil(rows.length / ROWS));
    state.page = Math.max(1, Math.min(pages, state.page));
    el.style.minHeight = which ? el.offsetHeight + 'px' : '';
    var all = list().length, total = state.tab === 3 ? D.meta.single : all;
    var h = '<div class="kg-tablehead"><h2>' + esc(t('tab' + state.tab)) + '</h2><span class="kg-soft">' +
      num(rows.length) + ' ' + esc(t('rows' + state.tab)) + '</span></div>' +
      '<p class="kg-soft">' + esc(t('lead' + state.tab)) + '</p>' +
      (all < total ? '<p class="kg-soft">' + esc(t('shown')(all, total)) + '</p>' : '');
    if (!rows.length) h += '<p class="kg-empty">' + esc(t('none')) + '</p>';
    else {
      var draw = state.tab === 1 ? rowPair : state.tab === 2 ? rowOpposite : rowThin;
      h += '<ul class="gp-rows">' + rows.slice((state.page - 1) * ROWS, state.page * ROWS).map(draw).join('') + '</ul>' +
        pager(state.page, pages);
    }
    el.innerHTML = h;
    var p = $('.kg-pager', el);
    if (p) {
      $$('button', p).forEach(function (b) {
        b.addEventListener('click', function () { state.page += Number(b.dataset.go); drawList(b.dataset.go); });
      });
      $('input', p).addEventListener('change', function () {
        state.page = Math.max(1, Math.min(pages, Math.round(Number(this.value)) || 1));
        drawList('in');
      });
      if (which) {
        var f = which === 'in' ? $('.kg-pager input', el) : $('.kg-pager button[data-go="' + which + '"]', el);
        if (f && f.disabled) f = $('.kg-pager button:not(:disabled)', el);
        if (f) f.focus({ preventScroll: true });
      }
    }
  }

  function render() {
    filter();
    var topics = Object.keys(D.topics);
    $('#main').innerHTML =
      '<header class="page-head kg-head"><h1>' + esc(t('title')) + '</h1><p>' + esc(t('lead')) + '</p>' +
      '<p class="kg-soft">' + esc(t('counts')(D.meta)) + '</p></header>' +
      '<div class="gp-tabs" role="tablist">' + [1, 2, 3].map(function (i) {
        return '<button type="button" role="tab" class="kg-btn' + (state.tab === i ? ' gp-on' : '') +
          '" aria-selected="' + (state.tab === i) + '" data-tab="' + i + '">' + esc(t('tab' + i)) +
          ' <span class="kg-soft">' + num((i === 1 ? D.pairs : i === 2 ? D.opposite : D.thin).length) + '</span></button>';
      }).join('') + '</div>' +
      '<div class="kg-bar"><input type="search" id="gp-q" value="' + esc(state.q) + '" placeholder="' + esc(t('search')) + '" aria-label="' + esc(t('search')) + '">' +
      '<select id="gp-topic" aria-label="' + esc(t('allTopics')) + '"><option value="">' + esc(t('allTopics')) + '</option>' +
      topics.map(function (k) {
        return '<option value="' + esc(k) + '"' + (state.topic === k ? ' selected' : '') + '>' + esc(D.topics[k][lang()] || D.topics[k].en) + '</option>';
      }).join('') + '</select>' +
      (state.tab === 3 ? '<select id="gp-why" aria-label="' + esc(t('allWhy')) + '"><option value="">' + esc(t('allWhy')) + '</option>' +
        Object.keys(WHY).map(function (k) {
          return '<option value="' + esc(k) + '"' + (state.why === k ? ' selected' : '') + '>' + esc(t(WHY[k])) + '</option>';
        }).join('') + '</select>' : '') +
      '<button type="button" class="kg-btn" id="gp-reset">' + esc(t('reset')) + '</button></div>' +
      '<section id="gp-list"></section>' +
      '<p class="kg-flag gp-foot">' + esc(t('note')) + '</p>';
    drawList();
    $$('.gp-tabs button').forEach(function (b) {
      b.addEventListener('click', function () {
        state.tab = Number(b.dataset.tab); state.page = 1; state.why = '';
        location.hash = '#/gaps/' + state.tab;
      });
    });
    var timer;
    $('#gp-q').addEventListener('input', function () {
      var v = this.value;
      clearTimeout(timer);
      timer = setTimeout(function () { state.q = v; state.page = 1; filter(); drawList(); }, 150);
    });
    $('#gp-topic').addEventListener('change', function () { state.topic = this.value; state.page = 1; filter(); drawList(); });
    var w = $('#gp-why');
    if (w) w.addEventListener('change', function () { state.why = this.value; state.page = 1; filter(); drawList(); });
    $('#gp-reset').addEventListener('click', function () {
      state = { tab: state.tab, q: '', topic: '', why: '', page: 1 };
      render();
    });
  }

  /* ---------- gắn vào thanh điều hướng và địa chỉ ---------- */
  function here() { return /^#\/gaps(\/|$)/.test(location.hash || ''); }
  function addNav() {
    var nav = $('#nav');
    if (!nav) return;
    var a = $('#nav a.gp-nav');
    if (!a) {
      a = document.createElement('a');
      a.className = 'gp-nav';
      a.href = '#/gaps';
      nav.appendChild(a);
    }
    a.textContent = t('nav');
    a.className = 'gp-nav' + (here() ? ' active' : '');
  }
  function route() {
    addNav();
    if (!here()) return;
    if (!D) {
      if (window.TB_GAPS) D = window.TB_GAPS;
      else {
        $('#main').innerHTML = '<p class="kg-empty">' + esc(t('loading')) + '</p>';
        if (loading) return;
        loading = true;
        var s = document.createElement('script');
        s.src = HERE.replace(/gaps\.js/, 'gaps-data.js');
        s.onload = function () { loading = false; route(); };
        s.onerror = function () { loading = false; if (here()) $('#main').innerHTML = '<p class="kg-empty">' + esc(t('fail')) + '</p>'; };
        document.body.appendChild(s);
        return;
      }
    }
    var want = Number((location.hash || '').split('/')[2]);
    if (want >= 1 && want <= 3 && want !== state.tab) { state.tab = want; state.page = 1; state.why = ''; }
    render();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', function () { setTimeout(route, 0); });
  $$('.lang-switch button').forEach(function (b) { b.addEventListener('click', function () { setTimeout(route, 0); }); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(route, 0); });
  else setTimeout(route, 0);
})();
