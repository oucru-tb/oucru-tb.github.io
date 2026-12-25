/* Tra cứu đột biến kháng thuốc theo danh mục của WHO (ấn bản 3, 2026).
   Tệp này đứng riêng như assets/graph.js: tự thêm mục vào thanh điều hướng, tự
   vẽ vào #main khi địa chỉ là #/mutations, và chỉ tải who-cat-data.js khi mở
   trang đó. Dùng lại lớp CSS kg-* của trang Đồ thị. */
(function () {
  'use strict';
  var HERE = (document.currentScript && document.currentScript.src) || 'assets/who-cat.js';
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
      nav: 'Đột biến', title: 'Tra cứu đột biến kháng thuốc',
      lead: 'Tra một đột biến hoặc một gen để xem WHO xếp đột biến đó vào nhóm nào đối với từng thuốc. Dữ liệu lấy nguyên từ danh mục đột biến của WHO, ấn bản 3.',
      search: 'Tìm gen hoặc đột biến, ví dụ katG, rpoB S450L…', allDrugs: 'Tất cả thuốc', allGrades: 'Tất cả nhóm', reset: 'Đặt lại',
      gene: 'Gen', variant: 'Đột biến', drug: 'Thuốc', grade: 'Nhóm', pr: 'Chủng kháng', ps: 'Chủng nhạy', ppv: 'Giá trị dự báo dương khi đứng một mình',
      rows: 'đột biến', none: 'Không có đột biến nào khớp.', prev: '← Trước', next: 'Sau →', page: 'Trang', of: 'trên',
      g1: 'Nhóm 1: liên quan với kháng thuốc', g2: 'Nhóm 2: liên quan với kháng thuốc (tạm thời)', g5: 'Nhóm 5: không liên quan với kháng thuốc',
      g1s: 'Nhóm 1', g2s: 'Nhóm 2', g5s: 'Nhóm 5',
      rule: 'Quy tắc xếp nhóm bổ sung', comment: 'Ghi chú của danh mục',
      loading: 'Đang tải danh mục…', fail: 'Không tải được danh mục (assets/who-cat-data.js).',
      note: 'Trang này chỉ hiển thị các đột biến nhóm 1, nhóm 2 và nhóm 5. Đột biến không có trong danh sách thuộc nhóm 3 (chưa rõ ý nghĩa) hoặc nhóm 4 (tạm thời không liên quan với kháng thuốc); không tìm thấy một đột biến ở đây không có nghĩa là vi khuẩn còn nhạy cảm.',
      warn: 'Danh mục chỉ được dùng cùng với các quy tắc diễn giải trong tài liệu gốc và trong khuôn khổ quy trình giải trình tự có bảo đảm chất lượng. Trang này là công cụ học tập, không thay thế kết quả xét nghiệm hay tài liệu gốc.',
      source: 'Nguồn', cite: 'Tổ chức Y tế Thế giới. Catalogue of mutations in Mycobacterium tuberculosis complex and their association with drug resistance, ấn bản 3. Geneva: WHO; 2026. Web Annex C.',
      lic: 'Dữ liệu dùng theo giấy phép CC BY-NC-SA 3.0 IGO.'
    },
    en: {
      nav: 'Mutations', title: 'Drug resistance mutation lookup',
      lead: 'Look up a mutation or a gene to see how WHO grades it for each drug. The data is taken unchanged from the WHO mutation catalogue, third edition.',
      search: 'Search a gene or mutation, e.g. katG, rpoB S450L…', allDrugs: 'All drugs', allGrades: 'All groups', reset: 'Reset',
      gene: 'Gene', variant: 'Mutation', drug: 'Drug', grade: 'Group', pr: 'Resistant isolates', ps: 'Susceptible isolates', ppv: 'Positive predictive value when solo',
      rows: 'mutations', none: 'No mutation matches.', prev: '← Previous', next: 'Next →', page: 'Page', of: 'of',
      g1: 'Group 1: associated with resistance', g2: 'Group 2: associated with resistance (interim)', g5: 'Group 5: not associated with resistance',
      g1s: 'Group 1', g2s: 'Group 2', g5s: 'Group 5',
      rule: 'Supplementary grading rule', comment: 'Catalogue comment',
      loading: 'Loading the catalogue…', fail: 'Could not load the catalogue (assets/who-cat-data.js).',
      note: 'This page lists only group 1, group 2 and group 5 mutations. A mutation that is not listed falls in group 3 (uncertain significance) or group 4 (not associated with resistance, interim); not finding a mutation here does not mean the strain is susceptible.',
      warn: 'The catalogue is to be used together with the interpretation rules in the source document and within a quality-assured sequencing workflow. This page is a learning tool; it does not replace a laboratory result or the source document.',
      source: 'Source', cite: 'World Health Organization. Catalogue of mutations in Mycobacterium tuberculosis complex and their association with drug resistance, third edition. Geneva: WHO; 2026. Web Annex C.',
      lic: 'Data used under the CC BY-NC-SA 3.0 IGO licence.'
    }
  };
  function t(k) { return T[lang()][k] || T.en[k] || k; }

  var C = null, all = [], rows = [], loading = false;
  var state = { q: '', drug: '', grade: '', page: 1 };

  function prepare() {
    C = window.TB_WHO_CAT;
    all = [];
    Object.keys(C.drugs).forEach(function (drug) {
      C.drugs[drug].forEach(function (r) {
        all.push({
          drug: drug, gene: r[0], variant: r[1], grade: r[2], pR: r[3], pS: r[4],
          ppv: r[5], rule: r[8], comment: r[9],
          hay: norm(r[0] + ' ' + r[1] + ' ' + r[0] + '_' + r[1] + ' ' + drug + ' ' + short(r[1]))
        });
      });
    });
  }
  // rpoB_p.Ser450Leu cũng tìm được bằng "S450L" hoặc "rpoB S450L".
  var AA = {
    Ala: 'A', Arg: 'R', Asn: 'N', Asp: 'D', Cys: 'C', Gln: 'Q', Glu: 'E', Gly: 'G', His: 'H', Ile: 'I',
    Leu: 'L', Lys: 'K', Met: 'M', Phe: 'F', Pro: 'P', Ser: 'S', Thr: 'T', Trp: 'W', Tyr: 'Y', Val: 'V', Ter: '*'
  };
  function short(v) {
    var m = /^p\.([A-Za-z]{3})(\d+)([A-Za-z]{3})?/.exec(v || '');
    if (!m || !AA[m[1]]) return '';
    return AA[m[1]] + m[2] + (m[3] && AA[m[3]] ? AA[m[3]] : '');
  }

  function filter() {
    var q = norm(state.q).replace(/\s+/g, ' ').trim();
    rows = all.filter(function (r) {
      if (state.drug && r.drug !== state.drug) return false;
      if (state.grade && String(r.grade) !== state.grade) return false;
      if (!q) return true;
      return q.split(' ').every(function (w) { return r.hay.indexOf(w) >= 0; });
    });
  }

  function gradeTag(g) {
    return '<span class="wc-grade wc-g' + g + '" title="' + esc(t('g' + g)) + '">' + esc(t('g' + g + 's')) + '</span>';
  }
  function pager(page, pages) {
    if (pages < 2) return '';
    return '<div class="kg-pager"><button type="button" class="kg-btn" data-go="-1"' + (page < 2 ? ' disabled' : '') + '>' +
      esc(t('prev')) + '</button><label>' + esc(t('page')) + ' <input type="number" min="1" max="' + pages + '" value="' + page + '"> ' +
      esc(t('of')) + ' ' + num(pages) + '</label><button type="button" class="kg-btn" data-go="1"' + (page >= pages ? ' disabled' : '') + '>' +
      esc(t('next')) + '</button></div>';
  }

  function drawTable(which) {
    var el = $('#wc-table');
    if (!el) return;
    var pages = Math.max(1, Math.ceil(rows.length / ROWS));
    state.page = Math.max(1, Math.min(pages, state.page));
    el.style.minHeight = which ? el.offsetHeight + 'px' : '';   // không để trang cuối kéo cửa sổ nhảy
    var h = '<div class="kg-tablehead"><h2>' + esc(t('title')) + '</h2><span class="kg-soft">' +
      num(rows.length) + ' ' + esc(t('rows')) + '</span></div>';
    if (!rows.length) h += '<p class="kg-empty">' + esc(t('none')) + '</p>';
    else {
      h += '<div class="kg-table-wrap"><table class="kg-table"><thead><tr>' +
        ['gene', 'variant', 'drug', 'grade', 'pr', 'ps', 'ppv'].map(function (k) {
          return '<th scope="col">' + esc(t(k)) + '</th>';
        }).join('') + '</tr></thead><tbody>' +
        rows.slice((state.page - 1) * ROWS, state.page * ROWS).map(function (r) {
          var extra = '';
          if (r.rule) extra += '<p class="kg-soft">' + esc(t('rule')) + ': ' + esc(r.rule) + '</p>';
          if (r.comment) extra += '<p class="kg-soft">' + esc(t('comment')) + ': ' + esc(r.comment) + '</p>';
          var s = short(r.variant);
          return '<tr><td><i>' + esc(r.gene) + '</i></td><td>' + esc(r.variant) +
            (s ? ' <span class="kg-soft">(' + esc(s) + ')</span>' : '') + extra +
            '</td><td>' + esc(r.drug) + '</td><td>' + gradeTag(r.grade) + '</td><td>' +
            (r.pR == null ? '–' : num(r.pR)) + '</td><td>' + (r.pS == null ? '–' : num(r.pS)) + '</td><td>' +
            (r.ppv == null ? '–' : (r.ppv * 100).toFixed(1) + '%') + '</td></tr>';
        }).join('') + '</tbody></table></div>' + pager(state.page, pages);
    }
    el.innerHTML = h;
    var p = $('.kg-pager', el);
    if (p) {
      $$('button', p).forEach(function (b) {
        b.addEventListener('click', function () { state.page += Number(b.dataset.go); drawTable(b.dataset.go); });
      });
      $('input', p).addEventListener('change', function () {
        state.page = Math.max(1, Math.min(pages, Math.round(Number(this.value)) || 1));
        drawTable('in');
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
    var drugs = Object.keys(C.drugs).sort();
    $('#main').innerHTML =
      '<header class="page-head kg-head"><h1>' + esc(t('title')) + '</h1><p>' + esc(t('lead')) + '</p></header>' +
      '<div class="kg-bar"><input type="search" id="wc-q" value="' + esc(state.q) + '" placeholder="' + esc(t('search')) + '" aria-label="' + esc(t('search')) + '">' +
      '<select id="wc-drug" aria-label="' + esc(t('drug')) + '"><option value="">' + esc(t('allDrugs')) + '</option>' +
      drugs.map(function (d) { return '<option value="' + esc(d) + '"' + (state.drug === d ? ' selected' : '') + '>' + esc(d) + '</option>'; }).join('') +
      '</select><select id="wc-grade" aria-label="' + esc(t('grade')) + '"><option value="">' + esc(t('allGrades')) + '</option>' +
      [1, 2, 5].map(function (g) { return '<option value="' + g + '"' + (state.grade === String(g) ? ' selected' : '') + '>' + esc(t('g' + g)) + '</option>'; }).join('') +
      '</select><button type="button" class="kg-btn" id="wc-reset">' + esc(t('reset')) + '</button></div>' +
      '<p class="kg-flag wc-note">' + esc(t('note')) + '</p>' +
      '<section id="wc-table"></section>' +
      '<p class="kg-flag">' + esc(t('warn')) + '</p>' +
      '<p class="kg-soft wc-src">' + esc(t('source')) + ': ' + esc(t('cite')) +
      ' <a href="' + esc(C.meta.url) + '" target="_blank" rel="noopener">iris.who.int</a>. ' + esc(t('lic')) + '</p>';
    drawTable();
    var timer;
    $('#wc-q').addEventListener('input', function () {
      var v = this.value;
      clearTimeout(timer);
      timer = setTimeout(function () { state.q = v; state.page = 1; filter(); drawTable(); }, 150);
    });
    $('#wc-drug').addEventListener('change', function () { state.drug = this.value; state.page = 1; filter(); drawTable(); });
    $('#wc-grade').addEventListener('change', function () { state.grade = this.value; state.page = 1; filter(); drawTable(); });
    $('#wc-reset').addEventListener('click', function () {
      state = { q: '', drug: '', grade: '', page: 1 };
      render();
    });
  }

  /* ---------- gắn vào thanh điều hướng và địa chỉ ---------- */
  function here() { return /^#\/mutations(\/|$)/.test(location.hash || ''); }
  function addNav() {
    var nav = $('#nav');
    if (!nav) return;
    var a = $('#nav a.wc-nav');
    if (!a) {
      a = document.createElement('a');
      a.className = 'wc-nav';
      a.href = '#/mutations';
      nav.appendChild(a);
    }
    a.textContent = t('nav');
    a.className = 'wc-nav' + (here() ? ' active' : '');
  }
  function route() {
    addNav();
    if (!here()) return;
    if (!C) {
      if (window.TB_WHO_CAT) prepare();
      else {
        $('#main').innerHTML = '<p class="kg-empty">' + esc(t('loading')) + '</p>';
        if (loading) return;
        loading = true;
        var s = document.createElement('script');
        s.src = HERE.replace(/who-cat\.js/, 'who-cat-data.js');
        s.onload = function () { loading = false; route(); };
        s.onerror = function () { loading = false; if (here()) $('#main').innerHTML = '<p class="kg-empty">' + esc(t('fail')) + '</p>'; };
        document.body.appendChild(s);
        return;
      }
    }
    // Địa chỉ dạng #/mutations/rpoB mở sẵn ô tìm kiếm với gen đó.
    var want = decodeURIComponent((location.hash || '').split('/')[2] || '');
    if (want) { state.q = want; state.page = 1; }
    render();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', function () { setTimeout(route, 0); });
  $$('.lang-switch button').forEach(function (b) { b.addEventListener('click', function () { setTimeout(route, 0); }); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(route, 0); });
  else setTimeout(route, 0);
})();
