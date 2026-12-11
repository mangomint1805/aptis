/* Aptis — phần chạy trang làm bài: test.html?t=t1&s=core|reading|listening|writing|speaking[&thi=1] */
(function () {
  'use strict';
  var Q = new URLSearchParams(location.search);
  var TID = (Q.get('t') || 't1').replace(/[^a-z0-9]/gi, ''), SK = Q.get('s') || 'core', EXAM = Q.get('thi') === '1';
  var SKILLS = { core: 'Grammar & Vocabulary', reading: 'Reading', listening: 'Listening', writing: 'Writing', speaking: 'Speaking' };
  var MINUTES = { core: 25, reading: 35, listening: 40, writing: 50, speaking: 12 };
  if (!SKILLS[SK]) SK = 'core';
  /* &p=: luyện riêng một Part (g, v, r1–r4, l1–l4, w1–w4, s1–s4); chỉ ở chế độ luyện tập */
  var PN = { g: 'Grammar', v: 'Vocabulary', r1: 'Reading Part 1', r2: 'Reading Part 2', r3: 'Reading Part 3', r4: 'Reading Part 4',
    l1: 'Listening Part 1', l2: 'Listening Part 2', l3: 'Listening Part 3', l4: 'Listening Part 4',
    w1: 'Writing Part 1', w2: 'Writing Part 2', w3: 'Writing Part 3', w4: 'Writing Part 4',
    s1: 'Speaking Part 1', s2: 'Speaking Part 2', s3: 'Speaking Part 3', s4: 'Speaking Part 4' };
  var PP = (Q.get('p') || '').toLowerCase();
  if (!PN[PP] || { core: 'gv', reading: 'r', listening: 'l', writing: 'w', speaking: 's' }[SK].indexOf(PP.charAt(0)) < 0) PP = '';
  if (PP) EXAM = false;
  function has(k) { return !PP || PP === k; }
  var T, AKEY = 'aptis.ans.' + TID + '.' + SK + (PP ? '.' + PP : ''), ANS = J(AKEY, {}), DONE = false, t0 = Date.now(), main = document.getElementById('main');
  var L = 'ABCDEFGHIJ';

  function J(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function S(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function blank(s) { return esc(s).replace(/_{3,}/g, '<span class="blank"></span>'); }
  function save() { if (!DONE) S(AKEY, ANS); }
  function toast(m) { var t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = m; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2600); }
  function rnd(seed) { var x = 0; for (var i = 0; i < seed.length; i++) x = (x * 31 + seed.charCodeAt(i)) >>> 0; return function () { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; }
  function wc(s) { s = String(s || '').trim(); return s ? s.split(/\s+/).length : 0; }
  function au(n) { return 'audio/' + TID + '/' + n + '.mp3'; }

  window.APTIS = { add: function (t) { T = t; start(); } };
  var sc = document.createElement('script'); sc.src = 'tests/' + TID + '.js?v=' + (window.APTIS_V || 1);
  sc.onerror = function () { main.innerHTML = '<div class="card">Không tìm thấy đề này. <a href="./">Về trang chủ</a></div>'; };
  document.head.appendChild(sc);

  /* ---------- các mảnh giao diện ---------- */
  function radios(name, opts, extra) {
    return '<div class="opts' + (extra || '') + '">' + opts.map(function (o, i) {
      return '<label class="opt" data-n="' + name + '" data-v="' + i + '"><input type="radio" name="' + name + '" value="' + i + '"' + (ANS[name] === i ? ' checked' : '') + '><span>' + esc(o) + '</span></label>';
    }).join('') + '</div>';
  }
  function sel(name, opts, ph, labels) {
    return '<select name="' + name + '" aria-label="' + esc(ph || 'Chọn đáp án') + '"><option value="">— ' + esc(ph || 'chọn') + ' —</option>' + opts.map(function (o, i) {
      return '<option value="' + i + '"' + (ANS[name] === i ? ' selected' : '') + '>' + (labels ? labels[i] + '. ' : '') + esc(o) + '</option>';
    }).join('') + '</select>';
  }
  function exBox(html) { return '<div class="ex">' + html + '</div>'; }
  function script(lines) {
    return '<details class="script hide"><summary>📜 Lời thoại</summary>' + lines.map(function (l) { return '<p>' + esc(l[1]) + '</p>'; }).join('') + '</details>';
  }
  function player(src, id) {
    return '<div class="player" data-src="' + src + '" data-id="' + id + '"><button class="pp" type="button" aria-label="Phát">▶</button><div class="bar"><i></i></div><span class="tm">0:00</span>' +
      (EXAM ? '<span class="left"></span>' : '<button class="sp" type="button" aria-label="Tốc độ">1x</button>') + '</div>';
  }
  function part(title, instr, body) { return '<section class="part"><h2>' + esc(title) + '</h2>' + (instr ? '<p class="instr">' + esc(instr) + '</p>' : '') + body + '</section>'; }

  /* ---------- trình phát audio (thi thử: nghe tối đa 2 lần) ---------- */
  var CUR = null, PLAYS = J('aptis.plays.' + TID, {});
  function fmt(s) { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function initPlayers() {
    [].forEach.call(document.querySelectorAll('.player'), function (p) {
      var a = new Audio(), btn = p.querySelector('.pp'), bar = p.querySelector('.bar i'), tm = p.querySelector('.tm'), left = p.querySelector('.left'), sp = p.querySelector('.sp'), id = p.getAttribute('data-id'), started = false;
      a.preload = 'none'; a.src = p.getAttribute('data-src');
      function rest() { return 2 - (PLAYS[id] || 0); }
      function paint() { if (left) { left.textContent = 'còn ' + rest() + ' lượt'; btn.disabled = !DONE && rest() <= 0 && a.paused; } }
      paint();
      btn.onclick = function () {
        if (!a.paused) { a.pause(); return; }
        if (EXAM && !DONE && !started) { if (rest() <= 0) return; PLAYS[id] = (PLAYS[id] || 0) + 1; S('aptis.plays.' + TID, PLAYS); started = true; paint(); }
        if (CUR && CUR !== a) CUR.pause(); CUR = a;
        a.play().catch(function () { toast('Chưa tải được audio, anh/chị thử lại nhé.'); });
      };
      a.onplay = function () { btn.textContent = '❚❚'; btn.setAttribute('aria-label', 'Tạm dừng'); };
      a.onpause = function () { btn.textContent = '▶'; btn.setAttribute('aria-label', 'Phát'); };
      a.onended = function () { started = false; a.currentTime = 0; paint(); };
      a.ontimeupdate = function () { bar.style.width = (a.duration ? a.currentTime / a.duration * 100 : 0) + '%'; tm.textContent = fmt(a.currentTime) + (a.duration ? ' / ' + fmt(a.duration) : ''); };
      p.querySelector('.bar').onclick = function (e) { if (EXAM && !DONE) return; if (!a.duration) return; var r = this.getBoundingClientRect(); a.currentTime = (e.clientX - r.left) / r.width * a.duration; };
      if (sp) { var R = [1, 0.75, 1.25], k = 0; sp.onclick = function () { k = (k + 1) % 3; a.playbackRate = R[k]; sp.textContent = R[k] + 'x'; }; }
    });
  }

  /* ---------- CORE ---------- */
  function renderCore() {
    var h = !has('g') ? '' : part('Grammar', 'Chọn từ / cụm từ đúng để hoàn thành câu (25 câu).', T.grammar.map(function (x, i) {
      return '<div class="card" data-item="g' + i + '"><p class="q"><span class="qn">' + (i + 1) + '</span><span>' + blank(x.q) + '</span></p>' + radios('g' + i, x.o) + exBox('') + '</div>';
    }).join(''));
    (has('v') ? T.vocab : []).forEach(function (g, k) {
      h += part('Vocabulary ' + (k + 1), g.instr, '<div class="card">' + g.prompts.map(function (p, i) {
        var n = 'v' + k + '_' + i;
        return '<div class="pair' + (g.type === 'sentence' || g.type === 'definition' ? ' long' : '') + '" data-item="' + n + '"><span class="pw"><span class="qn">' + (26 + k * 5 + i) + '</span>' + blank(p) + '</span>' + sel(n, g.options) + exBox('') + '</div>';
      }).join('') + '</div>');
    });
    return h;
  }
  function gradeCore() {
    var parts = [['Grammar', 0, 0]], vparts = [['Vocabulary', 0, 0]];
    (has('g') ? T.grammar : []).forEach(function (x, i) { var n = 'g' + i, ok = ANS[n] === x.a; parts[0][1] += ok; parts[0][2]++; mark(n, ok, '<b>Đáp án: ' + esc(x.o[x.a]) + '.</b> ' + esc(x.ex), x.a); });
    (has('v') ? T.vocab : []).forEach(function (g, k) { g.prompts.forEach(function (p, i) { var n = 'v' + k + '_' + i, ok = ANS[n] === g.a[i]; vparts[0][1] += ok; vparts[0][2]++; mark(n, ok, '<b>Đáp án: ' + esc(g.options[g.a[i]]) + '.</b> ' + esc(g.ex[i])); }); });
    return parts.concat(vparts).filter(function (p) { return p[2]; });
  }

  /* ---------- READING ---------- */
  function shuffleOrder(k, n) {
    var key = 'r2_' + k; if (Array.isArray(ANS[key]) && ANS[key].length === n) return ANS[key];
    var r = rnd(TID + 'r2' + k), a; do { a = []; for (var i = 0; i < n; i++) a.push(i); for (i = n - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } } while (a.join() === '0,1,2,3,4');
    ANS[key] = a; return a;
  }
  function renderReading() {
    var R = T.reading, h = '';
    var txt = esc(R.p1.text).replace(/\[(\d)\]/g, function (m, d) { var i = d - 1, g = R.p1.gaps[i]; return g ? '<span data-item="r1_' + i + '" class="gap">' + sel('r1_' + i, g.o, String(d)) + '</span>' : m; });
    if (has('r1')) h += part('Part 1 · Sentence comprehension', R.p1.title, '<div class="card passage">' + txt + '</div><div class="card exs hide">' + R.p1.gaps.map(function (g, i) { return '<p data-ex="r1_' + i + '"></p>'; }).join('') + '</div>');
    (has('r2') ? R.p2 : []).forEach(function (p, k) {
      var ord = shuffleOrder(k, p.sents.length);
      h += part('Part 2 · Text cohesion ' + (k + 1), p.title, '<p class="muted"><b>' + esc(p.topic || '') + '</b> — bấm ▲ ▼ để đưa câu lên / xuống.</p><div class="order" data-k="' + k + '"><div class="sent fixed"><span class="qn">1</span><span class="tx">' + esc(p.first) + '</span></div>' +
        ord.map(function (si, pos) { return sentHtml(p, si, pos); }).join('') + '</div>' + exBox(''));
    });
    if (has('r3')) h += part('Part 3 · Opinion matching', R.p3.title, R.p3.people.map(function (p, i) { return '<div class="person"><b>' + L[i] + '. ' + esc(p.name) + '</b>' + esc(p.text) + '</div>'; }).join('') +
      '<div class="card">' + R.p3.items.map(function (x, i) { var n = 'r3_' + i; return '<div class="pair long" data-item="' + n + '"><span class="pw"><span class="qn">' + (i + 1) + '</span>' + esc(x.q) + '</span>' + sel(n, R.p3.people.map(function (p) { return p.name; }), 'chọn người', L) + exBox('') + '</div>'; }).join('') + '</div>');
    if (has('r4')) h += part('Part 4 · Long text comprehension', R.p4.title, '<div class="card"><b>' + esc(R.p4.topic || '') + '</b><p class="muted" style="margin:4px 0 8px">Các tiêu đề:</p><ol class="heads">' + R.p4.headings.map(function (x, i) { return '<li>' + L[i] + '. ' + esc(x) + '</li>'; }).join('') + '</ol></div>' +
      R.p4.paras.map(function (p, i) { var n = 'r4_' + i; return '<div class="card para" data-item="' + n + '"><div class="ph"><span class="qn">' + (i + 1) + '</span>' + sel(n, R.p4.headings, 'chọn tiêu đề', L) + '</div><div>' + esc(p) + '</div>' + exBox('') + '</div>'; }).join(''));
    return h;
  }
  function sentHtml(p, si, pos) {
    return '<div class="sent" data-si="' + si + '"><span class="qn">' + (pos + 2) + '</span><span class="tx">' + esc(p.sents[si]) + '</span><span class="mv"><button type="button" data-d="-1" aria-label="Đưa lên">▲</button><button type="button" data-d="1" aria-label="Đưa xuống">▼</button></span></div>';
  }
  function bindOrder() {
    [].forEach.call(document.querySelectorAll('.order'), function (box) {
      var k = +box.getAttribute('data-k');
      function paint() { [].forEach.call(box.querySelectorAll('.sent:not(.fixed)'), function (s, i, all) { s.querySelector('.qn').textContent = i + 2; var b = s.querySelectorAll('.mv button'); b[0].disabled = DONE || i === 0; b[1].disabled = DONE || i === all.length - 1; }); }
      box.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-d]'); if (!b || DONE) return;
        var a = ANS['r2_' + k], s = b.closest('.sent'), si = +s.getAttribute('data-si'), i = a.indexOf(si), j = i + (+b.getAttribute('data-d'));
        if (j < 0 || j >= a.length) return; a[i] = a[j]; a[j] = si; save();
        var sib = box.querySelectorAll('.sent:not(.fixed)')[j]; if (j > i) sib.after(s); else sib.before(s);
        s.classList.add('flash'); setTimeout(function () { s.classList.remove('flash'); }, 300); paint(); b.focus();
      });
      paint(); box._paint = paint;
    });
  }
  function gradeReading() {
    var R = T.reading, out = [['Part 1', 0, 5], ['Part 2', 0, 0], ['Part 3', 0, 7], ['Part 4', 0, 7]];
    (has('r1') ? R.p1.gaps : []).forEach(function (g, i) { var n = 'r1_' + i, ok = ANS[n] === g.a; out[0][1] += ok; mark(n, ok); var e = document.querySelector('[data-ex="' + n + '"]'); e.innerHTML = '<span class="qn">' + (i + 1) + '</span><b>' + esc(g.o[g.a]) + '</b> ' + (ok ? '<span class="tag ok">Đúng</span>' : '<span class="tag bad">Sai</span>') + ' — ' + esc(g.ex); });
    if (has('r1')) document.querySelector('.exs').classList.remove('hide');
    (has('r2') ? R.p2 : []).forEach(function (p, k) {
      var a = ANS['r2_' + k], box = document.querySelector('.order[data-k="' + k + '"]'), got = 0;
      a.forEach(function (si, pos) { var ok = si === pos; got += ok; box.querySelector('.sent[data-si="' + si + '"]').classList.add(ok ? 'ok-mark' : 'bad-mark'); });
      out[1][1] += got; out[1][2] += a.length; box._paint();
      var ex = box.parentNode.querySelector('.ex'); ex.innerHTML = '<b>Thứ tự đúng (' + got + '/' + a.length + ' câu đúng vị trí):</b><br>1. ' + esc(p.first) + '<br>' + p.sents.map(function (s, i) { return (i + 2) + '. ' + esc(s); }).join('<br>') + '<br><br>' + esc(p.ex);
      ex.parentNode.classList.add('done');
    });
    (has('r3') ? R.p3.items : []).forEach(function (x, i) { var n = 'r3_' + i, ok = ANS[n] === x.a; out[2][1] += ok; mark(n, ok, '<b>Đáp án: ' + L[x.a] + '. ' + esc(R.p3.people[x.a].name) + '.</b> ' + esc(x.ex)); });
    (has('r4') ? R.p4.paras : []).forEach(function (p, i) { var n = 'r4_' + i, ok = ANS[n] === R.p4.a[i]; out[3][1] += ok; mark(n, ok, '<b>Đáp án: ' + L[R.p4.a[i]] + '. ' + esc(R.p4.headings[R.p4.a[i]]) + '.</b> ' + esc(R.p4.ex[i])); });
    return out.filter(function (p, i) { return has('r' + (i + 1)); });
  }

  /* ---------- LISTENING ---------- */
  function renderListening() {
    var Ls = T.listening, h = '', n = 0;
    if (has('l1')) h += part('Part 1 · Information recognition', 'Nghe và chọn đáp án đúng. ' + (EXAM ? 'Mỗi đoạn được nghe tối đa 2 lần.' : 'Luyện tập: nghe bao nhiêu lần tuỳ thích.'), Ls.p1.map(function (x, i) {
      var nm = 'l1_' + i; n++;
      return '<div class="card" data-item="' + nm + '"><p class="q"><span class="qn">' + n + '</span><span>' + esc(x.q) + '</span></p>' + player(au('l1-' + ('0' + (i + 1)).slice(-2)), 'l1-' + i) + radios(nm, x.o) + script(x.script) + exBox('') + '</div>';
    }).join(''));
    if (has('l2')) h += part('Part 2 · Information matching', Ls.p2.title, '<div class="card"><ol class="heads">' + Ls.p2.options.map(function (o, i) { return '<li>' + L[i] + '. ' + esc(o) + '</li>'; }).join('') + '</ol></div>' +
      Ls.p2.speakers.map(function (s, i) { var nm = 'l2_' + i; n++; return '<div class="card" data-item="' + nm + '"><p class="q"><span class="qn">' + n + '</span><span>Speaker ' + (i + 1) + '</span></p>' + player(au('l2-' + (i + 1)), 'l2-' + i) + sel(nm, Ls.p2.options, 'chọn câu', L) + script(s.script) + exBox('') + '</div>'; }).join(''));
    if (has('l3')) h += part('Part 3 · Opinion matching', Ls.p3.title, '<div class="card">' + player(au('l3'), 'l3') + script(Ls.p3.script) + '</div>' +
      Ls.p3.items.map(function (x, i) { var nm = 'l3_' + i; n++; return '<div class="card" data-item="' + nm + '"><p class="q"><span class="qn">' + n + '</span><span>' + esc(x.q) + '</span></p>' + radios(nm, ['Man', 'Woman', 'Both'], ' h') + exBox('') + '</div>'; }).join(''));
    (has('l4') ? Ls.p4 : []).forEach(function (p, k) {
      h += part('Part 4 · Monologue ' + (k + 1), p.title, '<div class="card">' + player(au('l4-' + (k + 1)), 'l4-' + k) + script(p.script) + '</div>' +
        p.qs.map(function (x, j) { var nm = 'l4_' + k + '_' + j; n++; return '<div class="card" data-item="' + nm + '"><p class="q"><span class="qn">' + n + '</span><span>' + esc(x.q) + '</span></p>' + radios(nm, x.o) + exBox('') + '</div>'; }).join(''));
    });
    return h;
  }
  function gradeListening() {
    var Ls = T.listening, out = [['Part 1', 0, 13], ['Part 2', 0, 4], ['Part 3', 0, 4], ['Part 4', 0, 4]], MW = { M: 0, W: 1, B: 2 }, MWN = ['Man', 'Woman', 'Both'];
    (has('l1') ? Ls.p1 : []).forEach(function (x, i) { var n = 'l1_' + i, ok = ANS[n] === x.a; out[0][1] += ok; mark(n, ok, '<b>Đáp án: ' + esc(x.o[x.a]) + '.</b> ' + esc(x.ex), x.a); });
    (has('l2') ? Ls.p2.speakers : []).forEach(function (s, i) { var n = 'l2_' + i, ok = ANS[n] === s.a; out[1][1] += ok; mark(n, ok, '<b>Đáp án: ' + L[s.a] + '. ' + esc(Ls.p2.options[s.a]) + '.</b> ' + esc(s.ex)); });
    (has('l3') ? Ls.p3.items : []).forEach(function (x, i) { var n = 'l3_' + i, k = MW[x.a], ok = ANS[n] === k; out[2][1] += ok; mark(n, ok, '<b>Đáp án: ' + MWN[k] + '.</b> ' + esc(x.ex), k); });
    (has('l4') ? Ls.p4 : []).forEach(function (p, k) { p.qs.forEach(function (x, j) { var n = 'l4_' + k + '_' + j, ok = ANS[n] === x.a; out[3][1] += ok; mark(n, ok, '<b>Đáp án: ' + esc(x.o[x.a]) + '.</b> ' + esc(x.ex), x.a); }); });
    [].forEach.call(document.querySelectorAll('details.script'), function (d) { d.classList.remove('hide'); });
    return out.filter(function (p, i) { return has('l' + (i + 1)); });
  }

  /* ---------- đánh dấu đúng sai ---------- */
  function mark(n, ok, exHtml, rightIdx) {
    var box = document.querySelector('[data-item="' + n + '"]'); if (!box) return;
    box.classList.add('done');
    var s = box.querySelector('select');
    if (s) { s.classList.add(ok ? 'ok-mark' : 'bad-mark'); s.disabled = true; }
    var labs = box.querySelectorAll('.opt');
    [].forEach.call(labs, function (l) { var v = +l.getAttribute('data-v'); l.querySelector('input').disabled = true; if (v === rightIdx) l.classList.add('ok-mark'); else if (ANS[n] === v) l.classList.add('bad-mark'); });
    var q = box.querySelector('.q,.pw,.ph'); if (q && !q.querySelector('.tag')) q.insertAdjacentHTML('beforeend', ok ? '<span class="tag ok">Đúng</span>' : '<span class="tag bad">' + (ANS[n] == null ? 'Bỏ trống' : 'Sai') + '</span>');
    var ex = box.querySelector('.ex'); if (ex && exHtml) ex.innerHTML = exHtml;
  }

  /* ---------- WRITING ---------- */
  function wbox(n, min, max, rows) {
    return '<textarea name="' + n + '" rows="' + (rows || 4) + '" data-min="' + min + '" data-max="' + max + '" spellcheck="false" autocapitalize="sentences">' + esc(ANS[n] || '') + '</textarea><div class="wc" data-for="' + n + '"></div>';
  }
  function sample(txt, lab) { return '<details class="sample"><summary>' + (lab || '💡 Xem bài mẫu') + '</summary><div>' + esc(txt) + '</div></details>'; }
  function renderWriting() {
    var W = T.writing, h = '';
    if (has('w1')) h += part('Part 1 · Word-level writing', W.p1.intro, W.p1.qs.map(function (q, i) {
      return '<div class="card"><div class="chat"><span class="av">' + (i + 1) + '</span><span class="bub">' + esc(q) + '</span></div><input class="short" name="w1_' + i + '" value="' + esc(ANS['w1_' + i] || '') + '" autocomplete="off" spellcheck="false"><div class="wc" data-for="w1_' + i + '" data-min="1" data-max="5"></div>' + sample(W.p1.samples[i], '💡 Gợi ý') + '</div>';
    }).join('') + '<p class="muted">Gợi ý thời gian: 3 phút.</p>');
    if (has('w2')) h += part('Part 2 · Short text writing', W.p2.intro, '<div class="card"><p class="q">' + esc(W.p2.q) + '</p>' + wbox('w2', 20, 30, 4) + (W.p2.tips ? '<p class="tip">' + esc(W.p2.tips) + '</p>' : '') + sample(W.p2.sample) + '</div><p class="muted">Gợi ý thời gian: 7 phút.</p>');
    if (has('w3')) h += part('Part 3 · Three written responses', W.p3.intro, W.p3.qs.map(function (q, i) {
      return '<div class="card"><div class="chat"><span class="av">' + esc(q.who.charAt(0)) + '</span><span class="bub"><b>' + esc(q.who) + ':</b> ' + esc(q.q) + '</span></div>' + wbox('w3_' + i, 30, 40, 4) + sample(W.p3.samples[i]) + '</div>';
    }).join('') + '<p class="muted">Gợi ý thời gian: 10 phút.</p>');
    if (has('w4')) h += part('Part 4 · Formal and informal writing', W.p4.intro, '<div class="mail card">' + esc(W.p4.email) + '</div>' +
      '<div class="card"><p class="q">' + esc(W.p4.informal.task) + '</p>' + wbox('w4a', 40, 60, 5) + sample(W.p4.informal.sample) + '</div>' +
      '<div class="card"><p class="q">' + esc(W.p4.formal.task) + '</p>' + wbox('w4b', 120, 150, 10) + sample(W.p4.formal.sample) + '</div>' + (W.p4.tips ? '<p class="tip">' + esc(W.p4.tips) + '</p>' : '') + '<p class="muted">Gợi ý thời gian: 30 phút.</p>');
    return h;
  }
  function paintWC(el) {
    var n = el.name, w = document.querySelector('.wc[data-for="' + n + '"]'); if (!w) return;
    var min = +(el.getAttribute('data-min') || w.getAttribute('data-min')), max = +(el.getAttribute('data-max') || w.getAttribute('data-max')), c = wc(el.value);
    w.textContent = c + ' từ · yêu cầu ' + (min === max ? min : min + '–' + max) + ' từ';
    w.className = 'wc' + (c >= min && c <= max ? ' good' : c > max ? ' over' : '');
  }
  function writingText() {
    var W = T.writing, o = [];
    o.push('PART 1'); W.p1.qs.forEach(function (q, i) { o.push(q + ' → ' + (ANS['w1_' + i] || '')); });
    o.push('', 'PART 2: ' + W.p2.q, ANS.w2 || '');
    o.push('', 'PART 3'); W.p3.qs.forEach(function (q, i) { o.push(q.who + ': ' + q.q, '→ ' + (ANS['w3_' + i] || '')); });
    o.push('', 'PART 4 (thân mật)', ANS.w4a || '', '', 'PART 4 (trang trọng)', ANS.w4b || '');
    return o.join('\n');
  }

  /* ---------- SPEAKING ---------- */
  var SPK = [];
  function pic(im, key) {
    if (!im) return '';
    var src = 'img/' + TID + '/' + key + '.webp', cr = (window.APTIS_CREDITS || {})[TID + '/' + key];
    return '<figure><img src="' + src + '" alt="' + esc(im.alt || '') + '" loading="lazy" onerror="this.outerHTML=\'<div class=nopic>🖼️ ' + esc(esc(im.alt || '')).replace(/'/g, '&#39;') + '</div>\'">' + (cr ? '<figcaption>' + esc(cr) + '</figcaption>' : '') + '</figure>';
  }
  function renderSpeaking() {
    var P = T.speaking, h = '<div class="card tip">🎙️ Trang cần quyền dùng micro. Bài nói chỉ lưu tạm trên máy để anh/chị tự nghe lại, không gửi đi đâu. Bấm <b>Bắt đầu</b>: máy đọc câu hỏi → (chuẩn bị) → tự ghi âm đúng thời gian như thi thật.</div>';
    function q(partNo, i, text, prep, secs, samp) {
      var id = 's' + partNo + '-' + (i + 1); SPK.push({ id: id, prep: prep, secs: secs });
      return '<div class="card" data-spk="' + id + '"><p class="q"><span class="qn">' + (i + 1) + '</span><span>' + esc(text) + '</span></p><div class="rec"><button class="btn sm" type="button" data-go>▶ Bắt đầu</button><span class="st">' + (prep ? prep + ' giây chuẩn bị · ' : '') + 'nói ' + (secs >= 60 ? secs / 60 + ' phút' : secs + ' giây') + '</span><div class="meter"><i></i></div></div>' + (samp ? sample(samp, '💡 Câu trả lời mẫu') : '') + '</div>';
    }
    if (has('s1')) h += part('Part 1 · Personal information', 'Trả lời 3 câu hỏi về bản thân, mỗi câu 30 giây.', P.p1.qs.map(function (x, i) { return q(1, i, x, 0, 30, P.p1.samples && P.p1.samples[i]); }).join(''));
    if (has('s2')) h += part('Part 2 · Describe, express opinion and provide reasons', 'Mô tả bức ảnh và trả lời 2 câu hỏi liên quan, mỗi câu 45 giây.', '<div class="pics">' + pic(P.p2.img, 's2') + '</div>' + P.p2.qs.map(function (x, i) { return q(2, i, x, 0, 45, P.p2.samples && P.p2.samples[i]); }).join(''));
    if (has('s3')) h += part('Part 3 · Describe, compare and provide reasons', 'So sánh hai bức ảnh và trả lời câu hỏi, mỗi câu 45 giây.', '<div class="pics two">' + pic(P.p3.imgs[0], 's3a') + pic(P.p3.imgs[1], 's3b') + '</div>' + P.p3.qs.map(function (x, i) { return q(3, i, x, 0, 45, P.p3.samples && P.p3.samples[i]); }).join(''));
    if (has('s4')) h += part('Part 4 · Discuss personal experience and opinion', 'Đọc cả 3 câu hỏi, có 1 phút chuẩn bị (được ghi chú), rồi nói liền 2 phút trả lời cả 3 câu.', '<div class="pics">' + pic(P.p4.img, 's4') + '</div><div class="card"><ol style="margin:0;padding-left:20px">' + P.p4.qs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></div>' + q(4, 0, 'Trả lời cả 3 câu hỏi trên', 60, 120, P.p4.sample) + '<div class="card"><textarea placeholder="Ghi chú nhanh trong 1 phút chuẩn bị…" rows="3" name="s4note">' + esc(ANS.s4note || '') + '</textarea></div>');
    return h;
  }
  var STREAM = null, BUSY = false;
  function bindSpeaking() {
    main.addEventListener('click', function (e) {
      var b = e.target.closest('[data-go]'); if (!b || BUSY) return;
      var card = b.closest('[data-spk]'), id = card.getAttribute('data-spk'), cfg = SPK.filter(function (x) { return x.id === id; })[0];
      runSpk(card, cfg, b);
    });
  }
  function wait(card, secs, label, cls) {
    var st = card.querySelector('.st'), m = card.querySelector('.meter i'), left = secs;
    return new Promise(function (res) {
      st.className = 'st' + (cls ? ' ' + cls : ''); m.style.width = '0';
      (function tick() { st.textContent = label + ' · còn ' + left + ' giây'; m.style.width = ((secs - left) / secs * 100) + '%'; if (left-- <= 0) return res(); card._t = setTimeout(tick, 1000); })();
    });
  }
  function runSpk(card, cfg, btn) {
    BUSY = true; btn.disabled = true; var old = card.querySelector('audio.mine'); if (old) old.remove();
    var st = card.querySelector('.st');
    var getMic = STREAM ? Promise.resolve(STREAM) : (navigator.mediaDevices && navigator.mediaDevices.getUserMedia ? navigator.mediaDevices.getUserMedia({ audio: true }) : Promise.reject(new Error('no')));
    getMic.then(function (s) {
      STREAM = s; st.textContent = '🔊 Đang đọc câu hỏi…';
      return new Promise(function (res) { var a = new Audio(au(cfg.id)); a.onended = res; a.onerror = res; a.play().catch(res); });
    }).then(function () { return cfg.prep ? wait(card, cfg.prep, '📝 Chuẩn bị') : null; }).then(function () {
      var chunks = [], rec = new MediaRecorder(STREAM);
      rec.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
      var stopped = new Promise(function (res) { rec.onstop = res; });
      rec.start(); beep();
      var stopBtn = document.createElement('button'); stopBtn.className = 'btn sm alt'; stopBtn.type = 'button'; stopBtn.textContent = '■ Nói xong'; btn.after(stopBtn);
      var done = wait(card, cfg.secs, '🔴 Đang ghi âm', 'on');
      stopBtn.onclick = function () { clearTimeout(card._t); if (rec.state !== 'inactive') rec.stop(); };
      done.then(function () { if (rec.state !== 'inactive') rec.stop(); });
      return stopped.then(function () {
        stopBtn.remove(); clearTimeout(card._t);
        var a = document.createElement('audio'); a.className = 'mine'; a.controls = true; a.src = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }));
        card.querySelector('.rec').appendChild(a); st.className = 'st'; st.textContent = '✅ Nghe lại bài nói của mình'; card.querySelector('.meter i').style.width = '100%';
        var dn = J('aptis.spk.' + TID, {}); dn[cfg.id] = Date.now(); S('aptis.spk.' + TID, dn);
      });
    }).catch(function () { st.textContent = '⚠️ Không mở được micro. Kiểm tra quyền micro của trình duyệt rồi thử lại.'; })
      .then(function () { BUSY = false; btn.disabled = false; btn.textContent = '↻ Làm lại'; });
  }
  function beep() { try { var c = new (window.AudioContext || window.webkitAudioContext)(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.value = .15; o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + .18); } catch (e) {} }

  /* ---------- điểm & gửi kết quả ---------- */
  function cefr(x) { return x >= 42 ? 'C' : x >= 34 ? 'B2' : x >= 26 ? 'B1' : x >= 16 ? 'A2' : x >= 8 ? 'A1' : 'A0'; }
  function who() { var n = J('aptis.name', '') || J('cam20.name', ''), l = J('aptis.lop', '') || J('cam20.lop', ''); return { name: n, lop: l }; }
  function send(body) {
    var url = (window.APTIS_CFG || {}).SCRIPT_URL; if (!url) return;
    var w = who(); body.kind = 'cam20'; body.name = w.name; body.lop = w.lop; body.test = 'Aptis · ' + T.title; body.submittedAt = new Date().toISOString(); body.userAgent = navigator.userAgent;
    var acc = J('mt.acc', null); if (acc && acc.email) body.email = String(acc.email).slice(0, 120); /* đã đăng nhập Google: thầy nối bài với tài khoản trong gv.html */
    try { fetch(url, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) }).catch(function () {}); } catch (e) {}
  }
  function submit(auto) {
    if (DONE) return;
    if (!auto) {
      var miss = [].filter.call(main.querySelectorAll('[data-item]'), function (b) { return ANS[b.getAttribute('data-item')] == null; }).length;
      if (miss && !confirm('Còn ' + miss + ' câu chưa làm. Nộp bài luôn?')) return;
    }
    DONE = true; window.ETS_LOOKUP = true; stopTimer(); document.body.classList.add('graded');
    var parts = SK === 'core' ? gradeCore() : SK === 'reading' ? gradeReading() : gradeListening();
    var got = 0, tot = 0; parts.forEach(function (p) { got += p[1]; tot += p[2]; });
    var scale = Math.round(got / tot * 50), lv = SK === 'core' || PP ? '' : cefr(scale), mins = Math.round((Date.now() - t0) / 60000);
    var res = document.createElement('div'); res.className = 'result'; res.id = 'ketqua';
    res.innerHTML = '<h2>Kết quả ' + esc(PP ? PN[PP] : SKILLS[SK]) + '</h2><div><span class="big">' + scale + '<small>/50</small></span>' + (lv ? '<span class="cefr">' + lv + '</span>' : '') + '</div>' +
      '<table>' + parts.map(function (p) { return '<tr><td>' + p[0] + '</td><td>' + p[1] + '/' + p[2] + '</td></tr>'; }).join('') + '<tr><td>Tổng số câu đúng</td><td>' + got + '/' + tot + '</td></tr></table>' +
      '<p class="note">' + (PP ? 'Đây là bài luyện riêng ' + PN[PP] + ': điểm quy ra thang 50 chỉ để biết mình làm đúng bao nhiêu, không phải điểm thi.' : SK === 'core' ? 'Phần Core tính trên thang 0–50 (mỗi câu 1 điểm), không quy ra CEFR riêng nhưng được dùng để xét khi điểm kỹ năng ở sát ngưỡng.' : 'Điểm quy đổi và bậc CEFR chỉ là <b>ước tính</b> từ số câu đúng; điểm thật của Aptis còn tính độ khó từng câu.') + ' Kéo xuống xem đáp án và giải thích 💡 từng câu.</p>' +
      '<div class="row"><button class="btn sm" type="button" data-redo>↻ Làm lại</button><a class="btn sm alt" href="./">Về trang chủ</a></div>';
    main.prepend(res); res.scrollIntoView({ behavior: 'smooth' });
    var h = J('aptis.hist', []); h.push({ t: TID, s: SK, p: PP || undefined, got: got, tot: tot, sc: scale, lv: lv, at: Date.now(), thi: EXAM ? 1 : 0, m: mins }); while (h.length > 300) h.shift(); S('aptis.hist', h);
    send({ part: PP ? PN[PP] : SKILLS[SK], mode: EXAM ? 'Thi thử' : 'Luyện tập', got: got, total: tot, band: lv || String(scale), minutes: String(mins), auto: !!auto,
      wrong: [].map.call(main.querySelectorAll('.tag.bad'), function (t) { var q = t.closest('[data-item]'); return q ? q.getAttribute('data-item') : ''; }).filter(Boolean).join(', ') });
    localStorage.removeItem(AKEY); localStorage.removeItem('aptis.plays.' + TID); var fb = document.getElementById('submitBtn'); if (fb) fb.disabled = true;
  }

  /* ---------- đồng hồ ---------- */
  var TI = null, LIM = MINUTES[SK] * 60;
  function stopTimer() { clearInterval(TI); }
  function startTimer() {
    var el = document.getElementById('timer'); if (!el) return;
    TI = setInterval(function () {
      var s = Math.floor((Date.now() - t0) / 1000);
      if (EXAM && SK !== 'speaking') { var l = LIM - s; el.textContent = fmt(Math.max(0, l)); el.classList.toggle('low', l < 300); if (l <= 0) { stopTimer(); if (SK === 'writing') { toast('Hết giờ! Hãy gửi bài cho thầy.'); } else { toast('Hết giờ, bài được nộp tự động.'); submit(true); } } }
      else el.textContent = fmt(s);
    }, 1000);
  }

  /* ---------- khởi động ---------- */
  function start() {
    window.ETS_LOOKUP = !EXAM; /* thi thử: tắt tra từ tới khi nộp bài */
    document.title = 'Aptis · ' + T.title + ' · ' + (PP ? PN[PP] : SKILLS[SK]);
    document.getElementById('tt').innerHTML = '<b>' + esc(T.title) + ' · ' + esc(PP ? PN[PP] : SKILLS[SK]) + '</b><small>' + (SK === 'speaking' ? 'Ghi âm và tự nghe lại' : SK === 'writing' ? (EXAM ? 'Thi thử · 50 phút · ' : '') + 'Gửi bài cho thầy chấm' : EXAM ? 'Thi thử · ' + MINUTES[SK] + ' phút' : 'Luyện tập · tự chấm') + '</small>';
    var body = SK === 'core' ? renderCore() : SK === 'reading' ? renderReading() : SK === 'listening' ? renderListening() : SK === 'writing' ? renderWriting() : renderSpeaking();
    var foot = SK === 'writing' ? '<div class="foot"><button class="btn" id="sendW" type="button">📨 Gửi bài cho thầy</button><button class="btn alt" id="copyW" type="button">📋 Chép bài</button></div>'
      : SK === 'speaking' ? '<div class="foot"><a class="btn alt" href="./">Về trang chủ</a></div>'
      : '<div class="foot"><button class="btn" id="submitBtn" type="button">Nộp bài &amp; chấm điểm</button></div>';
    main.innerHTML = body + foot;
    if (SK === 'reading') { save(); bindOrder(); }
    if (SK === 'listening') initPlayers();
    if (SK === 'speaking') bindSpeaking();
    main.addEventListener('change', function (e) {
      var t = e.target; if (!t.name || DONE) return;
      if (t.type === 'radio') ANS[t.name] = +t.value; else if (t.tagName === 'SELECT') { if (t.value === '') delete ANS[t.name]; else ANS[t.name] = +t.value; }
      save();
    });
    main.addEventListener('input', function (e) { var t = e.target; if (t.tagName === 'TEXTAREA' || t.classList.contains('short')) { ANS[t.name] = t.value; save(); paintWC(t); } });
    [].forEach.call(main.querySelectorAll('textarea,input.short'), paintWC);
    main.addEventListener('click', function (e) { if (e.target.closest('[data-redo]')) { localStorage.removeItem(AKEY); location.reload(); } });
    var sb = document.getElementById('submitBtn'); if (sb) sb.onclick = function () { submit(false); };
    var sw = document.getElementById('sendW');
    if (sw) {
      sw.onclick = function () {
        var w = who(), words = wc(ANS.w2) + wc(ANS.w4a) + wc(ANS.w4b) + [0, 1, 2].reduce(function (s, i) { return s + wc(ANS['w3_' + i]); }, 0);
        if (!words) { toast('Anh/chị chưa viết gì cả.'); return; }
        if (!w.name) { var nm = prompt('Nhập họ tên để thầy biết bài của ai nhé:'); if (!nm) return; S('aptis.name', nm.trim()); }
        send({ mode: 'Writing', part: 'Aptis Writing', got: words, total: '', minutes: String(Math.round((Date.now() - t0) / 60000)), wrong: writingText(), prompt: T.writing.club });
        var h = J('aptis.hist', []); h.push({ t: TID, s: 'writing', p: PP || undefined, at: Date.now(), words: words }); S('aptis.hist', h);
        toast('Đã gửi bài cho thầy ✔'); sw.textContent = '✔ Đã gửi · gửi lại';
      };
      document.getElementById('copyW').onclick = function () { var t = writingText(); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast('Đã chép bài vào bộ nhớ tạm.'); }, function () { prompt('Chép đoạn này:', t); }); };
    }
    startTimer();
    window.addEventListener('beforeunload', function (e) { if (!DONE && EXAM && SK !== 'speaking' && Object.keys(ANS).length) { e.preventDefault(); e.returnValue = ''; } });
  }
})();
