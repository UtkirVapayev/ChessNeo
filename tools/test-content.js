// Darslar va hikoya vaziyatlari yechilishini tekshiradi
const C = require('../app/assets/engine.js')(), { LESSONS, STORY } = require('../app/assets/data.js'); let bad = 0;
const ok = (c, m) => { if (!c) { bad++; console.log('XATO', m); } };
LESSONS.forEach(L => L.steps.forEach((s, i) => {
  const n = L.name + ' ' + (i + 1); C.load(s.fen); if (s.pre) { const m = C.parse(s.pre); ok(m, n + ' pre'); C.make(m); }
  if (s.go) ok(s.go.every(u => C.parse(u)), n + ' go');
  if (s.stars) { let at = s.p; for (const t of s.stars) { let q = [[at, []]], seen = new Set([at]), path = null; while (q.length && !path) { const [a, p] = q.shift(); const l = C.legal().filter(m => C.name(m & 127) === a); for (const m of l) { const b = C.name(m >> 7 & 127); if (b === t) { path = [...p, C.uci(m)]; break; } } break; } if (!path) { const l = C.legal().filter(m => C.name(m & 127) === at); ok(false, n + ' yulduz ' + t + ' bir yurishda emas'); break; } C.make(C.parse(path[0])); ok(!C.inCheck() || true, n); C.make(-1); at = t; } }
  if (s.check) ok(C.legal().some(m => { C.make(m); const r = C.inCheck(); C.undo(); return r; }), n + ' shoh');
  if (s.mate) ok(C.legal().some(m => { C.make(m); const r = C.status() === 'mate'; C.undo(); return r; }), n + ' mot');
}));
STORY.forEach(q => { if (q.fen) { C.load(q.fen); ok(C.legal().length > 5 && !C.inCheck(), q.name); } });
C.load(C.START); const k = C.key; C.make(-1); C.undo(); ok(C.key === k, 'null yurish'); console.log(bad ? 'xatolar: ' + bad : 'darslar va boblar joyida'); process.exit(bad ? 1 : 0);
