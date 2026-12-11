/* Aptis · tài khoản Minto English: đăng nhập Google + đồng bộ tiến độ (acc.js chung ở mangomint1805.github.io/acc.js),
   đếm ngày học (mt.act, cho Hồ sơ + bảng xếp hạng tuần), nút tài khoản trên thanh menu,
   và khối "đang online / lịch sử xem trang" (online|who|log/aptis) chép từ ui.js của web TOEIC.
   Khoá aptis.* được acc.js đồng bộ lên Firestore users/{uid}; gv.html và Hồ sơ đọc qua progress.js. */
(function () {
  'use strict';
  if (window.__aptisAcc) return; window.__aptisAcc = 1;
  var EXAM = /\/test\.html$/.test(location.pathname);
  if (EXAM) window.MEXAM = true; // đang làm bài: acc.js không tự tải lại trang khi lấy tiến độ từ tài khoản
  var ACC = /(^|\.)mangomint1805\.github\.io$/.test(location.hostname) ? '/acc.js?v=11' : 'https://mangomint1805.github.io/acc.js?v=11';

  // ---------- đếm hoạt động học mỗi ngày: mt.act = { 'YYYY-MM-DD': số lần } (giống web TOEIC / IELTS) ----------
  (function () {
    if (Storage.prototype._mtAct) return; Storage.prototype._mtAct = 1;
    var RE = /^(aptis\.hist|aptis\.spk\.|vocab\.cards)/, last = {}, set0 = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      set0.call(this, k, v);
      try {
        if (this !== window.localStorage || !RE.test(k)) return;
        var now = Date.now(); if (last[k] && now - last[k] < 20000) return; last[k] = now;
        var d = new Date(), key = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
        var a = JSON.parse(window.localStorage.getItem('mt.act') || '{}'); a[key] = (a[key] || 0) + 1;
        var ks = Object.keys(a).sort(); while (ks.length > 400) delete a[ks.shift()];
        set0.call(window.localStorage, 'mt.act', JSON.stringify(a));
      } catch (e) {}
    };
  })();

  function J(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ---------- thông báo nhỏ (acc.js gọi MTOAST) ----------
  if (!window.MTOAST) window.MTOAST = function (ic, t, s) {
    var el = document.createElement('div'); el.className = 'actoast'; el.setAttribute('role', 'status');
    el.innerHTML = '<b>' + (ic === 'check' ? '✔ ' : '') + esc(t) + '</b>' + (s ? '<small>' + esc(s) + '</small>' : '');
    document.body.appendChild(el); setTimeout(function () { el.classList.add('out'); }, 3200); setTimeout(function () { el.remove(); }, 3700);
  };

  // ---------- tải acc.js ----------
  var accQ = null;
  function accLoad() {
    if (window.MACC) return Promise.resolve(window.MACC);
    if (accQ) return accQ;
    accQ = new Promise(function (ok, no) { var s = document.createElement('script'); s.src = ACC; s.onload = function () { window.MACC ? ok(window.MACC) : no(); }; s.onerror = no; document.head.appendChild(s); });
    accQ.catch(function () { accQ = null; });
    return accQ;
  }

  // ---------- nút tài khoản trên thanh menu (cạnh nút Phong cách) ----------
  var W = null;
  function css() {
    var s = document.createElement('style');
    s.textContent =
      '.acw{position:relative;flex:none}' +
      '.acb{display:flex;align-items:center;gap:7px;min-height:40px;max-width:190px;padding:5px 11px 5px 6px;border:1px solid var(--line,#e6e0d3);border-radius:999px;background:var(--card,#fff);color:var(--ink,#1e232b);font:600 13px/1 "IBM Plex Sans",sans-serif;cursor:pointer}' +
      '.acb:hover{border-color:var(--acc,#a8691a)}.acb small{font:inherit;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.acb .acv{width:28px;height:28px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;background:#f6ead3;color:#8a5512;font-weight:700;overflow:hidden}' +
      '.acb .acv img{width:100%;height:100%;object-fit:cover}.acb .acv svg{width:17px;height:17px}' +
      '.acp{position:absolute;right:0;top:calc(100% + 8px);z-index:60;width:290px;max-width:calc(100vw - 24px);box-sizing:border-box;background:var(--card,#fff);color:var(--ink,#1e232b);border:1px solid var(--line,#e6e0d3);border-radius:14px;box-shadow:0 10px 28px rgba(0,0,0,.16);padding:14px}' +
      '.acp .mp-acc{border-top:0;margin-top:0;padding-top:0}' +
      '.actoast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:99;max-width:min(92vw,420px);background:#1e232b;color:#fff;border-radius:12px;padding:11px 16px;font:500 14px/1.4 "IBM Plex Sans",sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25);transition:opacity .4s}' +
      '.actoast b{display:block;font-weight:600}.actoast small{display:block;opacity:.8;font-size:12.5px;margin-top:2px}.actoast.out{opacity:0}' +
      'html[data-skin=scifi] .acb,html[data-skin=scifi] .acp{background-color:var(--card)!important;color:var(--ink)!important;border-color:var(--line)!important}' +
      '@media (max-width:760px){.acb small{display:none}.acb{padding:5px}}';
    document.head.appendChild(s);
  }
  var PERSON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>';
  function paintBtn() {
    if (!W) return;
    var a = J('mt.acc', null), b = W.querySelector('.acb'), v = b.querySelector('.acv'), t = b.querySelector('small');
    if (a) {
      var nm = String(a.name || a.email || '').trim(), first = nm.split(/\s+/).pop() || 'Tài khoản';
      v.innerHTML = a.photo ? '<img src="' + esc(a.photo) + '" alt="" referrerpolicy="no-referrer">' : esc(nm.charAt(0).toUpperCase() || '?');
      t.textContent = first; b.setAttribute('aria-label', 'Tài khoản ' + (a.email || '')); b.title = (a.name || '') + (a.email ? '\n' + a.email : '') + '\nTiến độ tự lưu vào tài khoản';
    } else {
      v.innerHTML = PERSON; t.textContent = 'Đăng nhập'; b.setAttribute('aria-label', 'Đăng nhập Google để lưu tiến độ'); b.title = 'Đăng nhập Google để lưu tiến độ trên mọi máy';
    }
  }
  function ui() {
    var nav = document.querySelector('.mnav .in'); if (!nav || nav.querySelector('.acw')) return;
    css();
    W = document.createElement('div'); W.className = 'acw';
    W.innerHTML = '<button type="button" class="acb" aria-haspopup="true" aria-expanded="false"><span class="acv"></span><small></small></button><div class="acp" hidden><div class="mp-acc"></div></div>';
    var sk = nav.querySelector('.skw'), links = nav.querySelector('.mlinks'), after = sk || links;
    nav.insertBefore(W, after ? after.nextSibling : null);
    var b = W.querySelector('.acb'), p = W.querySelector('.acp'), box = W.querySelector('.mp-acc');
    function close() { p.hidden = true; b.setAttribute('aria-expanded', 'false'); }
    b.onclick = function (e) {
      e.stopPropagation(); var open = p.hidden; p.hidden = !open; b.setAttribute('aria-expanded', String(open));
      if (!open) return;
      if (window.MACC) window.MACC.render(box);
      else { box.innerHTML = '<small class="ma-st">Đang tải…</small>'; accLoad().then(function (M) { M.render(box); }, function () { box.innerHTML = '<small class="ma-st">Không tải được dịch vụ đăng nhập. Kiểm tra mạng rồi thử lại.</small>'; }); }
    };
    document.addEventListener('click', function (e) { if (!W.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    paintBtn();
  }
  var prevPaint = window.MACCPAINT;
  window.MACCPAINT = function () { if (typeof prevPaint === 'function') try { prevPaint(); } catch (e) {} paintBtn(); };
  window.addEventListener('storage', function (e) { if (e.key === 'mt.acc') paintBtn(); });
  function boot() {
    ui();
    // đã từng đăng nhập: tải ngay để đồng bộ; chưa: tải sau, khi rảnh (để bấm nút là có ngay)
    var go = function () { accLoad().then(function (M) { if (!M.inApp()) M.preload(); }, function () {}); };
    if (J('mt.acc', null)) go(); else setTimeout(go, 2500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* Đang online: đếm số bạn đang mở web (Firebase Realtime Database, online/<web>/<mã tab>) + Google Analytics 4.
   Chép từ khối cuối ui.js của web TOEIC (giống hệt ở 4 web), chỉ đổi phần chọn SITE = 'aptis' và thêm Aptis vào danh sách web. */
(function () {
  'use strict';
  var GA_ID = 'G-WTQLYLYL0G'; // mã đo lường GA4 (G-XXXXXXXXXX); còn bắt đầu bằng '__' thì không chạy GA
  try {
    if (window.__mlive) return; window.__mlive = 1;
    if (!/(^|\.)github\.io$/.test(location.hostname)) return; // chỉ đếm trên web thật, không đếm khi chạy thử trên máy
    if (!/^\/aptis\//.test(location.pathname)) return;
    var SITE = 'aptis', SITES = ['toeic', 'cam', 'summary-new', 'summary-old', 'summary-thpt', 'aptis'], NAME = { toeic: 'TOEIC ETS', cam: 'IELTS Cam', 'summary-new': 'TOEIC Pre (mới)', 'summary-old': 'TOEIC Pre (cũ)', 'summary-thpt': 'THPT lớp MIX', aptis: 'Aptis' };
    var SDK = 'https://www.gstatic.com/firebasejs/10.12.2/', DBURL = 'https://minto-english-default-rtdb.asia-southeast1.firebasedatabase.app';
    var CFG = { apiKey: 'AIzaSyA7LEweMPy4tSjjR_An_KZaGXSzGI2nQv4', authDomain: 'minto-english.firebaseapp.com', databaseURL: DBURL, projectId: 'minto-english', messagingSenderId: '160119750089', appId: '1:160119750089:web:aac59cf8b1f577c035bc18' };
    var FRESH = 180000, STALE = 900000, PATH = location.pathname;
    var EXAM = !!window.MEXAM || document.documentElement.hasAttribute('data-exam') || /\/(test|test-\d+|mini|xep-lop|ws|chinh-ta|go-tu|phan-xa|dao-vang|nghe-tranh)\.html$/.test(PATH);
    var base = (PATH.split('/').pop() || '').replace(/\.html$/, '');
    var KIND = EXAM ? 'test' : (!base || base === 'index') ? 'home' : /^summary/.test(SITE) ? 'lesson' : (base.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 20) || 'page');
    var TEACHER = false;
    try { TEACHER = /[?&]gv(=|&|$)/.test(location.search) || localStorage.getItem('summaryNew.gv') === '1' || localStorage.getItem('summaryOld.gv') === '1' || localStorage.getItem('mix.gv') === '1'; } catch (e) {}
    var ID = '';
    try { ID = sessionStorage.getItem('mlive.id') || ''; } catch (e) {}
    if (!/^[A-Za-z0-9_-]{16}$/.test(ID)) {
      var abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-', rnd = new Uint8Array(16); ID = '';
      try { crypto.getRandomValues(rnd); } catch (e) { for (var r = 0; r < 16; r++) rnd[r] = Math.random() * 256; }
      for (var j = 0; j < 16; j++) ID += abc.charAt(rnd[j] & 63);
      try { sessionStorage.setItem('mlive.id', ID); } catch (e) {}
    }
    var imp = null; try { imp = new Function('u', 'return import(u)'); } catch (e) {} // trình duyệt cũ không hiểu import(): bỏ qua, không làm hỏng ui.js
    function later(fn, ms) {
      function go() { setTimeout(function () { try { if (window.requestIdleCallback) requestIdleCallback(function () { try { fn(); } catch (e) {} }, { timeout: 3000 }); else fn(); } catch (e) {} }, ms || 0); }
      if (document.readyState === 'complete') go(); else addEventListener('load', go);
    }

    // ---------- Google Analytics 4 ----------
    if (GA_ID && GA_ID.indexOf('__') !== 0) later(function () {
      if (window.gtag) { var dl = window.dataLayer || [], has = false; for (var i = 0; i < dl.length; i++) if (dl[i] && dl[i][0] === 'config' && dl[i][1] === GA_ID) has = true; if (!has) window.gtag('config', GA_ID, { site: SITE }); return; }
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date()); window.gtag('config', GA_ID, { site: SITE });
      var gs = document.createElement('script'); gs.async = true; gs.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID); gs.onerror = function () {}; document.head.appendChild(gs);
    }, 500);

    // ---------- Firebase (tải khi cần, app riêng tên 'live' để không đụng app của acc.js) ----------
    var dbP = null, D = null, db = null;
    function load() {
      if (dbP) return dbP;
      if (!imp) return (dbP = Promise.reject(new Error('no import')));
      dbP = Promise.all([imp(SDK + 'firebase-app.js'), imp(SDK + 'firebase-database.js')]).then(function (m) {
        var A = m[0], app = null; D = m[1];
        try { app = A.getApp('live'); } catch (e) { app = A.initializeApp(CFG, 'live'); }
        db = D.getDatabase(app, DBURL); return db;
      });
      dbP.catch(function () {});
      return dbP;
    }
    // ---------- lịch sử xem trang (log/<web>) + học viên đã đăng nhập đang online (who/<web>, chỉ thầy đọc được) ----------
    // Đã đăng nhập Google (acc.js): ghi bằng app mặc định của acc.js (có auth) để luật kiểm tra e == email đăng nhập.
    // Chưa đăng nhập: ghi log bằng app 'live', không có e/n, không ghi who. online/<web> không bao giờ chứa email/tên.
    var aDb = null, aUser = null, who = null, aLive = false, aOff = false, logged = false;
    function clip(s, n) { return String(s == null ? '' : s).slice(0, n); }
    function authUser(wait) {
      // wait: máy đã từng đăng nhập (mt.acc) lúc mở trang — đợi acc.js xác định xong (tối đa ~12 giây)
      return new Promise(function (ok) {
        var t0 = Date.now(), done = false;
        function fin(u) { if (!done) { done = true; ok(u || null); } }
        setTimeout(fin, 15000);
        (function poll() {
          var M = window.MACC;
          if (!M || !M.ready) return wait && Date.now() - t0 < 12000 ? setTimeout(poll, 400) : fin(null);
          if (!wait && !(M.user && M.user())) return fin(null);
          M.ready().then(function (fb) {
            var au = fb && fb.auth;
            if (!au) return fin(null);
            return (au.authStateReady ? au.authStateReady() : Promise.resolve()).then(function () {
              var u = au.currentUser;
              if (!u || !u.email || u.email.length > 120) return fin(null);
              if (!aDb) {
                aDb = D.getDatabase(fb.app, DBURL);
                D.onValue(D.ref(aDb, '.info/connected'), function (s) { aLive = s.val() === true; if (aLive && who) D.onDisconnect(who).remove().then(whoW, function () {}); }, function () {});
              }
              fin(u);
            });
          }).catch(function () { fin(null); });
        })();
      });
    }
    // mã lớp (chỉ web Tóm tắt): gửi kèm để thầy xem bạn nào thuộc lớp nào; nếu máy chủ không nhận trường mới thì gửi lại như cũ
    function lopNow() {
      if (!/^summary/.test(SITE)) return '';
      if (SITE === 'summary-thpt') return 'THPT-MIX';
      try { var c = window.SN && window.SN.current && window.SN.current(); if (c && c.ma) return clip(c.ma, 24); } catch (e) {}
      try { return clip(localStorage.getItem((SITE === 'summary-new' ? 'summaryNew' : 'summaryOld') + '.lop') || '', 24); } catch (e) { return ''; }
    }
    function withLop(v, send) {
      var l = lopNow(); if (!l) return send(v);
      var v2 = {}; for (var k in v) v2[k] = v[k]; v2.l = l;
      return send(v2).catch(function () { return send(v); });
    }
    function whoW() {
      if (!who || !aUser || !aLive || aOff || offline || document.hidden) return;
      var w = who;
      withLop({ e: aUser.email, n: clip(aUser.displayName, 60), t: D.serverTimestamp(), u: clip(PATH, 120) }, function (v) { return D.set(w, v); }).catch(function () {});
    }
    function acct(wait) {
      return authUser(wait).then(function (u) {
        if (u && (!aUser || aUser.uid !== u.uid)) {
          aUser = u; who = D.ref(aDb, 'who/' + SITE + '/' + ID);
          if (aOff) { aOff = false; if (!offline) D.goOnline(aDb); }
          else if (aLive) D.onDisconnect(who).remove().then(whoW, function () {});
        } else if (!u && aUser) {
          // vừa đăng xuất: ngắt kết nối có auth, máy chủ tự xoá who (onDisconnect)
          aUser = null; who = null;
          if (!aOff) { aOff = true; if (!offline) D.goOffline(aDb); }
        }
        return u;
      }).catch(function () { return null; });
    }
    function logOnce() {
      if (logged) return; logged = true;
      var had = false; try { had = !!localStorage.getItem('mt.acc'); } catch (e) {}
      (had ? acct(true) : Promise.resolve(null)).then(function (u) {
        var v = { t: D.serverTimestamp(), k: KIND, u: clip(PATH, 120), i: ID };
        if (u) { v.e = u.email; v.n = clip(u.displayName, 60); }
        var ref = D.ref(u ? aDb : db, 'log/' + SITE);
        return withLop(v, function (x) { return D.push(ref, x); });
      }).catch(function () {});
    }
    function count(val, now, skip) {
      var n = 0, k, v;
      if (val && typeof val === 'object') for (k in val) { v = val[k]; if (k !== skip && v && typeof v.t === 'number' && v.t >= now - FRESH) n++; }
      return n;
    }
    // thầy: đếm mọi web — MLIVE_ALL().then(console.log)
    window.MLIVE_ALL = function () {
      return load().then(function () {
        var now = Date.now() + off;
        return Promise.all(SITES.map(function (s) { return D.get(D.ref(db, 'online/' + s)).then(function (sn) { return count(sn.val(), now, ''); }, function () { return null; }); }));
      }).then(function (a) { var o = {}; SITES.forEach(function (s, i) { o[s] = a[i]; }); return o; });
    };

    // ---------- giao diện: viên "đang học" trên thanh menu ----------
    var pill = null, others = -1, off = 0, all = null, tip = '';
    function css() {
      var s = document.createElement('style');
      s.textContent =
        '.mlive{display:inline-flex;align-items:center;gap:7px;flex:none;height:30px;box-sizing:border-box;padding:0 11px 0 10px;border-radius:999px;border:1px solid rgba(31,143,108,.28);border:1px solid color-mix(in srgb,var(--ok,#1f8f6c) 28%,transparent);background:var(--ok-soft,#e1f4ec);color:var(--ink,#1e232b);font:600 12.5px/1 "IBM Plex Sans",system-ui,sans-serif;white-space:nowrap;cursor:default;user-select:none}' +
        '.mlive[hidden]{display:none!important}.mlive-n{font-weight:700;font-variant-numeric:tabular-nums}.mlive-t{font-weight:500;color:var(--dim,#4b5260)}' +
        '.mlive i{position:relative;width:8px;height:8px;border-radius:50%;background:var(--ok,#1f8f6c);flex:none}' +
        '.mlive.cpt{padding:0 9px 0 8px;gap:6px}.mlive.cpt .mlive-t{display:none}' +
        '.mbrand small .mlive{height:16px;margin:-3px 0 -2px 8px;padding:0 7px 0 6px;gap:4px;vertical-align:middle;letter-spacing:0;font-size:10.5px;border-width:1px}.mbrand small .mlive i{width:6px;height:6px}.mbrand small .mlive.cpt{padding:0 6px 0 5px}' +
        '@media (prefers-reduced-motion:no-preference){.mlive i::after{content:"";position:absolute;inset:0;border-radius:50%;background:inherit;animation:mlivep 2.4s ease-out infinite}@keyframes mlivep{0%{transform:scale(1);opacity:.55}70%,100%{transform:scale(2.6);opacity:0}}}' +
        'html[data-theme=dark] .mlive{background:rgba(63,191,143,.14);border-color:rgba(63,191,143,.4);background:color-mix(in srgb,var(--ok,#3fbf8f) 14%,transparent);border-color:color-mix(in srgb,var(--ok,#3fbf8f) 40%,transparent)}html[data-theme=dark] .mlive-t{color:var(--dim,#9aa1ad)}' +
        'html[data-skin=scifi] .mlive{background:rgba(242,193,78,.10);border-color:rgba(242,193,78,.45);color:#e9ecf7;box-shadow:0 0 12px rgba(242,193,78,.15)}html[data-skin=scifi] .mlive i{background:#4ad7ff;box-shadow:0 0 6px #4ad7ff}';
      document.head.appendChild(s);
    }
    // vừa chỗ thì hiện đủ chữ, chật thì chỉ hiện số, vẫn chật nữa thì ẩn (không làm tràn thanh menu)
    function fit() {
      if (!pill) return; var inr = pill.closest('.in') || pill.parentNode;
      function over() { return inr.scrollWidth - inr.clientWidth; }
      pill.hidden = true; var base = Math.max(0, over());
      pill.hidden = false; pill.classList.remove('cpt');
      if (over() > base) pill.classList.add('cpt');
      if (over() > base) pill.hidden = true;
    }
    function paint() {
      if (EXAM || others < 0) return;
      var n = others + 1;
      if (!pill) {
        // đặt cạnh dòng chữ nhỏ ミント英語 dưới logo (thanh menu không phải nới ra); không có thì đặt trước các nút ⚙
        var tl = document.querySelector('.mnav .mbrand small') || document.querySelector('.mnav .mtool'); if (!tl) return;
        css(); pill = document.createElement('span'); pill.className = 'mlive'; pill.setAttribute('lang', 'vi');
        pill.innerHTML = '<i aria-hidden="true"></i><span class="mlive-n"></span><span class="mlive-t"></span>';
        if (tl.classList.contains('mtool')) tl.insertBefore(pill, tl.firstChild); else tl.appendChild(pill);
        var rt = 0; addEventListener('resize', function () { cancelAnimationFrame(rt); rt = requestAnimationFrame(fit); });
        try { document.fonts && document.fonts.ready.then(fit); } catch (e) {}
        setTimeout(fit, 2500);
        if (TEACHER) { teach(); setInterval(teach, 60000); }
      }
      var b = pill.querySelector('.mlive-n'), t = pill.querySelector('.mlive-t'), txt = n + ' bạn đang học', changed = b.textContent !== String(n);
      b.textContent = n; t.textContent = ' bạn đang học';
      tip = n > 1 ? txt + ' trên web này (tính cả bạn)' : 'Lúc này chỉ có bạn đang học trên web này';
      pill.setAttribute('aria-label', txt);
      pill.title = tip + (all ? '\n— Các web —\n' + SITES.map(function (s) { return NAME[s] + ': ' + (all[s] == null ? '?' : all[s]); }).join('\n') : '');
      if (changed) fit();
    }
    function teach() { window.MLIVE_ALL().then(function (o) { all = o; paint(); }, function () {}); }

    // ---------- có mặt ----------
    var me = null, live = false, ever = false, offline = false, hideT = 0, beat = 0, cleaned = {}, last = null, tick = 0;
    function write() {
      if (!me || !live || offline || document.hidden) return;
      D.set(me, { t: D.serverTimestamp(), p: KIND }).catch(function () {});
      whoW();
    }
    function seen(val) {
      last = val; var now = Date.now() + off;
      others = count(val, now, ID);
      if (val && typeof val === 'object') {
        var n = 0;
        for (var k in val) {
          var v = val[k];
          if (k === ID || cleaned[k] || n >= 5 || !/^[A-Za-z0-9_-]{8,32}$/.test(k)) continue;
          if (v && typeof v.t === 'number' && v.t < now - STALE) { cleaned[k] = 1; n++; D.remove(D.ref(db, 'online/' + SITE + '/' + k)).catch(function () {}); }
        }
      }
      paint();
    }
    function sleep() { try { offline = true; if (me && live) D.remove(me).catch(function () {}); D.goOffline(db); if (aDb && !aOff) D.goOffline(aDb); } catch (e) {} }
    function wake() { try { if (offline) { offline = false; D.goOnline(db); if (aDb && !aOff) D.goOnline(aDb); } else write(); } catch (e) {} }
    function start() {
      load().then(function () {
        me = D.ref(db, 'online/' + SITE + '/' + ID);
        D.onValue(D.ref(db, '.info/serverTimeOffset'), function (s) { var v = s.val(); if (typeof v === 'number') off = v; }, function () {});
        D.onValue(D.ref(db, '.info/connected'), function (s) {
          live = s.val() === true; if (!live) return; ever = true;
          D.onDisconnect(me).remove().then(write, function () {});
          logOnce();
        }, function () {});
        D.onValue(D.ref(db, 'online/' + SITE), function (s) { seen(s.val()); }, function () {});
        beat = setInterval(function () { write(); acct(false); }, 60000);
        // đăng nhập / đăng xuất ngay trên trang này: acc.js gọi MACCPAINT mỗi lần đổi trạng thái
        var mp = window.MACCPAINT;
        if (typeof mp === 'function' && !mp.mlive) { window.MACCPAINT = function () { var r = mp.apply(this, arguments); try { acct(false); } catch (e) {} return r; }; window.MACCPAINT.mlive = 1; }
        tick = setInterval(function () { if (last !== null && !document.hidden) seen(last); }, 30000);
        // không kết nối được (mạng chặn…) sau 45 giây: thôi thử, đợi lần quay lại tab sau
        setTimeout(function () { if (!ever && !offline) sleep(); }, 45000);
        document.addEventListener('visibilitychange', function () {
          clearTimeout(hideT);
          if (document.hidden) hideT = setTimeout(sleep, 120000);
          else wake();
        });
      }).catch(function () {});
    }
    later(start, 1500);
  } catch (e) {}
})();
