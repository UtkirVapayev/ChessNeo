// Tarjimai hol: o‘yin yurishlaridan har bir donaning hayoti, kayfiyati va gaplari chiqadi
const V = [0, 1, 3, 3, 5, 9, 100];
export const ROLE = ['', 'piyoda', 'ot', 'fil', 'rux', 'farzin', 'shoh'];
const NM = { w: ['Qo‘rg‘on', 'To‘lpor', 'Momiq', 'Donish', 'Shohruh', 'Toshqadam', 'Bo‘ron', 'Minora', 'Anvar', 'Botir', 'Sardor', 'Jasur', 'Temur', 'Nodir', 'Dilshod', 'Umid'], b: ['Qal’a', 'Yashin', 'Bulut', 'Zukko', 'Iskandar', 'Tog‘jon', 'Qoraqosh', 'Burj', 'Rustam', 'Elyor', 'Farhod', 'Murod', 'Behzod', 'Zafar', 'Olim', 'Laziz'] };

const PN = { w: [[], [], ['To‘lpor', 'Bo‘ron'], ['Momiq', 'Toshqadam'], ['Qo‘rg‘on', 'Minora'], ['Donish'], ['Shohruh']], b: [[], [], ['Yashin', 'Qoraqosh', 'Chaqmoq', 'Dovul'], ['Bulut', 'Tog‘jon', 'Qorbo‘ron', 'Tumanbek', 'Haybat', 'Salobat'], ['Qal’a', 'Burj', 'Sadd', 'Devor'], ['Zukko'], ['Iskandar']] };
export function life(C, g, n) {
  C.load(g.start); const L = [], at = {}, b = C.board, cn = {};
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { const s = r * 16 + f, p = b[s]; if (!p) continue; const w = p > 0, i = (w ? (r === 0 ? 0 : 8) : r === 7 ? 0 : 8) + f; at[s] = { id: L.length, col: w ? 1 : -1, type: Math.abs(p), born: Math.abs(p), name: g.start === C.START || Math.abs(p) === 1 ? NM[w ? 'w' : 'b'][g.start === C.START ? i : 8 + f] : PN[w ? 'w' : 'b'][Math.abs(p)][(cn[p] = (cn[p] || 0) + 1) - 1] || (w ? 'Oq ' : 'Qora ') + ROLE[Math.abs(p)], sq: s, moves: 0, caps: 0, last: 0, dead: 0, by: null }; L.push(at[s]); }
  let ev = null;
  for (let i = 0; i < n; i++) {
    const m = C.parse(g.moves[i]); if (m === -1) { C.make(m); ev = null; continue; } const f = m & 127, t = m >> 7 & 127, fl = m >> 17, a = at[f], vs = fl & 2 ? t - 16 * a.col : t, v = at[vs]; ev = { a, v: null, m, castle: 0, promo: m >> 14 & 7 };
    if (v) { v.dead = i + 1; v.by = a; a.caps++; delete at[vs]; ev.v = v; }
    delete at[f]; at[t] = a; a.sq = t; a.moves++; a.last = i + 1; if (ev.promo) a.type = ev.promo;
    if (fl & 4) { const rf = t > f ? t + 1 : t - 2, rt = t > f ? t - 1 : t + 1, r = at[rf]; delete at[rf]; at[rt] = r; r.sq = rt; r.last = i + 1; ev.castle = r; }
    C.make(m);
  }
  moods(L, at, C.turn, n); return { L, at, ev, turn: C.turn, status: C.status(), check: C.inCheck(), n };
}
function hits(at, s, by) { // s katagiga hujum qila oladigan donalar
  const o = [], K = [33, 31, 18, 14, -33, -31, -18, -14], D = [17, 15, -17, -15, 16, 1, -16, -1]; let j, t;
  for (const x of [15, 17]) { t = s - by * x; const p = !(t & 136) && at[t]; if (p && p.col === by && p.type === 1) o.push(p); }
  for (j of K) { t = s + j; const p = !(t & 136) && at[t]; if (p && p.col === by && p.type === 2) o.push(p); }
  D.forEach((d, i) => { let k = 0; for (t = s + d; !(t & 136); t += d) { k++; const p = at[t]; if (p) { if (p.col === by && (p.type === 5 || p.type === (i < 4 ? 3 : 4) || (k === 1 && p.type === 6))) o.push(p); break; } } });
  return o;
}
function moods(L, at, turn, n) {
  for (const a of L) { if (a.dead) { a.mood = 'calm'; continue; } const h = hits(at, a.sq, -a.col).sort((x, y) => V[x.type] - V[y.type]), d = hits(at, a.sq, a.col).filter(x => x !== a); a.foe = h[0] || null; a.guard = d[0] || null;
    a.mood = a.type === 6 ? (h.length ? 'panic' : 'calm') : h.length && (V[h[0].type] < V[a.type] || (!d.length)) ? 'fear' : 'calm'; }
  for (const a of L) if (!a.dead && a.mood === 'calm') {
    if (L.some(v => v.foe && v.col !== a.col && v.mood === 'fear' && hits(at, v.sq, a.col).includes(a))) a.mood = 'eager';
    else if (L.some(v => v.dead && v.col === a.col && n - v.dead < 3 && v.type === a.type)) a.mood = 'sad';
    else if (n - a.last > 22 && a.type !== 6) a.mood = 'sleep';
  }
}
export const MOOD = { calm: 'xotirjam', fear: 'qo‘rqyapti', panic: 'vahimada', eager: 'jangga shay', sad: 'qayg‘uda', sleep: 'mudrayapti' };
export function about(a) {
  if (a.dead) return `${a.name}, ${ROLE[a.type]}. O‘yindan chiqqan, chetdan tomosha qilyapti.`;
  let s = `${a.name}, ${ROLE[a.type]}: ${MOOD[a.mood]}.`;
  if (a.mood === 'fear') s += ` Raqib ${ROLE[a.foe.type]}i tahdid solyapti${a.guard ? '' : ', himoyachisi yo‘q'}.`; else if (a.guard && a.type !== 6) s += ` Himoyachisi: ${a.guard.name}.`;
  return s + (a.caps ? ` ${a.caps} ta dona olgan.` : '');
}
// Yurishdan keyin dona tekinga ketadimi: haqiqiy yurishlar bo‘yicha
export function danger(C, g, m) {
  C.load(g.start); g.moves.forEach(u => C.make(C.parse(u))); const p = m >> 14 & 7 || Math.abs(C.board[m & 127]), t = m >> 7 & 127, got = V[Math.abs(C.board[t])] || 0; if (p === 6) return 0;
  C.make(m); if (!C.legal().length) return 0; let worst = 0;
  for (const r of C.legal()) if ((r >> 7 & 127) === t) { const x = Math.abs(C.board[r & 127]); C.make(r); const back = C.legal().some(q => (q >> 7 & 127) === t); C.undo(); const loss = V[p] - got - (back ? V[x] : 0); if (loss > 1 || (loss === 1 && p === 1 && !back && !got)) { worst = x; break; } }
  return worst;
}
const S = {
  move: { 1: ['Bir qadam ham qadam!', 'Oldinga!', 'Men kichikman, lekin orzuyim katta.', 'Bir kun farzin bo‘laman!'], 2: ['Hop! Sakradim!', 'Ustingizdan o‘tdim, uzr.', 'Shamoldek uchdim!'], 3: ['Yo‘l bering, fil kelyapti!', 'Yer titradimi? Bu menman.', 'Qiyalab yurish — san’at.'], 4: ['Minora yo‘lga chiqdi!', 'To‘g‘ri yo‘l — eng yaxshi yo‘l.', 'Og‘irman, lekin tezman.'], 5: ['Rejam tayyor.', 'Hammasi hisob-kitob ichida.', 'Diqqat, vazir ishga kirishdi.'], 6: ['Shoshilmang, shoh yuryapti.', 'O‘zim ko‘rib chiqaman.'] },
  cap: ['Joyingiz endi meniki!', 'Uzr, shaxsiy narsa emas.', 'Marhamat, tomoshabinlar tomonga!', 'Yaxshi o‘ynadingiz!'], vet: ['Yana bittasi! Meni to‘xtatib bo‘lmaydi.', 'Hisobni yo‘qotib qo‘ydim!'],
  out: ['Eh, sezmay qolibman!', 'Mayli, chetdan qo‘llab turaman.', 'Men uchun ham o‘ynanglar!', 'Voy! Shuncha yo‘l yurgan edim…'],
  check: ['Shoh! Menga hujum bo‘lyapti!', 'Yordam beringlar!', 'Soqchilar! Tez bu yoqqa!'], fear: ['{f} menga yomon qarayapti…', 'Meni himoya qiling, {f} yaqin!', 'Bu yerda xavfli, {f} poylab turibdi.'],
  promo: ['Orzuyim ushaldi! Endi men — {r}!'], castle: ['Yaxshi, endi xavfsizroq joydaman.', 'Uy almashdik, rahmat!'],
  sleep: ['Xrr… navbatim keldimi?', 'Men ham o‘yindamanmi?', 'Zerikdim. Meni ham yurgizing.'], eager: ['Ruxsat bering, {t}ni olaman!', 'Ko‘ryapsizmi? {t} himoyasiz!'], calm: ['Bugun havo ajoyib.', 'Sizga ishonamiz!', 'Oshiqmang, o‘ylab ko‘ring.'],
  nope: ['U yerda meni {r} oladi. Baribir boraymi?', 'Rostdanmi? {r} meni kutib turibdi!', 'Qo‘rqyapman, u yerni {r} poylayapti. Boraymi?'], brave: ['Men qo‘rqmayman. Ketdik!'], hint: ['Meni yuring! Rejam bor.', 'Navbat menga, ishoning!'], win: ['G‘alaba! Yashasin!'], lose: ['Taslimman. Munosib jang bo‘ldi.'], draw: ['Durang. Choy ichamizmi?']
};
export function say(k, o = {}) { let l = S[k]; if (o.type && !Array.isArray(l)) l = l[o.type]; let s = l[Math.floor(Math.random() * l.length)].replace(/\{(\w)\}/g, (_, x) => o[x]); return s.replace(/(^|[!?.…] )(\S)/g, (_, a, b) => a + b.toUpperCase()); }
export function chronicle(L, side) {
  const a = L.filter(x => !side || x.col === side), top = (k, f) => a.slice().sort((x, y) => y[k] - x[k])[0], h = top('caps'), w = top('moves'), out = [];
  if (h && h.caps) out.push(['Eng jasur', `${h.name}, ${ROLE[h.type]}`, `${h.caps} ta dona oldi`]); if (w && w.moves) out.push(['Eng ko‘p yurgan', `${w.name}, ${ROLE[w.type]}`, `${w.moves} marta yurdi`]);
  return { top: out, rows: a.map(x => ({ name: x.name, role: x.born !== x.type ? `piyoda, keyin ${ROLE[x.type]}` : ROLE[x.type], col: x.col, type: x.type, text: x.dead ? `${Math.ceil(x.dead / 2)}-yurishda ${x.by.name} (${ROLE[x.by.type]}) oldi` : x.moves ? 'Oxirigacha omon qoldi' : 'Joyidan qo‘zg‘almadi', nums: `${x.moves} yurish${x.caps ? `, ${x.caps} dona` : ''}` })) };
}
