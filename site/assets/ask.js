/* Question box. The browser picks the readings with the site's own search and
   sends only the question and the reading numbers; the Worker in chatbot/ holds
   the API key, loads the readings itself and asks Claude. */
(function () {
  'use strict';
  var URL_ = String(window.TB_ASK_URL || '').trim().replace(/\/+$/, ''), LIB = window.TB_LIBRARY;
  if (!/^https?:\/\//.test(URL_) || !LIB) return;

  var CODE = 'tb-ask-code', MAX = 500;
  var T = {
    vi: {
      open: 'Hỏi kho tài liệu', title: 'Hỏi kho tài liệu', close: 'Đóng',
      intro: 'Câu trả lời do Claude Haiku viết, chỉ dựa trên các bài trong kho và có kèm đoạn gốc để đối chiếu. Mỗi câu hỏi được trả lời riêng, không nối tiếp câu trước.',
      safe: 'Không nhập họ tên, ngày sinh, số hồ sơ hay kết quả xét nghiệm của một người cụ thể. Câu hỏi được gửi tới dịch vụ Claude ở ngoài đơn vị.',
      ph: 'Nhập câu hỏi về bệnh lao…',
      warn: 'Không nhập thông tin người bệnh. Câu hỏi được gửi ra ngoài đơn vị.',
      send: 'Gửi câu hỏi', wait: 'Đang tìm trong kho và viết câu trả lời…',
      codeLbl: 'Mã truy cập', codeHelp: 'Nhập mã do người quản lý kho tài liệu cung cấp. Mã được lưu trên thiết bị này.', codeBtn: 'Lưu mã', codeChange: 'Đổi mã',
      quotes: 'Đoạn gốc trong kho', related: 'Bài có thể liên quan', openR: 'Mở bài đọc', draft: 'Bản nháp, chờ duyệt',
      foot: 'Công cụ có thể sai. Hãy đối chiếu với đoạn gốc và hướng dẫn hiện hành trước khi sử dụng.',
      not_found: 'Không tìm thấy câu trả lời trong kho tài liệu.',
      patient: 'Công cụ này không tư vấn chẩn đoán hay điều trị cho một người bệnh cụ thể. Hãy căn cứ hướng dẫn hiện hành và ý kiến của bác sĩ điều trị. Bạn có thể đọc các bài dưới đây.',
      declined: 'Claude từ chối trả lời câu hỏi này. Bạn có thể diễn đạt lại hoặc đọc các bài dưới đây.',
      dose: 'Câu hỏi liên quan đến liều thuốc, nên công cụ chỉ trích nguyên văn các đoạn trong kho và không diễn giải. Hãy kiểm tra lại với hướng dẫn hiện hành trước khi kê đơn.',
      truncated: 'Câu trả lời bị cắt vì quá dài.',
      none: 'Không có bài nào trong kho khớp với câu hỏi. Hãy thử dùng từ khác.',
      e: {
        code: 'Mã truy cập không đúng. Hãy nhập lại.', too_many_wrong_codes: 'Đã nhập sai mã quá nhiều lần. Hãy thử lại sau một giờ.',
        hour_limit: 'Đã đạt giới hạn số câu hỏi trong giờ này. Hãy thử lại sau.', day_limit: 'Đã đạt giới hạn số câu hỏi trong ngày. Hãy thử lại vào ngày mai.',
        personal: 'Câu hỏi có dãy số giống số điện thoại, số căn cước hoặc mã bảo hiểm. Hãy xóa dãy số này rồi gửi lại.',
        busy: 'Dịch vụ Claude đang bận. Hãy thử lại sau ít phút.', credit: 'Tài khoản Claude đã hết hạn mức chi tiêu. Hãy báo người quản lý kho tài liệu.',
        other: 'Chưa nhận được câu trả lời. Hãy thử lại sau; nếu vẫn lỗi, hãy báo người quản lý kho tài liệu. Mã lỗi: '
      }
    },
    en: {
      open: 'Ask the library', title: 'Ask the library', close: 'Close',
      intro: 'Answers are written by Claude Haiku from the readings in this library only, with the original passages shown for checking. Each question is answered on its own and does not follow from the one before.',
      safe: 'Do not enter the name, date of birth, record number or test results of any one person. The question is sent to the Claude service, outside your institution.',
      ph: 'Type a question about TB…',
      warn: 'No patient information. Questions are sent outside your institution.',
      send: 'Send question', wait: 'Searching the library and writing an answer…',
      codeLbl: 'Access code', codeHelp: 'Enter the code given to you by the person who runs this library. It is stored on this device.', codeBtn: 'Save code', codeChange: 'Change code',
      quotes: 'Original passages', related: 'Readings that may be related', openR: 'Open the reading', draft: 'Draft, awaiting review',
      foot: 'This tool can be wrong. Check the original passage and current guidelines before use.',
      not_found: 'No answer to this was found in the library.',
      patient: 'This tool does not advise on diagnosis or treatment for a particular patient. Please rely on current guidelines and the treating clinician. The readings below may help.',
      declined: 'Claude declined to answer this question. You can rephrase it or open the readings below.',
      dose: 'This question concerns a drug dose, so the tool only quotes the library word for word and does not paraphrase. Check current guidelines before prescribing.',
      truncated: 'The answer was cut off because it was too long.',
      none: 'No reading matches this question. Try different words.',
      e: {
        code: 'That access code is not right. Please enter it again.', too_many_wrong_codes: 'Too many wrong codes. Try again in an hour.',
        hour_limit: 'The limit for this hour has been reached. Try again later.', day_limit: 'The limit for today has been reached. Try again tomorrow.',
        personal: 'The question holds a long number that looks like a phone, identity or insurance number. Remove it and send again.',
        busy: 'The Claude service is busy. Try again in a few minutes.', credit: 'The Claude account has reached its spending limit. Please tell the person who runs this library.',
        other: 'No answer was received. Try again later; if it still fails, tell the person who runs this library. Error code: '
      }
    }
  };
  var t = function () { return T[LIB.lang()] || T.vi; };
  var get = function () { try { return localStorage.getItem(CODE) || ''; } catch (e) { return memo; } };
  var memo = '';
  var set = function (v) { memo = v; try { localStorage.setItem(CODE, v); } catch (e) {} };

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function href(id) {
    var p = /^page-(.+)$/.exec(id);
    if (!p) return '#/lesson/' + id;
    return p[1] === 'glossary' || p[1] === 'myths' ? '#/glossary' : '#/cheatsheet/' + p[1];
  }

  var fab = el('button', 'ask-fab'); fab.type = 'button'; fab.setAttribute('aria-haspopup', 'dialog');
  var box = el('section', 'ask-box'); box.hidden = true; box.setAttribute('role', 'dialog');
  document.body.appendChild(fab); document.body.appendChild(box);
  var log, form, intro, scroll, busy = false, draft = '', nAns = 0;

  function show(on) {
    box.hidden = !on; fab.hidden = on;
    if (on) { var f = form.querySelector('textarea, input'); if (f) { if (f.id === 'ask-q') grow(f); f.focus(); } } else fab.focus();
  }

  /* The frame is redrawn on a language change; the answers so far are kept. */
  function frame() {
    var L = t(), old = log;
    fab.textContent = L.open; box.setAttribute('aria-label', L.title);
    box.textContent = '';
    var head = el('header', 'ask-head'); head.appendChild(el('h2', '', L.title));
    var ch = el('button', 'ask-link', L.codeChange); ch.type = 'button'; ch.hidden = !get();
    ch.onclick = function () { if (form.querySelector('#ask-code')) questionForm(t()); else codeForm(t()); form.querySelector('textarea, input').focus(); };
    head.appendChild(ch);
    var x = el('button', 'ask-x', '×'); x.type = 'button'; x.setAttribute('aria-label', L.close); x.onclick = function () { show(false); };
    head.appendChild(x); box.appendChild(head);
    /* The introduction gives way to the answers once a question is asked. */
    scroll = el('div', 'ask-scroll'); intro = el('div', 'ask-intro');
    intro.appendChild(el('p', '', L.intro)); intro.appendChild(el('p', 'ask-safe', L.safe));
    intro.hidden = !!(old && old.childNodes.length); scroll.appendChild(intro);
    log = old || el('div', 'ask-log'); log.setAttribute('aria-live', 'polite'); scroll.appendChild(log); box.appendChild(scroll);
    form = el('form', 'ask-form'); box.appendChild(form);
    if (get()) questionForm(L); else codeForm(L);
  }

  function codeForm(L, msg) {
    form.textContent = '';
    var lb = el('label', '', L.codeLbl), i = el('input'); i.id = 'ask-code'; i.type = 'password'; i.autocomplete = 'off'; i.required = true; lb.htmlFor = i.id;
    var b = el('button', 'btn small primary', L.codeBtn); b.type = 'submit';
    if (msg) form.appendChild(el('p', 'ask-err', msg));
    form.appendChild(lb); form.appendChild(i); form.appendChild(el('p', 'ask-warn-soft', L.codeHelp)); form.appendChild(b);
    form.onsubmit = function (e) { e.preventDefault(); var v = i.value.trim(); if (!v) return; set(v); box.querySelector('.ask-link').hidden = false; questionForm(t()); form.querySelector('textarea').focus(); };
  }

  function questionForm(L) {
    form.textContent = '';
    var ta = el('textarea'); ta.id = 'ask-q'; ta.rows = 1; ta.maxLength = MAX; ta.placeholder = L.ph; ta.value = draft; ta.setAttribute('aria-label', L.title); ta.setAttribute('aria-describedby', 'ask-warn');
    var w = el('p', 'ask-warn', L.warn); w.id = 'ask-warn';
    var row = el('div', 'ask-row'), b = el('button', 'ask-send');
    b.type = 'submit'; b.disabled = busy; b.title = L.send; b.setAttribute('aria-label', L.send);
    b.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
    row.appendChild(ta); row.appendChild(b); form.appendChild(row); form.appendChild(w);
    ta.oninput = function () { draft = ta.value; grow(ta); };
    grow(ta);
    ta.onkeydown = function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } };
    form.onsubmit = function (e) { e.preventDefault(); ask(ta.value.replace(/\s+/g, ' ').trim()); };
  }

  /* One line at rest, up to about five while typing. */
  function grow(ta) { ta.style.height = 'auto'; if (ta.scrollHeight) ta.style.height = Math.min(ta.scrollHeight + 2, 130) + 'px'; }

  function toTop(item) { scroll.scrollTop += item.getBoundingClientRect().top - scroll.getBoundingClientRect().top - 12; }

  function ask(q) {
    if (busy || q.length < 3) return;
    var L = t(), item = el('article', 'ask-item'), out = el('div', 'ask-out');
    item.appendChild(el('p', 'ask-q', q)); item.appendChild(out); log.appendChild(item); intro.hidden = true;
    if (/\d(?:[ .-]?\d){8,}/.test(q)) return note(out, L.e.personal, true);
    var ids = LIB.pick(q, 5, 1);
    if (!ids.length) return note(out, L.none);
    busy = true; draft = ''; questionForm(L); note(out, L.wait); out.firstChild.classList.add('ask-wait');
    toTop(item);
    fetch(URL_ + '/ask', { method: 'POST', headers: { 'content-type': 'application/json', 'x-access-code': encodeURIComponent(get()) }, body: JSON.stringify({ question: q, ids: ids, lang: LIB.lang() }) })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (r) { if (r.ok) answer(out, r.d); else failed(out, r.d.error, q); }, function () { failed(out, 'network', q); })
      .then(function () {
        busy = false;
        var b = form.querySelector('.ask-send'); if (b) b.disabled = false;
        toTop(item);
      });
  }

  function note(out, text, bad) { out.textContent = ''; out.appendChild(el('p', bad ? 'ask-err' : 'ask-note', text)); }

  function failed(out, code, q) {
    var L = t(), msg = L.e.hasOwnProperty(code) && code !== 'other' ? L.e[code] : L.e.other + code;
    note(out, msg, true); draft = draft || q;
    if (code === 'code') { set(''); codeForm(L, msg); } else { var ta = form.querySelector('textarea'); if (ta) { ta.value = draft; grow(ta); } }
  }

  /* Model text is only ever added as text nodes. Handles paragraphs, short
     lists, bold and the ⟦n⟧ marks that point at a passage. */
  function rich(parent, text, aid) {
    var list = null;
    /* A table row that the model copied as it stands. */
    text = text.replace(/ *\| */g, '; ');
    text.split(/\n+/).forEach(function (ln) {
      if (!ln.trim()) return;
      var m = /^\s*(?:[-*•]|\d+[.)])\s+(.*)$/.exec(ln), host;
      if (m) { var tag = /^\s*\d/.test(ln) ? 'ol' : 'ul'; if (!list || list.localName !== tag) { list = el(tag); parent.appendChild(list); } host = el('li'); list.appendChild(host); ln = m[1]; }
      else { list = null; host = el('p'); parent.appendChild(host); ln = ln.replace(/^#+\s*/, ''); }
      inline(host, ln, aid);
    });
  }

  function inline(host, text, aid) {
    text.split(/(\*\*(?:[^*]|\*(?!\*))+\*\*|⟦\d+⟧)/).forEach(function (s) {
      var c = /^⟦(\d+)⟧$/.exec(s), b = /^\*\*([\s\S]+)\*\*$/.exec(s);
      if (c) {
        var k = el('button', 'ask-cite', c[1]); k.type = 'button'; k.setAttribute('aria-label', t().quotes + ' ' + c[1]);
        k.onclick = function () { var x = document.getElementById(aid + '-' + c[1]); if (!x) return; x.closest('details').open = true; x.scrollIntoView({ block: 'nearest' }); x.focus(); };
        host.appendChild(k);
      } else if (b) { var g = el('strong'); host.appendChild(g); inline(g, b[1], aid); }
      else if (s) host.appendChild(document.createTextNode(s));
    });
  }

  /* A table row is shown as heading and value pairs, word for word. */
  function passage(bq, q) {
    var h = (q.head || '').split(' | '), c = q.text.split(' | ');
    if (q.head && h.length === c.length) {
      var dl = el('dl');
      c.forEach(function (v, i) { if (v) { dl.appendChild(el('dt', '', h[i] || '')); dl.appendChild(el('dd', '', v)); } });
      bq.appendChild(dl);
    } else {
      if (q.head) bq.appendChild(el('span', 'ask-th', h.join(' · ')));
      bq.appendChild(document.createTextNode(c.join(' · ')));
    }
  }

  function answer(out, d) {
    var L = t(), aid = 'ask-a' + (++nAns);
    out.textContent = '';
    if (d.status === 'ok') { rich(out, d.answer, aid); if (d.truncated) out.appendChild(el('p', 'ask-note', L.truncated)); }
    else out.appendChild(el('p', 'ask-note', L[d.status] || L.not_found));
    if (d.quotes) {
      var det = el('details', 'ask-quotes'); det.open = d.status === 'dose';
      det.appendChild(el('summary', '', L.quotes + ' (' + d.quotes.length + ')'));
      d.quotes.forEach(function (q) {
        var f = el('figure', 'ask-quote'); f.id = aid + '-' + q.n; f.tabIndex = -1;
        var bq = el('blockquote'); passage(bq, q); f.appendChild(bq);
        var c = el('figcaption', '', '[' + q.n + '] '), a = el('a', '', q.title); a.href = href(q.id); a.title = L.openR; c.appendChild(a);
        if (q.section) c.appendChild(document.createTextNode(' · ' + q.section));
        if (q.status !== 'reviewed') c.appendChild(document.createTextNode(' · ' + L.draft));
        f.appendChild(c); det.appendChild(f);
      });
      out.appendChild(det); out.appendChild(el('p', 'ask-foot', L.foot));
    } else if (d.related && d.related.length) {
      out.appendChild(el('p', 'ask-sub', L.related));
      var ul = el('ul'); d.related.forEach(function (r) { var li = el('li'), a = el('a', '', r.title); a.href = href(r.id); li.appendChild(a); ul.appendChild(li); }); out.appendChild(ul);
    }
  }

  fab.onclick = function () { show(true); };
  box.addEventListener('keydown', function (e) { if (e.key === 'Escape') show(false); });
  box.addEventListener('click', function (e) { if (e.target.closest('a') && matchMedia('(max-width: 760px)').matches) show(false); });
  var cur = LIB.lang(); frame();
  document.addEventListener('tb-route', function () { if (LIB.lang() !== cur) { cur = LIB.lang(); frame(); } });
})();
