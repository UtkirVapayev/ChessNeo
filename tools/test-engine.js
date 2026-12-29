// Qoidalar to‘g‘riligi: ma’lum perft qiymatlari bilan solishtirish
const C = require('../app/assets/engine.js')();
const T = [
  [C.START, 4, 197281],
  ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', 3, 97862],
  ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', 5, 674624],
  ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', 4, 422333],
  ['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', 3, 62379],
];
let ok = true;
for (const [f, d, n] of T) { C.load(f); const k = C.key, g = C.perft(d); const p = g === n && C.key === k && C.fen().split(' ')[0] === f.split(' ')[0]; ok = ok && p; console.log(p ? 'OK ' : 'XATO', d, g, n); }
C.load('6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1'); let r = C.search(6, 2000); const s = C.san(r.move); ok = ok && s === 'Rd8#'; console.log(s);
C.load(C.START); for (const u of 'g1f3 g8f6 f3g1 f6g8 g1f3 g8f6 f3g1 f6g8'.split(' ')) C.make(C.parse(u)); ok = ok && C.status() === 'repetition'; console.log(C.status());
C.load('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1'); ok = ok && C.status() === 'stalemate'; console.log(C.status());
C.load(C.START); r = C.search(40, 2500); console.log('boshlanish:', C.san(r.move), r.score, 'chuqurlik', r.depth, 'tugun', r.nodes);
process.exit(ok ? 0 : 1);
