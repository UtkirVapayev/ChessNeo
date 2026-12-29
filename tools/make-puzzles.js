// O‘zimizning dvigatel o‘yinlaridan yechimi YAGONA bo‘lgan mot masalalarini yig‘adi.
const C = require('../app/assets/engine.js')(), fs = require('fs');
const want = { 1: 24, 2: 36, 3: 12 }, got = { 1: [], 2: [], 3: [] }, seen = new Set(), end = Date.now() + (+process.argv[2] || 240) * 1000;
let dl;
function mates(n) { // n yurishda mot qiladigan barcha birinchi yurishlar
  const out = [];
  for (const m of C.legal()) { C.make(m); const w = lost(n - 1); C.undo(); if (w) out.push(m); if (out.length > 1) break; if (Date.now() > dl) throw 0; }
  return out;
}
function lost(n) { // yurishi kerak bo‘lgan tomon n yurish ichida mot bo‘ladimi
  const l = C.legal(); if (!l.length) return C.inCheck(); if (!n) return false;
  if (Date.now() > dl) throw 0;
  for (const m of l) { C.make(m); const w = canMate(n); C.undo(); if (!w) return false; } return true;
}
function canMate(n) { const l = C.legal(); for (let k = 1; k <= n; k++) for (const m of l) { C.make(m); const w = lost(k - 1); C.undo(); if (w) return true; } return false; }
function solve(n) { // yagona yo‘l yoki null
  if (n > 1 && canMate(n - 1)) return null;
  const a = mates(n); if (a.length !== 1) return null;
  const u = C.uci(a[0]); if (n === 1) return [u];
  C.make(a[0]); let res = null;
  for (const r of C.legal()) { C.make(r); let s = null; if (!canMate(n - 2 || 0) || n === 2) s = solve(n - 1); const ru = C.uci(r); C.undo(); if (s) { res = [u, ru, ...s]; break; } }
  C.undo(); return res;
}
const V = [0, 1, 3, 3, 5, 9, 0];
while (Date.now() < end && [1, 2, 3].some(k => got[k].length < want[k])) {
  C.load(C.START); let per = 0;
  for (let i = 0; i < 160 && !C.status(); i++) {
    if (i > 14 && per < 1) {
      const f = C.fen(), key = f.split(' ')[0]; let bal = 0, cnt = 0; for (const p of C.board) if (p) { bal += Math.sign(p) * V[Math.abs(p)]; cnt++; }
      bal *= C.turn; const r = C.search(5, 60);
      if (r.score > C.MATE - 500 && bal < 9 && cnt > 7) for (const n of [1, 2, 3]) {
        if (got[n].length >= want[n]) continue;
        dl = Date.now() + 6000; let s = null; try { s = solve(n); } catch (e) { if (e !== 0) throw e; C.load(f); break; }
        if (s && !seen.has(key)) { seen.add(key); C.load(f); const cap = !!((C.parse(s[0]) >> 17) & 1); if (n > 1 || !cap || Math.random() < .3) { got[n].push([f, s.join(' '), bal]); per++; console.log(n, got[1].length, got[2].length, got[3].length); } break; }
      }
      C.load(f);
    }
    C.make(C.play(i < 8 ? 0 : Math.random() < .25 ? 1 : 2).move);
  }
}
const all = [1, 2, 3].flatMap(n => got[n].sort((a, b) => b[2] - a[2]).map(p => [n, p[0], p[1]]));
for (const [n, f, s] of all) { C.load(f); for (const u of s.split(' ')) { const m = C.parse(u); if (!m) throw Error('yaroqsiz ' + f); C.make(m); } if (C.status() !== 'mate') throw Error('mot emas ' + f); }
fs.writeFileSync(__dirname + '/../app/assets/puzzles.js', '/* tools/make-puzzles.js yaratgan: [necha yurishda mot, FEN, yechim] */\nvar PUZZLES = ' + JSON.stringify(all).replace(/\],\[/g, '],\n[') + ';\n');
console.log('jami', all.length);
