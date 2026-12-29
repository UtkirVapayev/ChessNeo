/* ChessNeo dvigateli: qoidalar + qidiruv. O‘yin oynasida ham, Worker ichida ham ishlaydi. */
function ChessCore() {
  'use strict';
  var P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6;
  var F_CAP = 1, F_EP = 2, F_CASTLE = 4, F_DOUBLE = 8;
  var START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  var LET = ' PNBRQK';
  var KN = [33, 31, 18, 14, -33, -31, -18, -14], DI = [17, 15, -17, -15], ST = [16, 1, -16, -1], ALL = DI.concat(ST);
  var b = new Int8Array(128), side = 1, castle = 0, ep = -1, half = 0, full = 1;
  var kings = [0, 0]; // [oq, qora]
  var hist = [], hi = 0, lo = 0;

  /* Zobrist kalitlari (ikki 32 bitli yarim) */
  var seed = 20240917;
  function rnd() { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed | 0; }
  var ZH = [], ZL = [], i;
  for (i = 0; i < 13 * 128; i++) { ZH.push(rnd()); ZL.push(rnd()); }
  var ZCH = [], ZCL = [], ZEH = [], ZEL = [];
  for (i = 0; i < 16; i++) { ZCH.push(rnd()); ZCL.push(rnd()); }
  for (i = 0; i < 128; i++) { ZEH.push(rnd()); ZEL.push(rnd()); }
  var ZSH = rnd(), ZSL = rnd();
  function zp(p, s) { var k = (p + 6) * 128 + s; hi ^= ZH[k]; lo ^= ZL[k]; }

  /* Rokirovka huquqi: 1=K 2=Q 4=k 8=q */
  var CM = new Uint8Array(128).fill(15);
  CM[4] = 12; CM[7] = 14; CM[0] = 13; CM[116] = 3; CM[119] = 11; CM[112] = 7;

  function sq(s) { return (s.charCodeAt(1) - 49) * 16 + s.charCodeAt(0) - 97; }
  function name(s) { return String.fromCharCode(97 + (s & 7)) + ((s >> 4) + 1); }

  function load(fen) {
    var f = (fen || START).split(' '), r = 7, c = 0, j;
    b.fill(0);
    for (j = 0; j < f[0].length; j++) {
      var ch = f[0][j];
      if (ch === '/') { r--; c = 0; }
      else if (ch >= '1' && ch <= '8') c += +ch;
      else {
        var t = LET.indexOf(ch.toUpperCase()), w = ch === ch.toUpperCase();
        b[r * 16 + c] = w ? t : -t;
        if (t === K) kings[w ? 0 : 1] = r * 16 + c;
        c++;
      }
    }
    side = f[1] === 'b' ? -1 : 1; castle = 0;
    if (f[2].indexOf('K') >= 0) castle |= 1; if (f[2].indexOf('Q') >= 0) castle |= 2;
    if (f[2].indexOf('k') >= 0) castle |= 4; if (f[2].indexOf('q') >= 0) castle |= 8;
    ep = f[3] && f[3] !== '-' ? sq(f[3]) : -1; half = +(f[4] || 0); full = +(f[5] || 1);
    hist = []; hi = lo = 0;
    for (j = 0; j < 128; j++) if (!(j & 136) && b[j]) zp(b[j], j);
    hi ^= ZCH[castle]; lo ^= ZCL[castle];
    if (ep >= 0) { hi ^= ZEH[ep]; lo ^= ZEL[ep]; }
    if (side < 0) { hi ^= ZSH; lo ^= ZSL; }
  }
  function fen() {
    var s = '', r, c, e;
    for (r = 7; r >= 0; r--) {
      e = 0;
      for (c = 0; c < 8; c++) {
        var p = b[r * 16 + c];
        if (!p) e++;
        else { if (e) s += e; e = 0; s += p > 0 ? LET[p] : LET[-p].toLowerCase(); }
      }
      if (e) s += e; if (r) s += '/';
    }
    var cs = (castle & 1 ? 'K' : '') + (castle & 2 ? 'Q' : '') + (castle & 4 ? 'k' : '') + (castle & 8 ? 'q' : '');
    return s + (side > 0 ? ' w ' : ' b ') + (cs || '-') + ' ' + (ep >= 0 ? name(ep) : '-') + ' ' + half + ' ' + full;
  }

  function attacked(s, by) {
    var j, t, p;
    t = s - by * 15; if (!(t & 136) && b[t] === by * P) return true;
    t = s - by * 17; if (!(t & 136) && b[t] === by * P) return true;
    for (j = 0; j < 8; j++) { t = s + KN[j]; if (!(t & 136) && b[t] === by * N) return true; }
    for (j = 0; j < 8; j++) {
      var d = ALL[j]; t = s + d;
      if (!(t & 136) && b[t] === by * K) return true;
      while (!(t & 136)) {
        p = b[t];
        if (p) { p *= by; if (p === Q || p === (j < 4 ? B : R)) return true; break; }
        t += d;
      }
    }
    return false;
  }
  function inCheck() { return attacked(kings[side > 0 ? 0 : 1], -side); }

  function mk(f, t, pr, fl) { return f | t << 7 | pr << 14 | fl << 17; }
  function pawnTo(out, f, t, fl) {
    var r = t >> 4;
    if (r === 0 || r === 7) { out.push(mk(f, t, Q, fl), mk(f, t, N, fl), mk(f, t, R, fl), mk(f, t, B, fl)); }
    else out.push(mk(f, t, 0, fl));
  }
  function gen(capsOnly) {
    var out = [], s, j, t, d;
    for (s = 0; s < 120; s++) {
      if (s & 136) { s += 7; continue; }
      var p = b[s] * side; if (p <= 0) continue;
      if (p === P) {
        d = 16 * side; t = s + d;
        if (!b[t]) {
          var last = (t >> 4) === 0 || (t >> 4) === 7;
          if (!capsOnly || last) pawnTo(out, s, t, 0);
          if (!capsOnly && (s >> 4) === (side > 0 ? 1 : 6) && !b[t + d]) out.push(mk(s, t + d, 0, F_DOUBLE));
        }
        for (j = -1; j <= 1; j += 2) {
          t = s + d + j; if (t & 136) continue;
          if (b[t] * side < 0) pawnTo(out, s, t, F_CAP);
          else if (t === ep) out.push(mk(s, t, 0, F_CAP | F_EP));
        }
      } else {
        var ds = p === N ? KN : p === B ? DI : p === R ? ST : ALL, slide = p !== N && p !== K;
        for (j = 0; j < ds.length; j++) {
          t = s + ds[j];
          while (!(t & 136)) {
            if (b[t]) { if (b[t] * side < 0) out.push(mk(s, t, 0, F_CAP)); break; }
            if (!capsOnly) out.push(mk(s, t, 0, 0));
            if (!slide) break;
            t += ds[j];
          }
        }
        if (p === K && !capsOnly) {
          var h = side > 0 ? 4 : 116, ks = side > 0 ? 1 : 4, qs = ks * 2;
          if (s === h && (castle & (ks | qs)) && !attacked(h, -side)) {
            if ((castle & ks) && !b[h + 1] && !b[h + 2] && !attacked(h + 1, -side)) out.push(mk(h, h + 2, 0, F_CASTLE));
            if ((castle & qs) && !b[h - 1] && !b[h - 2] && !b[h - 3] && !attacked(h - 1, -side)) out.push(mk(h, h - 2, 0, F_CASTLE));
          }
        }
      }
    }
    return out;
  }

  /* Yurish qiladi; shoh zarba ostida qolsa, qaytarib false beradi */
  function make(m) {
    if (m === -1) { hist.push({ m: m, castle: castle, ep: ep, half: half, hi: hi, lo: lo }); if (ep >= 0) { hi ^= ZEH[ep]; lo ^= ZEL[ep]; } ep = -1; side = -side; hi ^= ZSH; lo ^= ZSL; return true; }
    var f = m & 127, t = m >> 7 & 127, pr = m >> 14 & 7, fl = m >> 17, p = b[f], cap = b[t];
    if (fl & F_EP) cap = -side * P;
    hist.push({ m: m, cap: cap, castle: castle, ep: ep, half: half, hi: hi, lo: lo });
    if (ep >= 0) { hi ^= ZEH[ep]; lo ^= ZEL[ep]; }
    hi ^= ZCH[castle]; lo ^= ZCL[castle];
    if (cap) { var cs = fl & F_EP ? t - 16 * side : t; zp(cap, cs); b[cs] = 0; }
    zp(p, f); b[f] = 0; b[t] = pr ? pr * side : p; zp(b[t], t);
    if (p === K * side) kings[side > 0 ? 0 : 1] = t;
    if (fl & F_CASTLE) {
      var rf = t > f ? t + 1 : t - 2, rt = t > f ? t - 1 : t + 1;
      zp(b[rf], rf); b[rt] = b[rf]; b[rf] = 0; zp(b[rt], rt);
    }
    castle &= CM[f] & CM[t]; hi ^= ZCH[castle]; lo ^= ZCL[castle];
    ep = -1;
    if (fl & F_DOUBLE) {
      // faqat haqiqatan urish mumkin bo‘lsa belgilanadi (takrorlanishni to‘g‘ri sanash uchun)
      var l = t - 1, r = t + 1;
      if ((!(l & 136) && b[l] === -side) || (!(r & 136) && b[r] === -side)) { ep = f + 16 * side; hi ^= ZEH[ep]; lo ^= ZEL[ep]; }
    }
    half = cap || p === P * side ? 0 : half + 1;
    if (side < 0) full++;
    side = -side; hi ^= ZSH; lo ^= ZSL;
    if (attacked(kings[side > 0 ? 1 : 0], side)) { undo(); return false; }
    return true;
  }
  function undo() {
    var u = hist.pop(); if (u.m === -1) { side = -side; ep = u.ep; half = u.half; hi = u.hi; lo = u.lo; return; }
    var m = u.m, f = m & 127, t = m >> 7 & 127, fl = m >> 17;
    side = -side; if (side < 0) full--;
    b[f] = m >> 14 & 7 ? P * side : b[t]; b[t] = 0;
    if (u.cap) b[fl & F_EP ? t - 16 * side : t] = u.cap;
    if (b[f] === K * side) kings[side > 0 ? 0 : 1] = f;
    if (fl & F_CASTLE) { var rf = t > f ? t + 1 : t - 2, rt = t > f ? t - 1 : t + 1; b[rf] = b[rt]; b[rt] = 0; }
    castle = u.castle; ep = u.ep; half = u.half; hi = u.hi; lo = u.lo;
  }
  function legal() { return gen(false).filter(function (m) { if (!make(m)) return false; undo(); return true; }); }

  function reps() { var n = 1, j; for (j = hist.length - 1; j >= 0 && j >= hist.length - half; j--) if (hist[j].hi === hi && hist[j].lo === lo) n++; return n; }
  function insufficient() {
    var mn = 0, col = {}, knights = 0;
    for (var s = 0; s < 120; s++) {
      if (s & 136) continue; var p = Math.abs(b[s]);
      if (!p || p === K) continue;
      if (p === P || p === R || p === Q) return false;
      mn++; if (p === N) knights++; else col[((s >> 4) + s) & 1] = 1;
    }
    return mn <= 1 || (!knights && Object.keys(col).length === 1);
  }
  /* null | mate | stalemate | fifty | repetition | material */
  function status() {
    if (!legal().length) return inCheck() ? 'mate' : 'stalemate';
    if (insufficient()) return 'material';
    if (half >= 100) return 'fifty';
    if (reps() >= 3) return 'repetition';
    return null;
  }
  function san(m) {
    var f = m & 127, t = m >> 7 & 127, pr = m >> 14 & 7, fl = m >> 17, p = Math.abs(b[f]), s;
    if (fl & F_CASTLE) s = t > f ? 'O-O' : 'O-O-O';
    else if (p === P) s = (fl & F_CAP ? name(f)[0] + 'x' : '') + name(t) + (pr ? '=' + LET[pr] : '');
    else {
      var o = legal().filter(function (x) { return x !== m && (x >> 7 & 127) === t && Math.abs(b[x & 127]) === p; }), d = '';
      if (o.length) {
        if (!o.some(function (x) { return (x & 7) === (f & 7); })) d = name(f)[0];
        else if (!o.some(function (x) { return (x >> 4 & 7) === (f >> 4); })) d = name(f)[1];
        else d = name(f);
      }
      s = LET[p] + d + (fl & F_CAP ? 'x' : '') + name(t);
    }
    make(m); if (inCheck()) s += legal().length ? '+' : '#'; undo();
    return s;
  }
  function uci(m) { return name(m & 127) + name(m >> 7 & 127) + (m >> 14 & 7 ? LET[m >> 14 & 7].toLowerCase() : ''); }
  function parse(u) { if (u === '0000') return -1; return legal().filter(function (m) { return uci(m) === u; })[0] || 0; }

  /* ---------- Baholash ---------- */
  var VM = [0, 90, 325, 335, 490, 975, 0], VE = [0, 120, 300, 325, 530, 960, 0], PH = [0, 0, 1, 1, 2, 4, 0];
  var TM = [], TE = [];
  (function () {
    for (var p = 0; p < 7; p++) {
      TM[p] = new Int16Array(128); TE[p] = new Int16Array(128);
      for (var s = 0; s < 128; s++) {
        if (s & 136) continue;
        var r = s >> 4, f = s & 7, cf = 3.5 - Math.abs(f - 3.5), cr = 3.5 - Math.abs(r - 3.5), c = cf + cr, m = 0, e = 0;
        if (p === P) { m = (r - 1) * 4 + (cf >= 3 ? (r === 3 ? 26 : r === 2 ? 10 : r > 3 ? 18 : -14) : cf === 2 && r === 3 ? 8 : 0); e = (r - 1) * (r - 1) * 5; }
        if (p === N) { m = c * 10 - 38 - (r === 0 ? 12 : 0); e = c * 8 - 28; }
        if (p === B) { m = c * 5 - 16 - (r === 0 ? 14 : 0) + (r === 1 && (f === 1 || f === 6) ? 10 : 0); e = c * 4 - 12; }
        if (p === R) { m = cf * 3 - 4 + (r === 6 ? 18 : 0); e = r === 6 ? 14 : 0; }
        if (p === Q) { m = c * 2 - 6 - (r > 1 && r < 4 ? 4 : 0); e = c * 6 - 18; }
        if (p === K) { m = r === 0 ? (f === 6 || f === 1 ? 34 : f === 2 || f === 7 || f === 0 ? 22 : -6) : -22 * r; e = c * 13 - 45; }
        TM[p][s] = Math.round(VM[p] + m); TE[p][s] = Math.round(VE[p] + e);
      }
    }
  })();
  var pf = [new Int8Array(10), new Int8Array(10)], adv = [new Int8Array(10), new Int8Array(10)];
  function evaluate() {
    var mg = 0, eg = 0, ph = 0, bw = 0, bb = 0, s, p, a, c, k, f, j, t, n;
    pf[0].fill(0); pf[1].fill(0); adv[0].fill(7); adv[1].fill(0);
    for (s = 0; s < 120; s++) {
      if (s & 136) { s += 7; continue; }
      p = b[s]; if (p === 1) { f = (s & 7) + 1; pf[0][f]++; if (s >> 4 < adv[0][f]) adv[0][f] = s >> 4; }
      else if (p === -1) { f = (s & 7) + 1; pf[1][f]++; if (s >> 4 > adv[1][f]) adv[1][f] = s >> 4; }
    }
    for (s = 0; s < 120; s++) {
      if (s & 136) { s += 7; continue; }
      p = b[s]; if (!p) continue;
      c = p > 0 ? 1 : -1; a = p * c; k = c > 0 ? s : s ^ 112; f = (s & 7) + 1;
      mg += c * TM[a][k]; eg += c * TE[a][k]; ph += PH[a];
      if (a === P) {
        var o = c > 0 ? 1 : 0, r = s >> 4, me = 1 - o;
        if (pf[me][f] > 1) { mg -= c * 7; eg -= c * 12; }
        if (!pf[me][f - 1] && !pf[me][f + 1]) { mg -= c * 9; eg -= c * 10; }
        var blocked = false;
        for (j = f - 1; j <= f + 1; j++) if (pf[o][j] && (c > 0 ? adv[1][j] > r : adv[0][j] < r)) blocked = true;
        if (!blocked) { var q = k >> 4; mg += c * q * q * 2; eg += c * q * q * 5; }
      } else if (a === B || a === N || a === R || a === Q) {
        if (a === B) c > 0 ? bw++ : bb++;
        if (a === R && !pf[c > 0 ? 0 : 1][f]) mg += c * (pf[c > 0 ? 1 : 0][f] ? 12 : 24);
        n = 0;
        if (a === N) { for (j = 0; j < 8; j++) { t = s + KN[j]; if (!(t & 136) && b[t] * c <= 0) n++; } mg += c * n * 3; eg += c * n * 3; }
        else {
          var ds = a === B ? DI : a === R ? ST : ALL;
          for (j = 0; j < ds.length; j++) for (t = s + ds[j]; !(t & 136); t += ds[j]) { n++; if (b[t]) break; }
          t = a === Q ? 1 : 3; mg += c * n * t; eg += c * n * (t + 1);
        }
      } else if (a === K && k >> 4 === 0) {
        for (j = f - 1; j <= f + 1; j++) if (j > 0 && j < 9 && !pf[c > 0 ? 0 : 1][j]) mg -= c * 14;
      }
    }
    if (bw > 1) { mg += 28; eg += 45; } if (bb > 1) { mg -= 28; eg -= 45; }
    if (ph > 24) ph = 24;
    return side * Math.round((mg * ph + eg * (24 - ph)) / 24) + 8;
  }

  /* ---------- Qidiruv ---------- */
  var MATE = 30000, TS = 1 << 18;
  var tHi = new Int32Array(TS), tLo = new Int32Array(TS), tMv = new Int32Array(TS), tSc = new Int16Array(TS), tDp = new Int8Array(TS), tFl = new Uint8Array(TS);
  var killer = new Int32Array(256), hs = new Int32Array(13 * 128), nodes, stopAt, stopped;
  function tick() { if ((++nodes & 1023) === 0 && Date.now() > stopAt) stopped = true; return stopped; }
  function order(ms, tm, ply) {
    var sc = ms.map(function (m) {
      if (m === tm) return 1e9;
      var fl = m >> 17, t = m >> 7 & 127, pr = m >> 14 & 7;
      if (fl & F_CAP || pr) return 1e7 + (fl & F_EP ? 1 : Math.abs(b[t])) * 100 - Math.abs(b[m & 127]) + pr * 90;
      if (m === killer[ply * 2] || m === killer[ply * 2 + 1]) return 9e6;
      return hs[(b[m & 127] + 6) * 128 + t];
    });
    return ms.map(function (m, j) { return j; }).sort(function (x, y) { return sc[y] - sc[x]; }).map(function (j) { return ms[j]; });
  }
  function qs(al, be, ply) {
    if (tick()) return 0;
    var chk = inCheck(), best = -MATE + ply, n = 0, j;
    if (!chk || ply > 90) { best = evaluate(); if (best >= be || ply > 90) return best; if (best > al) al = best; }
    var ms = order(gen(!chk), 0, ply), st = best;
    for (j = 0; j < ms.length; j++) {
      if (!chk && !(ms[j] >> 14 & 7) && st + VM[Math.abs(b[ms[j] >> 7 & 127]) || 1] + 160 < al) continue;
      if (!make(ms[j])) continue; n++;
      var v = -qs(-be, -al, ply + 1); undo();
      if (stopped) return 0;
      if (v > best) { best = v; if (v > al) al = v; if (v >= be) break; }
    }
    return best;
  }
  function ab(d, al, be, ply, nul) {
    if (tick()) return 0;
    if (ply && (half >= 100 || reps() > 1 || insufficient())) return 0;
    var chk = inCheck(); if (chk) d++;
    if (d <= 0) return qs(al, be, ply);
    if (ply > 90) return evaluate();
    var k = lo & (TS - 1), tm = 0, a0 = al, pv = be - al > 1, v, j;
    if (tHi[k] === hi && tLo[k] === lo) {
      tm = tMv[k];
      if (ply && !pv && tDp[k] >= d) {
        v = tSc[k]; if (v > MATE - 500) v -= ply; else if (v < -MATE + 500) v += ply;
        if (tFl[k] === 0 || (tFl[k] === 1 && v >= be) || (tFl[k] === 2 && v <= al)) return v;
      }
    }
    if (nul && !chk && !pv && d >= 3 && big() && evaluate() >= be) {
      var se = ep, sh = hi, sl = lo, shf = half;
      if (ep >= 0) { hi ^= ZEH[ep]; lo ^= ZEL[ep]; } ep = -1; side = -side; hi ^= ZSH; lo ^= ZSL; half = 0;
      v = -ab(d - 3, -be, -be + 1, ply + 1, false);
      side = -side; ep = se; hi = sh; lo = sl; half = shf;
      if (stopped) return 0; if (v >= be) return be;
    }
    var ms = order(gen(false), tm, ply), best = -MATE * 2, bm = 0, n = 0;
    for (j = 0; j < ms.length; j++) {
      var m = ms[j], quiet = !((m >> 17) & F_CAP) && !(m >> 14 & 7);
      if (!make(m)) continue; n++;
      if (n === 1) v = -ab(d - 1, -be, -al, ply + 1, true);
      else {
        var red = quiet && n > 4 && d >= 3 && !chk && !inCheck() ? (n > 14 ? 2 : 1) : 0;
        v = -ab(d - 1 - red, -al - 1, -al, ply + 1, true);
        if (v > al && red) v = -ab(d - 1, -al - 1, -al, ply + 1, true);
        if (v > al && v < be) v = -ab(d - 1, -be, -al, ply + 1, true);
      }
      undo(); if (stopped) return 0;
      if (v > best) {
        best = v; bm = m; if (v > al) al = v;
        if (v >= be) { if (quiet) { if (killer[ply * 2] !== m) { killer[ply * 2 + 1] = killer[ply * 2]; killer[ply * 2] = m; } hs[(b[m & 127] + 6) * 128 + (m >> 7 & 127)] += d * d; } break; }
      }
    }
    if (!n) return chk ? -MATE + ply : 0;
    tHi[k] = hi; tLo[k] = lo; tMv[k] = bm; tDp[k] = d; tFl[k] = best >= be ? 1 : best > a0 ? 0 : 2;
    tSc[k] = best > MATE - 500 ? best + ply : best < -MATE + 500 ? best - ply : best;
    return best;
  }
  function big() { for (var s = 0; s < 120; s++) if (!(s & 136)) { var p = b[s] * side; if (p > 1 && p < 6) return true; } return false; }

  /* Eng yaxshi yurish: {move, score, depth}. score — yuradigan tomon nuqtai nazaridan */
  function search(maxDepth, ms) {
    nodes = 0; stopped = false; stopAt = Date.now() + ms; killer.fill(0); hs.fill(0);
    var l = legal(), res = { move: l[0] || 0, score: 0, depth: 0 };
    if (!l.length) { res.score = inCheck() ? -MATE : 0; return res; }
    for (var d = 1; d <= maxDepth; d++) {
      var v = ab(d, -MATE * 2, MATE * 2, 0, false);
      if (stopped) break;
      var k = lo & (TS - 1);
      if (tHi[k] === hi && tLo[k] === lo && l.indexOf(tMv[k]) >= 0) res.move = tMv[k];
      res.score = v; res.depth = d;
      if (Math.abs(v) > MATE - 500 && d >= MATE - Math.abs(v)) break;
    }
    res.nodes = nodes; return res;
  }
  /* Daraja: [chuqurlik, xatolik (santipiyoda), vaqt (ms)] */
  var LV = [[1, 260, 300], [1, 110, 400], [2, 70, 700], [3, 30, 1200], [6, 0, 900], [40, 0, 2500]];
  function play(level) {
    var L = LV[level];
    if (!L[1]) return search(L[0], L[2]);
    nodes = 0; stopped = false; stopAt = Date.now() + L[2] * 3; killer.fill(0); hs.fill(0);
    var best = { move: 0, score: -1e9 }, l = legal();
    l.forEach(function (m) {
      if (stopped && best.move) return;
      make(m); var v = -ab(L[0] - 1, -MATE * 2, MATE * 2, 1, false); undo();
      if (stopped) return;
      v += (Math.random() + Math.random() - 1) * L[1] * 1.6;
      if (v > best.score) best = { move: m, score: v };
    });
    if (!best.move) best.move = l[0];
    return best;
  }
  function perft(d) { if (!d) return 1; var n = 0; gen(false).forEach(function (m) { if (make(m)) { n += perft(d - 1); undo(); } }); return n; }

  load(START);
  return {
    START: START, MATE: MATE, load: load, fen: fen, make: make, undo: undo, legal: legal, status: status, inCheck: inCheck, san: san, uci: uci,
    parse: parse, search: search, play: play, perft: perft, evaluate: evaluate, name: name, sq: sq, gen: gen,
    get board() { return b; }, get turn() { return side; }, get key() { return hi + ':' + lo; }, kingSq: function (c) { return kings[c > 0 ? 0 : 1]; }
  };
}
if (typeof module !== 'undefined') module.exports = ChessCore;
