/* Feedback on a passage: select text in a lesson, right-click (or tap the floating button) > "Góp ý",
   fill in the form, and it is emailed to the course team through FormSubmit (https://formsubmit.co).
   If the request cannot be sent (offline, blocked), the learner gets a prefilled email instead. */
(function () {
  'use strict';
  var TO = 'duy.lichsu@gmail.com';
  var ENDPOINT = 'https://formsubmit.co/ajax/' + TO;
  function lang() { try { return JSON.parse(localStorage.getItem('tb-lang-v2')) || 'vi'; } catch (e) { return 'vi'; } }
  var T = {
    vi: { menu: 'Góp ý về đoạn này', copy: 'Sao chép', title: 'Góp ý về nội dung', quote: 'Đoạn bạn chọn', kind: 'Loại góp ý',
      kinds: ['Sai hoặc chưa chính xác', 'Khó hiểu', 'Lỗi dịch hoặc thuật ngữ', 'Thiếu tài liệu tham khảo', 'Đề xuất khác'],
      msg: 'Nội dung góp ý', msgPh: 'Điều gì cần sửa, và nếu có, nguồn tham khảo…', name: 'Tên (không bắt buộc)', email: 'Email để chúng tôi phản hồi (không bắt buộc)',
      send: 'Gửi góp ý', cancel: 'Hủy', sending: 'Đang gửi…', ok: 'Cảm ơn bạn! Góp ý đã được gửi.', fail: 'Không gửi trực tiếp được từ trang này. Bấm nút dưới để gửi bằng ứng dụng email của bạn.',
      mail: 'Mở email để gửi', need: 'Vui lòng viết nội dung góp ý.', btn: 'Góp ý' },
    en: { menu: 'Give feedback on this passage', copy: 'Copy', title: 'Feedback on the content', quote: 'Selected passage', kind: 'Type of feedback',
      kinds: ['Wrong or inaccurate', 'Hard to understand', 'Translation or terminology', 'Missing reference', 'Other suggestion'],
      msg: 'Your feedback', msgPh: 'What should change, and a source if you have one…', name: 'Name (optional)', email: 'Email for a reply (optional)',
      send: 'Send feedback', cancel: 'Cancel', sending: 'Sending…', ok: 'Thank you! Your feedback was sent.', fail: 'This page could not send it directly. Use the button below to send it from your email app.',
      mail: 'Open email to send', need: 'Please write your feedback.', btn: 'Feedback' }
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
      var data = {
        _subject: '[TB course] ' + modal.querySelector('#fb-kind').value + ' – ' + w.title,
        _template: 'table', _captcha: 'false',
        page: w.title + ' (#/' + w.page + ')', language: lang(), type: modal.querySelector('#fb-kind').value,
        passage: quote, feedback: msg,
        name: modal.querySelector('#fb-name').value.trim(), email: modal.querySelector('#fb-email').value.trim(),
        url: location.href
      };
      if (!data.email) delete data.email;
      sendBtn.disabled = true; status.textContent = t('sending'); status.className = 'fb-status';
      var mailto = 'mailto:' + TO + '?subject=' + encodeURIComponent(data._subject) + '&body=' + encodeURIComponent(
        'Page: ' + data.page + '\nType: ' + data.type + '\n\nPassage:\n"' + quote + '"\n\nFeedback:\n' + msg + (data.name ? '\n\n— ' + data.name : ''));
      fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok || String(j.success) === 'false') throw new Error(j.message || r.status); }); })
        .then(function () { status.textContent = t('ok'); status.className = 'fb-status ok'; setTimeout(close, 1800); })
        .catch(function () {
          sendBtn.disabled = false;
          status.innerHTML = esc(t('fail')) + '<br><a class="btn small" href="' + mailto + '">' + esc(t('mail')) + '</a>';
          status.className = 'fb-status bad';
        });
    };
  }
})();
