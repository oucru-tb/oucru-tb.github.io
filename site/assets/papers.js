/* Bài báo mới về lao, lấy từ PubMed mỗi tuần.

   Dữ liệu nằm ở assets/papers-data.js, do scripts/build_site.py tạo từ thư mục
   papers/. Trang này chỉ hiển thị, không gọi PubMed.

   #/papers          bài của hai tuần gần nhất
   #/papers/archive  kho lưu trữ: mọi bài cũ hơn, không bài nào bị xóa
   #/papers/mark     chọn bài đã gộp vào khóa học và tạo sẵn dòng cho papers/merged.txt

   Nhãn "Mới" dành cho bài người đọc chưa thấy: mã các bài đã hiện được lưu trong
   trình duyệt. Lần đầu mở trang, đó là bài vào PubMed trong 7 ngày trước lần quét. */
(function () {
  'use strict';
  var D = window.TB_PAPERS;
  if (!D || !D.items || !D.items.length) return;
  var HREF = '#/papers', KEY = 'tb-papers-seen';
  var EDIT = 'https://github.com/oucru-tb/oucru-tb.github.io/edit/main/papers/merged.txt';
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
  function bare(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }

  var T = {
    vi: {
      nav: 'Bài báo mới', title: 'Bài báo mới về bệnh lao',
      lead: 'Các bài nghiên cứu và tổng quan về bệnh lao vừa có trên PubMed, chọn từ các tạp chí nhóm Q1. Danh sách được cập nhật mỗi thứ Hai. Sau hai tuần, bài được chuyển sang mục Lưu trữ.',
      updated: 'Cập nhật lần cuối', stale: 'Danh sách chưa được cập nhật trong hơn hai tuần. Có thể có bài mới chưa hiện ở đây.',
      find: 'Tìm theo tên bài, tạp chí, tác giả', all: 'Mọi loại bài', fresh: 'Chỉ bài chưa xem',
      week: 'Tuần', papers: 'bài', shown: 'Đang hiện {n} trên {m} bài', none: 'Không có bài nào phù hợp.',
      isNew: 'Mới', etal: 'và cộng sự', free: 'Toàn văn miễn phí', home: 'bài báo mới về bệnh lao', see: 'Xem tất cả',
      kinds: { guideline: 'Hướng dẫn', synthesis: 'Tổng quan hệ thống', trial: 'Thử nghiệm lâm sàng', protocol: 'Đề cương nghiên cứu', review: 'Tổng quan', case: 'Ca bệnh', study: 'Nghiên cứu khác' },
      tabNew: 'Hai tuần gần nhất', tabOld: 'Lưu trữ', merged: 'Đã gộp', mergedIn: 'Đã gộp vào bài', notMerged: 'Chưa gộp', retracted: 'Đã bị rút',
      markTitle: 'Đánh dấu bài đã gộp', markLead: 'Chọn các bài báo đã gộp vào nội dung khóa học, chép các dòng bên dưới, dán vào cuối tệp papers/merged.txt trên GitHub rồi lưu. Sau vài phút, trang web hiện nhãn "Đã gộp" cạnh các bài này.',
      pick: 'Chọn', into: 'Gộp vào bài đọc (mã bài, có thể để trống)', copy: 'Chép', copied: 'Đã chép', open: 'Mở tệp trên GitHub', picked: 'Đã chọn {n} bài',
      field: 'Chuyên ngành', allFields: 'Tất cả', sort: 'Sắp xếp', noField: 'Chưa xếp được chuyên ngành', cites: 'trích dẫn/bài',
      sorts: { week: 'Tuần mới nhất trước', cites: 'Trích dẫn trung bình mỗi bài', sjr: 'Điểm SJR', field: 'Nhóm theo chuyên ngành' },
      fields: { 'public': 'Y tế công cộng và dịch tễ', clinical: 'Lâm sàng và điều trị', diagnosis: 'Chẩn đoán', drug: 'Dược lý và phát triển thuốc', resistance: 'Kháng thuốc', micro: 'Vi sinh', molecular: 'Sinh học phân tử', genomics: 'Hệ gen và tin sinh học', immunology: 'Miễn dịch và vắc-xin' },
      metric: '"Trích dẫn/bài" là số trích dẫn trung bình mỗi bài của tạp chí trong 2 năm (Cites / Doc. 2 years, SCImago {y}). Chỉ số này có cách tính gần với impact factor nhưng dùng dữ liệu Scopus, nên không trùng với impact factor chính thức của Clarivate. Với tạp chí đăng nhiều thư và xã luận như Lancet, chỉ số này thường thấp hơn impact factor nhiều; khi đó nên xem thêm điểm SJR. Chuyên ngành được xếp tự động theo từ khóa trong tên bài, tóm tắt và từ khóa của bài, mỗi bài thuộc tối đa hai chuyên ngành và có thể chưa chính xác.',
      upTitle: 'Cập nhật từ bài báo mới', upJump: 'cập nhật mới', upOn: 'Cập nhật ngày',
      upNote: 'Phần này bổ sung các nghiên cứu mới, không thay đổi nội dung bài đọc ở trên. Các tóm tắt do AI soạn từ phần tóm tắt (abstract) của bài báo, chưa dựa trên toàn văn. Hãy đọc bài gốc trước khi trích dẫn hoặc áp dụng.',
      foot: 'Tạp chí được chọn thuộc nhóm Q1 theo bảng xếp hạng SJR {y} và có điểm SJR từ 1,5 trở lên, cộng thêm một số tạp chí Q1 chuyên về nhiễm khuẩn, trừ nhà xuất bản MDPI và Frontiers. Trong mỗi tuần, bài ở tạp chí có điểm SJR cao hơn xếp trước. Loại bài được xác định tự động và có thể chưa chính xác. Nhóm Q1 nói về tạp chí, không thay cho việc đánh giá từng bài.'
    },
    en: {
      nav: 'New papers', title: 'New tuberculosis papers',
      lead: 'Studies and reviews on tuberculosis newly added to PubMed, from Q1 journals. The list is updated every Monday. After two weeks, papers move to the archive.',
      updated: 'Last updated', stale: 'The list has not been updated for more than two weeks. Newer papers may be missing.',
      find: 'Search title, journal, author', all: 'All types', fresh: 'Unseen only',
      week: 'Week of', papers: 'papers', shown: 'Showing {n} of {m} papers', none: 'No matching papers.',
      isNew: 'New', etal: 'et al.', free: 'Free full text', home: 'new tuberculosis papers', see: 'See all',
      kinds: { guideline: 'Guideline', synthesis: 'Systematic review', trial: 'Clinical trial', protocol: 'Protocol', review: 'Review', case: 'Case report', study: 'Other study' },
      tabNew: 'Last two weeks', tabOld: 'Archive', merged: 'Merged', mergedIn: 'Merged into', notMerged: 'Not merged', retracted: 'Retracted',
      markTitle: 'Mark merged papers', markLead: 'Select the papers merged into the readings, copy the lines below, paste them at the end of papers/merged.txt on GitHub and save. The "Merged" label appears on the site after a few minutes.',
      pick: 'Select', into: 'Merged into reading (id, optional)', copy: 'Copy', copied: 'Copied', open: 'Open the file on GitHub', picked: '{n} selected',
      field: 'Field', allFields: 'All', sort: 'Sort', noField: 'No field assigned', cites: 'cites/paper',
      sorts: { week: 'Newest week first', cites: 'Average citations per paper', sjr: 'SJR score', field: 'Grouped by field' },
      fields: { 'public': 'Public health and epidemiology', clinical: 'Clinical care and treatment', diagnosis: 'Diagnosis', drug: 'Pharmacology and drug development', resistance: 'Drug resistance', micro: 'Microbiology', molecular: 'Molecular biology', genomics: 'Genomics and bioinformatics', immunology: 'Immunology and vaccines' },
      metric: '"Cites/paper" is the journal average over 2 years (Cites / Doc. 2 years, SCImago {y}). It is calculated much like the impact factor but from Scopus data, so it does not match the official Clarivate impact factor. For journals with many letters and editorials, such as the Lancet, it is often far below the impact factor; check the SJR score as well. Fields are assigned automatically from words in the title, abstract and keywords, up to two per paper, and may be wrong.',
      upTitle: 'Updates from new papers', upJump: 'new updates', upOn: 'Updated on',
      upNote: 'This section adds new studies and does not change the reading above. The summaries were written by AI from the paper abstracts, not the full text. Read the original paper before citing or applying it.',
      foot: 'Journals are Q1 in the SJR {y} ranking with an SJR score of 1.5 or more, plus some Q1 infectious disease journals, excluding MDPI and Frontiers. Within each week, papers in journals with a higher SJR score come first. Paper types are assigned automatically and may be wrong. Q1 describes the journal and does not replace appraisal of the paper.'
    }
  };
  function t(k) { return (T[lang()] || T.en)[k]; }

  function day(s) { var p = s.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); }
  function show(d, year) {
    if (lang() === 'vi') return d.getDate() + '/' + (d.getMonth() + 1) + (year ? '/' + d.getFullYear() : '');
    return d.getDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] + (year ? ' ' + d.getFullYear() : '');
  }
  function monday(s) { var d = day(s); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d; }
  function byCites(a, b) { return (b.c || 0) - (a.c || 0) || byScore(a, b); }
  function num(n) { var s = String(Math.round(n * 10) / 10); return lang() === 'vi' ? s.replace('.', ',') : s; }
  function byScore(a, b) { return (b.s || 0) - (a.s || 0) || (a.d < b.d ? 1 : -1); }

  var EDGE = new Date(new Date(D.updated).getTime() - D.recent * 864e5);
  var RECENT = D.items.filter(function (x) { return day(x.d) >= EDGE; });
  var OLD = D.items.filter(function (x) { return day(x.d) < EDGE; });

  /* ---------- bài chưa xem ---------- */
  var memory = null;
  function seen() {
    try { return JSON.parse(localStorage.getItem(KEY)) || memory; } catch (e) { return memory; }
  }
  function unseen() {
    var s = seen(), from = new Date(new Date(D.updated).getTime() - 7 * 864e5);
    if (!s) return RECENT.filter(function (x) { return day(x.d) >= from; });
    var had = {};
    s.forEach(function (id) { had[id] = 1; });
    return RECENT.filter(function (x) { return !had[x.id]; });
  }
  function markSeen() {
    memory = RECENT.map(function (x) { return x.id; });
    try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch (e) {}
  }

  function here() { return /^#\/papers(\/|$)/.test(location.hash || ''); }
  function view() { var m = /^#\/papers\/(archive|mark)/.exec(location.hash || ''); return m ? m[1] : 'new'; }
  function pool() { return { 'new': RECENT, archive: OLD, mark: D.items }[view()]; }

  function addNav(n) {
    var nav = $('#nav');
    if (!nav) return;
    var a = $('#nav a.pp-nav') || document.createElement('a');
    a.href = HREF;
    a.className = 'pp-nav' + (here() ? ' active' : '');
    a.innerHTML = esc(t('nav')) + (n ? '<span class="pp-badge">' + n + '</span>' : '');
    if (!a.parentNode) nav.appendChild(a);
  }

  function link(x) { return 'https://pubmed.ncbi.nlm.nih.gov/' + encodeURIComponent(x.id) + '/'; }

  function addHome(list) {
    var hero = $('#main .hero');
    if (!hero || $('#main .pp-home') || !list.length) return;
    var el = document.createElement('section');
    el.className = 'pp-home';
    el.innerHTML = '<div class="pp-home-head"><h2>' + list.length + ' ' + esc(t('home')) + '</h2><a href="' + HREF + '">' + esc(t('see')) + ' →</a></div><ul>' +
      list.slice().sort(byScore).slice(0, 3).map(function (x) {
        return '<li><a href="' + link(x) + '" target="_blank" rel="noopener">' + esc(x.t) + '</a><small>' + esc(x.j) + ' · ' + show(day(x.d)) + '</small></li>';
      }).join('') + '</ul>';
    hero.parentNode.insertBefore(el, hero.nextSibling);
  }

  /* ---------- trang danh sách ---------- */
  var fresh = {}, state = { q: '', k: '', f: '', by: 'week' }, picked = {}, into = '';

  function row(x) {
    var who = x.a ? esc(x.a) + (x.n > 1 ? ' ' + esc(t('etal')) : '') + ' · ' : '';
    var labels = (x.x ? '<span class="chip pp-bad">' + esc(t('retracted')) + '</span>' : '') +
      (x.m ? '<span class="chip ok">' + (x.m.l.length ? esc(t('mergedIn')) + ' ' + x.m.l.map(function (l) { return '<a href="#/lesson/' + esc(l) + '">' + esc(l) + '</a>'; }).join(', ') : esc(t('merged'))) + '</span>' : '');
    return '<li>' + (view() === 'mark' && !x.m ? '<label class="pp-pick"><input type="checkbox" value="' + esc(x.id) + '"' + (picked[x.id] ? ' checked' : '') + '> ' + esc(t('pick')) + '</label>' : '') + (fresh[x.id] ? '<span class="pp-new">' + esc(t('isNew')) + '</span>' : '') +
      '<a class="pp-t" href="' + link(x) + '" target="_blank" rel="noopener">' + esc(x.t) + '</a>' +
      '<p class="pp-meta"><span class="chip">' + esc(t('kinds')[x.k] || x.k) + '</span>' + (x.f || []).map(function (f) { return '<span class="chip blue">' + esc(t('fields')[f] || f) + '</span>'; }).join('') + labels + who + '<b>' + esc(x.j) + '</b>' + (x.c != null ? ' (' + num(x.c) + ' ' + esc(t('cites')) + ', SJR ' + num(x.s) + ')' : '') + ' · ' + show(day(x.d), state.by !== 'week') +
      (x.doi ? ' · <a href="https://doi.org/' + esc(encodeURI(x.doi)) + '" target="_blank" rel="noopener">DOI</a>' : '') +
      (x.pmc ? ' · <a href="https://pmc.ncbi.nlm.nih.gov/articles/' + esc(x.pmc) + '/" target="_blank" rel="noopener">' + esc(t('free')) + '</a>' : '') +
      '</p></li>';
  }

  function list() {
    var qs = bare(state.q).split(/\s+/).filter(Boolean);
    var all = pool(), hit = all.filter(function (x) {
      if (state.k === 'fresh' ? !fresh[x.id] : state.k === 'merged' ? !x.m : state.k === 'open' ? x.m : state.k && x.k !== state.k) return false;
      var hay = bare(x.t + ' ' + x.j + ' ' + x.a + ' ' + x.id);
      return qs.every(function (w) { return hay.indexOf(w) > -1; });
    });
    /* Số bài ở mỗi chuyên ngành tính theo ô tìm và loại bài đang chọn. */
    var has = function (x, f) { return (x.f || []).indexOf(f) > -1; };
    var chip = function (f, s, n) { return '<button type="button" data-f="' + f + '" aria-pressed="' + (state.f === f) + '">' + esc(s) + ' <span>' + n + '</span></button>'; };
    $('#pp-fields').innerHTML = chip('', t('allFields'), hit.length) + Object.keys(T.en.fields).map(function (f) {
      return chip(f, t('fields')[f], hit.filter(function (x) { return has(x, f); }).length);
    }).join('');
    var out = state.f ? hit.filter(function (x) { return has(x, state.f); }) : hit;

    var groups = [];
    if (state.by === 'week') {
      var at = {};
      out.forEach(function (x) {
        var m = monday(x.d), k = +m, end = new Date(m);
        end.setDate(end.getDate() + 6);
        if (!at[k]) { at[k] = { h: t('week') + ' ' + show(m) + ' – ' + show(end, true), items: [] }; groups.push(at[k]); }
        at[k].items.push(x);
      });
    } else if (state.by === 'field') {
      /* Bài thuộc hai chuyên ngành hiện ở cả hai nhóm. */
      Object.keys(T.en.fields).forEach(function (f) {
        if (!state.f || state.f === f) groups.push({ h: t('fields')[f], items: out.filter(function (x) { return has(x, f); }) });
      });
      groups.push({ h: t('noField'), items: out.filter(function (x) { return !(x.f || []).length; }) });
    } else groups.push({ items: out.slice() });

    $('#pp-out').innerHTML = '<p class="pp-count" role="status">' + esc(out.length ? t('shown').replace('{n}', out.length).replace('{m}', all.length) : t('none')) + '</p>' +
      groups.filter(function (g) { return g.items.length; }).map(function (g) {
        return (g.h ? '<h2 class="pp-week">' + esc(g.h) + ' <span>· ' + g.items.length + ' ' + esc(t('papers')) + '</span></h2>' : '') +
          '<ul class="pp-list">' + g.items.sort(state.by === 'cites' ? byCites : byScore).map(row).join('') + '</ul>';
      }).join('');
  }

  /* Dòng cho papers/merged.txt: PMID | mã bài đọc | ngày gộp */
  function lines() {
    var d = new Date(), z = function (n) { return (n < 10 ? '0' : '') + n; };
    var ids = into.split(/[\s,;]+/).filter(Boolean).join(', ') || '-';
    return Object.keys(picked).map(function (id) {
      return id + ' | ' + ids + ' | ' + z(d.getDate()) + '/' + z(d.getMonth() + 1) + '/' + d.getFullYear();
    }).join('\n');
  }
  function showLines() {
    var n = Object.keys(picked).length;
    $('#pp-n').textContent = t('picked').replace('{n}', n);
    $('#pp-lines').value = lines();
    $('#pp-copy').disabled = !n;
    $('#pp-copy').textContent = t('copy');
  }

  function render() {
    var up = new Date(D.updated), v = view(), mark = v === 'mark', head = mark ? t('markTitle') : t('title');
    var kinds = Object.keys(T.en.kinds).filter(function (k) { return D.items.some(function (x) { return x.k === k; }); });
    if (state.k === 'fresh' && v !== 'new') state.k = '';
    var opt = function (k, s) { return '<option value="' + k + '"' + (state.k === k ? ' selected' : '') + '>' + esc(s) + '</option>'; };
    var tab = function (k, href, s, n) { return '<a href="' + href + '"' + (v === k ? ' class="on" aria-current="page"' : '') + '>' + esc(s) + ' (' + n + ')</a>'; };
    document.title = head + ' | TB from scratch';
    $('#main').innerHTML = '<header class="page-head"><h1>' + esc(head) + '</h1><p>' + esc(mark ? t('markLead') : t('lead')) + '</p>' +
      '<p class="pp-count">' + esc(t('updated')) + ': ' + show(up, true) + '</p></header>' +
      (Date.now() - up > 15 * 864e5 ? '<p class="notice">' + esc(t('stale')) + '</p>' : '') +
      '<nav class="pp-tabs" aria-label="' + esc(t('title')) + '">' + tab('new', HREF, t('tabNew'), RECENT.length) + tab('archive', HREF + '/archive', t('tabOld'), OLD.length) + '</nav>' +
      (mark ? '<div class="pp-mark"><label>' + esc(t('into')) + '<input id="pp-into" type="text" autocomplete="off" placeholder="05-03" value="' + esc(into) + '"></label>' +
        '<textarea id="pp-lines" rows="4" readonly aria-labelledby="pp-n"></textarea><p><span id="pp-n" role="status"></span> <button id="pp-copy" type="button" class="btn small"></button> ' +
        '<a class="btn small" href="' + EDIT + '" target="_blank" rel="noopener">' + esc(t('open')) + '</a></p></div>' : '') +
      '<div class="pp-tools"><input id="pp-q" type="search" autocomplete="off" placeholder="' + esc(t('find')) + '" aria-label="' + esc(t('find')) + '" value="' + esc(state.q) + '">' +
      '<select id="pp-k" aria-label="' + esc(t('all')) + '">' + opt('', t('all')) + (v === 'new' ? opt('fresh', t('fresh')) : '') + opt('open', t('notMerged')) + opt('merged', t('merged')) +
      kinds.map(function (k) { return opt(k, t('kinds')[k]); }).join('') + '</select>' +
      '<label class="pp-sort">' + esc(t('sort')) + ' <select id="pp-by">' + Object.keys(T.en.sorts).map(function (k) { return '<option value="' + k + '"' + (state.by === k ? ' selected' : '') + '>' + esc(t('sorts')[k]) + '</option>'; }).join('') + '</select></label></div>' +
      '<div class="pp-fields" id="pp-fields" role="group" aria-label="' + esc(t('field')) + '"></div>' +
      '<div id="pp-out"></div><p class="pp-foot">' + esc(t('metric').replace('{y}', D.sjr_year)) + '</p><p class="pp-foot">' + esc(t('foot').replace('{y}', D.sjr_year)) + '</p>';
    $('#pp-q').addEventListener('input', function () { state.q = this.value; list(); });
    $('#pp-k').addEventListener('change', function () { state.k = this.value; list(); });
    $('#pp-by').addEventListener('change', function () { state.by = this.value; list(); });
    $('#pp-fields').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      state.f = b.dataset.f;
      list();
      $('#pp-fields [data-f="' + state.f + '"]').focus();
    });
    list();
    if (!mark) return;
    $('#pp-into').addEventListener('input', function () { into = this.value; showLines(); });
    $('#pp-out').addEventListener('change', function (e) {
      if (e.target.type !== 'checkbox') return;
      if (e.target.checked) picked[e.target.value] = 1; else delete picked[e.target.value];
      showLines();
    });
    $('#pp-copy').addEventListener('click', function () {
      var btn = this, box = $('#pp-lines'), ok = function () { btn.textContent = t('copied'); };
      box.select();
      if (navigator.clipboard) navigator.clipboard.writeText(box.value).then(ok, function () {});
      else if (document.execCommand('copy')) ok();
    });
    showLines();
  }

  /* ---------- mục cập nhật ở cuối bài đọc ---------- */
  var PAPER = {};
  D.items.forEach(function (x) { PAPER[x.id] = x; });

  function addLesson() {
    var m = /^#\/lesson\/(\d\d-\d\d)/.exec(location.hash || ''), foot = $('#main .lesson-foot');
    if (!m || !foot || $('#main .pp-up')) return;
    var ups = (D.updates || []).filter(function (u) { return u.l.indexOf(m[1]) > -1 && PAPER[u.id]; });
    if (!ups.length) return;
    var el = document.createElement('section');
    el.className = 'pp-up';
    el.innerHTML = '<h2 id="pp-up" tabindex="-1">' + esc(t('upTitle')) + '</h2><p class="pp-up-note">' + esc(t('upNote')) + '</p><ul>' + ups.map(function (u) {
      var x = PAPER[u.id];
      return '<li><a class="pp-t" href="' + link(x) + '" target="_blank" rel="noopener">' + esc(x.t) + '</a>' +
        '<p class="pp-meta">' + (x.x ? '<span class="chip pp-bad">' + esc(t('retracted')) + '</span>' : '') + (x.a ? esc(x.a) + (x.n > 1 ? ' ' + esc(t('etal')) : '') + ' · ' : '') + '<b>' + esc(x.j) + '</b> · ' + esc(t('upOn')) + ' ' + show(day(u.on), true) +
        (x.doi ? ' · <a href="https://doi.org/' + esc(encodeURI(x.doi)) + '" target="_blank" rel="noopener">DOI</a>' : '') + '</p>' +
        '<p>' + esc(u[lang()] || u.en) + '</p></li>';
    }).join('') + '</ul>';
    foot.parentNode.insertBefore(el, foot);
    var meta = $('#main .prose .meta');
    if (!meta) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip pp-jump';
    b.textContent = ups.length + ' ' + t('upJump') + ' ↓';
    b.addEventListener('click', function () { var h = $('#pp-up'); h.scrollIntoView(); h.focus({ preventScroll: true }); });
    meta.appendChild(b);
  }
  /* app.js vẽ lại cả bài khi đổi ngôn ngữ hoặc bấm "Đánh dấu đã đọc", nên thêm lại mục này mỗi lần. */
  new MutationObserver(addLesson).observe($('#main'), { childList: true });
  addLesson();

  function route() {
    var u = unseen();
    if (here()) {
      /* Chỉ coi là đã xem khi mở đúng danh sách hai tuần gần nhất. */
      if (view() === 'new') { u.forEach(function (x) { fresh[x.id] = 1; }); markSeen(); u = []; }
      addNav(u.length);
      render();
      window.scrollTo(0, 0);
      return;
    }
    addNav(u.length);
    addHome(u);
  }

  window.addEventListener('hashchange', function () { setTimeout(route, 0); });
  $$('.lang-switch button').forEach(function (b) { b.addEventListener('click', function () { setTimeout(route, 0); }); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(route, 0); });
  else setTimeout(route, 0);
})();
