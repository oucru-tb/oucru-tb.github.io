/* Tự lấy bản mới của trang, không cần Ctrl+F5.
   GitHub Pages cho trình duyệt giữ tệp cũ 10 phút. scripts/stamp_version.py ghi mã phiên bản
   vào index.html và version.json mỗi lần deploy; tệp này so hai mã đó và tải lại khi khác nhau.
   Chạy trên máy (chưa ghi mã phiên bản) thì không làm gì. */
(function () {
  var meta = document.querySelector('meta[name="tb-version"]');
  var mine = meta && meta.content;
  if (!mine || !window.fetch) return;
  var KEY = 'tb-update', SCROLL = 'tb-update-scroll';
  var newer = '', last = 0, touched = false, asked = false, bar = null;

  function get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { sessionStorage.setItem(k, v); return true; } catch (e) { return false; } }

  // Đang làm bài, viết góp ý hoặc hỏi đáp thì không tự tải lại, vì sẽ mất phần đang làm.
  function busy() {
    var fb = document.querySelector('.fb-overlay:not([hidden]), .search-overlay:not([hidden])');
    return touched || asked || !!fb;
  }
  function mark(e) {
    var el = e.target;
    if (!el || !el.closest) return;
    if (el.closest('.ask-box')) asked = true;
    else if (el.closest('#main') && (e.type === 'input' || !el.closest('a[href]')) && el.closest('button, input, textarea, select, label, summary, [role="button"], [draggable]')) touched = true;
  }
  document.addEventListener('click', mark, true);
  document.addEventListener('input', mark, true);
  document.addEventListener('dragstart', mark, true);

  function reload(keepScroll) {
    if (keepScroll) set(SCROLL, JSON.stringify([location.hash, window.scrollY]));
    location.reload();
  }
  // Mỗi phiên bản chỉ tự tải lại một lần trong một phút, để không lặp khi máy chủ còn trả bản cũ.
  function auto(keepScroll) {
    var p = (get(KEY) || '').split('|');
    if (p[0] === newer && Date.now() - Number(p[1]) < 60000) return;
    if (!set(KEY, newer + '|' + Date.now())) { notice(); return; }
    reload(keepScroll);
  }
  function notice() {
    if (bar) return;
    var en = document.documentElement.lang === 'en';
    bar = document.createElement('div');
    bar.className = 'update-bar';
    bar.setAttribute('role', 'status');
    var s = document.createElement('span'), b = document.createElement('button');
    s.textContent = en ? 'This page has been updated.' : 'Trang đã có bản mới.';
    b.type = 'button';
    b.textContent = en ? 'Load it' : 'Xem bản mới';
    b.addEventListener('click', function () { reload(true); });
    bar.appendChild(s); bar.appendChild(b);
    document.body.appendChild(bar);
  }
  function check(canReload) {
    if (newer) { if (canReload && !busy()) auto(true); else notice(); return; }
    if (Date.now() - last < 15000) return;
    last = Date.now();
    fetch('version.json?t=' + last, { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.version || d.version === mine) return;
        newer = d.version;
        if (canReload && !busy()) auto(true); else notice();
      })
      .catch(function () {});
  }

  // Sau khi tự tải lại, trở về đúng chỗ đang đọc.
  var pos = get(SCROLL);
  if (pos) {
    try { sessionStorage.removeItem(SCROLL); pos = JSON.parse(pos); } catch (e) { pos = null; }
    if (pos && pos[0] === location.hash) window.addEventListener('load', function () { setTimeout(function () { window.scrollTo(0, pos[1]); }, 50); });
  }

  check(true);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(true); });
  window.addEventListener('hashchange', function () {
    touched = false;
    if (newer && !busy()) auto(false); else check(true);
  });
  setInterval(function () { if (!document.hidden) check(false); }, 5 * 60000);
})();
