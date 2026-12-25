/* Một mục duy nhất trên thanh điều hướng cho mọi công cụ dựa trên đồ thị kiến
   thức: bản đồ, tra cứu đột biến, chỗ trống, kiểm chứng và đường đi.

   Tệp này không sửa các công cụ đó. Nó làm ba việc:
   - ẩn các mục riêng lẻ mà từng công cụ tự thêm vào thanh điều hướng,
   - thêm một mục "Đồ thị" trỏ tới trang danh sách công cụ (#/graph-tools),
   - hiện một thanh con để chuyển qua lại giữa các công cụ.

   Mọi địa chỉ cũ (#/graph, #/mutations, #/gaps, #/paths) giữ nguyên; #/check nay
   chuyển về trang công cụ, vì phần kiểm chứng chỉ còn trong khung hỏi đáp,
   nên các liên kết đã đặt trong bài đọc hay đã gửi đi không bị hỏng. */
(function () {
  'use strict';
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

  var HUB = '#/graph-tools';
  var APPS = [
    { href: '#/graph', re: /^#\/graph(\/|$)/,
      vi: ['Bản đồ', 'Xem toàn bộ khái niệm và quan hệ dưới dạng bản đồ chấm, lọc theo chủ đề và giai đoạn.'],
      en: ['Map', 'The whole graph as a dot map, filtered by topic and phase.'] },
    { href: '#/mutations', re: /^#\/mutations(\/|$)/,
      vi: ['Đột biến', 'Tra một gen hoặc một đột biến để xem WHO xếp vào nhóm nào đối với từng thuốc.'],
      en: ['Mutations', 'Look up a gene or mutation and see how WHO grades it for each drug.'] },
    { href: '#/paths', re: /^#\/paths(\/|$)/,
      vi: ['Đường đi', 'Nối hai khái niệm qua hai hoặc ba bước, mỗi bước kèm câu trích của bài báo.'],
      en: ['Paths', 'Join two concepts in two or three steps, each with the paper quotation.'] },
    { href: '#/gaps', re: /^#\/gaps(\/|$)/,
      vi: ['Chỗ trống', 'Những chỗ đồ thị còn mỏng: cặp chưa nối, quan hệ trái chiều, quan hệ chỉ dựa vào một bài báo.'],
      en: ['Gaps', 'Where the graph is thin: pairs not joined, relations that disagree, relations on one paper.'] }
  ];

  var T = {
    vi: { nav: 'Đồ thị', title: 'Công cụ đồ thị kiến thức',
      lead: 'Bốn công cụ dùng chung một đồ thị kiến thức, trong đó mỗi quan hệ đều kèm câu trích nguyên văn của bài báo. Bản đồ và tra cứu đột biến là nơi xem dữ liệu; đường đi và chỗ trống là nơi dùng dữ liệu đó để trả lời một câu hỏi cụ thể.',
      all: 'Công cụ đồ thị', open: 'Mở' },
    en: { nav: 'Graph', title: 'Knowledge graph tools',
      lead: 'Four tools over one knowledge graph in which every relation carries the words of its paper. The map and the mutation lookup show the data; the paths and the gaps put it to work on a question.',
      all: 'Graph tools', open: 'Open' }
  };
  function t(k) { var v = T[lang()][k]; return v === undefined ? T.en[k] : v; }
  function app(a) { return a[lang()] || a.en; }

  /* Trang Kiểm chứng đã bỏ; địa chỉ cũ đưa về trang công cụ để liên kết không hỏng. */
  function redirectOld() {
    if (/^#\/check(\/|$)/.test(location.hash || '')) { location.replace(HUB); return true; }
    return false;
  }
  window.addEventListener('hashchange', redirectOld);
  redirectOld();

  function hubHere() { return (location.hash || '').indexOf(HUB) === 0; }
  function inside() { return hubHere() || APPS.some(function (a) { return a.re.test(location.hash || ''); }); }

  /* Một mục duy nhất, thay cho các mục mà từng công cụ tự thêm vào. */
  function addNav() {
    var nav = $('#nav');
    if (!nav) return;
    var a = $('#nav a.gh-nav');
    if (!a) {
      a = document.createElement('a');
      a.className = 'gh-nav';
      a.href = HUB;
      nav.appendChild(a);
    }
    a.textContent = t('nav');
    a.className = 'gh-nav' + (inside() ? ' active' : '');
    /* Các công cụ thêm mục của chúng sau khi app.js vẽ lại thanh điều hướng,
       nên mục mới luôn được đưa về cuối, sau mục này. */
    nav.appendChild(a);
  }

  /* Thanh con, chỉ hiện khi đang ở trong nhóm công cụ đồ thị. */
  function bar() {
    var el = $('#gh-sub');
    if (!el) {
      el = document.createElement('nav');
      el.id = 'gh-sub';
      el.className = 'gh-sub';
      el.setAttribute('aria-label', t('all'));
      var main = $('#main');
      main.parentNode.insertBefore(el, main);
    }
    el.hidden = !inside();
    if (el.hidden) return;
    el.innerHTML = '<div class="wrap gh-sub-row"><a href="' + HUB + '"' + (hubHere() ? ' class="on"' : '') + '>' +
      esc(t('all')) + '</a>' + APPS.map(function (a) {
        return '<a href="' + a.href + '"' + (a.re.test(location.hash || '') ? ' class="on"' : '') + '>' + esc(app(a)[0]) + '</a>';
      }).join('') + '</div>';
  }

  function render() {
    $('#main').innerHTML =
      '<header class="page-head kg-head"><h1>' + esc(t('title')) + '</h1><p>' + esc(t('lead')) + '</p></header>' +
      '<div class="gh-cards">' + APPS.map(function (a) {
        var x = app(a);
        return '<a class="card gh-card" href="' + a.href + '"><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p>' +
          '<span class="gh-open">' + esc(t('open')) + ' →</span></a>';
      }).join('') + '</div>';
  }

  function route() {
    addNav();
    bar();
    if (!hubHere()) return;
    render();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', function () { setTimeout(route, 0); });
  $$('.lang-switch button').forEach(function (b) { b.addEventListener('click', function () { setTimeout(route, 0); }); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(route, 0); });
  else setTimeout(route, 0);
})();
