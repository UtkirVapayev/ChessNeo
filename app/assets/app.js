(function () {
  'use strict';
  var $ = function (s, e) { return (e || document).querySelector(s); }, app = $('#app'), nav = $('#nav'), sheetEl = $('#sheet');
  var C = ChessCore(), MATE = C.MATE;
  var LV = [['Havaskor', 1], ['O‘quvchi', 2], ['Klubchi', 3], ['Tajribali', 4], ['Usta', 5], ['Grossmeyster', 6]];
  var TC = [['Cheksiz', 0, 0], ['3+2', 3, 2], ['5', 5, 0], ['10', 10, 0], ['15+10', 15, 10]];
  var WHY = { mate: 'Shoh va mot', stalemate: 'Pat', fifty: '50 yurish qoidasi', repetition: 'Uch marta takrorlanish', material: 'Mot qilishga dona yetarli emas', time: 'Vaqt tugadi', resign: 'Taslim bo‘lish', agree: 'Kelishuv' };

  /* ---------- Xotira ---------- */
  var DEF = { set: { sound: true, vib: true, dots: true, coord: true, board: 'firuza', talk: true, fx: 2 }, last: { live: 1, mode: 'ai', level: 1, color: 'w', tc: 0 }, solved: {}, stats: {}, games: [], cur: null };
  var S = JSON.parse(JSON.stringify(DEF));
  try { var raw = JSON.parse(localStorage.getItem('chessneo') || '{}'); Object.keys(raw).forEach(function (k) { S[k] = DEF[k] && !Array.isArray(DEF[k]) ? Object.assign({}, DEF[k], raw[k]) : raw[k]; }); } catch (e) {}
  function save() { try { localStorage.setItem('chessneo', JSON.stringify(S)); } catch (e) {} }

  /* ---------- Dvigatel (alohida oqimda) ---------- */
  var wk = null, noWk = false, wid = 0, wait = {};
  function handle(core, d) {
    core.load(d.start); d.moves.forEach(function (u) { core.make(core.parse(u)); });
    var r = d.level != null ? core.play(d.level) : core.search(d.depth || 40, d.ms);
    return { id: d.id, u: r.move ? core.uci(r.move) : '', san: r.move ? core.san(r.move) : '', score: r.score };
  }
  function ask(d) {
    return new Promise(function (ok) {
      d.id = ++wid; wait[d.id] = { ok: ok, d: d };
      if (!wk && !noWk) try {
        var src = ChessCore.toString() + ';var core=ChessCore();' + handle.toString() + ';onmessage=function(e){postMessage(handle(core,e.data));}';
        wk = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
        wk.onmessage = function (e) { done(e.data); };
        wk.onerror = function () { noWk = true; wk = null; Object.keys(wait).forEach(function (k) { local(wait[k].d); }); };
      } catch (e) { noWk = true; }
      wk ? wk.postMessage(d) : local(d);
    });
  }
  var LC = null;
  function local(d) { setTimeout(function () { if (wait[d.id]) done(handle(LC || (LC = ChessCore()), d)); }, 60); }
  function done(r) { var w = wait[r.id]; delete wait[r.id]; if (w) w.ok(r); }
  function kill() { wait = {}; if (wk) { wk.terminate(); wk = null; } }

  /* ---------- Ovoz ---------- */
  var ac = null;
  function tone(f, t, g, d) { var o = ac.createOscillator(), a = ac.createGain(), n = ac.currentTime + d; o.type = 'triangle'; o.frequency.setValueAtTime(f, n); o.frequency.exponentialRampToValueAtTime(f * .55, n + t); a.gain.setValueAtTime(g, n); a.gain.exponentialRampToValueAtTime(.001, n + t); o.connect(a); a.connect(ac.destination); o.start(n); o.stop(n + t); }
  function snd(k) {
    if (S.set.vib && navigator.vibrate) try { navigator.vibrate(k === 'move' ? 8 : 18); } catch (e) {}
    if (!S.set.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      if (k === 'move') tone(320, .07, .35, 0); if (k === 'cap') { tone(240, .08, .4, 0); tone(480, .05, .2, .03); }
      if (k === 'check') { tone(620, .1, .3, 0); tone(780, .12, .3, .09); } if (k === 'end' || k === 'ok') { tone(520, .16, .3, 0); tone(660, .16, .3, .12); tone(880, .3, .3, .24); }
      if (k === 'bad') { tone(200, .18, .35, 0); tone(150, .22, .3, .12); }
    } catch (e) {}
  }

  /* ---------- Taxta ---------- */
  function Board(el, o) {
    var flip = false, sel = -1, items = [], drag = null, T = this, ly = {};
    el.classList.add('bd');
    ['co', 'hl', 'dt', 'pc', 'ar'].forEach(function (k) { ly[k] = document.createElement('div'); el.appendChild(ly[k]); });
    function xy(s) { var c = s & 7, r = s >> 4; return flip ? [7 - c, r] : [c, 7 - r]; }
    function tr(s) { var p = xy(s); return 'translate(' + p[0] * 100 + '%,' + p[1] * 100 + '%)'; }
    function box(cls, s) { return '<div class="x ' + cls + '" style="transform:' + tr(s) + '"></div>'; }
    function coords() {
      var h = '', i;
      if (S.set.coord && !o.mini) for (i = 0; i < 8; i++) {
        var f = flip ? 7 - i : i, r = flip ? i : 7 - i;
        h += '<div class="x co" style="transform:translate(' + i * 100 + '%,700%);color:var(--' + (i % 2 ? 'sd' : 'sl') + ')"><i style="right:3px;bottom:3px">' + 'abcdefgh'[f] + '</i></div>';
        h += '<div class="x co" style="transform:translate(0,' + i * 100 + '%);color:var(--' + (i % 2 ? 'sl' : 'sd') + ')"><i style="left:3px;top:3px">' + (r + 1) + '</i></div>';
      }
      ly.co.innerHTML = h;
    }
    T.show = function (fen, last, fl) {
      var ch = fl !== undefined && fl !== flip; if (fl !== undefined) flip = fl; if (ch || !ly.co.innerHTML) coords();
      C.load(fen); var bd = C.board, need = [], old = items, s; items = []; sel = -1; ly.dt.innerHTML = ''; T.arrow();
      for (s = 0; s < 120; s++) if (!(s & 136) && bd[s]) { var k = old.findIndex(function (x) { return x && x.s === s && x.p === bd[s]; }); if (k >= 0) { items.push(old[k]); old[k] = null; } else need.push(s); }
      need.forEach(function (s) {
        var p = bd[s], k = -1;
        if (last && (last >> 7 & 127) === s) k = old.findIndex(function (x) { return x && x.s === (last & 127) && x.p * p > 0; });
        if (k < 0) k = old.findIndex(function (x) { return x && x.p === p; });
        var it = k >= 0 ? old[k] : null; if (it) old[k] = null;
        else { it = { e: document.createElement('div') }; it.e.className = 'x p'; ly.pc.appendChild(it.e); }
        if (it.p !== p) it.e.innerHTML = ART.piece(p); it.p = p; it.s = s; items.push(it);
      });
      old.forEach(function (x) { if (x) x.e.remove(); });
      items.forEach(function (x) { x.e.className = 'x p'; x.e.style.transform = tr(x.s); });
      ly.hl.innerHTML = (last ? box('hl', last & 127) + box('hl', last >> 7 & 127) : '') + (C.inCheck() ? box('chk', C.kingSq(C.turn)) : '');
      T.last = ly.hl.innerHTML;
    };
    T.arrow = function (a) {
      if (!a) { ly.ar.innerHTML = ''; return; }
      var f = xy(C.sq(a.slice(0, 2))), t = xy(C.sq(a.slice(2, 4))), x1 = f[0] + .5, y1 = f[1] + .5, x2 = t[0] + .5, y2 = t[1] + .5, L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, bx = x2 - ux * .42, by = y2 - uy * .42;
      ly.ar.innerHTML = '<svg class="arw" viewBox="0 0 8 8"><g fill="var(--mark)" stroke="var(--mark)" opacity=".92"><path stroke-width=".17" stroke-linecap="round" d="M' + x1 + ' ' + y1 + 'L' + bx + ' ' + by + '"/><path stroke="none" d="M' + x2 + ' ' + y2 + 'L' + (bx - uy * .26) + ' ' + (by + ux * .26) + 'L' + (bx + uy * .26) + ' ' + (by - ux * .26) + 'Z"/></g></svg>';
    };
    function moves(s) { return o.legal ? o.legal().filter(function (m) { return (m & 127) === s; }) : []; }
    function pick(s) {
      sel = s; var l = s < 0 ? [] : moves(s), occ = {}; items.forEach(function (x) { occ[x.s] = 1; });
      ly.hl.innerHTML = (T.last || '') + (s >= 0 ? box('hl', s) : '');
      ly.dt.innerHTML = S.set.dots ? l.map(function (m) { var t = m >> 7 & 127; return box(occ[t] ? 'tk' : 'to', t); }).join('') : '';
    }
    function tryTo(t) {
      var l = moves(sel).filter(function (m) { return (m >> 7 & 127) === t; }); if (!l.length) return false;
      if (l.length > 1) promo(l[0] >> 11 >= 0 && t >> 4 === 7 ? 1 : -1, function (p) { o.onMove(l.filter(function (m) { return (m >> 14 & 7) === p; })[0]); }, function () { pick(-1); T.back(); });
      else o.onMove(l[0]);
      return true;
    }
    function fit() { el.style.width = ''; el.style.width = Math.floor(el.clientWidth / 8) * 8 + 'px'; }
    if (!o.mini) { fit(); window.onresize = fit; }
    T.back = function () { items.forEach(function (x) { x.e.className = 'x p'; x.e.style.transform = tr(x.s); }); };
    function at(e) { var r = el.getBoundingClientRect(), c = Math.floor((e.clientX - r.left) / r.width * 8), w = Math.floor((e.clientY - r.top) / r.height * 8); if (c < 0 || c > 7 || w < 0 || w > 7) return -1; return flip ? w * 16 + 7 - c : (7 - w) * 16 + c; }
    if (!o.mini) {
      el.addEventListener('pointerdown', function (e) {
        if (!o.legal || drag) return; var s = at(e); if (s < 0) return;
        if (sel >= 0 && s !== sel && tryTo(s)) return;
        var was = sel === s; if (!moves(s).length) { var it0 = items.find(function (x) { return x.s === s; }); pick(-1); if (!it0) return; return; }
        pick(s); drag = { it: items.find(function (x) { return x.s === s; }), x: e.clientX, y: e.clientY, on: false, was: was };
        try { el.setPointerCapture(e.pointerId); } catch (x) {}
      });
      el.addEventListener('pointermove', function (e) {
        if (!drag) return; if (!drag.on && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7) return;
        drag.on = true; var r = el.getBoundingClientRect(), q = r.width / 8; drag.it.e.className = 'x p drag';
        drag.it.e.style.transform = 'translate(' + (e.clientX - r.left - q / 2) + 'px,' + (e.clientY - r.top - q / 2) + 'px)';
      });
      var up = function (e) {
        if (!drag) return; var d = drag; drag = null;
        if (d.on) { var s = at(e); if (e.type === 'pointercancel' || s < 0 || s === d.it.s || !tryTo(s)) T.back(); }
        else if (d.was) pick(-1);
      };
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    }
  }

  /* ---------- Varaq (dialog) ---------- */
  var onClose = null;
  function sheet(html, acts, cancel) {
    sheetEl.innerHTML = '<div class="sh" role="dialog" aria-modal="true">' + html + '</div>'; sheetEl.hidden = false; onClose = cancel || null;
    sheetEl.onclick = function (e) {
      if (e.target === sheetEl) return closeSheet(true);
      var b = e.target.closest('[data-a]'); if (!b) return; var a = b.dataset.a; closeSheet(false); if (acts[a]) acts[a]();
      else if (cancel && a === 'x') cancel();
    };
  }
  function closeSheet(c) { var f = onClose; onClose = null; sheetEl.hidden = true; if (c && f) f(); }
  function promo(col, ok, no) { var a = {}; [5, 2, 4, 3].forEach(function (p) { a[p] = function () { ok(p); }; }); sheet('<h2>Piyoda nimaga aylansin?</h2><div class="pr">' + [5, 2, 4, 3].map(function (p) { return '<button data-a="' + p + '" aria-label="' + ['', '', 'Ot', 'Fil', 'Rux', 'Farzin'][p] + '">' + ART.piece(p * col) + '</button>'; }).join('') + '</div>', a, no); }

  /* ---------- Sahifalar ---------- */
  var view = 'home', G = null, timer = null, leave = null;
  function go(v) { if (leave) { leave(); leave = null; } clearInterval(timer); kill(); view = v; nav.hidden = false; drawNav(); ({ home: home, puz: puz, stats: stats, set: setts })[v](); app.scrollTop = 0; }
  function drawNav() { nav.innerHTML = [['home', 'play', 'O‘yin'], ['puz', 'puzzle', 'Masalalar'], ['stats', 'stats', 'Natijalar'], ['set', 'set', 'Sozlamalar']].map(function (x) { return '<button data-v="' + x[0] + '" class="' + (view === x[0] ? 'on' : '') + '">' + ART.icon(x[1]) + x[2] + '</button>'; }).join(''); }
  nav.onclick = function (e) { var b = e.target.closest('[data-v]'); if (b) go(b.dataset.v); };
  function seg(k, opts, val) { return '<div class="seg" data-k="' + k + '">' + opts.map(function (o) { return '<button data-o="' + o[0] + '" class="' + (String(o[0]) === String(val) ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
  var canLive = null; function liveOk() { if (canLive === null) canLive = !!(window.Living && Living.ok()); return canLive; }
  function face(t, c) { return 'img/p' + t + (c > 0 ? 'w' : 'b') + '.webp'; }
  function por(t, c) { return '<img class="por" src="' + face(t, c) + '" alt="">'; }
  function title(g) { return g.mode === 'ai' ? LV[g.level][0] + 'ga qarshi' : 'Ikki kishilik o‘yin'; }

  function home() {
    var L = S.last, c = S.cur;
    app.innerHTML = '<div class="hero"><img src="img/hero.webp" alt=""><h1>ChessNeo</h1></div><div class="page hp">' +
      (c ? '<button class="resume" id="res"><div class="mini"><div id="mb"></div></div><div><h2>Davom ettirish</h2><p>' + title(c) + ', ' + (Math.floor(c.moves.length / 2) + 1) + '-yurish</p></div>' + ART.icon('next') + '</button>' : '') +
      (liveOk() ? seg('live', [[1, 'Tirik'], [0, 'Klassik']], L.live) : '') +
      seg('mode', [['ai', 'Kompyuterga qarshi'], ['2p', 'Ikki kishi']], L.mode) +
      (L.mode === 'ai' ? '<div class="f"><h2>Raqib</h2><div class="lv" data-k="level">' + LV.map(function (x, i) { return '<button data-o="' + i + '" class="' + (L.level === i ? 'on' : '') + '">' + por(x[1], L.color === 'b' ? 1 : -1) + '<span>' + x[0] + '</span>' + '</button>'; }).join('') + '</div></div>' +
        '<div class="f"><h2>Donalaringiz</h2>' + seg('color', [['w', 'Oq'], ['r', 'Tasodifiy'], ['b', 'Qora']], L.color) + '</div>' : '<p>Bitta telefonda navbat bilan yuriladi.</p>') +
      '<div class="f"><h2>Vaqt, daqiqa</h2>' + seg('tc', TC.map(function (t, i) { return [i, t[0]]; }), L.tc) + '</div>' +
      '<button class="btn p" id="go">O‘yinni boshlash</button></div>';
    if (c) { new Board($('#mb'), { mini: true }).show(fenAt(c, c.moves.length), 0, c.mode === 'ai' && c.me < 0); $('#res').onclick = function () { G = c; play(); }; }
    app.onclick = function (e) { var b = e.target.closest('[data-o]'), k = b && b.closest('[data-k]'); if (!k || view !== 'home' || G) return; var n = k.dataset.k; L[n] = n === 'level' || n === 'tc' || n === 'live' ? +b.dataset.o : b.dataset.o; save(); var y = app.scrollTop; home(); app.scrollTop = y; };
    $('#go').onclick = function () { c ? sheet('<h2>Yangi o‘yin boshlansinmi?</h2><p>Tugallanmagan o‘yiningiz o‘chib ketadi.</p><button class="btn p" data-a="y">Yangi o‘yin</button><button class="btn" data-a="x">Bekor qilish</button>', { y: start }) : start(); };
  }
  function start() {
    var L = S.last, t = TC[L.tc];
    G = { live: L.live && liveOk() ? 1 : 0, mode: L.mode, level: L.level, me: L.color === 'w' ? 1 : L.color === 'b' ? -1 : Math.random() < .5 ? 1 : -1, start: C.START, moves: [], sans: [], tc: L.tc, clk: [t[1] * 60000, t[1] * 60000], inc: t[2] * 1000, date: Date.now() };
    if (G.mode === '2p') G.me = 1; play();
  }
  function fenAt(g, n) { C.load(g.start); for (var i = 0; i < n; i++) C.make(C.parse(g.moves[i])); return C.fen(); }
  function lastAt(g, n) { if (!n) return 0; fenAt(g, n - 1); return C.parse(g.moves[n - 1]); }

  /* ---------- O‘yin ---------- */
  function ms(t) { t = Math.max(0, t); var s = Math.ceil(t / 1000); return t < 10000 ? (t / 1000).toFixed(1) : Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function capt(g, n, col) {
    fenAt(g, n); var full = [0, 8, 2, 2, 2, 1], V = [0, 1, 3, 3, 5, 9], cnt = {}, d = 0, h = '', s, p;
    for (s = 0; s < 120; s++) if (!(s & 136) && (p = C.board[s])) { cnt[p] = (cnt[p] || 0) + 1; if (Math.abs(p) < 6) d += Math.sign(p) * V[Math.abs(p)]; }
    for (p = 1; p < 6; p++) for (s = cnt[-col * p] || 0; s < full[p]; s++) h += ART.piece(-col * p);
    d *= col; return h + (d > 0 ? '<span>+' + d + '</span>' : '');
  }
  function listHtml(g, n, mark) { return g.sans.map(function (s, i) { return (i % 2 ? '' : '<i>' + (i / 2 + 1) + '.</i>') + '<button data-n="' + (i + 1) + '" class="' + (n === i + 1 ? 'on ' : '') + (mark && mark[i] || '') + '">' + s + '</button>'; }).join('') || '<i>Hali yurish qilinmagan</i>'; }
  function seeCur() { var o = $('.mv .on'), m = $('.mv'); if (o) m.scrollLeft = o.offsetLeft - m.clientWidth / 2 + 20; }

  function play() {
    var g = G, ply = g.moves.length, flip = g.mode === 'ai' && g.me < 0, bd, think = false, t0 = 0, tok = 0, live = g.live && liveOk();
    view = 'game'; nav.hidden = true; S.cur = g; save();
    var names = function (c) { return g.mode === 'ai' ? (c === g.me ? 'Siz' : LV[g.level][0]) : c > 0 ? 'Oq' : 'Qora'; };
    app.innerHTML = '<div class="game"><div class="top"><button class="ib" id="bk" aria-label="Orqaga">' + ART.icon('back') + '</button><h2>' + title(g) + '</h2><button class="ib" id="fl" aria-label="Taxtani aylantirish">' + ART.icon('flip') + '</button></div><div class="mid' + (live ? ' lv3' : '') + '"><div class="pl" id="pt"></div><div id="bd"></div><div class="pl" id="pb"></div><div class="mv" id="mv"></div></div><div class="bar">' +
      (g.mode === 'ai' ? '<button id="hi">' + ART.icon('hint') + 'Maslahat</button>' : '') + '<button id="un">' + ART.icon('undo') + 'Qaytarish</button><button id="pv">' + ART.icon('back') + 'Oldingi</button><button id="nx">' + ART.icon('next') + 'Keyingi</button><button id="fg">' + ART.icon('flag') + 'Tugatish</button></div></div>';
    var opt = {
      legal: function () { if (g.res || ply !== g.moves.length || think) return []; fenAt(g, ply); return g.mode === 'ai' && C.turn !== g.me ? [] : C.legal(); },
      onMove: function (m) { move(m); },
      promo: promo, sound: function () { return S.set.sound; }, talk: function () { return S.set.talk; }, dots: function () { return S.set.dots; }, fx: function () { return S.set.fx; }, face: face,
      lost: function () { canLive = false; g.live = 0; if (G === g && view === 'game') play(); }
    };
    bd = live ? new Living($('#bd'), opt) : new Board($('#bd'), opt); if (live) window.CNL = bd;
    function turn() { return g.moves.length % 2 ? -1 : 1; }
    function bar(el, c) { el.classList.toggle('act', !g.res && turn() === c); el.innerHTML = por(g.mode === 'ai' && c !== g.me ? LV[g.level][1] : 6, c) + '<div class="n"><b>' + names(c) + '</b><div class="cap">' + (think && c !== g.me ? '<span class="th3">O‘ylayapti</span>' : capt(g, ply, c)) + '</div></div>' + (g.tc ? '<div class="clk" data-c="' + (c > 0 ? 0 : 1) + '"></div>' : ''); }
    function clocks() { if (g.tc) app.querySelectorAll('.clk').forEach(function (e) { var i = +e.dataset.c, on = !g.res && (turn() > 0 ? 0 : 1) === i; e.textContent = ms(g.clk[i]); e.className = 'clk' + (on ? ' on' : '') + (on && g.clk[i] < 20000 ? ' low' : ''); }); }
    var drawn = '';
    function draw() {
      if (live) { var key = [ply, flip, g.moves.join(), !!g.res, think].join('|'); if (drawn !== key) { bd.sync(g, ply, flip); drawn = key; } } else { var last = lastAt(g, ply); bd.show(fenAt(g, ply), last, flip); }
      bar($('#pt'), flip ? 1 : -1); bar($('#pb'), flip ? -1 : 1); clocks();
      $('#mv').innerHTML = listHtml(g, ply); seeCur();
      $('#un').disabled = !!g.tc || think || g.moves.length < (g.mode === 'ai' && g.me < 0 ? 2 : 1); $('#pv').disabled = !ply; $('#nx').disabled = ply >= g.moves.length;
      if ($('#hi')) $('#hi').disabled = think || ply !== g.moves.length || turn() !== g.me;
    }
    function move(m) {
      fenAt(g, g.moves.length); var s = C.san(m), i = turn() > 0 ? 0 : 1;
      g.moves.push(C.uci(m)); g.sans.push(s); C.make(m); var st = C.status();
      if (g.tc) { g.clk[i] += g.inc; } t0 = Date.now(); ply = g.moves.length; tok++;
      if (!(live && S.set.fx && s.indexOf('x') > 0)) snd(/[+#]/.test(s) ? 'check' : s.indexOf('x') > 0 ? 'cap' : 'move'); draw(); save();
      if (st) return finish(st, st === 'mate' ? -turn() : 0);
      ai();
    }
    function ai() {
      if (g.mode !== 'ai' || g.res || turn() === g.me) return;
      think = true; draw(); var k = ++tok, a = Date.now();
      ask({ start: g.start, moves: g.moves, level: g.level }).then(function (r) { setTimeout(function go2() { if (k !== tok || g.res || G !== g) return; if (live && bd.busy()) return setTimeout(go2, 150); think = false; fenAt(g, g.moves.length); move(C.parse(r.u)); }, Math.max(0, (live ? 1500 : 550) - (Date.now() - a))); });
    }
    function finish(why, win) {
      g.res = { why: why, win: win }; think = false; tok++; clearInterval(timer); kill(); S.cur = null;
      var w = g.mode === 'ai' ? (win === 0 ? 'D' : win === g.me ? 'W' : 'L') : 'N';
      if (g.mode === 'ai') { var t = S.stats[g.level] = S.stats[g.level] || { W: 0, D: 0, L: 0 }; t[w]++; }
      g.w = w; if (g.moves.length) S.games.unshift(g); S.games.length = Math.min(S.games.length, 30); save(); draw(); if (!live || !S.set.fx || why !== 'mate') snd(w === 'L' ? 'bad' : 'end');
      var h = win === 0 ? 'Durang' : g.mode === '2p' ? (win > 0 ? 'Oqlar yutdi' : 'Qoralar yutdi') : w === 'W' ? 'Siz yutdingiz!' : LV[g.level][0] + ' yutdi';
      setTimeout(function end() { if (G !== g) return; if (live && bd.busy()) return setTimeout(end, 250); sheet('<h1>' + h + '</h1><p>' + WHY[why] + '. ' + g.moves.length + ' ta yarim yurish.</p>' + (g.moves.length ? '<button class="btn p" data-a="an">O‘yinni tahlil qilish</button>' : '') + (live && g.moves.length ? '<button class="btn" data-a="so">Donalar solnomasi</button>' : '') + '<button class="btn" data-a="ag">' + ART.icon('again') + 'Yana o‘ynash</button><button class="btn" data-a="ho">Bosh sahifa</button>', { so: function () { saga(g, end); }, an: function () { leave = null; review(g); }, ag: function () { if (g.mode === 'ai') { S.last.level = g.level; } start(); }, ho: function () { G = null; go('home'); } }); }, live ? 1600 : 450);
    }
    $('#fl').onclick = function () { flip = !flip; draw(); };
    $('#bk').onclick = back;
    $('#pv').onclick = function () { ply--; draw(); }; $('#nx').onclick = function () { ply++; draw(); };
    $('#mv').onclick = function (e) { var b = e.target.closest('[data-n]'); if (b) { ply = +b.dataset.n; draw(); } };
    $('#un').onclick = function () { var n = g.mode === 'ai' && turn() === g.me ? 2 : 1; g.moves.splice(-n); g.sans.splice(-n); ply = g.moves.length; tok++; draw(); save(); };
    if ($('#hi')) $('#hi').onclick = function () { var k = tok; $('#hi').disabled = true; ask({ start: g.start, moves: g.moves, ms: 900 }).then(function (r) { if (k === tok && ply === g.moves.length && G === g) { bd.arrow(r.u); $('#hi').disabled = false; } }); };
    $('#fg').onclick = function () {
      if (g.res) { G = null; return go('home'); }
      g.mode === 'ai' ? sheet('<h2>Taslim bo‘lasizmi?</h2><p>O‘yin mag‘lubiyat deb yoziladi. Orqaga qaytsangiz, o‘yin saqlanib qoladi.</p><button class="btn d" data-a="r">Taslim bo‘lish</button><button class="btn" data-a="x">O‘yinni davom ettirish</button>', { r: function () { finish('resign', -g.me); } })
        : sheet('<h2>O‘yinni tugatish</h2><button class="btn" data-a="d">Durangga kelishish</button><button class="btn d" data-a="r">' + (turn() > 0 ? 'Oqlar' : 'Qoralar') + ' taslim bo‘ladi</button><button class="btn" data-a="x">O‘yinni davom ettirish</button>', { d: function () { finish('agree', 0); }, r: function () { finish('resign', -turn()); } });
    };
    draw(); t0 = Date.now(); clearInterval(timer);
    if (g.tc) timer = setInterval(function () {
      var n = Date.now(), d = n - t0; t0 = n; if (document.hidden || g.res || d > 2000 || (live && bd.busy())) return;
      var i = turn() > 0 ? 0 : 1; g.clk[i] -= d; clocks();
      if (g.clk[i] <= 0) { g.clk[i] = 0; closeSheet(false); fenAt(g, g.moves.length); var on = 0, s, w = -turn(); for (s = 0; s < 120; s++) if (!(s & 136) && C.board[s] * w > 0) on++; finish('time', on > 1 ? w : 0); }
    }, 100);
    leave = function () { tok++; save(); };
    ai();
  }

  /* ---------- Solnoma ---------- */
  function saga(g, done) {
    var c = Living.chronicle(g, g.mode === 'ai' ? g.me : 0);
    sheet('<h1>Donalar solnomasi</h1><div class="sg">' + c.top.map(function (t) { return '<div class="tp"><p>' + t[0] + '</p><b>' + t[1] + '</b><span>' + t[2] + '</span></div>'; }).join('') + c.rows.map(function (r) { return '<div class="rw">' + por(r.type, r.col) + '<div><b>' + r.name + '</b> <span>' + r.role + '</span><p>' + r.text + '</p></div><span>' + r.nums + '</span></div>'; }).join('') + '</div><button class="btn" data-a="x">Yopish</button>', {}, done);
  }

  /* ---------- Tahlil ---------- */
  function wp(cp) { return 1 / (1 + Math.exp(-cp / 260)); }
  function review(g) {
    clearInterval(timer); kill(); view = 'rev'; nav.hidden = true; var N = g.moves.length, ply = N, ev = g.ev || [], flip = g.mode === 'ai' && g.me < 0, live = true;
    app.innerHTML = '<div class="game"><div class="top"><button class="ib" id="bk" aria-label="Orqaga">' + ART.icon('back') + '</button><h2>Tahlil</h2><button class="ib" id="sr" aria-label="PGN ulashish">' + ART.icon('share') + '</button><button class="ib" id="fl" aria-label="Taxtani aylantirish">' + ART.icon('flip') + '</button></div><div class="mid"><div id="gr"></div><div id="bd"></div><div class="note" id="nt"></div><div class="mv" id="mv"></div></div><div class="bar"><button id="f0">' + ART.icon('first') + 'Boshi</button><button id="pv">' + ART.icon('back') + 'Oldingi</button><button id="nx">' + ART.icon('next') + 'Keyingi</button><button id="f1">' + ART.icon('last') + 'Oxiri</button></div></div>';
    var bd = new Board($('#bd'), {});
    function loss(i) { if (!ev[i] || !ev[i + 1]) return 0; var c = i % 2 ? -1 : 1; return wp(ev[i].s * c) - wp(ev[i + 1].s * c); }
    function cls(i) { var l = loss(i); return ev[i] && ev[i].u === g.moves[i] ? '' : l > .2 ? 'q2' : l > .1 ? 'q1' : ''; }
    function num(s) { return Math.abs(s) > MATE - 500 ? 'mot' : (s > 0 ? '+' : s < 0 ? '−' : '') + (Math.abs(s) / 100).toFixed(1); }
    function draw() {
      bd.show(fenAt(g, ply), lastAt(g, ply), flip); fenAt(g, ply);
      var pts = ev.map(function (e, i) { return (N ? i / N * 100 : 0).toFixed(2) + ',' + (40 - wp(e.s) * 40).toFixed(1); });
      $('#gr').innerHTML = '<svg class="gr" viewBox="0 0 100 40" preserveAspectRatio="none" role="img" aria-label="Baho grafigi">' + (pts.length > 1 ? '<polygon fill="#F3EDE0" points="0,40 ' + pts.join(' ') + ' ' + ((ev.length - 1) / N * 100) + ',40"/>' : '') + '<path d="M0 20H100" stroke="#7580B0" stroke-width=".4"/><path d="M' + ply / (N || 1) * 100 + ' 0V40" stroke="#F4B23E" stroke-width=".9"/></svg>';
      $('#mv').innerHTML = listHtml(g, ply, g.moves.map(function (_, i) { return cls(i); })); seeCur();
      var n = $('#nt'), i = ply - 1, t; n.className = 'note';
      if (ev.length <= N) t = 'Tahlil qilinmoqda… ' + Math.round(ev.length / (N + 1) * 100) + '%';
      else if (!ply) { var a = [0, 0], b = [0, 0]; g.moves.forEach(function (_, i) { var c = cls(i); if (c === 'q2') a[i % 2]++; if (c === 'q1') b[i % 2]++; }); t = 'Qo‘pol xatolar: oq ' + a[0] + ', qora ' + a[1] + '. Xatolar: oq ' + b[0] + ', qora ' + b[1] + '.'; }
      else { var c = cls(i), best = ev[i].u === g.moves[i]; t = g.sans[i] + (c === 'q2' ? ' qo‘pol xato. ' : c === 'q1' ? ' xato. ' : best ? ' eng yaxshi yurish. ' : ' yaxshi yurish. ') + (c ? 'Eng yaxshisi: ' + ev[i].n + '. ' : '') + 'Baho: ' + num(ev[ply].s); if (c) n.className = 'note bad'; else if (best) n.className = 'note ok'; }
      n.textContent = t;
      if (ply && ev[ply - 1] && cls(ply - 1)) bd.arrow(ev[ply - 1].u);
      $('#pv').disabled = $('#f0').disabled = !ply; $('#nx').disabled = $('#f1').disabled = ply >= N;
    }
    function step() {
      if (!live) return; var i = ev.length; if (i > N) { g.ev = ev; save(); return draw(); }
      ask({ start: g.start, moves: g.moves.slice(0, i), ms: 160 }).then(function (r) { if (!live) return; ev.push({ s: r.score * (i % 2 ? -1 : 1), u: r.u, n: r.san }); if (i % 4 === 0) draw(); step(); });
    }
    $('#bk').onclick = back; $('#fl').onclick = function () { flip = !flip; draw(); }; $('#sr').onclick = function () { share(pgn(g)); };
    $('#pv').onclick = function () { ply--; draw(); }; $('#nx').onclick = function () { ply++; draw(); }; $('#f0').onclick = function () { ply = 0; draw(); }; $('#f1').onclick = function () { ply = N; draw(); };
    $('#mv').onclick = function (e) { var b = e.target.closest('[data-n]'); if (b) { ply = +b.dataset.n; draw(); } };
    leave = function () { live = false; }; ev = ev.slice(); draw(); if (ev.length <= N) step();
  }
  function pgn(g) {
    var r = !g.res ? '*' : g.res.win > 0 ? '1-0' : g.res.win < 0 ? '0-1' : '1/2-1/2', d = new Date(g.date), n = function (c) { return g.mode === '2p' ? 'O‘yinchi' : c === g.me ? 'Men' : 'ChessNeo ' + LV[g.level][0]; };
    return '[Event "ChessNeo"]\n[Date "' + d.getFullYear() + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + ('0' + d.getDate()).slice(-2) + '"]\n[White "' + n(1) + '"]\n[Black "' + n(-1) + '"]\n[Result "' + r + '"]\n\n' + g.sans.map(function (s, i) { return (i % 2 ? '' : i / 2 + 1 + '. ') + s; }).join(' ') + ' ' + r;
  }
  function share(t) { if (window.Android) Android.share(t); else if (navigator.share) navigator.share({ text: t }).catch(function () {}); }

  /* ---------- Masalalar ---------- */
  function puz() {
    var h = '<div class="page"><h1>Masalalar</h1>', nx = PUZZLES.findIndex(function (_, i) { return !S.solved[i]; });
    if (nx >= 0) h += '<button class="btn p" data-p="' + nx + '">' + (Object.keys(S.solved).length ? 'Davom ettirish' : 'Birinchi masala') + '</button>';
    [1, 2, 3].forEach(function (n) {
      var ix = PUZZLES.map(function (p, i) { return i; }).filter(function (i) { return PUZZLES[i][0] === n; }); if (!ix.length) return;
      h += '<div class="f"><div class="hd"><h2>' + n + ' yurishda mot</h2><span>' + ix.filter(function (i) { return S.solved[i]; }).length + ' / ' + ix.length + '</span></div><div class="pg">' + ix.map(function (i, k) { return '<button data-p="' + i + '" class="' + (S.solved[i] ? 'dn' : '') + '">' + (k + 1) + '</button>'; }).join('') + '</div></div>';
    });
    app.innerHTML = h + '</div>'; app.onclick = function (e) { var b = e.target.closest('[data-p]'); if (b && view === 'puz') solve(+b.dataset.p); };
  }
  function solve(ix) {
    var p = PUZZLES[ix], line = p[2].split(' '), k = 0, busy = false, live = true, help = false, bd, me, fen = p[1], last = 0;
    view = 'solve'; nav.hidden = true; C.load(fen); me = C.turn;
    app.innerHTML = '<div class="game"><div class="top"><button class="ib" id="bk" aria-label="Orqaga">' + ART.icon('back') + '</button><h2>' + p[0] + ' yurishda mot</h2></div><div class="mid"><div class="note" id="nt"></div><div id="bd"></div></div><div class="bar"><button id="hi">' + ART.icon('hint') + 'Yordam</button><button id="rs">' + ART.icon('again') + 'Boshidan</button><button id="nx">' + ART.icon('next') + 'Keyingi</button></div></div>';
    function note(t, c) { $('#nt').className = 'note ' + (c || ''); $('#nt').textContent = t; }
    function ask0() { note((me > 0 ? 'Oqlar' : 'Qoralar') + ' yuradi va ' + p[0] + ' yurishda mot qiladi.'); }
    bd = new Board($('#bd'), {
      legal: function () { if (busy) return []; C.load(fen); return C.legal(); },
      onMove: function (m) {
        C.load(fen); var u = C.uci(m), end = k === line.length - 1; C.make(m); var good = end ? C.status() === 'mate' : u === line[k];
        bd.show(C.fen(), m, me < 0); busy = true;
        if (!good) { snd('bad'); note('Bu yurish motga olib bormaydi. Yana urinib ko‘ring.', 'bad'); return setTimeout(function () { if (!live) return; busy = false; bd.show(fen, last, me < 0); }, 850); }
        fen = C.fen(); C.load(fen);
        if (end) { snd('ok'); note(help ? 'Mot! Endi yordamsiz ham yechib ko‘ring.' : 'Mot! Masala yechildi.', 'ok'); if (!help) { S.solved[ix] = 1; save(); } return; }
        snd('move'); note('To‘g‘ri. Davom eting.', 'ok'); k++;
        setTimeout(function () { if (!live) return; C.load(fen); last = C.parse(line[k]); C.make(last); fen = C.fen(); k++; busy = false; bd.show(fen, last, me < 0); snd('move'); }, 600);
      }
    });
    $('#bk').onclick = back; $('#hi').onclick = function () { if (!busy) { help = true; bd.arrow(line[k]); } };
    $('#rs').onclick = function () { live = false; solve(ix); }; $('#nx').disabled = ix >= PUZZLES.length - 1; $('#nx').onclick = function () { live = false; solve(ix + 1); };
    leave = function () { live = false; }; bd.show(fen, 0, me < 0); ask0();
  }

  /* ---------- Natijalar ---------- */
  function stats() {
    var W = 0, T = 0; Object.keys(S.stats).forEach(function (k) { var s = S.stats[k]; W += s.W; T += s.W + s.D + s.L; });
    app.innerHTML = '<div class="page"><h1>Natijalar</h1>' + (T ? '<div><div class="big">' + W + ' / ' + T + '</div><p>kompyuterga qarshi g‘alaba</p></div><table><tr><th>Raqib</th><th>G‘alaba</th><th>Durang</th><th>Mag‘lubiyat</th></tr>' + LV.map(function (l, i) { var s = S.stats[i]; return s ? '<tr><td>' + l[0] + '</td><td>' + s.W + '</td><td>' + s.D + '</td><td>' + s.L + '</td></tr>' : ''; }).join('') + '</table>' : '') +
      '<div class="f"><h2>Oxirgi o‘yinlar</h2>' + (S.games.length ? '<div class="gl">' + S.games.map(function (g, i) { var d = new Date(g.date); return '<button data-g="' + i + '" class="' + g.w + '"><em></em><div>' + title(g) + '<br><span>' + ({ W: 'G‘alaba', L: 'Mag‘lubiyat', D: 'Durang', N: g.res.win > 0 ? 'Oqlar yutdi' : g.res.win < 0 ? 'Qoralar yutdi' : 'Durang' })[g.w] + ', ' + ('0' + d.getDate()).slice(-2) + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '</span></div>' + ART.icon('next') + '</button>'; }).join('') + '</div>' : '<p>Birinchi o‘yiningizni tugatsangiz, u shu yerda chiqadi va uni tahlil qila olasiz.</p>') + '</div></div>';
    app.onclick = function (e) { var b = e.target.closest('[data-g]'); if (b && view === 'stats') { from = 'stats'; review(S.games[+b.dataset.g]); } };
  }
  /* ---------- Sozlamalar ---------- */
  function setts() {
    var s = S.set, sw = function (k, t) { return '<button class="row" role="switch" aria-checked="' + s[k] + '" data-s="' + k + '">' + t + '<span class="sw"></span></button>'; };
    app.innerHTML = '<div class="page"><h1>Sozlamalar</h1><div class="f"><h2>Taxta</h2><div class="th">' + [['firuza', 'Firuza'], ['anor', 'Anor'], ['lojuvard', 'Lojuvard']].map(function (b) { return '<button data-t="' + b[0] + '" class="' + (s.board === b[0] ? 'on' : '') + '"><div class="bd s" data-b="' + b[0] + '"></div>' + b[1] + '</button>'; }).join('') + '</div></div>' + (liveOk() ? '<div class="f"><h2>Jang sahnalari</h2>' + seg('fx', [[2, 'To‘liq'], [1, 'Qisqa'], [0, 'O‘chiq']], s.fx) + '<button class="btn" id="gal">' + ART.icon('play') + 'Sahnalarni ko‘rish</button></div>' : '') + '<div>' + sw('talk', 'Donalar gapirsin va ogohlantirsin') + sw('sound', 'Ovoz') + sw('vib', 'Tebranish') + sw('dots', 'Mumkin bo‘lgan yurishlar') + sw('coord', 'Koordinatalar') + '</div><button class="btn d" id="clr">Natijalarni o‘chirish</button><p>ChessNeo 3.0. Internetsiz ishlaydi, ma’lumotlaringiz faqat shu telefonda saqlanadi.</p></div>';
    app.onclick = function (e) { if (view !== 'set') return; var a = e.target.closest('[data-s]'), t = e.target.closest('[data-t]'), f = e.target.closest('[data-k=fx] [data-o]'); if (f) { s.fx = +f.dataset.o; save(); var y = app.scrollTop; setts(); app.scrollTop = y; } if (a) { var k = a.dataset.s; s[k] = !s[k]; a.setAttribute('aria-checked', s[k]); save(); if (s[k] && (k === 'sound' || k === 'vib')) snd('move'); } if (t) { s.board = t.dataset.t; theme(); save(); setts(); } };
    if ($('#gal')) $('#gal').onclick = gallery;
    $('#clr').onclick = function () { sheet('<h2>Natijalar o‘chirilsinmi?</h2><p>O‘yinlar tarixi, statistika va yechilgan masalalar o‘chadi. Buni qaytarib bo‘lmaydi.</p><button class="btn d" data-a="y">O‘chirish</button><button class="btn" data-a="x">Bekor qilish</button>', { y: function () { S.stats = {}; S.games = []; S.solved = {}; save(); } }); };
  }
  /* ---------- Jang sahnalari galereyasi ---------- */
  var SC = [[1, 'Piyoda', 'Yulduzga aylanish'], [2, 'Ot', 'Shamolga aylanish'], [3, 'Fil', 'Zilzila va billur'], [4, 'Rux', 'Bir zarbda qulash'], [5, 'Farzin', 'Girih sehri'], [6, 'Shoh', 'Tojning qulashi']];
  function gallery() {
    view = 'gal'; nav.hidden = true; var cur = 0, n = 0, bd, gm;
    app.innerHTML = '<div class="game"><div class="top"><button class="ib" id="bk" aria-label="Orqaga">' + ART.icon('back') + '</button><h2>Jang sahnalari</h2></div><div class="mid lv3"><div id="bd"></div></div><div class="gs">' + SC.map(function (x) { return '<button data-d="' + x[0] + '">' + por(x[0], -1) + '<span><b>' + x[1] + '</b><i>' + x[2] + '</i></span></button>'; }).join('') + '</div></div>';
    bd = new Living($('#bd'), { sound: function () { return S.set.sound; }, talk: function () { return false; }, dots: function () { return false; }, fx: function () { return 2; }, face: face, lost: function () { go('set'); } }); window.CNL = bd;
    function run(t) {
      cur = t; app.querySelectorAll('[data-d]').forEach(function (b) { b.className = +b.dataset.d === t ? 'on' : ''; });
      gm = t === 6 ? { start: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', moves: ['d1d8'] } : { start: '6k1/pp3p2/8/4' + ' pnbrq'[t] + '3/8/5N2/PP3P2/6K1 w - - 0 1', moves: ['f3e5'] };
      bd.sync(gm, 0, false); var k = ++n; setTimeout(function () { if (view === 'gal' && k === n) bd.sync(gm, 1, false); }, 500);
    }
    $('#bk').onclick = back; $('.gs').onclick = function (e) { var b = e.target.closest('[data-d]'); if (b) run(+b.dataset.d); }; run(1);
  }
  function theme() { document.documentElement.dataset.b = S.set.board; }

  /* ---------- Orqaga ---------- */
  var from = 'home';
  function back() {
    if (!sheetEl.hidden) { closeSheet(true); return true; }
    if (view === 'home') return false;
    var to = view === 'solve' ? 'puz' : view === 'rev' ? from : view === 'gal' ? 'set' : 'home'; G = null; from = 'home'; go(to); return true;
  }
  window.onBack = back; window.CN = { S: S, get G() { return G; }, core: C };
  document.addEventListener('visibilitychange', function () { if (document.hidden) save(); });
  theme(); go('home');
})();
