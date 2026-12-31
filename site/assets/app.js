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
      nav: [['#/', 'Home'], ['#/phases', 'Curriculum'], ['#/tracks', 'Tracks'], ['#/glossary', 'Glossary'], ['#/review', 'Review']],
      heroA: 'Tuberculosis', heroB: 'from scratch',
      lead: 'A free, bilingual knowledge library on TB for clinicians, microbiologists, cell biologists, immunologists and bioinformaticians. Start with the bacterium, see how the body fights it, follow it through the lab and the clinic, and finish with the population.',
      start: 'Start reading', choose: 'Choose a track',
      lessons: 'readings', phases: 'phases', hours: 'hours', langs: 'languages',
      loopTitle: 'Every reading follows the same structure',
      loop: [['The problem', 'A real situation where not knowing this hurts a patient, a lab or a programme.'], ['The concept', 'The mechanism, with diagrams, before any guideline.'], ['In practice', 'How the lab, the clinic and WHO guidance actually handle it.'], ['Take it away', 'A one-page summary, checklist or decision aid you keep.']],
      tracksTitle: 'Tracks by job role', tracksLead: 'Everyone starts with the same shared core, phases 00 to 03, then follows the readings chosen for their job.',
      curriculum: 'Curriculum', all: 'View all phases',
      written: 'written', yours: 'completed by you', phase: 'Phase', lesson: 'Reading',
      planned: 'Planned', draft: 'AI-written, not reviewed', reviewed: 'Reviewed',
      draftNote: 'AI wrote this reading and no expert has reviewed it yet. Check the original sources before you rely on it.',
      reviewedBy: 'Reviewed by', reviewedOn: 'on',
      report: 'Found a mistake? Select the passage, then choose Feedback.',
      plannedTitle: 'This reading is planned', plannedText: 'It has not been written yet.',
      viMissing: 'The Vietnamese version of this reading is not written yet, so the English version is shown.',
      enMissing: 'The English version of this reading is not written yet, so the Vietnamese version is shown.',
      markDone: 'Mark as complete', isDone: 'Completed', prev: 'Previous', next: 'Next',
      quiz: 'Quiz', check: 'Check', pre: 'Before reading', checkS: 'Check', post: 'After reading', score: 'Score',
      retry: 'Try again', flash: 'Flashcards', flip: 'Click the card to flip', terms: 'Practise the key terms',
      caseT: 'Interactive case', restart: 'Restart case', order: 'Put in order', checkOrder: 'Check order', match: 'Match',
      checkMatch: 'Check answers', reveal: 'Check yourself', calc: 'Calculator', choose1: 'Choose…',
      vn: 'In Viet Nam', media: 'Visual resources', openSrc: 'Open the source', playVid: 'Play the video', offline: 'These items load from their original sites, so they need an internet connection.',
      safety: 'Educational content. It does not replace national or local guidelines or clinical judgement.',
      tracksPage: 'Reading tracks', tracksPageLead: 'Pick the role closest to your work. Each track lists its readings in the order to read them.', whoFor: 'Who it is for', youWill: 'By the end you will be able to', stage: 'Stage',
      glossary: 'Glossary', myths: 'Common myths', cheats: 'Cheatsheets', search: 'Search readings…',
      minutes: 'min', type: { learn: 'Learn', bench: 'Bench', genome: 'Genome', 'case': 'Case' },
      footer: 'OUCRU TB Knowledge Library · text CC BY 4.0 · structure inspired by AI Engineering from Scratch',
      progress: 'Your progress',
      rv: {
        title: 'Mixed review', lead: 'Each test draws 10 questions at random from the readings. You see the answer and the explanation straight after each choice.',
        scope: 'Questions from', all: 'All readings', pool: 'questions available', start: 'Start a test', again: 'New test', quit: 'Leave the test',
        avg: 'Average score', tests: 'Tests taken', last: 'Latest score', none: 'No scores yet. Finish a test to save your first score.',
        hist: 'Recent tests', when: 'Date', what: 'Questions from', clear: 'Clear scores', sure: 'Clear every saved score on this device?',
        local: 'Scores are saved only in this browser, on this device. Clearing browser data also clears them.', unsaved: 'This browser does not allow saving, so scores will be lost when you close the page.',
        ques: 'Question', right: 'Correct', wrong: 'Not correct', from: 'From reading', next: 'Next question', finish: 'See the result',
        result: 'Your result', wrongs: 'Readings to look at again', perfect: 'All 10 answers were correct.'
      },
      empty: 'Nothing here yet.'
    },
    vi: {
      nav: [['#/', 'Trang chủ'], ['#/phases', 'Chương trình'], ['#/tracks', 'Lộ trình'], ['#/glossary', 'Thuật ngữ'], ['#/review', 'Ôn tập']],
      heroA: 'Bệnh lao', heroB: 'từ cơ bản',
      lead: 'Kho tổng hợp tài liệu kiến thức song ngữ miễn phí về bệnh lao cho bác sĩ lâm sàng, nhà vi sinh, nhà sinh học tế bào, nhà miễn dịch học và chuyên gia tin sinh học. Bắt đầu từ vi khuẩn, xem cơ thể chống lại nó thế nào, theo nó qua phòng xét nghiệm và lâm sàng, và kết thúc ở cộng đồng.',
      start: 'Bắt đầu đọc', choose: 'Chọn lộ trình',
      lessons: 'bài đọc', phases: 'giai đoạn', hours: 'giờ', langs: 'ngôn ngữ',
      loopTitle: 'Mọi bài đọc đều theo cùng một cấu trúc',
      loop: [['Vấn đề', 'Một tình huống thật, nơi thiếu kiến thức này gây hại cho người bệnh, phòng xét nghiệm hay chương trình.'], ['Khái niệm', 'Cơ chế, kèm sơ đồ, trước khi đến hướng dẫn.'], ['Trong thực tế', 'Phòng xét nghiệm, lâm sàng và hướng dẫn của WHO xử lý thế nào.'], ['Ý chính', 'Một trang tóm tắt, bảng kiểm hoặc công cụ ra quyết định.']],
      tracksTitle: 'Lộ trình theo vị trí công việc', tracksLead: 'Tất cả bắt đầu với phần lõi chung, Giai đoạn 00 đến 03, sau đó đọc các bài được chọn cho công việc của mình.',
      curriculum: 'Chương trình', all: 'Xem tất cả giai đoạn',
      written: 'đã viết', yours: 'bạn đã hoàn thành', phase: 'Giai đoạn', lesson: 'Bài',
      planned: 'Kế hoạch', draft: 'AI soạn, chưa duyệt', reviewed: 'Đã duyệt',
      draftNote: 'Bài do AI soạn và chưa được người có chuyên môn duyệt. Cần đối chiếu với tài liệu gốc trước khi áp dụng.',
      reviewedBy: 'Người duyệt:', reviewedOn: 'ngày duyệt',
      report: 'Nếu thấy chỗ sai, hãy bôi đen đoạn đó rồi chọn Góp ý.',
      plannedTitle: 'Bài đọc này đang được lên kế hoạch', plannedText: 'Bài chưa được viết.',
      viMissing: 'Bản tiếng Việt của bài này chưa được viết, nên đang hiển thị bản tiếng Anh.',
      enMissing: 'Bản tiếng Anh của bài này chưa được viết, nên đang hiển thị bản tiếng Việt.',
      markDone: 'Đánh dấu hoàn thành', isDone: 'Đã hoàn thành', prev: 'Bài trước', next: 'Bài sau',
      quiz: 'Câu hỏi', check: 'Kiểm tra', pre: 'Trước khi đọc', checkS: 'Kiểm tra', post: 'Sau bài đọc', score: 'Điểm',
      retry: 'Làm lại', flash: 'Thẻ ghi nhớ', flip: 'Nhấn vào thẻ để lật', terms: 'Luyện thuật ngữ chính',
      caseT: 'Tình huống tương tác', restart: 'Làm lại tình huống', order: 'Sắp xếp thứ tự', checkOrder: 'Kiểm tra thứ tự', match: 'Ghép cặp',
      checkMatch: 'Kiểm tra đáp án', reveal: 'Tự kiểm tra', calc: 'Công cụ tính', choose1: 'Chọn…',
      vn: 'Ở Việt Nam', media: 'Tư liệu trực quan', openSrc: 'Mở nguồn gốc', playVid: 'Phát video', offline: 'Các mục này tải từ trang gốc nên cần kết nối internet.',
      safety: 'Nội dung giáo dục. Không thay thế hướng dẫn quốc gia, hướng dẫn tại cơ sở hay đánh giá lâm sàng.',
      tracksPage: 'Lộ trình đọc', tracksPageLead: 'Chọn vị trí gần với công việc của bạn. Mỗi lộ trình liệt kê các bài theo thứ tự nên đọc.', whoFor: 'Dành cho ai', youWill: 'Sau lộ trình, bạn có thể', stage: 'Chặng',
      glossary: 'Thuật ngữ', myths: 'Những hiểu lầm thường gặp', cheats: 'Tóm tắt nhanh', search: 'Tìm bài đọc…',
      minutes: 'phút', type: { learn: 'Kiến thức', bench: 'Xét nghiệm', genome: 'Hệ gen', 'case': 'Tình huống' },
      footer: 'Kho tài liệu bệnh lao OUCRU · nội dung CC BY 4.0 · cấu trúc lấy cảm hứng từ AI Engineering from Scratch',
      progress: 'Tiến độ của bạn',
      rv: {
        title: 'Ôn tập tổng hợp', lead: 'Mỗi lần kiểm tra gồm 10 câu hỏi lấy ngẫu nhiên từ các bài đọc. Đáp án và phần giải thích hiện ngay sau khi chọn.',
        scope: 'Phạm vi câu hỏi', all: 'Tất cả bài đọc', pool: 'câu hỏi trong phạm vi này', start: 'Bắt đầu kiểm tra', again: 'Làm bài mới', quit: 'Thoát bài kiểm tra',
        avg: 'Điểm trung bình', tests: 'Số lần kiểm tra', last: 'Điểm lần gần nhất', none: 'Chưa có điểm. Hoàn thành một lần kiểm tra để lưu điểm đầu tiên.',
        hist: 'Các lần kiểm tra gần đây', when: 'Thời gian', what: 'Phạm vi', clear: 'Xóa điểm đã lưu', sure: 'Xóa toàn bộ điểm đã lưu trên thiết bị này?',
        local: 'Điểm chỉ được lưu trong trình duyệt này, trên thiết bị này. Xóa dữ liệu trình duyệt sẽ làm mất điểm.', unsaved: 'Trình duyệt này không cho phép lưu dữ liệu, nên điểm sẽ mất khi đóng trang.',
        ques: 'Câu', right: 'Đúng', wrong: 'Chưa đúng', from: 'Trích từ bài', next: 'Câu tiếp theo', finish: 'Xem kết quả',
        result: 'Kết quả', wrongs: 'Các bài nên đọc lại', perfect: 'Cả 10 câu đều đúng.'
      },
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
  function reviewNote(l, st) {
    if (st === 'planned') return '';
    var r = l.review, ok = st === 'reviewed' && r;
    var who = ok ? t('reviewedBy') + ' ' + r.by + ', ' + r.role + (lang === 'vi' ? '; ' : ' ') + t('reviewedOn') + ' ' + r.date.split('-').reverse().join('/') + '.' : t('draftNote');
    return '<p class="review-note' + (ok ? ' ok' : '') + '">' + esc(who) + ' <span class="review-report">' + esc(t('report')) + '</span></p>';
  }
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
    var lab = vi ? ['Vi khu\u1ea9n', 'Mi\u1ec5n d\u1ecbch', 'X\u00e9t nghi\u1ec7m & h\u1ec7 gen', 'Ng\u01b0\u1eddi b\u1ec7nh & c\u1ed9ng \u0111\u1ed3ng'] : ['Bacterium', 'Immunity', 'Lab & genome', 'Patient & community'];
    var art = ['bacteria', 'macrophage', 'genome', 'community'];
    var h = '<div class="hero-loop">';
    for (var k = 0; k < 4; k++) {
      h += '<figure class="hero-tile t' + k + '"><picture>' +
        '<source srcset="media/bioart/' + art[k] + '.webp" type="image/webp">' +
        '<img src="media/bioart/' + art[k] + '.png" alt="' + esc(lab[k]) + '" loading="lazy" decoding="async">' +
        '</picture><figcaption>' + esc(lab[k]) + '</figcaption></figure>';
    }
    h += '</div><p class="hero-credit">' + (vi ? 'H\u00ecnh minh h\u1ecda: NIAID BioArt, thu\u1ed9c ph\u1ea1m vi c\u00f4ng c\u1ed9ng' : 'Artwork: NIAID BioArt, public domain') + '</p>';
    return h;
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
    var h = '<section class="hero"><div><p class="eyebrow">OUCRU · ' + (lang === 'vi' ? 'Kho tài liệu kiến thức về bệnh lao' : 'Tuberculosis knowledge library') + ' · EN / VI</p><h1>' + esc(t('heroA')) + '<br><em>' + esc(t('heroB')) + '</em></h1><p class="lead">' + esc(t('lead')) + '</p>' +
      '<div class="hero-actions"><a class="btn primary" href="#/lesson/' + (lessonsFlat.filter(anyWritten)[0] || lessonsFlat[0]).id + '">' + esc(t('start')) + ' →</a><a class="btn" href="#/tracks">' + esc(t('choose')) + '</a><a class="btn" href="#/phases">' + esc(t('curriculum')) + '</a></div>' +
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
    if (pre && !/^\[/.test(pre)) h += '<p class="muted prereq" style="font-size:13px">' + esc(lang === 'vi' ? 'Cần đọc trước: ' : 'Prerequisites: ') + esc(pre).replace(/\b(\d\d-\d\d)\b/g, function (m) { return byId[m] ? '<a href="#/lesson/' + m + '">' + m + ' ' + esc(L(byId[m].title)) + '</a>' : m; }) + '</p>';
    h += reviewNote(l, l.status[use]) + note;
    if (!anyWritten(l)) {
      var inTracks = Object.keys(D.paths).filter(function (k) { return trackLessons(D.paths[k]).indexOf(l) >= 0; });
      var ready = p.lessons.filter(function (x) { return anyWritten(x); });
      h += '<div class="planned-box"><div class="display">' + esc(t('plannedTitle')) + '</div><p>' + esc(t('plannedText')) + '</p></div>';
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

  function pageDoc(keys, title, crumb) {
    widgets = [];
    var h = '<div class="page-head"><div class="crumbs"><a href="#/">TB</a> / ' + esc(crumb || title) + '</div><h1>' + esc(title) + '</h1></div><div class="prose">';
    keys.forEach(function (k) { var s = L(D.pages[k]); h += s ? md(s.replace(/^# .+\n/, '')) : '<p class="muted">' + esc(t('empty')) + '</p>'; });
    main.innerHTML = h + '</div>'; setTitle(title); mountWidgets(main);
  }

  /* ---------- mixed review: 10 random questions, scores kept in this browser ---------- */
  var RV_KEY = 'tb-review-v1', RV_N = 10, rvTest = null, rvMem = [], rvScope = 'all';
  function rvLoad() {
    var v = store.get(RV_KEY, null);
    return (Array.isArray(v) ? v : rvMem).filter(function (x) { return x && typeof x.s === 'number' && typeof x.t === 'number'; });
  }
  function rvSave(list) { rvMem = list; store.set(RV_KEY, list); }
  function rvCanSave() { try { localStorage.setItem('tb-probe', '1'); localStorage.removeItem('tb-probe'); return true; } catch (e) { return false; } }
  function shuffled(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; }
    return a;
  }
  function rvPool(scope) {
    var ls = D.paths[scope] ? trackLessons(D.paths[scope]) : lessonsFlat, out = [];
    ls.forEach(function (l) { (l.quiz || []).forEach(function (q) { out.push({ l: l, q: q }); }); });
    return out;
  }
  function rvName(k) { return D.paths[k] ? L(D.paths[k].title) : t('rv').all; }
  function rvNum(n) { var s = String(Math.round(n * 10) / 10); return lang === 'vi' ? s.replace('.', ',') : s; }
  function rvStats() {
    var R = t('rv'), h = rvLoad(), n = h.length;
    if (!n) return '<p class="muted">' + esc(R.none) + '</p>';
    var avg = h.reduce(function (a, x) { return a + x.s; }, 0) / n;
    return '<div class="rv-stats">' + [[R.avg, rvNum(avg) + '/' + RV_N], [R.tests, n], [R.last, h[n - 1].s + '/' + RV_N]].map(function (x) {
      return '<div><span class="score">' + x[1] + '</span><span>' + esc(x[0]) + '</span></div>';
    }).join('') + '</div>';
  }
  function rvStart() {
    rvTest = { scope: rvScope, i: 0, right: 0, pick: null, items: shuffled(rvPool(rvScope)).slice(0, RV_N).map(function (x) {
      // The source files put most right answers second, so the options are shuffled too.
      return { l: x.l, q: x.q, order: shuffled((x.q.options.en || x.q.options.vi).map(function (_, i) { return i; })) };
    }) };
    pageReview(); rvTop();
  }
  function rvTop() { window.scrollTo(0, 0); var f = $('.rv-focus', main); if (f) f.focus({ preventScroll: true }); }

  function pageReview() {
    var R = t('rv'), T1 = rvTest;
    var head = '<div class="page-head"><div class="crumbs"><a href="#/">TB</a> / ' + esc(R.title) + '</div><h1>' + esc(R.title) + '</h1>' + (T1 ? '' : '<p>' + esc(R.lead) + '</p>') + '</div>';
    setTitle(R.title);
    if (T1 && T1.i < T1.items.length) return rvQuestion(head);
    if (T1) return rvResult(head);

    var h = rvLoad();
    main.innerHTML = head + '<div class="rv">' + rvStats() +
      '<div class="rv-start"><label for="rv-scope">' + esc(R.scope) + '</label><select id="rv-scope"><option value="all">' + esc(R.all) + '</option>' +
      trackKeysSorted().map(function (k) { return '<option value="' + k + '">' + esc(rvName(k)) + '</option>'; }).join('') +
      '</select><span class="muted rv-pool"></span><button class="btn primary rv-go" type="button">' + esc(R.start) + '</button></div>' +
      (h.length ? '<h3>' + esc(R.hist) + '</h3><div class="table-wrap"><table><thead><tr><th>' + esc(R.when) + '</th><th>' + esc(R.what) + '</th><th>' + esc(t('score')) + '</th></tr></thead><tbody>' +
        h.slice(-10).reverse().map(function (x) {
          return '<tr><td>' + esc(new Date(x.t).toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-GB', { dateStyle: 'short', timeStyle: 'short' })) + '</td><td>' + esc(rvName(x.k)) + '</td><td>' + x.s + '/' + RV_N + '</td></tr>';
        }).join('') + '</tbody></table></div><p><button class="btn small rv-clear" type="button">' + esc(R.clear) + '</button></p>' : '') +
      '<p class="muted rv-note">' + esc(rvCanSave() ? R.local : R.unsaved) + '</p></div>';
    var sel1 = $('#rv-scope'), pool = function () { $('.rv-pool', main).textContent = rvPool(rvScope).length + ' ' + R.pool; };
    sel1.value = rvScope; pool();
    sel1.onchange = function () { rvScope = sel1.value; pool(); };
    $('.rv-go', main).onclick = rvStart;
    var c = $('.rv-clear', main);
    if (c) c.onclick = function () { if (confirm(R.sure)) { rvSave([]); pageReview(); } };
  }

  function rvQuestion(head) {
    var R = t('rv'), T1 = rvTest, it = T1.items[T1.i], q = it.q, opts = L(q.options), answered = T1.pick !== null, ok = T1.pick === q.answer;
    main.innerHTML = head + '<div class="rv"><div class="ix"><div class="ix-head"><span>' + esc(R.ques) + ' ' + (T1.i + 1) + '/' + T1.items.length + '</span><span class="score-live mono">' + esc(t('score')) + ' ' + T1.right + '</span></div><div class="ix-body"><div class="q">' +
      '<div class="q-text rv-focus" tabindex="-1">' + esc(L(q.q)) + '</div><div class="opts">' + it.order.map(function (o, i) {
        return '<button type="button" class="opt' + (answered && o === q.answer ? ' right' : answered && o === T1.pick ? ' wrong' : '') + '" data-o="' + o + '"' + (answered ? ' disabled' : '') + '><span class="k">' + 'ABCDEFG'[i] + '</span><span>' + esc(opts[o]) + '</span></button>';
      }).join('') + '</div>' +
      (answered ? '<div class="explain" role="status"><p><strong>' + esc(ok ? R.right : R.wrong) + '.</strong></p>' + (q.explain ? md(L(q.explain)) : '') + '<p class="muted">' + esc(R.from) + ' <a href="#/lesson/' + it.l.id + '">' + it.l.id + ' ' + esc(L(it.l.title)) + '</a></p></div>' : '') +
      '</div><div class="rv-foot"><button class="btn small rv-quit" type="button">' + esc(R.quit) + '</button>' + (answered ? '<button class="btn small primary rv-next" type="button">' + esc(T1.i + 1 < T1.items.length ? R.next : R.finish) + '</button>' : '') + '</div></div></div></div>';
    $$('.opt', main).forEach(function (b) {
      b.onclick = function () {
        T1.pick = +b.dataset.o; it.ok = T1.pick === q.answer; if (it.ok) T1.right++;
        pageReview(); $('.rv-next', main).focus({ preventScroll: true });
      };
    });
    $('.rv-quit', main).onclick = function () { rvTest = null; pageReview(); window.scrollTo(0, 0); };
    if (answered) $('.rv-next', main).onclick = function () {
      T1.i++; T1.pick = null;
      if (T1.i === T1.items.length) rvSave(rvLoad().concat([{ t: Date.now(), s: T1.right, k: T1.scope }]));
      pageReview(); rvTop();
    };
  }

  function rvResult(head) {
    var R = t('rv'), T1 = rvTest, seen = {};
    var miss = T1.items.filter(function (x) { if (x.ok || seen[x.l.id]) return false; seen[x.l.id] = 1; return true; });
    main.innerHTML = head + '<div class="rv"><h2 class="rv-focus" tabindex="-1">' + esc(R.result) + ': ' + T1.right + '/' + T1.items.length + '</h2>' + rvStats() +
      (miss.length ? '<h3>' + esc(R.wrongs) + '</h3><ul>' + miss.map(function (x) { return '<li><a href="#/lesson/' + x.l.id + '">' + x.l.id + ' ' + esc(L(x.l.title)) + '</a></li>'; }).join('') + '</ul>' : '<p>' + esc(R.perfect) + '</p>') +
      '<div class="rv-foot"><button class="btn small rv-quit" type="button">' + esc(R.hist) + '</button><button class="btn small primary rv-go" type="button">' + esc(R.again) + '</button></div></div>';
    $('.rv-quit', main).onclick = function () { rvTest = null; pageReview(); window.scrollTo(0, 0); };
    $('.rv-go', main).onclick = rvStart;
  }

  /* ---------- search ---------- */
  var sOv = $('#search'), sIn = $('#search-input'), sRes = $('#search-results'), sel = 0;
  function openSearch() { sOv.hidden = false; sIn.placeholder = t('search'); sIn.value = ''; runSearch(); sIn.focus(); }
  function closeSearch() { sOv.hidden = true; }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }

  /* Words that mean the same thing to a reader. Typing any member of a group
     also searches for the others, in either language and with or without
     diacritics, so "thuoc chich lao cho tre so sinh" finds the BCG reading. */
  var SYN = [
    ['vac xin', 'vaccine', 'bcg', 'tiem chung', 'chung ngua', 'thuoc chich', 'tiem phong'],
    ['tre so sinh', 'newborn', 'infant', 'neonate', 'tre em', 'children', 'childhood', 'pediatric', 'nhi khoa'],
    ['rifampicin', 'rifampin', 'rpob'],
    ['isoniazid', 'katg', 'inha'],
    ['khang thuoc', 'resistance', 'resistant', 'de khang'],
    ['da khang thuoc', 'mdr', 'multidrug', 'lao da khang'],
    ['sieu khang thuoc', 'xdr', 'tien sieu khang', 'pre xdr'],
    ['pyrazinamide', 'pnca'],
    ['ethambutol', 'embb'],
    ['fluoroquinolone', 'levofloxacin', 'moxifloxacin', 'gyra'],
    ['bedaquiline', 'rv0678', 'atpe'],
    ['linezolid', 'rplc'],
    ['amikacin', 'kanamycin', 'aminoglycoside', 'rrs'],
    ['pretomanid', 'delamanid', 'ddn', 'fbia'],
    ['xpert', 'genexpert', 'ultra', 'sinh hoc phan tu', 'xet nghiem phan tu', 'molecular test', 'pcr'],
    ['nuoi cay', 'culture', 'mgit', 'lowenstein', 'moi truong'],
    ['nhuom soi', 'smear', 'afb', 'ziehl', 'kinh hien vi', 'microscopy', 'soi dom'],
    ['lam nuoc tieu', 'urine lam', 'tb lam'],
    ['lao mang nao', 'meningitis', 'dich nao tuy', 'csf', 'than kinh trung uong'],
    ['lao mang phoi', 'pleural', 'dich mang phoi'],
    ['lao hach', 'lymph node', 'hach bach huyet'],
    ['lao cot song', 'pott', 'spinal', 'xuong khop'],
    ['lao ke', 'miliary', 'lan toa', 'disseminated'],
    ['lao ngoai phoi', 'extrapulmonary'],
    ['hiv', 'aids', 'dong nhiem', 'art', 'arv'],
    ['dai thao duong', 'tieu duong', 'diabetes'],
    ['suy dinh duong', 'thieu dinh duong', 'malnutrition', 'dinh duong'],
    ['hut thuoc', 'thuoc la', 'smoking'],
    ['u hat', 'granuloma', 'hoai tu ba dau', 'caseous'],
    ['dai thuc bao', 'macrophage', 'bach cau don nhan', 'monocyte'],
    ['te bao t', 't cell', 'cd4', 'cd8', 'lympho'],
    ['cytokine', 'interferon', 'tnf', 'interleukin'],
    ['lao tiem an', 'latent', 'ltbi', 'nhiem lao'],
    ['dieu tri du phong', 'preventive treatment', 'tpt', '3hp', '1hp', 'du phong'],
    ['dieu tra tiep xuc', 'contact investigation', 'tiep xuc'],
    ['phat hien chu dong', 'active case finding', 'sang loc', 'screening'],
    ['lay truyen', 'transmission', 'airborne', 'khi dung', 'giot ban', 'aerosol'],
    ['kiem soat lay nhiem', 'infection control', 'thong khi', 'ventilation', 'khau trang', 'n95'],
    ['giai trinh tu', 'sequencing', 'wgs', 'he gen', 'genome', 'illumina', 'nanopore'],
    ['goi bien the', 'variant calling', 'snp', 'bien di', 'dot bien', 'mutation'],
    ['phat sinh chung loai', 'phylogeny', 'cay phat sinh', 'dong ho phan tu', 'molecular clock'],
    ['dong', 'lineage', 'beijing', 'spoligotyping', 'kieu gen', 'genotype'],
    ['cum lay truyen', 'cluster', 'chuoi lay truyen', 'khoang cach snp'],
    ['lap rap', 'assembly', 'pangenome', 'doc dai', 'long read'],
    ['hoc may', 'machine learning', 'tri tue nhan tao', 'deep learning'],
    ['dau an sinh hoc', 'biomarker', 'chi dau', 'phien ma', 'rna signature', 'transcriptomic'],
    ['phac do', 'regimen', 'bpalm', 'hrze', 'dieu tri'],
    ['tuan thu', 'adherence', 'directly observed', 'vot', 'bo tri dieu tri'],
    ['tac dung phu', 'adverse event', 'doc tinh', 'toxicity', 'doc gan', 'hepatotoxicity'],
    ['tai phat', 'relapse', 'that bai dieu tri', 'treatment failure', 'tai nhiem'],
    ['ket cuc', 'outcome', 'tu vong', 'mortality'],
    ['chi phi', 'cost', 'kinh te', 'tham hoa', 'catastrophic'],
    ['ky thi', 'stigma'],
    ['ganh nang', 'burden', 'so lieu', 'bao cao who', 'thong ke', 'ty le mac'],
    ['mo hinh hoa', 'modelling', 'du bao'],
    ['thu nghiem lam sang', 'clinical trial', 'ngau nhien', 'randomised', 'randomized', 'rct'],
    ['phat trien thuoc', 'drug discovery', 'dich tac dung', 'drug target', 'sang loc hop chat'],
    ['huong vao vat chu', 'host directed', 'hdt'],
    ['duoc dong hoc', 'pharmacokinetic', 'nong do thuoc', 'tdm'],
    ['x quang', 'chest xray', 'cxr', 'chup phoi', 'doc phim', 'cad'],
    ['thai ky', 'mang thai', 'pregnancy', 'pregnant'],
    ['vo te bao', 'cell wall', 'mycolic', 'lipid'],
    ['ngu dong', 'dormancy', 'persister', 'dai dang'],
    ['ntm', 'mycobacteria khong lao', 'nontuberculous'],
    ['chuong trinh chong lao', 'national programme', 'ntp', 'y te cong cong', 'public health'],
    ['bang chung', 'evidence', 'tong quan he thong', 'systematic review', 'phan tich gop', 'meta analysis'],
    ['do nhay', 'sensitivity', 'do dac hieu', 'specificity', 'gia tri du doan']
  ];

  var STOP = {};
  ('the a an and or of for to in on with is are be as at by from that this it its what how why which when who '
   + 'va cua trong voi khi nao gi la mot cac nhung cho den tu co khong thi ma nhu ve se da bi duoc o hay ra len '
   + 'theo tai nay do ai sao bao nhieu').split(' ').forEach(function (w) { if (w) STOP[w] = 1; });

  function toks(s) {
    var m = norm(s).match(/[a-z0-9]+/g) || [], out = [];
    for (var i = 0; i < m.length; i++) {
      var w = m[i];
      if (w.length < 2 || STOP[w]) continue;
      if (w.length > 4 && w.charAt(w.length - 1) === 's') w = w.slice(0, -1);
      out.push(w);
    }
    return out;
  }

  /* Abbreviations and other names (search-terms.js). A whole group stands for
     one idea, so "TBM" finds what "lao màng não" finds. Letters keep their
     Vietnamese marks here: DOT must not match "đột", nor LAM "làm". */
  function words(s) {
    s = String(s || '').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ');
    s = s.replace(/uỷ/g, 'ủy').replace(/oá/g, 'óa').replace(/oà/g, 'òa').replace(/oả/g, 'ỏa');
    return ' ' + s.trim() + ' ';
  }
  var ALIAS = (window.TB_ALIASES || []).map(function (g) { return { names: g.map(words), hits: {} }; });
  var ALIAS_KEYS = [];
  ALIAS.forEach(function (g) { g.names.forEach(function (n) { ALIAS_KEYS.push({ g: g, full: n, bare: ' ' + norm(n).trim() + ' ' }); }); });
  ALIAS_KEYS.sort(function (a, b) { return b.full.length - a.full.length; });
  /* Typed without marks, these are also common Vietnamese words (đợt, làm, vọt). */
  var UNSURE = { dot: 1, lam: 1, vot: 1 };

  /* The groups named in a query, longest name first, and the query without them. */
  function findAliases(raw) {
    var q = words(raw), marked = norm(q) !== q.normalize('NFD'), found = [];
    ALIAS_KEYS.forEach(function (k) {
      var n = marked ? k.full : k.bare, w = n.trim();
      if (q.indexOf(n) < 0) return;
      if (UNSURE[w] && !marked && q !== n && !new RegExp('\\b' + w.toUpperCase() + '\\b').test(raw)) return;
      if (found.indexOf(k.g) < 0) found.push(k.g);
      q = q.split(n).join(' | ');
    });
    return { groups: found, rest: q.replace(/\|/g, ' ') };
  }

  function countIn(text, names) {
    var n = 0;
    names.forEach(function (w) { for (var p = text.indexOf(w); p > -1; p = text.indexOf(w, p + w.length - 1)) n++; });
    return n;
  }

  /* How much one text is about one group: in the title, in a heading, in the body. */
  function aliasWeight(g, d) {
    var id = d.l.id;
    if (g.hits[id] === undefined) {
      var n = countIn(d.text, g.names);
      g.hits[id] = (countIn(d.head, g.names) ? 12 : 0) + (countIn(d.subs, g.names) ? 1 : 0) + (n ? 1 + 1.5 * Math.log(n) : 0);
    }
    return g.hits[id];
  }

  /* What aliasWeight reads. The reading list is left out: author initials look like abbreviations. */
  function aliasText(l, bodies) {
    var body = bodies.map(function (b) { return String(b || '').replace(/\n## (Đọc thêm|Further reading|Nguồn tham khảo|References|Tài liệu tham khảo)[\s\S]*$/, '').replace(/https?:\/\/[^\s)"]+/g, ' '); }).join('\n');
    return { head: words(l.title.en) + '|' + words(l.title.vi), subs: words((body.match(/^#{2,4} .+$/gm) || []).join(' | ')), text: words(body) };
  }

  /* The index is built from data.js, which the page already holds, so the
     search costs no extra download. It is built once, after the first paint. */
  var IDX = null;
  function buildIndex() {
    if (IDX) return;
    var docs = [], df = {};
    lessonsFlat.forEach(function (l) {
      var w = {};
      function add(text, weight, uniq) {
        var ts = toks(text), seen = {};
        for (var i = 0; i < ts.length; i++) {
          if (uniq) { if (seen[ts[i]]) continue; seen[ts[i]] = 1; }
          w[ts[i]] = (w[ts[i]] || 0) + weight;
        }
      }
      var body = (l.md.en || '') + '\n' + (l.md.vi || '');
      add(l.title.en + ' ' + l.title.vi, 8);
      add(l.phase.title.en + ' ' + l.phase.title.vi, 2);
      add((body.match(/^#{1,4} .+$/gm) || []).join(' '), 3, true);
      add(body, 1, true);
      var at = aliasText(l, [l.md.en, l.md.vi]);
      docs.push({ l: l, w: w, head: at.head, subs: at.subs, text: at.text });
      for (var k in w) df[k] = (df[k] || 0) + 1;
    });
    IDX = { docs: docs, df: df, n: docs.length, terms: Object.keys(df) };
  }
  if (window.requestIdleCallback) requestIdleCallback(buildIndex); else setTimeout(buildIndex, 1200);

  function expand(qn, qt) {
    var have = {}, extra = [];
    qt.forEach(function (w) { have[w] = 1; });
    SYN.forEach(function (g) {
      var hit = false;
      for (var i = 0; i < g.length && !hit; i++) {
        var p = norm(g[i]);
        hit = p.indexOf(' ') > -1 ? qn.indexOf(p) > -1 : have[p] === 1;
      }
      if (hit) g.forEach(function (m) { extra = extra.concat(toks(m)); });
    });
    return extra;
  }

  function searchLessons(raw) {
    if (!norm(String(raw).trim())) return lessonsFlat.slice();
    buildIndex();
    return rank(raw, IDX.docs).map(function (x) { return x.l; });
  }

  /* Score a set of indexed texts against a query, best first. */
  function rank(raw, docs) {
    var qn = norm(String(raw).trim());
    var al = findAliases(raw), qt = toks(al.rest), units = qt.length + al.groups.length, seen = {}, query = [];
    al.groups.forEach(function (g) {
      if (g.idf === undefined) g.idf = Math.log(1 + IDX.n / (1 + IDX.docs.filter(function (d) { return aliasWeight(g, d) > 0; }).length));
    });
    qt.forEach(function (w) { if (!seen[w]) { seen[w] = 1; query.push({ t: w, b: 1 }); } });
    /* A word pulled in by a synonym group only counts when it is specific:
       a word that already sits in half the readings adds nothing. */
    var known = qt.slice();
    al.groups.forEach(function (g) { g.names.forEach(function (n) { n = norm(n).trim(); if (n.indexOf(' ') < 0) known.push(n); }); });
    expand(qn, known).forEach(function (w) {
      if (seen[w] || (IDX.df[w] || 0) > IDX.n * 0.35) return;
      seen[w] = 1; query.push({ t: w, b: 0.7 });
    });
    if (!query.length && !al.groups.length) return [];
    /* A word nobody wrote exactly: stand in for it with the words that start
       the same way, so "khang" also finds "khangsinh" and "rifamp" finds
       "rifampicin". The dictionary is scanned once, not once per reading. */
    var unknown = query.filter(function (q) { return !IDX.df[q.t] && q.t.length >= 3; });
    if (unknown.length) {
      unknown.forEach(function (q) {
        var found = [];
        for (var i = 0; i < IDX.terms.length; i++) {
          var k = IDX.terms[i];
          if (k.length > q.t.length && k.indexOf(q.t) === 0) found.push(k);
          if (found.length >= 12) break;
        }
        found.forEach(function (k) { if (!seen[k]) { seen[k] = 1; query.push({ t: k, b: q.b * 0.5 }); } });
      });
    }
    var out = [];
    docs.forEach(function (d) {
      var s = 0, hits = 0;
      for (var i = 0; i < query.length; i++) {
        var q = query[i], w = d.w[q.t] || 0;
        if (w) {
          s += w * Math.log(1 + IDX.n / (1 + (IDX.df[q.t] || 1))) * q.b;
          if (q.b === 1) hits++;
        }
      }
      al.groups.forEach(function (g) {
        var w = aliasWeight(g, d);
        if (w) { s += w * g.idf * 1.5; hits++; }
      });
      if (s > 0) {
        if (units > 1 && hits === units) s *= 2.2;
        else if (units > 2 && hits >= units - 1) s *= 1.4;
        var ti = norm(d.l.title.en) + ' | ' + norm(d.l.title.vi);
        if (ti === qn || ti.indexOf(' | ' + qn) === ti.length - qn.length - 3 || ti.indexOf(qn + ' | ') === 0) s *= 4;
        else if (ti.indexOf(qn) > -1) s *= 2.5;
        out.push({ l: d.l, s: s });
      }
    });
    out.sort(function (a, b) { return b.s - a.s || (a.l.id < b.l.id ? -1 : 1); });
    return out;
  }

  /* The question box (ask.js) picks its readings with the same search. The
     summary pages are not in the search list, so they are indexed here. */
  var PAGE_IDX = null;
  function indexPages() {
    if (PAGE_IDX) return PAGE_IDX;
    PAGE_IDX = Object.keys(D.pages).filter(function (k) { return k !== 'about'; }).map(function (k) {
      var pg = D.pages[k], w = {}, h1 = function (s) { return ((s || '').match(/^# (.+)$/m) || ['', k])[1]; };
      toks((pg.en || '') + '\n' + (pg.vi || '')).forEach(function (x) { w[x] = 1; });
      toks(h1(pg.en) + ' ' + h1(pg.vi)).forEach(function (x) { w[x] = 9; });
      var l = { id: 'page-' + k, title: { en: h1(pg.en), vi: h1(pg.vi) } }, at = aliasText(l, [pg.en, pg.vi]);
      return { l: l, w: w, head: at.head, subs: at.subs, text: at.text };
    });
    return PAGE_IDX;
  }
  window.TB_LIBRARY = {
    lang: function () { return lang; },
    pick: function (q, nLessons, nPages) {
      buildIndex();
      var a = rank(q, IDX.docs).filter(function (x) { return anyWritten(x.l); }).slice(0, nLessons);
      return a.concat(rank(q, indexPages()).slice(0, nPages)).map(function (x) { return x.l.id; });
    }
  };

  function snippet(l, qt, names) {
    var body = String(L(l.md) || '').replace(/```[\s\S]*?```/g, ' '), nb = norm(body);
    /* An abbreviation may appear in the reading only under its full name. */
    var lower = body.toLowerCase(), at = -1, first = '';
    (names || []).forEach(function (n) {
      n = n.trim();
      var p = n.length > 3 ? lower.indexOf(n) : -1;
      if (p > -1 && (at < 0 || p < at)) { at = p; first = n; }
    });
    if (first) qt = [norm(first)].concat(qt);
    for (var i = 0; i < qt.length; i++) {
      var p = nb.indexOf(qt[i]);
      if (p < 0) continue;
      var a = Math.max(0, p - 55), b = Math.min(body.length, p + 95);
      var s = body.slice(a, b).replace(/[#*`|>\[\]]+/g, ' ').replace(/\s+/g, ' ').trim();
      return (a ? '… ' : '') + s + ' …';
    }
    return '';
  }

  function runSearch() {
    var raw = sIn.value.trim(), res = searchLessons(raw), al = findAliases(raw), qt = toks(al.rest), names = [];
    al.groups.forEach(function (g) { names = names.concat(g.names); });
    sel = 0;
    if (!res.length) { sRes.innerHTML = '<li class="no-hit">' + esc(lang === 'vi' ? 'Không tìm thấy bài nào.' : 'Nothing found.') + '</li>'; return; }
    sRes.innerHTML = res.slice(0, 30).map(function (l, i) {
      var sn = raw ? snippet(l, qt, names) : '';
      return '<li><a href="#/lesson/' + l.id + '"' + (i === 0 ? ' class="sel"' : '') + '><small>' + l.id + ' · ' + esc(L(l.phase.title)) + '</small>' + esc(L(l.title)) +
        (sn ? '<em class="snip">' + esc(sn) + '</em>' : '') + '</a></li>';
    }).join('');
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
    $('#nav').innerHTML = t('nav').map(function (n) { var active = n[0] === '#/' ? hash === '#/' || hash === '#' : hash.indexOf(n[0]) === 0 || (n[0] === '#/phases' && /#\/(phase|lesson)\//.test(hash)) || (n[0] === '#/tracks' && hash.indexOf('#/track/') === 0); return '<a href="' + n[0] + '"' + (active ? ' class="active"' : '') + '>' + esc(n[1]) + '</a>'; }).join('');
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
    document.dispatchEvent(new Event('tb-route'));
    if (!seg.length) pageHome();
    else if (seg[0] === 'phases') pagePhases();
    else if (seg[0] === 'phase') pagePhase(seg[1]);
    else if (seg[0] === 'lesson') pageLesson(seg[1]);
    else if (seg[0] === 'tracks') pageTracks();
    else if (seg[0] === 'track') pageTrack(seg[1]);
    else if (seg[0] === 'glossary') pageDoc(['glossary', 'myths'], t('glossary'));
    else if (seg[0] === 'review') pageReview();
    else if (seg[0] === 'cheatsheets') location.replace('#/review');
    else if (seg[0] === 'cheatsheet') pageDoc([seg[1]], t('cheats'), t('cheats'));
    else if (seg[0] === 'about') pageDoc(['about'], 'About');
    else pageHome();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
