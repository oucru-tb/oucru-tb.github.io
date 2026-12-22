(function () {
  'use strict';
  var D = window.TB_DATA || { phases: [], paths: {}, pages: {} };
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var lang = store.get('tb-lang-v2', 'vi');
  var done = store.get('tb-done', {});

  var T = {
    en: {
      nav: [['#/', 'Home'], ['#/phases', 'Curriculum'], ['#/tracks', 'Tracks'], ['#/roadmap', 'Roadmap'], ['#/glossary', 'Glossary'], ['#/cheatsheets', 'Cheatsheets']],
      heroA: 'Tuberculosis', heroB: 'from scratch',
      lead: 'A free, bilingual course on TB for clinicians, microbiologists, cell biologists, immunologists and bioinformaticians. Start with the bacterium, see how the body fights it, follow it through the lab and the clinic, and finish with the population.',
      start: 'Start learning', choose: 'Choose a track', roadmap: 'Roadmap',
      lessons: 'lessons', phases: 'phases', hours: 'hours', langs: 'languages',
      loopTitle: 'Every lesson runs the same loop',
      loop: [['The problem', 'A real situation where not knowing this hurts a patient, a lab or a programme.'], ['The concept', 'The mechanism, with diagrams, before any guideline.'], ['In practice', 'How the lab, the clinic and WHO guidance actually handle it.'], ['Take it away', 'A one-page summary, checklist or decision aid you keep.']],
      tracksTitle: 'Tracks by job role', tracksLead: 'Everyone starts with the same 12-lesson core, then follows the lessons chosen for their job, and ends with a capstone.',
      curriculum: 'Curriculum', all: 'View all phases',
      written: 'written', yours: 'completed by you', phase: 'Phase', lesson: 'Lesson',
      planned: 'Planned', draft: 'Draft, awaiting review', reviewed: 'Reviewed',
      plannedTitle: 'This lesson is planned', plannedText: 'It has not been written yet. The roadmap shows what is coming next.',
      viMissing: 'The Vietnamese version of this lesson is not written yet, so the English version is shown.',
      enMissing: 'The English version of this lesson is not written yet, so the Vietnamese version is shown.',
      markDone: 'Mark as complete', isDone: 'Completed', prev: 'Previous', next: 'Next',
      quiz: 'Quiz', check: 'Check', pre: 'Before you start', checkS: 'Check', post: 'After the lesson', score: 'Score',
      retry: 'Try again', flash: 'Flashcards', flip: 'Click the card to flip', terms: 'Practise the key terms',
      caseT: 'Interactive case', restart: 'Restart case', order: 'Put in order', checkOrder: 'Check order', match: 'Match',
      checkMatch: 'Check answers', reveal: 'Check yourself', calc: 'Calculator', choose1: 'Choose…',
      vn: 'In Viet Nam', media: 'Visual resources', openSrc: 'Open the source', playVid: 'Play the video', offline: 'These items load from their original sites, so they need an internet connection.',
      safety: 'Educational content. It does not replace national or local guidelines or clinical judgement.',
      tracksPage: 'Learning tracks', tracksPageLead: 'Pick the role closest to your work. Each track lists its lessons in the order to take them.', whoFor: 'Who it is for', youWill: 'By the end you will be able to', stage: 'Stage',
      roadmapLead: 'Status of every lesson. A lesson is complete only when both languages are written and a reviewer has signed off.',
      glossary: 'Glossary', myths: 'Common myths', cheats: 'Cheatsheets', search: 'Search lessons…',
      minutes: 'min', type: { learn: 'Learn', bench: 'Bench', genome: 'Genome', 'case': 'Case' },
      footer: 'OUCRU TB Course · text CC BY 4.0 · structure inspired by AI Engineering from Scratch',
      progress: 'Your progress', reset: 'Reset my progress', resetQ: 'Clear all completed lessons on this device?',
      empty: 'Nothing here yet.'
    },
    vi: {
      nav: [['#/', 'Trang chủ'], ['#/phases', 'Chương trình'], ['#/tracks', 'Lộ trình'], ['#/roadmap', 'Tiến độ'], ['#/glossary', 'Thuật ngữ'], ['#/cheatsheets', 'Tóm tắt']],
      heroA: 'Bệnh lao', heroB: 'từ cơ bản',
      lead: 'Khóa học song ngữ miễn phí về bệnh lao cho bác sĩ lâm sàng, nhà vi sinh, nhà sinh học tế bào, nhà miễn dịch học và chuyên gia tin sinh học. Bắt đầu từ vi khuẩn, xem cơ thể chống lại nó thế nào, theo nó qua phòng xét nghiệm và lâm sàng, và kết thúc ở cộng đồng.',
      start: 'Bắt đầu học', choose: 'Chọn lộ trình', roadmap: 'Tiến độ',
      lessons: 'bài học', phases: 'giai đoạn', hours: 'giờ', langs: 'ngôn ngữ',
      loopTitle: 'Mọi bài học đều theo cùng một vòng',
      loop: [['Vấn đề', 'Một tình huống thật, nơi thiếu kiến thức này gây hại cho người bệnh, phòng xét nghiệm hay chương trình.'], ['Khái niệm', 'Cơ chế, kèm sơ đồ, trước khi đến hướng dẫn.'], ['Trong thực tế', 'Phòng xét nghiệm, lâm sàng và hướng dẫn của WHO xử lý thế nào.'], ['Ý chính', 'Một trang tóm tắt, bảng kiểm hoặc công cụ ra quyết định.']],
      tracksTitle: 'Lộ trình theo vị trí công việc', tracksLead: 'Tất cả bắt đầu với 12 bài lõi chung, sau đó học các bài được chọn cho công việc của mình, và kết thúc bằng một dự án tổng hợp.',
      curriculum: 'Chương trình học', all: 'Xem tất cả giai đoạn',
      written: 'đã viết', yours: 'bạn đã hoàn thành', phase: 'Giai đoạn', lesson: 'Bài',
      planned: 'Kế hoạch', draft: 'Bản nháp, chờ duyệt', reviewed: 'Đã duyệt',
      plannedTitle: 'Bài học này đang được lên kế hoạch', plannedText: 'Bài chưa được viết. Trang Tiến độ cho biết các bài sắp có.',
      viMissing: 'Bản tiếng Việt của bài này chưa được viết, nên đang hiển thị bản tiếng Anh.',
      enMissing: 'Bản tiếng Anh của bài này chưa được viết, nên đang hiển thị bản tiếng Việt.',
      markDone: 'Đánh dấu hoàn thành', isDone: 'Đã hoàn thành', prev: 'Bài trước', next: 'Bài sau',
      quiz: 'Câu hỏi', check: 'Kiểm tra', pre: 'Trước khi học', checkS: 'Kiểm tra', post: 'Sau bài học', score: 'Điểm',
      retry: 'Làm lại', flash: 'Thẻ ghi nhớ', flip: 'Nhấn vào thẻ để lật', terms: 'Luyện thuật ngữ chính',
      caseT: 'Ca bệnh tương tác', restart: 'Làm lại ca bệnh', order: 'Sắp xếp thứ tự', checkOrder: 'Kiểm tra thứ tự', match: 'Ghép cặp',
      checkMatch: 'Kiểm tra đáp án', reveal: 'Tự kiểm tra', calc: 'Công cụ tính', choose1: 'Chọn…',
      vn: 'Ở Việt Nam', media: 'Tư liệu trực quan', openSrc: 'Mở nguồn gốc', playVid: 'Phát video', offline: 'Các mục này tải từ trang gốc nên cần kết nối internet.',
      safety: 'Nội dung giáo dục. Không thay thế hướng dẫn quốc gia, hướng dẫn tại cơ sở hay đánh giá lâm sàng.',
      tracksPage: 'Lộ trình học', tracksPageLead: 'Chọn vị trí gần với công việc của bạn. Mỗi lộ trình liệt kê các bài theo thứ tự nên học.', whoFor: 'Dành cho ai', youWill: 'Sau lộ trình, bạn có thể', stage: 'Chặng',
      roadmapLead: 'Trạng thái của từng bài. Một bài chỉ hoàn thành khi có đủ hai ngôn ngữ và đã được duyệt.',
      glossary: 'Thuật ngữ', myths: 'Những hiểu lầm thường gặp', cheats: 'Tóm tắt nhanh', search: 'Tìm bài học…',
      minutes: 'phút', type: { learn: 'Kiến thức', bench: 'Xét nghiệm', genome: 'Hệ gen', 'case': 'Ca bệnh' },
      footer: 'Khóa học Lao OUCRU · nội dung CC BY 4.0 · cấu trúc lấy cảm hứng từ AI Engineering from Scratch',
      progress: 'Tiến độ của bạn', reset: 'Xóa tiến độ', resetQ: 'Xóa tất cả bài đã hoàn thành trên thiết bị này?',
      empty: 'Chưa có nội dung.'
    }
  };
  var t = function (k) { return T[lang][k]; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var L = function (o) { return o && typeof o === 'object' ? (o[lang] || o.en || o.vi || '') : (o || ''); };

  var lessonsFlat = [];
  D.phases.forEach(function (p) { p.lessons.forEach(function (l) { l.phase = p; lessonsFlat.push(l); }); });
  var byId = {}; lessonsFlat.forEach(function (l) { byId[l.id] = l; });
  var isWritten = function (l, lg) { return l.status[lg || lang] !== 'planned'; };
  var anyWritten = function (l) { return l.status.en !== 'planned' || l.status.vi !== 'planned'; };
  var totalMins = lessonsFlat.reduce(function (a, l) { return a + l.mins; }, 0);

  /* ---------- markdown + interactive blocks ---------- */
  var widgets = [];
  var IX = ['quiz', 'flashcards', 'case', 'order', 'match', 'reveal', 'calc', 'media', 'vn'];
  if (window.marked) {
    marked.use({
      gfm: true,
      renderer: {
        code: function (tok) {
          var lg = (tok.lang || '').trim();
          if (IX.indexOf(lg) === -1) return false;
          var data;
          try { data = lg === 'calc' ? tok.text.trim() : JSON.parse(tok.text); } catch (e) { return '<div class="notice">Interactive block could not be read (' + esc(lg) + '): ' + esc(e.message) + '</div>'; }
          widgets.push({ kind: lg, data: data });
          return '<div class="ix-mount" data-w="' + (widgets.length - 1) + '"></div>';
        },
        table: function () { return false; }
      }
    });
  }
  function md(src) {
    if (!window.marked) return '<pre>' + esc(src) + '</pre>';
    var html = marked.parse(src || '');
    return html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, '</table></div>');
  }
  function mountWidgets(root) {
    $$('.ix-mount', root).forEach(function (m) {
      var w = widgets[+m.dataset.w];
      if (w && MOUNT[w.kind]) MOUNT[w.kind](m, w.data);
    });
  }
  function box(tag, title, extra) {
    return '<div class="ix"><div class="ix-head"><span><span class="tag">■</span> ' + esc(tag) + (title ? ' · ' + esc(title) : '') + '</span>' + (extra || '') + '</div><div class="ix-body"></div></div>';
  }

  var MOUNT = {
    quiz: function (el, data) { renderQuiz(el, Array.isArray(data) ? data : data.questions || [], data.title); },
    flashcards: function (el, data) { renderFlash(el, Array.isArray(data) ? data : data.cards || []); },
    media: function (el, data) {
      var items = (Array.isArray(data) ? data : data.items || []).filter(function (it) { return it && it.href; });
      if (!items.length) { el.remove(); return; }
      el.innerHTML = box(t('media'), L(data.title));
      var b = $('.ix-body', el);
      var grid = document.createElement('div');
      grid.className = 'media-grid' + (items.length === 1 ? ' media-one' : '') + (items.length === 2 ? ' media-two' : '');
      items.forEach(function (it) {
        var card = document.createElement('figure'); card.className = 'media-card';
        var safeHref = /^https:\/\//.test(it.href) ? it.href : '';
        var head;
        if (it.kind === 'video' && it.embed && /^https:\/\//.test(it.embed)) {
          head = document.createElement('button');
          head.type = 'button'; head.className = 'media-play';
          head.innerHTML = '<span class="media-play-icon">\u25B6</span><span>' + esc(t('playVid')) + '</span>';
          head.addEventListener('click', function () {
            var fr = document.createElement('iframe');
            fr.src = it.embed; fr.loading = 'lazy'; fr.allowFullscreen = true;
            fr.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin'); fr.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen');
            fr.setAttribute('title', L(it.title) || 'video');
            head.replaceWith(fr);
          });
        } else if (it.kind === 'image' && it.src && /^(https:\/\/|media\/[A-Za-z0-9._-]+)/.test(it.src)) {
          head = document.createElement('a');
          head.href = safeHref; head.target = '_blank'; head.rel = 'noopener noreferrer';
          head.className = 'media-img';
          var pic = document.createElement('picture');
          if (/^media\//.test(it.src)) {
            var sw = document.createElement('source');
            sw.type = 'image/webp';
            sw.srcset = it.src.replace(/\.jpg$/, '.webp');
            pic.appendChild(sw);
          }
          var im = document.createElement('img');
          im.src = it.src; im.loading = 'lazy'; im.decoding = 'async'; im.alt = L(it.title) || '';
          if (it.w) { im.width = it.w; }
          if (it.h) { im.height = it.h; }
          im.setAttribute('referrerpolicy', 'no-referrer');
          im.addEventListener('error', function () { head.classList.add('media-img-failed'); });
          pic.appendChild(im);
          head.appendChild(pic);
          if (it.w && it.h && it.w / it.h >= 1.6) { card.classList.add('media-wide'); }
        } else {
          head = document.createElement('a');
          head.href = safeHref; head.target = '_blank'; head.rel = 'noopener noreferrer';
          head.className = 'media-link-head';
          head.textContent = L(it.title) || safeHref;
        }
        card.appendChild(head);
        var cap = document.createElement('figcaption');
        var ttl = document.createElement('div'); ttl.className = 'media-title';
        ttl.textContent = L(it.title) || '';
        cap.appendChild(ttl);
        if (it.note) { var nt = document.createElement('p'); nt.className = 'media-note'; nt.textContent = L(it.note); cap.appendChild(nt); }
        if (it.credit) { var cr = document.createElement('p'); cr.className = 'media-credit'; cr.textContent = it.credit; cap.appendChild(cr); }
        var a = document.createElement('a');
        a.href = safeHref; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.className = 'media-src';
        a.textContent = t('openSrc');
        cap.appendChild(a);
        card.appendChild(cap);
        grid.appendChild(card);
      });
      b.appendChild(grid);
      if (items.some(function (it) { return (it.kind === 'video') || /^https:\/\//.test(it.src || ''); })) {
        var f = document.createElement('p'); f.className = 'media-foot'; f.textContent = t('offline');
        b.appendChild(f);
      }
    },
    vn: function (el, data) {
      var body = L(data) || data.text || '';
      el.innerHTML = '<section class="ix vn-box"><header class="ix-head"><h3><span class="vn-flag" aria-hidden="true">VN</span>' + esc(t('vn')) + '</h3></header><div class="ix-body"></div></section>';
      $('.ix-body', el).innerHTML = md(String(body));
    },
    reveal: function (el, data) {
      el.innerHTML = box(t('reveal'));
      var b = $('.ix-body', el);
      (Array.isArray(data) ? data : data.items || []).forEach(function (it) {
        var d = document.createElement('details'); d.className = 'reveal';
        d.innerHTML = '<summary>' + esc(it.q) + '</summary><div>' + md(it.a) + '</div>';
        b.appendChild(d);
      });
    },
    order: function (el, data) {
      el.innerHTML = box(t('order'), data.title);
      var b = $('.ix-body', el);
      var correct = data.items.slice();
      var cur = shuffle(correct.slice());
      var hint = lang === 'vi' ? 'Kéo thả để sắp xếp (hoặc chọn một mục và dùng phím ↑ ↓).' : 'Drag and drop to reorder (or focus an item and use the ↑ ↓ keys).';
      var moveItem = function (from, to) { var x = cur[from]; cur.splice(from, 1); cur.splice(to, 0, x); };
      var draw = function (checked, focusIdx) {
        b.innerHTML = (data.prompt ? '<p>' + esc(data.prompt) + '</p>' : '') + '<p class="muted hint">' + esc(hint) + '</p><ol class="sort-list"></ol><p style="margin-top:14px"><button class="btn small" type="button">' + esc(t('checkOrder')) + '</button> <span class="res mono"></span></p>';
        var ol = $('ol', b);
        cur.forEach(function (it, i) {
          var li = document.createElement('li');
          li.tabIndex = 0;
          li.setAttribute('data-v', it);
          if (checked) li.className = it === correct[i] ? 'right' : 'wrong';
          li.innerHTML = '<span class="grip" aria-hidden="true">⋮⋮</span><span class="num mono muted">' + (i + 1) + '</span><span class="txt">' + esc(it) + '</span>';
          li.addEventListener('keydown', function (e) {
            var j = cur.indexOf(it);
            if (e.key === 'ArrowUp' && j > 0) { e.preventDefault(); moveItem(j, j - 1); draw(false, j - 1); }
            if (e.key === 'ArrowDown' && j < cur.length - 1) { e.preventDefault(); moveItem(j, j + 1); draw(false, j + 1); }
          });
          li.addEventListener('pointerdown', function (e) {
            if (e.button !== undefined && e.button !== 0) return;
            e.preventDefault();
            var offset = 0, lastY = e.clientY, moved = false;
            if (li.setPointerCapture) li.setPointerCapture(e.pointerId);
            li.classList.add('dragging');
            var onMove = function (ev) {
              offset += ev.clientY - lastY;
              lastY = ev.clientY;
              if (Math.abs(offset) > 3) moved = true;
              var sibs = $$('li', ol).filter(function (x) { return x !== li; });
              var target = null;
              for (var k = 0; k < sibs.length; k++) {
                var r = sibs[k].getBoundingClientRect();
                if (ev.clientY < r.top + r.height / 2) { target = sibs[k]; break; }
              }
              var before = li.offsetTop;
              if (target) { if (target !== li.nextSibling) ol.insertBefore(li, target); }
              else if (li !== ol.lastChild) ol.appendChild(li);
              offset -= (li.offsetTop - before);
              li.style.transform = 'translateY(' + offset + 'px)';
              $$('li', ol).forEach(function (x, n) { $('.num', x).textContent = n + 1; });
            };
            var onUp = function () {
              li.removeEventListener('pointermove', onMove);
              li.removeEventListener('pointerup', onUp);
              li.removeEventListener('pointercancel', onUp);
              li.style.transform = '';
              li.classList.remove('dragging');
              if (moved) { cur = $$('li', ol).map(function (x) { return x.getAttribute('data-v'); }); draw(false); }
            };
            li.addEventListener('pointermove', onMove);
            li.addEventListener('pointerup', onUp);
            li.addEventListener('pointercancel', onUp);
          });
          ol.appendChild(li);
        });
        if (focusIdx !== undefined) { var f = $$('li', ol)[focusIdx]; if (f) f.focus(); }
        var score = function () { return cur.filter(function (x, i) { return x === correct[i]; }).length; };
        $('.btn', b).onclick = function () {
          draw(true);
          var n = score();
          $('.res', b).textContent = n + ' / ' + cur.length;
          if (n === cur.length && data.explain) b.insertAdjacentHTML('beforeend', '<div class="explain">' + md(data.explain) + '</div>');
        };
        if (checked) $('.res', b).textContent = score() + ' / ' + cur.length;
      };
      draw(false);
    },
    match: function (el, data) {
      el.innerHTML = box(t('match'), data.title);
      var b = $('.ix-body', el);
      var rights = shuffle(data.pairs.map(function (p) { return p[1]; }));
      var h = (data.prompt ? '<p>' + esc(data.prompt) + '</p>' : '') + '<div class="match">';
      data.pairs.forEach(function (p, i) {
        h += '<div class="lbl" data-i="' + i + '">' + esc(p[0]) + '</div><select data-i="' + i + '"><option value="">' + esc(t('choose1')) + '</option>' + rights.map(function (r) { return '<option>' + esc(r) + '</option>'; }).join('') + '</select>';
      });
      h += '</div><p style="margin-top:14px"><button class="btn small" type="button">' + esc(t('checkMatch')) + '</button> <span class="res mono"></span></p>';
      b.innerHTML = h;
      $('.btn', b).onclick = function () {
        var n = 0;
        $$('select', b).forEach(function (s) { var i = +s.dataset.i, ok = s.value === data.pairs[i][1]; if (ok) n++; $('.lbl[data-i="' + i + '"]', b).className = 'lbl ' + (ok ? 'right' : 'wrong'); });
        $('.res', b).textContent = n + ' / ' + data.pairs.length;
        if (n === data.pairs.length && data.explain && !$('.explain', b)) b.insertAdjacentHTML('beforeend', '<div class="explain">' + md(data.explain) + '</div>');
      };
    },
    'case': function (el, data) { renderCase(el, data); },
    calc: function (el, name) { (CALC[name] || function (e) { e.innerHTML = '<div class="notice">Unknown calculator: ' + esc(name) + '</div>'; })(el); }
  };

  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  function renderQuiz(el, qs, title) {
    if (!qs.length) { el.innerHTML = ''; return; }
    el.innerHTML = box(t('quiz'), title, '<span class="score-live mono"></span>');
    var b = $('.ix-body', el), right = 0, answered = 0;
    var stageName = { pre: t('pre'), check: t('checkS'), post: t('post') };
    qs.forEach(function (q, qi) {
      var d = document.createElement('div'); d.className = 'q';
      var opts = L(q.options) || [];
      d.innerHTML = (q.stage ? '<div class="q-stage">' + esc(stageName[q.stage] || q.stage) + '</div>' : '') + '<div class="q-text">' + (qi + 1) + '. ' + esc(L(q.q)) + '</div><div class="opts">' +
        opts.map(function (o, i) { return '<button type="button" class="opt" data-i="' + i + '"><span class="k">' + 'ABCDEFG'[i] + '</span><span>' + esc(o) + '</span></button>'; }).join('') + '</div>';
      $$('.opt', d).forEach(function (btn) {
        btn.onclick = function () {
          var i = +btn.dataset.i, ok = i === q.answer;
          $$('.opt', d).forEach(function (x) { x.disabled = true; if (+x.dataset.i === q.answer) x.classList.add('right'); });
          if (!ok) btn.classList.add('wrong');
          answered++; if (ok) right++;
          if (q.explain) d.insertAdjacentHTML('beforeend', '<div class="explain">' + md(L(q.explain)) + '</div>');
          $('.score-live', el).textContent = t('score') + ' ' + right + '/' + qs.length;
          if (answered === qs.length) {
            var r = document.createElement('p'); r.innerHTML = '<span class="score">' + right + ' / ' + qs.length + '</span> <button class="btn small" type="button">' + esc(t('retry')) + '</button>';
            $('button', r).onclick = function () { renderQuiz(el, qs, title); };
            b.appendChild(r);
          }
        };
      });
      b.appendChild(d);
    });
  }

  function renderFlash(el, cards) {
    if (!cards.length) return;
    var i = 0;
    el.innerHTML = box(t('flash'), null, '<span class="mono muted">' + esc(t('flip')) + '</span>');
    var b = $('.ix-body', el);
    var draw = function () {
      var c = cards[i];
      b.innerHTML = '<div class="fc-stage"><div class="fc" tabindex="0" role="button"><div class="fc-face front">' + esc(c.front || c[0]) + '</div><div class="fc-face back"><div>' + md(c.back || c[1]) + '</div></div></div></div>' +
        '<div class="fc-nav"><button class="btn small" type="button">←</button><span>' + (i + 1) + ' / ' + cards.length + '</span><button class="btn small" type="button">→</button></div>';
      var fc = $('.fc', b);
      fc.onclick = function () { fc.classList.toggle('flip'); };
      fc.onkeydown = function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); fc.classList.toggle('flip'); } };
      var bs = $$('.fc-nav button', b);
      bs[0].onclick = function () { i = (i - 1 + cards.length) % cards.length; draw(); };
      bs[1].onclick = function () { i = (i + 1) % cards.length; draw(); };
    };
    draw();
  }

  function renderCase(el, data) {
    el.innerHTML = box(t('caseT'), data.title, '<button class="btn small" type="button">' + esc(t('restart')) + '</button>');
    var b = $('.ix-body', el), log = [];
    $('.ix-head .btn', el).onclick = function () { log = []; go(data.start); };
    function go(id) {
      var s = data.steps[id];
      if (!s) return;
      var h = log.length ? '<div class="case-log">' + log.map(function (x) { return '<p>' + md(x.text).replace(/^<p>|<\/p>\s*$/g, '') + '</p><p class="pick">→ ' + esc(x.pick) + '</p>'; }).join('') + '</div>' : '';
      h += '<div class="case-step">' + md(s.text);
      if (s.end) h += '<p class="case-end">■ ' + esc(s.end === true ? 'End' : s.end) + '</p>';
      h += '<div class="opts">' + (s.choices || []).map(function (c, i) { return '<button type="button" class="opt" data-i="' + i + '"><span class="k">' + 'ABCDEFG'[i] + '</span><span>' + esc(c.label) + '</span></button>'; }).join('') + '</div></div>';
      b.innerHTML = h;
      $$('.case-step .opt', b).forEach(function (btn) {
        btn.onclick = function () {
          var c = s.choices[+btn.dataset.i];
          if (c.feedback && !c.next) {
            $$('.case-step .opt', b).forEach(function (x) { x.disabled = true; });
            btn.classList.add(c.correct === false ? 'wrong' : 'right');
            var fb = document.createElement('div'); fb.className = 'explain'; fb.innerHTML = md(c.feedback) + '<p><button class="btn small" type="button">' + esc(t('retry')) + '</button></p>';
            $('button', fb).onclick = function () { go(id); };
            $('.case-step', b).appendChild(fb);
            return;
          }
          log.push({ text: s.text.split('\n')[0], pick: c.label + (c.feedback ? ' — ' + c.feedback : '') });
          go(c.next);
        };
      });
    }
    go(data.start);
  }

  var CALC = {
    accuracy: function (el) {
      var V = lang === 'vi' ? { s: 'Sensitivity (độ nhạy)', sp: 'Specificity (độ đặc hiệu)', p: 'Prevalence (tỷ lệ hiện mắc) trong nhóm xét nghiệm', n: 'Số người được xét nghiệm', ppv: 'PPV (giá trị tiên đoán dương)', npv: 'NPV (giá trị tiên đoán âm)', fp: 'False positive (dương tính giả)', fn: 'False negative (âm tính giả)' } : { s: 'Sensitivity', sp: 'Specificity', p: 'Prevalence among people tested', n: 'People tested', ppv: 'Positive predictive value', npv: 'Negative predictive value', fp: 'False positives', fn: 'False negatives' };
      el.innerHTML = box(t('calc'), lang === 'vi' ? 'Diagnostic accuracy (độ chính xác chẩn đoán)' : 'Diagnostic accuracy');
      var b = $('.ix-body', el);
      b.innerHTML = '<div class="calc">' +
        '<label>' + V.s + ': <b class="v-s"></b></label><input type="range" min="50" max="100" step="1" value="90" class="i-s">' +
        '<label>' + V.sp + ': <b class="v-sp"></b></label><input type="range" min="50" max="100" step="0.5" value="98" class="i-sp">' +
        '<label>' + V.p + ': <b class="v-p"></b></label><input type="range" min="0.1" max="50" step="0.1" value="5" class="i-p">' +
        '<label>' + V.n + ': <b class="v-n"></b></label><input type="range" min="100" max="10000" step="100" value="1000" class="i-n">' +
        '<div class="out"><div><b class="o-ppv"></b><span>' + V.ppv + '</span></div><div><b class="o-npv"></b><span>' + V.npv + '</span></div><div><b class="o-fp"></b><span>' + V.fp + '</span></div><div><b class="o-fn"></b><span>' + V.fn + '</span></div></div></div>';
      var upd = function () {
        var s = +$('.i-s', b).value / 100, sp = +$('.i-sp', b).value / 100, p = +$('.i-p', b).value / 100, n = +$('.i-n', b).value;
        var tp = s * p * n, fn = (1 - s) * p * n, tn = sp * (1 - p) * n, fp = (1 - sp) * (1 - p) * n;
        $('.v-s', b).textContent = Math.round(s * 100) + '%'; $('.v-sp', b).textContent = (sp * 100).toFixed(1) + '%';
        $('.v-p', b).textContent = (p * 100).toFixed(1) + '%'; $('.v-n', b).textContent = n;
        $('.o-ppv', b).textContent = (tp + fp ? 100 * tp / (tp + fp) : 0).toFixed(1) + '%';
        $('.o-npv', b).textContent = (tn + fn ? 100 * tn / (tn + fn) : 0).toFixed(1) + '%';
        $('.o-fp', b).textContent = Math.round(fp); $('.o-fn', b).textContent = Math.round(fn);
      };
      $$('input', b).forEach(function (i) { i.oninput = upd; }); upd();
    },
    snp: function (el) {
      var V = lang === 'vi' ? { d: 'SNP distance (khoảng cách SNP) giữa hai chủng', r: 'Diễn giải' } : { d: 'SNP distance between two isolates', r: 'Interpretation' };
      el.innerHTML = box(t('calc'), lang === 'vi' ? 'SNP distance (khoảng cách SNP)' : 'SNP distance');
      var b = $('.ix-body', el);
      b.innerHTML = '<div class="calc"><label>' + V.d + ': <b class="v-d"></b></label><input type="range" min="0" max="40" value="3" class="i-d"><div class="out"><div style="grid-column:1/-1"><span>' + V.r + '</span><p class="o-r" style="margin:6px 0 0"></p></div></div></div>';
      var txt = lang === 'vi'
        ? ['Rất có thể cùng chuỗi lây truyền gần đây (thường dùng ngưỡng ≤5 SNP). Vẫn cần dữ liệu dịch tễ để xác nhận.', 'Vùng xám (6–12 SNP): có thể liên quan, có thể lây truyền xa hơn. Cần thêm dữ liệu tiếp xúc.', 'Khó có khả năng lây truyền gần đây (>12 SNP). Có thể cùng dòng nhưng không cùng ổ dịch.']
        : ['Likely part of a recent transmission chain (a common threshold is ≤5 SNPs). Epidemiological data is still needed to confirm.', 'Grey zone (6–12 SNPs): possibly linked, perhaps through more distant transmission. Look for contact data.', 'Recent transmission unlikely (>12 SNPs). They may share a lineage but not an outbreak.'];
      var upd = function () { var d = +$('.i-d', b).value; $('.v-d', b).textContent = d; $('.o-r', b).textContent = d <= 5 ? txt[0] : d <= 12 ? txt[1] : txt[2]; };
      $('.i-d', b).oninput = upd; upd();
    },
    mono: function (el) {
      var vi = lang === 'vi';
      var V = vi
        ? { t: 'Đột biến kháng thuốc có sẵn', load: 'Số vi khuẩn trong tổn thương (log10)', rate: 'Tần suất đột biến với một thuốc (1 trên 10^x)',
            one: 'Số vi khuẩn dự kiến kháng 1 thuốc', two: 'Số vi khuẩn dự kiến kháng cả 2 thuốc', note: 'Diễn giải' }
        : { t: 'Pre-existing resistant mutants', load: 'Organisms in the lesion (log10)', rate: 'Mutation frequency per drug (1 in 10^x)',
            one: 'Expected mutants resistant to 1 drug', two: 'Expected mutants resistant to both drugs', note: 'Interpretation' };
      el.innerHTML = box(t('calc'), V.t);
      var b = $('.ix-body', el);
      b.innerHTML = '<div class="calc">' +
        '<label>' + V.load + ': <b class="v-l"></b></label><input type="range" min="3" max="10" step="1" value="8" class="i-l">' +
        '<label>' + V.rate + ': <b class="v-r"></b></label><input type="range" min="5" max="9" step="1" value="6" class="i-r">' +
        '<div class="out"><div><span>' + V.one + '</span><b class="o-1"></b></div>' +
        '<div><span>' + V.two + '</span><b class="o-2"></b></div>' +
        '<div style="grid-column:1/-1"><span>' + V.note + '</span><p class="o-n" style="margin:6px 0 0"></p></div></div></div>';
      function fmt(e) {
        if (e >= 1) { return e >= 1000 ? '10^' + Math.round(e * 10) / 10 : String(Math.round(Math.pow(10, e))); }
        return '1 ' + (vi ? 'trên' : 'in') + ' 10^' + (Math.round(-e * 10) / 10);
      }
      var upd = function () {
        var load = +$('.i-l', b).value, rate = +$('.i-r', b).value;
        var e1 = load - rate, e2 = load - 2 * rate;
        $('.v-l', b).textContent = '10^' + load;
        $('.v-r', b).textContent = '1 ' + (vi ? 'trên' : 'in') + ' 10^' + rate;
        $('.o-1', b).textContent = fmt(e1);
        $('.o-2', b).textContent = fmt(e2);
        $('.o-n', b).textContent = e1 >= 0
          ? (e2 >= 0
             ? (vi ? 'Ở mức này, ngay cả hai thuốc cũng không đủ: vẫn còn vi khuẩn kháng cả hai ngay từ đầu. Đây là lý do phác đồ cần nhiều hơn hai thuốc, nhất là khi tải lượng vi khuẩn cao.'
                   : 'At this load even two drugs are not enough: organisms resistant to both are present from the start. This is why regimens use more than two drugs, especially at high bacterial load.')
             : (vi ? 'Đột biến kháng một thuốc đã có sẵn trước liều đầu tiên, nhưng không có vi khuẩn nào kháng cả hai. Phác đồ phối hợp hiệu quả chính nhờ phép nhân này.'
                   : 'Mutants resistant to one drug are present before the first dose, but none is resistant to both. Combination therapy works because of exactly this multiplication.'))
          : (vi ? 'Tải lượng thấp: có thể chưa có đột biến kháng thuốc nào. Đây là tình huống của nhiễm lao tiềm ẩn, và là lý do điều trị dự phòng có thể dùng một hoặc hai thuốc.'
                : 'Low load: there may be no resistant mutant at all. This is the situation in latent infection, and the reason preventive treatment can use one or two drugs.');
      };
      $('.i-l', b).oninput = upd; $('.i-r', b).oninput = upd; upd();
    }
  };

  /* ---------- pages ---------- */
  var main = $('#main');
  function setTitle(s) { document.title = (s ? s + ' | ' : '') + (lang === 'vi' ? 'Bệnh lao từ cơ bản' : 'Tuberculosis from Scratch'); }
  function statusChip(st) { return '<span class="chip ' + (st === 'reviewed' ? 'ok' : st === 'draft' ? 'blue' : '') + '">' + esc(t(st)) + '</span>'; }
  function phaseStats(p) {
    var n = p.lessons.length, w = p.lessons.filter(function (l) { return isWritten(l); }).length, m = p.lessons.filter(function (l) { return done[l.id]; }).length;
    return { n: n, w: w, m: m };
  }
  function bar(p) {
    var s = phaseStats(p);
    return '<div class="bar"><i style="width:' + (100 * s.w / s.n) + '%"></i></div><div class="bar-label"><span>' + s.w + '/' + s.n + ' ' + t('written') + '</span><span>' + s.m + ' ' + t('yours') + '</span></div>';
  }
  function phaseCard(p) {
    var first = p.lessons[0];
    return '<a class="card phase-card" href="#/phase/' + p.num + '"><div class="num">' + p.num + '</div><h3>' + esc(L(p.title)) + '</h3><p>' + esc(p.lessons.slice(0, 3).map(function (l) { return L(l.title); }).join(' · ')) + (first ? ' …' : '') + '</p>' + bar(p) + '</a>';
  }

  function heroArt() {
    var vi = lang === 'vi';
    var lab = vi ? ['Vi khuẩn', 'Miễn dịch', 'Xét nghiệm & hệ gen', 'Người bệnh & cộng đồng'] : ['Bacterium', 'Immunity', 'Lab & genome', 'Patient & community'];
    function tile(x, y, fill, label, icon) {
      return '<g transform="translate(' + x + ',' + y + ')"><rect width="170" height="120" rx="22" fill="' + fill + '"/>' + icon + '<text x="85" y="104" text-anchor="middle" font-family="Be Vietnam Pro, Inter, sans-serif" font-size="13" font-weight="600" fill="#1d2a35">' + label + '</text></g>';
    }
    var bact = '<g transform="translate(85,50)"><rect x="-40" y="-14" width="80" height="28" rx="14" fill="#0b7a83"/><circle cx="-18" cy="0" r="4" fill="#bfe6e8"/><circle cx="2" cy="-3" r="3" fill="#bfe6e8"/><circle cx="20" cy="2" r="4" fill="#bfe6e8"/><path d="M-40 -6l-10 -8M-40 6l-10 8M40 -6l10 -8M40 6l10 8" stroke="#0b7a83" stroke-width="3" stroke-linecap="round"/></g>';
    var imm = '<g transform="translate(85,50)"><path d="M-30 -8c4-22 34-30 50-14 18 4 22 30 6 40-6 18-38 20-50 6-20-2-24-24-6-32z" fill="#e0703f"/><circle cx="-2" cy="2" r="11" fill="#fbd3bf"/><rect x="10" y="-14" width="14" height="7" rx="3.5" fill="#0b7a83"/><circle cx="-20" cy="-8" r="3" fill="#fbd3bf"/></g>';
    var labI = '<g transform="translate(85,50)" fill="none" stroke="#2f5fa8" stroke-width="4" stroke-linecap="round"><path d="M-30 -22c20 10 40 34 60 44M-30 22c20 -10 40 -34 60 -44"/><path d="M-20 -14v28M-6 -6v12M8 -6v12M22 -14v28" stroke-width="3" stroke="#8fb0e3"/></g>';
    var pat = '<g transform="translate(85,48)"><circle cx="-16" cy="-14" r="11" fill="#2f8f5b"/><path d="M-36 24c2-20 38-20 40 0z" fill="#2f8f5b"/><circle cx="22" cy="-8" r="8" fill="#8cc9a6"/><path d="M8 22c1-15 27-15 28 0z" fill="#8cc9a6"/></g>';
    return '<svg viewBox="0 0 400 300" role="img" aria-label="' + lab.join(', ') + '"><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#9aacb6"/></marker></defs>' +
      tile(10, 20, '#dff1f2', lab[0], bact) + tile(220, 20, '#fde6da', lab[1], imm) + tile(220, 165, '#e3ecfa', lab[2], labI) + tile(10, 165, '#e2f3e8', lab[3], pat) +
      '<g fill="none" stroke="#9aacb6" stroke-width="2" stroke-dasharray="5 5"><path d="M184 80h30" marker-end="url(#ar)"/><path d="M305 144v16" marker-end="url(#ar)"/><path d="M216 225h-30" marker-end="url(#ar)"/></g></svg>';
  }

  var TRACK_ICONS = {
    bioinformatician: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 3c5 4 5 14 10 18M17 3C12 7 12 17 7 21M8 7h8M8 17h8M9.5 12h5"/></svg>',
    microbiologist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 3h4M11 3v6M8 9h6l-1 6H9zM6 21h12M12 15v6M15 12a5 5 0 0 1 4 5"/></svg>',
    clinician: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 3v6a4 4 0 0 0 8 0V3M10 13v3a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="12" r="2"/></svg>',
    immunologist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 21v-7M12 14l-5-5M12 14l5-5M7 9V4M7 9H3M17 9V4M17 9h4"/></svg>',
    trial: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 10h6M9 14h6M9 18h3"/></svg>',
    programme: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="7" r="3"/><circle cx="5" cy="17" r="2.5"/><circle cx="19" cy="17" r="2.5"/><path d="M10 9.5L6.5 15M14 9.5l3.5 5.5M7.5 17h9"/></svg>'
  };
  function trackKeysSorted() { return Object.keys(D.paths).sort(function (a, b) { return (D.paths[a].order || 0) - (D.paths[b].order || 0); }); }
  function trackLessons(p) {
    var ids = [];
    (p.stages || []).forEach(function (st) { st.lessons.forEach(function (x) { if (ids.indexOf(x) < 0) ids.push(x); }); });
    return ids.map(function (x) { return lessonsFlat.filter(function (l) { return l.id === x; })[0]; }).filter(Boolean);
  }
  function trackCard(k, withProgress) {
    var p = D.paths[k], ls = trackLessons(p);
    var hrs = Math.round(ls.reduce(function (a, l) { return a + l.mins; }, 0) / 60), m = ls.filter(function (l) { return done[l.id]; }).length;
    return '<a class="card track-card" href="#/track/' + k + '"><div class="icon">' + (TRACK_ICONS[p.icon] || '') + '</div><h3>' + esc(L(p.title)) + '</h3><p class="who">' + esc(L(p.who)) + '</p><p class="mono muted meta">' + ls.length + ' ' + t('lessons') + ' · ~' + hrs + ' ' + t('hours') + '</p>' +
      (withProgress ? '<div class="bar"><i class="mine" style="width:' + (ls.length ? 100 * m / ls.length : 0) + '%"></i></div><div class="bar-label"><span>' + m + ' ' + t('yours') + '</span></div>' : '') + '</a>';
  }

  function pageHome() {
    var n = lessonsFlat.length;
    var h = '<section class="hero"><div><p class="eyebrow">OUCRU · ' + (lang === 'vi' ? 'Khóa học về bệnh lao' : 'Tuberculosis course') + ' · EN / VI</p><h1>' + esc(t('heroA')) + '<br><em>' + esc(t('heroB')) + '</em></h1><p class="lead">' + esc(t('lead')) + '</p>' +
      '<div class="hero-actions"><a class="btn primary" href="#/lesson/' + (lessonsFlat.filter(anyWritten)[0] || lessonsFlat[0]).id + '">' + esc(t('start')) + ' →</a><a class="btn" href="#/tracks">' + esc(t('choose')) + '</a><a class="btn" href="#/roadmap">' + esc(t('roadmap')) + '</a></div>' +
      '<div class="stats"><div><b>' + n + '</b><span>' + t('lessons') + '</span></div><div><b>' + D.phases.length + '</b><span>' + t('phases') + '</span></div><div><b>~' + Math.round(totalMins / 60) + '</b><span>' + t('hours') + '</span></div><div><b>2</b><span>' + t('langs') + '</span></div></div></div>' +
      '<div class="hero-art">' + heroArt() + '</div></section>';
    h += '<section class="block"><h2>' + esc(t('loopTitle')) + '</h2><div class="loop">' + t('loop').map(function (x, i) { return '<div><div class="n">0' + (i + 1) + '</div><h4>' + esc(x[0]) + '</h4><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div></section>';
    h += '<section class="block"><h2>' + esc(t('tracksTitle')) + '</h2><p class="muted">' + esc(t('tracksLead')) + '</p><div class="grid cols-3">' + trackKeysSorted().map(function (k) { return trackCard(k, false); }).join('') + '</div></section>';
    h += '<section class="block"><div class="section-title"><h2>' + esc(t('curriculum')) + '</h2><a href="#/phases" class="mono">' + esc(t('all')) + ' →</a></div><div class="grid cols-4">' + D.phases.map(phaseCard).join('') + '</div></section>';
    main.innerHTML = h; setTitle('');
  }

  function pagePhases() {
    var h = '<div class="page-head"><div class="crumbs"><a href="#/">TB</a> / ' + esc(t('curriculum')) + '</div><h1>' + esc(t('curriculum')) + '</h1><p>' + lessonsFlat.length + ' ' + t('lessons') + ' · ' + D.phases.length + ' ' + t('phases') + ' · ~' + Math.round(totalMins / 60) + ' ' + t('hours') + '</p></div>';
    h += '<div class="grid cols-4">' + D.phases.map(phaseCard).join('') + '</div>';
    main.innerHTML = h; setTitle(t('curriculum'));
  }

  function lessonRow(l, full) {
    return '<li class="' + (done[l.id] ? 'done' : '') + '"><a href="#/lesson/' + l.id + '"><span class="n">' + (full ? l.id : l.id.slice(3)) + '</span><span class="t">' + esc(L(l.title)) + '</span><span class="chips"><span class="chip">' + esc(t('type')[l.type]) + '</span><span class="chip">' + l.mins + ' ' + t('minutes') + '</span>' + statusChip(l.status[lang]) + '</span></a></li>';
  }

  function pagePhase(num) {
    var p = D.phases.filter(function (x) { return x.num === num; })[0];
    if (!p) return pageHome();
    var h = '<div class="page-head"><div class="crumbs"><a href="#/">TB</a> / <a href="#/phases">' + esc(t('curriculum')) + '</a> / ' + p.num + '</div><p class="eyebrow">' + esc(t('phase')) + ' ' + p.num + ' · ' + esc(p.tracks) + '</p><h1>' + esc(L(p.title)) + '</h1>' + (L(p.intro) ? '<div class="prose">' + md(L(p.intro)) + '</div>' : '') + '<div style="max-width:420px;margin-top:16px">' + bar(p) + '</div></div>';
    h += '<ul class="lesson-list">' + p.lessons.map(lessonRow).join('') + '</ul>';
    main.innerHTML = h; setTitle(L(p.title)); mountWidgets(main);
  }

  function splitMeta(src) {
    var lines = (src || '').split('\n'), meta = {}, out = [], title = '', inHead = true;
    lines.forEach(function (ln) {
      if (inHead && !title && /^# /.test(ln)) { title = ln.slice(2).trim(); return; }
      if (inHead && /^\*\*[^*]+:\*\*/.test(ln)) { var m = ln.match(/^\*\*([^*]+):\*\*\s*(.*)$/); meta[m[1].trim()] = m[2].trim(); return; }
      if (/^## /.test(ln)) inHead = false;
      out.push(ln);
    });
    return { title: title, meta: meta, body: out.join('\n') };
  }

  function termsToCards(body) {
    var m = body.match(/## (Key terms|Thuật ngữ chính)\s*\n([\s\S]*?)(\n## |$)/);
    if (!m) return [];
    return m[2].split('\n').filter(function (r) { return /^\|/.test(r) && !/^\|\s*-/.test(r); }).slice(1).map(function (r) {
      var c = r.split('|').slice(1, -1).map(function (x) { return x.trim(); });
      return c.length >= 3 && c[0] ? { front: c[0].replace(/\*\*/g, ''), back: c[2] + (c[1] ? '\n\n*' + (lang === 'vi' ? 'Hiểu lầm: ' : 'Myth: ') + c[1] + '*' : '') } : null;
    }).filter(Boolean);
  }

  function pageLesson(id) {
    var l = byId[id];
    if (!l) return pageHome();
    var p = l.phase, use = lang, note = '';
    if (!isWritten(l, lang) && isWritten(l, lang === 'en' ? 'vi' : 'en')) { use = lang === 'en' ? 'vi' : 'en'; note = '<div class="notice">' + esc(t(lang === 'vi' ? 'viMissing' : 'enMissing')) + '</div>'; }
    var src = l.md[use], parts = splitMeta(src);
    widgets = [];
    var idx = lessonsFlat.indexOf(l), prev = lessonsFlat[idx - 1], next = lessonsFlat[idx + 1];
    var side = '<aside class="side"><h4 class="side-toggle" tabindex="0" role="button">' + esc(t('phase')) + ' ' + p.num + ' · ' + esc(L(p.title)) + '</h4><ol>' + p.lessons.map(function (x) {
      return '<li><a href="#/lesson/' + x.id + '" class="' + (x.id === l.id ? 'cur ' : '') + (done[x.id] ? 'done ' : '') + (anyWritten(x) ? '' : 'planned') + '">' + x.id.slice(3) + ' · ' + esc(L(x.title)) + '</a></li>';
    }).join('') + '</ol></aside>';
    var h = '<div class="lesson-layout">' + side + '<article class="prose"><div class="crumbs"><a href="#/">TB</a> / <a href="#/phase/' + p.num + '">' + esc(t('phase')) + ' ' + p.num + '</a> / ' + esc(t('lesson')) + ' ' + l.id.slice(3) + '</div>';
    h += '<h1>' + esc(parts.title || L(l.title)) + '</h1><div class="meta"><span class="chip blue">' + esc(t('type')[l.type]) + '</span><span class="chip">' + l.mins + ' ' + t('minutes') + '</span>' + statusChip(l.status[use]) + ((parts.meta['Guideline version'] || parts.meta['Phiên bản hướng dẫn'] || '[').charAt(0) !== '[' ? '<span class="chip">' + esc(parts.meta['Guideline version'] || parts.meta['Phiên bản hướng dẫn']) + '</span>' : '') + '</div>';
    var pre = parts.meta['Prerequisites'] || parts.meta['Bài cần học trước'];
    if (pre && !/^\[/.test(pre)) h += '<p class="muted prereq" style="font-size:13px">' + esc(lang === 'vi' ? 'Cần học trước: ' : 'Prerequisites: ') + esc(pre).replace(/\b(\d\d-\d\d)\b/g, function (m) { return byId[m] ? '<a href="#/lesson/' + m + '">' + m + ' ' + esc(L(byId[m].title)) + '</a>' : m; }) + '</p>';
    h += note;
    if (!anyWritten(l)) {
      var inTracks = Object.keys(D.paths).filter(function (k) { return trackLessons(D.paths[k]).indexOf(l) >= 0; });
      var ready = p.lessons.filter(function (x) { return anyWritten(x); });
      h += '<div class="planned-box"><div class="display">' + esc(t('plannedTitle')) + '</div><p>' + esc(t('plannedText')) + '</p><a class="btn small" href="#/roadmap">' + esc(t('roadmap')) + '</a></div>';
      if (inTracks.length) h += '<h3>' + esc(lang === 'vi' ? 'Bài này thuộc các lộ trình' : 'This lesson is part of') + '</h3><p>' + inTracks.map(function (k) { return '<a class="chip" href="#/track/' + k + '">' + esc(L(D.paths[k].title)) + '</a>'; }).join(' ') + '</p>';
      if (ready.length) h += '<h3>' + esc(lang === 'vi' ? 'Đọc trước trong giai đoạn này' : 'Read now in this phase') + '</h3><ul class="lesson-list">' + ready.map(function (x) { return lessonRow(x); }).join('') + '</ul>';
    } else {
      if (p.num === '10' || p.num === '11' || l.type === 'case') h += '<div class="notice blue">' + esc(t('safety')) + '</div>';
      h += md(parts.body);
      var cards = termsToCards(parts.body);
      if (cards.length) { widgets.push({ kind: 'flashcards', data: cards }); h += '<h3>' + esc(t('terms')) + '</h3><div class="ix-mount" data-w="' + (widgets.length - 1) + '"></div>'; }
      if (l.quiz && l.quiz.length) { widgets.push({ kind: 'quiz', data: l.quiz }); h += '<h2>' + esc(t('quiz')) + '</h2><div class="ix-mount" data-w="' + (widgets.length - 1) + '"></div>'; }
    }
    h += '<div class="lesson-foot">' + (prev ? '<a class="btn small" href="#/lesson/' + prev.id + '">← ' + esc(t('prev')) + '</a>' : '<span></span>') +
      (anyWritten(l) ? '<button class="btn small complete-btn' + (done[l.id] ? ' on' : '') + '" type="button">' + esc(done[l.id] ? '✓ ' + t('isDone') : t('markDone')) + '</button>' : '') +
      (next ? '<a class="btn small" href="#/lesson/' + next.id + '">' + esc(t('next')) + ' →</a>' : '<span></span>') + '</div></article></div>';
    main.innerHTML = h; setTitle(parts.title || L(l.title)); mountWidgets(main);
    var tg = $('.side-toggle', main); if (tg) { var flip = function () { tg.parentNode.classList.toggle('open'); }; tg.addEventListener('click', flip); tg.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } }); }
    var cb = $('.complete-btn', main);
    if (cb) cb.onclick = function () { if (done[l.id]) delete done[l.id]; else done[l.id] = Date.now(); store.set('tb-done', done); pageLesson(id); };
    var cur = $('.side a.cur'); if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest' });
  }

  function pageTracks() {
    var h = '<div class="page-head"><div class="crumbs"><a href="#/">TB</a> / ' + esc(t('tracksPage')) + '</div><h1>' + esc(t('tracksPage')) + '</h1><p>' + esc(t('tracksPageLead')) + '</p></div><div class="grid cols-3">';
    h += trackKeysSorted().map(function (k) { return trackCard(k, true); }).join('');
    main.innerHTML = h + '</div>'; setTitle(t('tracksPage'));
  }

  function pageTrack(k) {
    var p = D.paths[k]; if (!p) return pageTracks();
    var ls = trackLessons(p), hrs = Math.round(ls.reduce(function (a, l) { return a + l.mins; }, 0) / 60);
    var h = '<div class="page-head"><div class="crumbs"><a href="#/">TB</a> / <a href="#/tracks">' + esc(t('tracksPage')) + '</a> / ' + esc(L(p.title)) + '</div><h1>' + esc(L(p.title)) + '</h1><p>' + esc(L(p.summary)) + '</p><p class="mono muted">' + ls.length + ' ' + t('lessons') + ' · ~' + hrs + ' ' + t('hours') + '</p></div>';
    h += '<div class="track-intro"><div class="card"><h4>' + esc(t('whoFor')) + '</h4><p>' + esc(L(p.who)) + '</p></div><div class="card"><h4>' + esc(t('youWill')) + '</h4><ul>' + ((p.outcomes && p.outcomes[lang]) || (p.outcomes && p.outcomes.en) || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div>';
    (p.stages || []).forEach(function (st, i) {
      var sl = st.lessons.map(function (x) { return lessonsFlat.filter(function (l) { return l.id === x; })[0]; }).filter(Boolean);
      h += '<h3 class="stage-h"><span class="stage-n">' + esc(t('stage')) + ' ' + (i + 1) + '</span> ' + esc(L(st.title)) + '</h3><ul class="lesson-list">' + sl.map(function (l) { return lessonRow(l, true); }).join('') + '</ul>';
    });
    main.innerHTML = h; setTitle(L(p.title));
  }

  function pageRoadmap() {
    var counts = { planned: 0, draft: 0, reviewed: 0 };
    lessonsFlat.forEach(function (l) { counts[l.status.en]++; });
    var h = '<div class="page-head"><div class="crumbs"><a href="#/">TB</a> / ' + esc(t('roadmap')) + '</div><h1>' + esc(t('roadmap')) + '</h1><p>' + esc(t('roadmapLead')) + '</p></div>';
    h += '<div class="legend"><span><i class="status-dot reviewed"></i>' + esc(t('reviewed')) + ' (' + counts.reviewed + ')</span><span><i class="status-dot draft"></i>' + esc(t('draft')) + ' (' + counts.draft + ')</span><span><i class="status-dot planned"></i>' + esc(t('planned')) + ' (' + counts.planned + ')</span></div>';
    D.phases.forEach(function (p) {
      h += '<h3>' + p.num + ' · ' + esc(L(p.title)) + '</h3><div class="table-wrap"><table><thead><tr><th>#</th><th>' + esc(t('lesson')) + '</th><th>EN</th><th>VI</th><th>' + esc(t('minutes')) + '</th></tr></thead><tbody>' +
        p.lessons.map(function (l) { return '<tr><td class="mono">' + l.id.slice(3) + '</td><td><a href="#/lesson/' + l.id + '">' + esc(L(l.title)) + '</a></td><td><i class="status-dot ' + l.status.en + '" title="' + esc(t(l.status.en)) + '"></i></td><td><i class="status-dot ' + l.status.vi + '" title="' + esc(t(l.status.vi)) + '"></i></td><td class="mono">' + l.mins + '</td></tr>'; }).join('') + '</tbody></table></div>';
    });
    h += '<p style="margin-top:32px"><button class="btn small" type="button" id="reset">' + esc(t('reset')) + '</button></p>';
    main.innerHTML = h; setTitle(t('roadmap'));
    $('#reset').onclick = function () { if (confirm(t('resetQ'))) { done = {}; store.set('tb-done', done); pageRoadmap(); } };
  }

  function pageDoc(keys, title, crumb) {
    widgets = [];
    var h = '<div class="page-head"><div class="crumbs"><a href="#/">TB</a> / ' + esc(crumb || title) + '</div><h1>' + esc(title) + '</h1></div><div class="prose">';
    keys.forEach(function (k) { var s = L(D.pages[k]); h += s ? md(s.replace(/^# .+\n/, '')) : '<p class="muted">' + esc(t('empty')) + '</p>'; });
    main.innerHTML = h + '</div>'; setTitle(title); mountWidgets(main);
  }

  function pageCheats() {
    var items = [['regimens', lang === 'vi' ? 'Phác đồ điều trị' : 'Treatment regimens'], ['resistance', lang === 'vi' ? 'Đột biến kháng thuốc' : 'Resistance mutations'], ['diagnostics', lang === 'vi' ? 'Thuật toán chẩn đoán' : 'Diagnostic algorithm'], ['vietnam', lang === 'vi' ? 'Hướng dẫn quốc gia Việt Nam' : 'Viet Nam national guideline']];
    var h = '<div class="page-head"><div class="crumbs"><a href="#/">TB</a> / ' + esc(t('cheats')) + '</div><h1>' + esc(t('cheats')) + '</h1></div><div class="grid cols-3">' +
      items.map(function (x) { return '<a class="card" href="#/cheatsheet/' + x[0] + '"><p class="eyebrow">' + esc(t('cheats')) + '</p><h3 style="margin:0">' + esc(x[1]) + '</h3></a>'; }).join('') + '</div>';
    main.innerHTML = h; setTitle(t('cheats'));
  }

  /* ---------- search ---------- */
  var sOv = $('#search'), sIn = $('#search-input'), sRes = $('#search-results'), sel = 0;
  function openSearch() { sOv.hidden = false; sIn.placeholder = t('search'); sIn.value = ''; runSearch(); sIn.focus(); }
  function closeSearch() { sOv.hidden = true; }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }
  function runSearch() {
    var q = norm(sIn.value.trim()), res = [];
    lessonsFlat.forEach(function (l) {
      var hay = norm(l.title.en + ' ' + l.title.vi + ' ' + (q.length > 2 ? l.md.en + ' ' + l.md.vi : ''));
      if (!q || hay.indexOf(q) !== -1) res.push(l);
    });
    sel = 0;
    sRes.innerHTML = res.slice(0, 30).map(function (l, i) { return '<li><a href="#/lesson/' + l.id + '"' + (i === 0 ? ' class="sel"' : '') + '><small>' + l.id + ' · ' + esc(L(l.phase.title)) + '</small>' + esc(L(l.title)) + '</a></li>'; }).join('');
  }
  sIn.addEventListener('input', runSearch);
  sIn.addEventListener('keydown', function (e) {
    var as = $$('a', sRes);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!as.length) return; as[sel].classList.remove('sel'); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + as.length) % as.length; as[sel].classList.add('sel'); as[sel].scrollIntoView({ block: 'nearest' }); }
    if (e.key === 'Enter' && as[sel]) { location.hash = as[sel].getAttribute('href'); closeSearch(); }
    if (e.key === 'Escape') closeSearch();
  });
  sRes.addEventListener('click', function (e) { if (e.target.closest('a')) closeSearch(); });
  sOv.addEventListener('click', function (e) { if (e.target === sOv) closeSearch(); });
  $('#search-btn').addEventListener('click', openSearch);
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && sOv.hidden && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
  });

  /* ---------- chrome ---------- */
  function chrome() {
    document.documentElement.lang = lang;
    var hash = location.hash || '#/';
    $('#nav').innerHTML = t('nav').map(function (n) { var active = n[0] === '#/' ? hash === '#/' || hash === '#' : hash.indexOf(n[0]) === 0 || (n[0] === '#/phases' && /#\/(phase|lesson)\//.test(hash)) || (n[0] === '#/tracks' && hash.indexOf('#/track/') === 0) || (n[0] === '#/cheatsheets' && hash.indexOf('#/cheatsheet/') === 0); return '<a href="' + n[0] + '"' + (active ? ' class="active"' : '') + '>' + esc(n[1]) + '</a>'; }).join('');
    $$('.lang-switch button').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === lang); });
    var m = Object.keys(done).length;
    $('#footer').innerHTML = '<span>' + esc(t('footer')) + '</span><span>' + esc(t('progress')) + ': ' + m + '/' + lessonsFlat.length + '</span>';
  }
  $$('.lang-switch button').forEach(function (b) { b.addEventListener('click', function () { lang = b.dataset.lang; store.set('tb-lang-v2', lang); route(); }); });
  $('#theme-btn').addEventListener('click', function () { var d = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = d; store.set('tb-theme', d); try { localStorage.setItem('tb-theme', d); } catch (e) {} });
  $('#menu-btn').addEventListener('click', function () { $('#nav').classList.toggle('open'); });

  function route() {
    var h = (location.hash || '#/').replace(/^#/, ''), seg = h.split('/').filter(Boolean);
    $('#nav').classList.remove('open');
    chrome();
    if (!seg.length) pageHome();
    else if (seg[0] === 'phases') pagePhases();
    else if (seg[0] === 'phase') pagePhase(seg[1]);
    else if (seg[0] === 'lesson') pageLesson(seg[1]);
    else if (seg[0] === 'tracks') pageTracks();
    else if (seg[0] === 'track') pageTrack(seg[1]);
    else if (seg[0] === 'roadmap') pageRoadmap();
    else if (seg[0] === 'glossary') pageDoc(['glossary', 'myths'], t('glossary'));
    else if (seg[0] === 'cheatsheets') pageCheats();
    else if (seg[0] === 'cheatsheet') pageDoc([seg[1]], t('cheats'), t('cheats'));
    else if (seg[0] === 'about') pageDoc(['about'], 'About');
    else pageHome();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
