/* Feedback on a passage: select text in a lesson, right-click (or tap the floating button) >
   "Góp ý", fill in the form. Every submission is stored in this browser, and sent to the course's
   Google Form, which collects them in a Google Sheet the course team can track.

   SETTING THIS UP
   ---------------
   Create a Google Form with eight short-answer questions, in this order:
     1 passage  2 lesson  3 type  4 message  5 name  6 email  7 language  8 url
   Turn on "Link to Sheets". Then open the live form, view the page source, and read the
   entry IDs (they look like entry.123456789). Fill them into FB_CONFIG below, in the same
   order, and set `action` to the form's .../formResponse URL.

   Until `action` is filled in, nothing is sent anywhere: submissions are kept in this browser
   and the reviewer can export them as a CSV file from the lesson footer. */
(function () {
  'use strict';
  var FB_CONFIG = window.FB_CONFIG || {
    action: 'https://docs.google.com/forms/d/e/1FAIpQLScQGH7rA5jY4jbVAcwz0cWjfXm9SWTj2iGuJY4nwGcvVYV4qg/formResponse',
    fields: {
      passage:  'entry.1751027334',
      lesson:   'entry.1185224921',
      type:     'entry.121040702',
      message:  'entry.225704925',
      name:     'entry.825699870',
      email:    'entry.2089129228',
      language: 'entry.1042886018',
      url:      'entry.13311185'
    }
  };
  var STORE = 'tb-feedback';
  function lang() { try { return JSON.parse(localStorage.getItem('tb-lang-v2')) || 'vi'; } catch (e) { return 'vi'; } }
  var T = {
    vi: { menu: 'Góp ý về đoạn này', copy: 'Sao chép', title: 'Góp ý về nội dung', quote: 'Đoạn bạn chọn', kind: 'Loại góp ý',
      kinds: ['Sai hoặc chưa chính xác', 'Khó hiểu', 'Lỗi dịch hoặc thuật ngữ', 'Thiếu tài liệu tham khảo', 'Đề xuất khác'],
      msg: 'Nội dung góp ý', msgPh: 'Điều gì cần sửa, và nếu có, nguồn tham khảo…', name: 'Tên (không bắt buộc)', email: 'Email để chúng tôi phản hồi (không bắt buộc)',
      send: 'Gửi góp ý', cancel: 'Hủy', sending: 'Đang gửi…', ok: 'Cảm ơn bạn! Góp ý đã được gửi.', fail: 'Không gửi trực tiếp được từ trang này. Bấm nút dưới để gửi bằng ứng dụng email của bạn.',
      mail: 'Mở email để gửi', need: 'Vui lòng viết nội dung góp ý.', btn: 'Góp ý',
      saved: 'Đã lưu góp ý trong trình duyệt này.', sent: 'Đã gửi. Cảm ơn bạn!',
      queued: 'Đã lưu trong trình duyệt này. Chưa gửi được lên bảng tổng hợp, góp ý vẫn còn và bạn xuất ra file được.',
      mine: 'Góp ý của tôi', export: 'Xuất ra file CSV', clear: 'Xóa hết', none: 'Chưa có góp ý nào.',
      count: function (n) { return n + ' góp ý đã lưu trong trình duyệt này'; },
      rvTitle: 'Duyệt bài này',
      rvIntro: 'Dành cho chuyên gia được phân công duyệt. Xác nhận được gửi tới ban biên tập. Khi bài được đánh dấu đã duyệt, họ tên, đơn vị và ngày duyệt sẽ hiện công khai trên trang.',
      rvBtn: 'Duyệt bài này',
      rvName: 'Họ và tên người duyệt',
      rvRole: 'Chức danh và đơn vị',
      rvEmail: 'Email',
      rvVerdict: 'Kết luận',
      rvVerdicts: ['Đồng ý, nội dung chính xác', 'Đồng ý sau khi sửa theo nhận xét', 'Chưa đồng ý, cần viết lại'],
      rvMsg: 'Nhận xét (bắt buộc nếu chưa đồng ý hoàn toàn)',
      rvMsgPh: 'Những điểm cần sửa, tài liệu tham khảo nên dùng…',
      rvSend: 'Gửi xác nhận duyệt',
      rvNeedName: 'Vui lòng ghi họ tên và đơn vị.',
      rvNeedMsg: 'Vui lòng ghi nhận xét cho kết luận này.',
      rvOk: 'Đã gửi xác nhận duyệt. Cảm ơn thầy/cô.',
      rvDone: 'Bạn đã duyệt bài này trên trình duyệt này.' },
    en: { menu: 'Give feedback on this passage', copy: 'Copy', title: 'Feedback on the content', quote: 'Selected passage', kind: 'Type of feedback',
      kinds: ['Wrong or inaccurate', 'Hard to understand', 'Translation or terminology', 'Missing reference', 'Other suggestion'],
      msg: 'Your feedback', msgPh: 'What should change, and a source if you have one…', name: 'Name (optional)', email: 'Email for a reply (optional)',
      send: 'Send feedback', cancel: 'Cancel', sending: 'Sending…', ok: 'Thank you! Your feedback was sent.', fail: 'This page could not send it directly. Use the button below to send it from your email app.',
      mail: 'Open email to send', need: 'Please write your feedback.', btn: 'Feedback',
      saved: 'Saved in this browser.', sent: 'Sent. Thank you!',
      queued: 'Saved in this browser. It could not reach the shared sheet, so it is kept here and you can export it.',
      mine: 'My feedback', export: 'Export as CSV', clear: 'Clear all', none: 'No feedback saved yet.',
      count: function (n) { return n + ' saved in this browser'; },
      rvTitle: 'Review this reading',
      rvIntro: 'For the expert assigned to review. Your sign-off goes to the editorial team. Once the reading is marked as reviewed, your name, affiliation and the date are shown publicly on the page.',
      rvBtn: 'Review this reading',
      rvName: 'Reviewer name',
      rvRole: 'Role and affiliation',
      rvEmail: 'Email',
      rvVerdict: 'Verdict',
      rvVerdicts: ['Approved, content is accurate', 'Approved once my comments are addressed', 'Not approved, needs rewriting'],
      rvMsg: 'Comments (required unless fully approved)',
      rvMsgPh: 'What should change, references to use…',
      rvSend: 'Send sign-off',
      rvNeedName: 'Please give your name and affiliation.',
      rvNeedMsg: 'Please add comments for this verdict.',
      rvOk: 'Sign-off sent. Thank you.',
      rvDone: 'You have reviewed this reading in this browser.' }
  };
  function t(k) { return T[lang()][k]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var menu = document.createElement('div'); menu.className = 'fb-menu'; menu.hidden = true;
  var fab = document.createElement('button'); fab.type = 'button'; fab.className = 'fb-fab'; fab.hidden = true;
  var modal = document.createElement('div'); modal.className = 'fb-overlay'; modal.hidden = true;
  document.body.appendChild(menu); document.body.appendChild(fab); document.body.appendChild(modal);

  var picked = '';
  function selectionInLesson() {
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed) return '';
    var txt = sel.toString().trim();
    if (txt.length < 3) return '';
    var node = sel.anchorNode && (sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentNode);
    if (!node || !node.closest || !node.closest('#main')) return '';
    if (node.closest('.fb-overlay')) return '';
    return txt.slice(0, 1500);
  }
  function hideMenus() { menu.hidden = true; fab.hidden = true; }

  document.addEventListener('contextmenu', function (e) {
    var txt = selectionInLesson();
    if (!txt) { menu.hidden = true; return; }
    e.preventDefault();
    picked = txt;
    menu.innerHTML = '<button type="button" data-a="fb"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 5h16v11H8l-4 4z"/></svg>' + esc(t('menu')) + '</button><button type="button" data-a="copy">' + esc(t('copy')) + '</button>';
    menu.hidden = false;
    var x = Math.min(e.clientX, window.innerWidth - menu.offsetWidth - 8), y = Math.min(e.clientY, window.innerHeight - menu.offsetHeight - 8);
    menu.style.left = x + 'px'; menu.style.top = y + 'px';
  });
  menu.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.getAttribute('data-a') === 'copy') { try { navigator.clipboard.writeText(picked); } catch (err) { document.execCommand('copy'); } }
    else openForm(picked);
    hideMenus();
  });

  // touch screens and anyone who prefers not to right-click: a small button near the selection
  document.addEventListener('selectionchange', function () {
    var txt = selectionInLesson();
    if (!txt) { fab.hidden = true; return; }
    var r = window.getSelection().getRangeAt(0).getBoundingClientRect();
    picked = txt;
    fab.textContent = '💬 ' + t('btn');
    fab.hidden = false;
    fab.style.left = Math.max(8, Math.min(r.left + r.width / 2 - 45, window.innerWidth - 110)) + 'px';
    fab.style.top = Math.max(8, r.bottom + 8) + 'px';
  });
  fab.addEventListener('mousedown', function (e) { e.preventDefault(); });
  fab.addEventListener('click', function () { openForm(picked); hideMenus(); });
  document.addEventListener('click', function (e) { if (!menu.contains(e.target)) menu.hidden = true; });
  window.addEventListener('scroll', hideMenus, { passive: true });
  window.addEventListener('hashchange', hideMenus);

  function where() {
    var h = location.hash.replace(/^#\/?/, '') || 'home';
    var title = (document.querySelector('#main h1') || {}).textContent || document.title;
    return { page: h, title: title.trim() };
  }

  function openForm(quote) {
    var w = where();
    modal.innerHTML = '<div class="fb-box" role="dialog" aria-modal="true" aria-labelledby="fb-h"><h3 id="fb-h">' + esc(t('title')) + '</h3>' +
      '<p class="fb-where">' + esc(w.title) + ' · <span class="mono">#/' + esc(w.page) + '</span></p>' +
      '<label>' + esc(t('quote')) + '</label><blockquote class="fb-quote">' + esc(quote) + '</blockquote>' +
      '<label for="fb-kind">' + esc(t('kind')) + '</label><select id="fb-kind">' + t('kinds').map(function (k) { return '<option>' + esc(k) + '</option>'; }).join('') + '</select>' +
      '<label for="fb-msg">' + esc(t('msg')) + '</label><textarea id="fb-msg" rows="5" placeholder="' + esc(t('msgPh')) + '"></textarea>' +
      '<div class="fb-row"><div><label for="fb-name">' + esc(t('name')) + '</label><input id="fb-name" type="text" autocomplete="name"></div>' +
      '<div><label for="fb-email">' + esc(t('email')) + '</label><input id="fb-email" type="email" autocomplete="email"></div></div>' +
      '<p class="fb-status" aria-live="polite"></p>' +
      '<div class="fb-actions"><button type="button" class="btn small" data-a="cancel">' + esc(t('cancel')) + '</button><button type="button" class="btn small primary" data-a="send">' + esc(t('send')) + '</button></div></div>';
    modal.hidden = false;
    var box = modal.querySelector('.fb-box'), status = modal.querySelector('.fb-status'), sendBtn = modal.querySelector('[data-a="send"]');
    modal.querySelector('#fb-msg').focus();
    function close() { modal.hidden = true; modal.innerHTML = ''; }
    modal.onclick = function (e) { if (e.target === modal) close(); };
    modal.onkeydown = function (e) { if (e.key === 'Escape') close(); };
    modal.querySelector('[data-a="cancel"]').onclick = close;
    sendBtn.onclick = function () {
      var msg = modal.querySelector('#fb-msg').value.trim();
      if (!msg) { status.textContent = t('need'); status.className = 'fb-status bad'; return; }
      var rec = {
        at: new Date().toISOString(),
        passage: quote,
        lesson: w.page,
        title: w.title,
        type: modal.querySelector('#fb-kind').value,
        message: msg,
        name: modal.querySelector('#fb-name').value.trim(),
        email: modal.querySelector('#fb-email').value.trim(),
        language: lang(),
        url: location.href,
        sent: false
      };
      sendBtn.disabled = true;
      status.textContent = t('sending'); status.className = 'fb-status';
      save(rec);
      submit(rec).then(function (ok) {
        rec.sent = ok;
        update(rec);
        status.textContent = ok ? t('sent') : t('queued');
        status.className = 'fb-status ' + (ok ? 'ok' : 'bad');
        setTimeout(close, ok ? 1600 : 4000);
      });
    };
  }

  /* ---------- storage ---------- */
  function all() { try { return JSON.parse(localStorage.getItem(STORE)) || []; } catch (e) { return []; } }
  function write(list) { try { localStorage.setItem(STORE, JSON.stringify(list.slice(-500))); } catch (e) {} }
  function save(rec) { var l = all(); l.push(rec); write(l); }
  function update(rec) {
    var l = all();
    for (var i = l.length - 1; i >= 0; i--) { if (l[i].at === rec.at) { l[i] = rec; break; } }
    write(l);
  }

  /* ---------- sending ---------- */
  function submit(rec) {
    var f = FB_CONFIG.fields || {};
    if (!FB_CONFIG.action || !/^https:\/\/docs\.google\.com\//.test(FB_CONFIG.action) || !f.message) {
      return Promise.resolve(false);
    }
    var body = new URLSearchParams();
    var map = { passage: rec.passage, lesson: rec.lesson + ' — ' + rec.title, type: rec.type,
                message: rec.message, name: rec.name, email: rec.email,
                language: rec.language, url: rec.url };
    Object.keys(map).forEach(function (k) { if (f[k]) body.append(f[k], map[k] || ''); });
    // Google Forms does not send CORS headers, so the response is opaque: a request that
    // leaves the browser without a network error is treated as delivered.
    return fetch(FB_CONFIG.action, { method: 'POST', mode: 'no-cors', body: body })
      .then(function () { return true; })
      .catch(function () { return false; });
  }

  /* ---------- "My feedback": count, export, clear ---------- */
  function csv(list) {
    var cols = ['at', 'lesson', 'title', 'type', 'passage', 'message', 'name', 'email', 'language', 'url', 'sent'];
    var q = function (v) { return '"' + String(v === undefined || v === null ? '' : v).replace(/"/g, '""') + '"'; };
    return '\ufeff' + cols.join(',') + '\n' + list.map(function (r) {
      return cols.map(function (c) { return q(r[c]); }).join(',');
    }).join('\n');
  }
  function download(name, text, type) {
    var b = new Blob([text], { type: type });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 0);
  }
  function panel() {
    var host = document.querySelector('#main');
    if (!host) return;
    var old = document.querySelector('.fb-mine');
    if (old) old.remove();
    var list = all();
    if (!list.length) return;
    var box = document.createElement('section');
    box.className = 'fb-mine';
    box.innerHTML = '<h3>' + esc(t('mine')) + '</h3><p class="fb-mine-count">' + esc(t('count')(list.length)) + '</p>' +
      '<p><button type="button" class="btn small" data-a="exp">' + esc(t('export')) + '</button> ' +
      '<button type="button" class="btn small" data-a="clr">' + esc(t('clear')) + '</button></p>';
    box.querySelector('[data-a="exp"]').onclick = function () {
      download('tb-course-feedback.csv', csv(all()), 'text/csv;charset=utf-8');
    };
    box.querySelector('[data-a="clr"]').onclick = function () {
      if (window.confirm(t('clear') + '?')) { write([]); panel(); }
    };
    host.appendChild(box);
  }
  /* ---------- expert review sign-off ---------- */
  var RSTORE = 'tb-reviews';
  function reviews() { try { return JSON.parse(localStorage.getItem(RSTORE)) || {}; } catch (e) { return {}; } }
  function markReviewed(id) { var r = reviews(); r[id] = new Date().toISOString(); try { localStorage.setItem(RSTORE, JSON.stringify(r)); } catch (e) {} }

  function lessonId() {
    var m = location.hash.match(/#\/lesson\/(\d\d-\d\d)/);
    return m ? m[1] : '';
  }

  // The line the editor pastes into reviews.txt to mark the reading as reviewed.
  function reviewLine(id, name, role) {
    var d = new Date(), two = function (n) { return (n < 10 ? '0' : '') + n; };
    var cell = function (s) { return s.replace(/[|\s]+/g, ' ').trim(); };
    return [id, two(d.getDate()) + '/' + two(d.getMonth() + 1) + '/' + d.getFullYear(), cell(name), cell(role)].join(' | ');
  }

  function openReview() {
    var w = where(), id = lessonId();
    modal.innerHTML = '<div class="fb-box" role="dialog" aria-modal="true" aria-labelledby="rv-h"><h3 id="rv-h">' + esc(t('rvTitle')) + '</h3>' +
      '<p class="fb-where">' + esc(w.title) + ' · <span class="mono">' + esc(id) + '</span></p>' +
      '<p class="fb-note">' + esc(t('rvIntro')) + '</p>' +
      '<div class="fb-row"><div><label for="rv-name">' + esc(t('rvName')) + '</label><input id="rv-name" type="text" autocomplete="name"></div>' +
      '<div><label for="rv-role">' + esc(t('rvRole')) + '</label><input id="rv-role" type="text" autocomplete="organization"></div></div>' +
      '<label for="rv-email">' + esc(t('rvEmail')) + '</label><input id="rv-email" type="email" autocomplete="email">' +
      '<label for="rv-verdict">' + esc(t('rvVerdict')) + '</label><select id="rv-verdict">' +
      t('rvVerdicts').map(function (v, i) { return '<option value="' + i + '">' + esc(v) + '</option>'; }).join('') + '</select>' +
      '<label for="rv-msg">' + esc(t('rvMsg')) + '</label><textarea id="rv-msg" rows="5" placeholder="' + esc(t('rvMsgPh')) + '"></textarea>' +
      '<p class="fb-status" aria-live="polite"></p>' +
      '<div class="fb-actions"><button type="button" class="btn small" data-a="cancel">' + esc(t('cancel')) + '</button>' +
      '<button type="button" class="btn small primary" data-a="send">' + esc(t('rvSend')) + '</button></div></div>';
    modal.hidden = false;
    var status = modal.querySelector('.fb-status'), sendBtn = modal.querySelector('[data-a="send"]');
    modal.querySelector('#rv-name').focus();
    function close() { modal.hidden = true; modal.innerHTML = ''; }
    modal.onclick = function (e) { if (e.target === modal) close(); };
    modal.onkeydown = function (e) { if (e.key === 'Escape') close(); };
    modal.querySelector('[data-a="cancel"]').onclick = close;
    sendBtn.onclick = function () {
      var name = modal.querySelector('#rv-name').value.trim();
      var role = modal.querySelector('#rv-role').value.trim();
      var vi = Number(modal.querySelector('#rv-verdict').value) || 0;
      var verdict = t('rvVerdicts')[vi];
      var msg = modal.querySelector('#rv-msg').value.trim();
      if (!name || !role) { status.textContent = t('rvNeedName'); status.className = 'fb-status bad'; return; }
      if (vi > 0 && !msg) { status.textContent = t('rvNeedMsg'); status.className = 'fb-status bad'; return; }
      var rec = {
        at: new Date().toISOString(),
        passage: vi === 0 && id ? reviewLine(id, name, role) : 'DUYỆT BÀI · ' + role,
        lesson: lessonId() || w.page,
        title: w.title,
        type: 'Duyệt bài: ' + verdict,
        message: msg || verdict,
        name: name,
        email: modal.querySelector('#rv-email').value.trim(),
        language: lang(),
        url: location.href,
        sent: false
      };
      sendBtn.disabled = true;
      status.textContent = t('sending'); status.className = 'fb-status';
      save(rec);
      submit(rec).then(function (ok) {
        rec.sent = ok;
        update(rec);
        if (ok) markReviewed(rec.lesson);
        status.textContent = ok ? t('rvOk') : t('queued');
        status.className = 'fb-status ' + (ok ? 'ok' : 'bad');
        setTimeout(function () { close(); reviewPanel(); }, ok ? 1600 : 4000);
      });
    };
  }

  function reviewPanel() {
    var host = document.querySelector('#main');
    var old = document.querySelector('.fb-review');
    if (old) old.remove();
    var id = lessonId();
    if (!host || !id) return;
    // A lesson that is not published yet has no text to review.
    if (document.querySelector('.planned-box')) return;
    var box = document.createElement('section');
    box.className = 'fb-review';
    var done = reviews()[id];
    box.innerHTML = '<h3>' + esc(t('rvTitle')) + '</h3><p>' + esc(t('rvIntro')) + '</p>' +
      (done ? '<p class="fb-done">' + esc(t('rvDone')) + '</p>' : '') +
      '<p><button type="button" class="btn small primary" data-a="rv">' + esc(t('rvBtn')) + '</button></p>';
    box.querySelector('[data-a="rv"]').onclick = openReview;
    host.appendChild(box);
  }

  window.addEventListener('hashchange', function () { setTimeout(function () { reviewPanel(); panel(); }, 300); });
  setTimeout(function () { reviewPanel(); panel(); }, 600);
})();
