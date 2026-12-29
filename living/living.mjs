// Tirik shaxmat sahnasi: Board bilan bir xil interfeys (sync, arrow, back)
import * as T from 'three';
import { Actor } from './folk.mjs';
import { life, about, danger, say, chronicle, ROLE } from './life.mjs';

const BIG = 1.24, pos = s => new T.Vector3((s & 7) - 3.5, 0, 3.5 - (s >> 4)), col = c => new T.Color(c), mix = (a, b, k) => a + (b - a) * k, ease = k => k * k * (3 - 2 * k);
// tong, tush, shom, tun
const DAY = [[0, '#FFE0B8', 2.9, '#DCE6FF', 2.3, '#A8C46A', [-6, 7, 5]], [.3, '#FFF6E0', 2.6, '#EAF1FF', 1.95, '#9CC45E', [-3, 11, 4]], [.65, '#FF9A55', 2.9, '#F6CFDF', 2, '#B08A52', [7, 6, 3]], [1, '#8FA5FF', 1.9, '#7C89E8', 2.2, '#34477A', [5, 9, 4]]];

function Living(el, o) {
  const C = ChessCore(), R = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }), sc = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, .5, 90), css = getComputedStyle(document.documentElement);
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; let pr = Math.min(window.devicePixelRatio || 1, 2); R.setPixelRatio(pr);
  el.classList.add('live'); el.appendChild(R.domElement); const bub = document.createElement('div'), info = document.createElement('div'); bub.className = 'bub'; bub.hidden = true; info.className = 'inf'; el.append(bub, info);

  /* ---- Dunyo ---- */
  const sun = new T.DirectionalLight(), sky = new T.HemisphereLight('#fff', '#8a7a55', 1.5), lamp = new T.PointLight('#FFB45A', 0, 14, 1.4); lamp.position.set(0, 3.2, 0);
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -6.5, right: 6.5, top: 6.5, bottom: -6.5, near: 1, far: 30 }); sun.shadow.bias = -.002; sun.shadow.normalBias = .03; sc.add(sun, sky, lamp);
  const lam = c => new T.MeshLambertMaterial({ color: c }), add = (g, m, x = 0, y = 0, z = 0) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); sc.add(q); return q; };
  const gm = lam('#9DB85F'); add(new T.CircleGeometry(60, 40), gm, 0, -.42).rotation.x = -Math.PI / 2;
  const rim = add(new T.BoxGeometry(8.9, .36, 10.2), lam('#6B4430'), 0, -.24); rim.receiveShadow = true; add(new T.BoxGeometry(8.24, .1, 8.24), lam('#E3A63C'), 0, -.08).receiveShadow = true;
  const tiles = new T.InstancedMesh(new T.BoxGeometry(.985, .1, .985), new T.MeshPhongMaterial({ shininess: 25, specular: 0x222222 }), 64), M4 = new T.Matrix4(), sl = col(css.getPropertyValue('--sl').trim()).multiplyScalar(.8), sd = col(css.getPropertyValue('--sd').trim()).multiplyScalar(1.05); tiles.receiveShadow = true; sc.add(tiles);
  for (let i = 0; i < 64; i++) { const p = pos((i >> 3) * 16 + (i & 7)); tiles.setMatrixAt(i, M4.makeTranslation(p.x, -.05, p.z)); tiles.setColorAt(i, ((i >> 3) + i) & 1 ? sl : sd); }
  let sd0 = 7; const rnd = () => (sd0 = sd0 * 16807 % 2147483647) / 2147483647;
  { // teraklar, o‘tovlar, gullar
    const tr = new T.InstancedMesh(new T.ConeGeometry(.42, 2.6, 7), lam('#4F8A4B'), 44), fl = new T.InstancedMesh(new T.SphereGeometry(.09, 6, 5), new T.MeshLambertMaterial(), 220), fc = ['#E8483B', '#F6C64F', '#FFF4E0', '#D86BB0'].map(col);
    for (let i = 0; i < 44; i++) { const a = rnd() * 6.283, d = 9 + rnd() * 9, s = .6 + rnd() * .7; tr.setMatrixAt(i, M4.makeScale(s, s, s).setPosition(Math.cos(a) * d, 1.3 * s - .4, Math.sin(a) * d)); }
    for (let i = 0; i < 220; i++) { const a = rnd() * 6.283, d = 7 + rnd() * 9; fl.setMatrixAt(i, M4.makeTranslation(Math.cos(a) * d, -.34, Math.sin(a) * d)); fl.setColorAt(i, fc[i & 3]); } sc.add(tr, fl);
    for (const [x, z] of [[-4.6, -8.6], [4.4, -9.4], [4.8, 9], [-4.4, 9.6]]) { add(new T.CylinderGeometry(1.05, 1.1, .9, 18), lam('#F2E6CE'), x, 0, z); add(new T.CylinderGeometry(1.08, 1.08, .16, 18), lam('#B23A48'), x, .35, z); add(new T.ConeGeometry(1.2, .7, 18), lam('#E4D2AE'), x, .8, z); }
  }
  const glow = new T.MeshBasicMaterial({ color: '#4A3520' }); for (const x of [-4.3, 4.3]) for (const z of [-4.92, 4.92]) { add(new T.CylinderGeometry(.05, .07, .7, 7), lam('#3A261A'), x, .25, z); add(new T.OctahedronGeometry(.19), glow, x, .75, z); }
  const shade = new T.MeshBasicMaterial({ color: '#0B1433', transparent: true, opacity: .1, depthWrite: false }), clouds = [0, 1, 2].map(i => { const c = add(new T.CircleGeometry(2.2 + i * .7, 20), shade, i * 8 - 10, .012 + i * .002, i * 3 - 3); c.rotation.x = -Math.PI / 2; c.scale.y = .6; return c; });
  const FN = 26, fp = new Float32Array(FN * 3), fg = new T.BufferGeometry(); fg.setAttribute('position', new T.BufferAttribute(fp, 3)); const fly = new T.Points(fg, new T.PointsMaterial({ color: '#FFE58A', size: .11, transparent: true })); fly.frustumCulled = false; sc.add(fly);

  /* ---- Belgilar: lolalar, halqalar, chang ---- */
  const tulipG = new T.SphereGeometry(.13, 9, 7); tulipG.scale(1, 1.25, 1); tulipG.translate(0, .34, 0); const stemG = new T.CylinderGeometry(.02, .03, .3, 5); stemG.translate(0, .15, 0);
  const tulips = [], red = lam('#E5392F'), grn = lam('#3F9A4A'), gold = new T.MeshBasicMaterial({ color: '#FFC23D' }), hot = new T.MeshBasicMaterial({ color: '#FF4B33' }), hl = [0, 1, 2].map(i => { const m = add(new T.PlaneGeometry(.98, .98), new T.MeshBasicMaterial({ color: i < 2 ? '#F4B23E' : '#FF4B33', transparent: true, opacity: .5, depthWrite: false }), 0, .006); m.rotation.x = -Math.PI / 2; m.visible = false; return m; });
  function mark(list) {
    tulips.forEach(x => sc.remove(x)); tulips.length = 0;
    list.forEach(([s, cap, gd]) => { const g = new T.Group(); if (cap || gd) { const r = new T.Mesh(new T.TorusGeometry(.42, .045, 6, 26), gd ? gold : hot); r.rotation.x = Math.PI / 2; r.position.y = .04; g.add(r); } else g.add(new T.Mesh(tulipG, red), new T.Mesh(stemG, grn)); g.position.copy(pos(s)); g.scale.setScalar(.01); g.userData.t = 0; sc.add(g); tulips.push(g); });
  }
  const PN = 40, dust = new T.InstancedMesh(new T.SphereGeometry(.09, 6, 5), new T.MeshLambertMaterial({ color: '#E9D9B8' }), PN), dp = Array.from({ length: PN }, () => ({ l: 0, p: new T.Vector3(), v: new T.Vector3() })); let di = 0; dust.frustumCulled = false; sc.add(dust);
  function puff(p, n) { while (n--) { const d = dp[di = (di + 1) % PN], a = Math.random() * 6.283; d.l = 1; d.p.copy(p).add(new T.Vector3(0, .08, 0)); d.v.set(Math.cos(a) * (.6 + Math.random()), .7 + Math.random() * .9, Math.sin(a) * (.6 + Math.random())); } }

  /* ---- Ovoz: har bir dona o‘z tovushi bilan gapiradi ---- */
  let ac = null; const PITCH = [0, 520, 340, 150, 115, 300, 190];
  function voice(a, n) { if (!o.sound()) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); const f = PITCH[a.type] * (a.col > 0 ? 1.06 : .94) * (.94 + (a.id % 8) * .017); for (let i = 0; i < Math.min(9, n / 4); i++) { const t = ac.currentTime + i * .105, q = ac.createOscillator(), l = ac.createBiquadFilter(), g = ac.createGain(), k = f * (.88 + Math.random() * .3); q.type = 'sawtooth'; q.frequency.setValueAtTime(k, t); q.frequency.linearRampToValueAtTime(k * (.9 + Math.random() * .25), t + .08); l.type = 'bandpass'; l.frequency.value = 500 + Math.random() * 1100; l.Q.value = 2.5; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.16, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + .095); q.connect(l); l.connect(g); g.connect(ac.destination); q.start(t); q.stop(t + .1); } } catch (e) {} }

  /* ---- Holat ---- */
  let acts = [], st = null, G = null, ply = -1, flip = false, az = 0, baz = 0, el0 = .98, zoom = 1, now = 0, focus = null, sel = null, legal = [], sure = 0, q = [], tw = [], shake = 0, phase = 0, over = false, idle = 6, speaker = null, sayT = 0, vA = new T.Vector3(), alive = true;
  const later = (s, f) => q.push([now + s, f]), tween = (a, dur, f, end) => { if (a.anim) a.anim.kill(); const w = { a, t: 0, dur, f, end, kill() { this.dead = true; } }; a.anim = w; tw.push(w); };
  const A = x => acts[x.id], near = c => c === (flip ? -1 : 1);
  function speak(a, text, long) { if (!o.talk() && !long) return; speaker = a; sayT = Math.max(2.1, text.length * .068); a.talk = Math.min(1.3, text.length * .04); bub.textContent = text; bub.hidden = false; voice(a, text.length); idle = 11; }
  function hush() { speaker = null; bub.hidden = true; }
  function seat(b) { const dead = st.L.filter(x => x.dead && x.col === b.col).sort((x, y) => x.dead - y.dead), i = dead.indexOf(b); return new T.Vector3((-3.7 + i * .5) * (flip ? -1 : 1), -.05, (near(b.col) ? -4.62 : 4.62) * (flip ? -1 : 1)); }
  function place(b, a) { const p = b.dead ? seat(b) : pos(b.sq); a.seat = !!b.dead; a.goal = p; return p; }
  function face() { for (const b of st.L) { const a = A(b), toCam = flip ? Math.PI : 0; a.ty = b.dead ? toCam + (near(b.col) ? 0 : Math.PI) : !near(b.col) ? toCam : (st.turn === b.col && !over) || over ? toCam : toCam + Math.PI; a.mood = over ? 'calm' : b.mood; a.b = b; } }

  this.sync = function (g, n, fl, opt) {
    opt = opt || {}; const step = G === g && n === ply + 1, first = !acts.length || G !== g; if (fl !== flip) { flip = fl; if (first) baz = flip ? Math.PI : 0; }
    st = life(C, g, n); G = g; ply = n; sel = null; sure = 0; q = []; mark([]); info.textContent = ''; over = !!g.res && n === g.moves.length; legal = o.legal ? o.legal() : [];
    if (first) { acts.forEach(a => sc.remove(a.root)); acts = st.L.map(b => { const a = new Actor(b.id, b.type, b.col, b.name); a.root.position.copy(place(b, a)); a.size = b.dead ? .6 : BIG; a.yaw = near(b.col) ? Math.PI : 0; sc.add(a.root); return a; }); acts.forEach(a => { a.picked = false; }); hush(); }
    acts.forEach(a => { a.picked = false; a.fall = false; });
    const e = st.ev; hl[0].visible = hl[1].visible = !!e; if (e) { hl[0].position.copy(pos(e.m & 127)).y = .006; hl[1].position.copy(pos(e.m >> 7 & 127)).y = .006; }
    const k = st.L.find(b => b.type === 6 && b.col === st.turn); hl[2].visible = st.check; if (st.check) hl[2].position.copy(pos(k.sq)).y = .008;
    if (step && e) walk(e); else st.L.forEach(b => { const a = A(b), p = place(b, a), f = a.root.position.clone(), s = a.size, z = b.dead ? .6 : BIG; if (a.type !== b.type) { a.set(b.type); } if (f.distanceTo(p) > .01 || s !== z || a.anim) tween(a, .38, x => { a.root.position.lerpVectors(f, p, ease(x)); a.root.position.y += Math.sin(x * Math.PI) * .4; a.size = mix(s, z, x); }); });
    face(); if (e) focus = pos(e.m >> 7 & 127); if (step && e) react(e, k); if (!step && !first) hush();
    if (first && !n && !over) later(.9, () => speak(A(st.L.find(b => b.type === 6 && near(b.col))), 'Hammamiz tayyormiz. Buyruq bering!'));
    if (over && first) finale();
  };
  function walk(e) {
    const a = A(e.a), p = place(e.a, a), f = a.root.position.clone(), d = Math.max(Math.abs(p.x - f.x), Math.abs(p.z - f.z)), t = e.v ? 'cap' : '', ty = e.promo ? 1 : a.type, dur = ty === 2 ? .52 : ty === 4 ? .3 + d * .06 : ty === 3 ? .4 + d * .11 : ty === 5 ? .34 + d * .07 : .26 + d * .17, dir = Math.atan2(p.x - f.x, p.z - f.z), back = a.ty;
    a.yaw = dir; a.look = p.clone().add(p.clone().sub(f));
    st.L.forEach(b => { const x = A(b); if (x !== a && x.anim && b !== e.v) { x.anim.kill(); x.anim = null; x.root.position.copy(place(b, x)); x.size = b.dead ? .6 : BIG; } });
    tween(a, dur, k => { const s = ty === 4 ? k * k * (2.2 - 1.2 * k) : ease(k); a.root.position.lerpVectors(f, p, s); a.yaw = dir + (ty === 5 ? ease(k) * Math.PI * 2 : 0);
      a.root.position.y = ty === 2 ? Math.sin(k * Math.PI) * 1.25 : ty === 4 ? 0 : ty === 3 ? Math.abs(Math.sin(k * d * Math.PI)) * .06 : ty === 5 ? Math.sin(k * Math.PI) * .22 : Math.abs(Math.sin(k * d * Math.PI)) * .26; a.root.rotation.z = ty === 3 ? Math.sin(k * d * Math.PI) * .13 : 0; if (ty === 4 && Math.random() < .5) puff(a.root.position, 1); },
      () => { a.root.rotation.z = 0; puff(p, ty > 1 && ty < 5 ? 7 : 3); shake = ty === 3 || ty === 4 ? .07 : .02; if (e.v) { a.joy = 1.1; } if (e.promo) { a.set(e.promo); puff(p, 16); a.joy = 1.6; } });
    if (e.v) { const v = A(e.v), vf = v.root.position.clone(), vp = place(e.v, v); if (v.anim) v.anim.kill(); v.anim = null; v.mood = 'panic'; later(dur * .82, () => { puff(vf, 10); shake = .09; tween(v, .85, k => { v.root.position.lerpVectors(vf, vp, k); v.root.position.y = Math.sin(k * Math.PI) * 2.3; v.root.rotation.x = k * Math.PI * 4; v.size = mix(BIG, .6, k); }, () => { v.root.rotation.x = 0; v.mood = 'calm'; puff(vp, 4); }); }); }
    if (e.castle) { const r = A(e.castle), rf = r.root.position.clone(), rp = place(e.castle, r); later(.15, () => tween(r, .5, k => { r.root.position.lerpVectors(rf, rp, ease(k)); r.root.position.y = Math.sin(k * Math.PI) * .7; }, () => { puff(rp, 6); })); }
  }
  function react(e, king) {
    const a = A(e.a), t0 = 1;
    if (over || st.status) return later(1.1, () => { if (over || st.status) finale(); });
    if (e.promo) return later(t0, () => speak(a, say('promo', { r: ROLE[e.promo] })));
    if (e.v) { const v = e.v; later(1.5, () => speak(A(v), say('out'))); if (!st.check) { later(4.2, () => { if (!sel) speak(a, say(e.a.caps > 2 ? 'vet' : 'cap')); }); return; } }
    if (st.check) return later(e.v ? 3.6 : .8, () => speak(A(king), say('check')));
    if (e.castle) return later(t0, () => speak(a, say('castle')));
    const sc2 = st.L.filter(b => !b.dead && b.mood === 'fear' && b.col === st.turn && b.type !== 6).sort((x, y) => y.type - x.type)[0];
    if (sc2 && sc2.foe === e.a) return later(.9, () => speak(A(sc2), say('fear', { f: e.a.name })));
    if (Math.random() < .4) later(.5, () => speak(a, say('move', { type: a.type })));
  }
  function finale() {
    const w = G.res ? G.res.win : st.status === 'mate' ? -st.turn : 0; hush();
    st.L.forEach(b => { const a = A(b); a.mood = 'calm'; if (w && b.col === w) a.joy = 5; if (w && b.type === 6 && b.col === -w) { a.mood = 'sad'; a.fall = true; } else if (w && b.col === -w) a.mood = 'sad'; });
    const k = st.L.find(b => b.type === 6 && b.col === (w || 1)); speak(A(k), say(w ? 'win' : 'draw'));
  }

  /* ---- Barmoq ---- */
  const scr = (v, out) => { out.copy(v).project(cam); return [(out.x + 1) / 2 * el.clientWidth, (1 - out.y) / 2 * el.clientHeight]; };
  function tap(x, y) {
    if (!st) return; let best = null, bd = 1e9; const tmp = new T.Vector3(), size = (() => { const a = scr(tmp.set(-.5, 0, 0), new T.Vector3()), b = scr(tmp.set(.5, 0, 0), new T.Vector3()); return Math.hypot(a[0] - b[0], a[1] - b[1]); })();
    const go = sel ? legal.filter(m => (m & 127) === sel.sq) : [], cand = st.L.map(b => ({ b, s: b.dead ? -1 : b.sq, v: A(b).goal.clone().setY(b.dead ? .2 : .42) }));
    go.forEach(m => { const t = m >> 7 & 127; if (!st.at[t]) cand.push({ s: t, v: pos(t).setY(.08) }); });
    cand.forEach(c => { const p = scr(c.v, tmp), d = Math.hypot(p[0] - x, p[1] - y) * (c.s < 0 ? 1.6 : 1); if (d < bd) { bd = d; best = c; } });
    if (!best || bd > size * .8) return pick(null);
    const ms = go.filter(m => (m >> 7 & 127) === best.s); if (ms.length) return order(ms, best.s);
    if (best.b === sel) return pick(null); if (best.b) pick(best.b);
  }
  function pick(b) {
    if (sel) A(sel).picked = false; sel = null; sure = 0; mark([]); info.textContent = b ? about(b) : ''; if (!b) return; focus = A(b).goal; idle = 9;
    const l = legal.filter(m => (m & 127) === b.sq); if (b.dead || !l.length) { A(b).ty = flip ? Math.PI : 0; A(b).nope = .5; return; }
    sel = b; A(b).picked = true; mark(o.dots() ? [...new Set(l.map(m => m >> 7 & 127))].map(t => [t, !!st.at[t]]) : []);
    if (Math.random() < .3 && b.mood === 'eager') { const v = st.L.find(x => x.mood === 'fear' && l.some(m => (m >> 7 & 127) === x.sq)); if (v) speak(A(b), say('eager', { t: ROLE[v.type] })); }
  }
  function order(ms, t) {
    const a = A(sel), run = m => { a.picked = false; mark([]); hush(); o.onMove(m); };
    if (o.talk() && sure !== t) { const x = danger(C, G, ms[0]); if (x) { if (sel.caps > 1) speak(a, say('brave')); else { sure = t; a.nope = .6; focus = pos(t); mark([[t, true]]); info.textContent = 'Baribir yurish uchun o‘sha katakni yana bosing.'; return speak(a, say('nope', { r: ROLE[x] }), true); } } }
    if (ms.length > 1) { const w = sel.col; o.promo(w, p => run(ms.find(m => (m >> 14 & 7) === p)), () => pick(null)); } else run(ms[0]);
  }
  const pt = new Map(); let mv = 0, pin = 0; const cv = R.domElement;
  cv.addEventListener('pointerdown', e => { pt.set(e.pointerId, [e.clientX, e.clientY]); if (pt.size === 1) mv = 0; else { mv = 99; pin = 0; } try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
  cv.addEventListener('pointermove', e => { const p = pt.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; if (pt.size === 1) { mv += Math.hypot(dx, dy); if (mv > 9) { az = Math.max(-.9, Math.min(.9, az - dx * .006)); el0 = Math.max(.5, Math.min(1.5, el0 + dy * .005)); } } p[0] = e.clientX; p[1] = e.clientY; if (pt.size === 2) { const v = [...pt.values()], d = Math.hypot(v[0][0] - v[1][0], v[0][1] - v[1][1]); if (pin) zoom = Math.max(1, Math.min(2.2, zoom * d / pin)); pin = d; } });
  cv.addEventListener('pointerup', e => { const one = pt.size === 1; pt.delete(e.pointerId); pin = 0; if (one && mv <= 9) { const r = cv.getBoundingClientRect(); tap(e.clientX - r.left, e.clientY - r.top); } }); cv.addEventListener('pointercancel', e => { pt.delete(e.pointerId); pin = 0; });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (alive && el.isConnected) { alive = false; o.lost(); } });

  this.arrow = function (u) { if (!u || !st) return; const f = C.sq(u.slice(0, 2)), t = C.sq(u.slice(2, 4)), b = st.at[f]; pick(null); mark([[f, 0, 1], [t, 0, 1]]); if (b) { sel = b; A(b).picked = true; speak(A(b), say('hint'), true); info.textContent = `${b.name} (${ROLE[b.type]}) ${u.slice(2, 4)} katagiga yurmoqchi.`; } };
  this.back = () => pick(null); this.pickAt = tap; this.where = s => { const p = scr((st.at[s] ? pos(s).setY(.42) : pos(s).setY(.08)), new T.Vector3()); return p; };

  /* ---- Kamera va halqa ---- */
  let W = 0, H = 0, dist = 18;
  function camAt(d, a, e2) { cam.position.set(Math.sin(a) * Math.cos(e2) * d, Math.sin(e2) * d, Math.cos(a) * Math.cos(e2) * d); cam.lookAt(0, .1, 0); cam.updateMatrixWorld(); }
  function fit() { W = el.clientWidth; H = el.clientHeight; if (!W || !H) return; R.setSize(W, H); cam.aspect = W / H; cam.updateProjectionMatrix(); const P = [[-4.1, 0, 4.1], [4.1, 0, 4.1], [-4.1, 0, 4.9], [-4, 1.3, -4], [0, .4, -5]]; for (dist = 9; dist < 45; dist += .25) { camAt(dist, 0, el0); if (P.every(p => { vA.set(...p).project(cam); return Math.abs(vA.x) < .995 && Math.abs(vA.y) < .96; })) break; } }
  function day() { const g = over ? phase : Math.min(1, ply / 90); phase += (g - phase) * .02; let i = 0; while (i < 2 && phase > DAY[i + 1][0]) i++; const a = DAY[i], b = DAY[i + 1], k = Math.max(0, Math.min(1, (phase - a[0]) / (b[0] - a[0]))); sun.color.set(a[1]).lerp(col(b[1]), k); sun.intensity = mix(a[2], b[2], k); sky.color.set(a[3]).lerp(col(b[3]), k); sky.intensity = mix(a[4], b[4], k); gm.color.set(a[5]).lerp(col(b[5]), k); sun.position.set(...a[6].map((x, j) => mix(x, b[6][j], k))); const nt = Math.max(0, (phase - .6) / .4); lamp.intensity = nt * 16; glow.color.set('#4A3520').lerp(col('#FFC76B'), nt); fly.material.color.set('#FFFDF0').lerp(col('#FFE066'), nt); shade.opacity = .1 * (1 - nt); }
  let slow = 0, fr = 0, prev = performance.now();
  function frame(ts) {
    if (!alive || !el.isConnected) { alive = false; ro.disconnect(); R.dispose(); R.forceContextLoss(); if (ac) ac.close(); return; }
    requestAnimationFrame(frame); let raw = (ts - prev) / 1000, dt = Math.min(.05, Math.max(0, raw)); prev = ts; if (!st || !W) return; now += dt;
    if (raw < .5 && ++fr > 40) { slow += raw; if (fr === 100) { const av = slow / 60; if (av > .034) { if (pr > 1) { pr = Math.max(1, pr * .75); R.setPixelRatio(pr); R.setSize(W, H); } else if (R.shadowMap.enabled) { R.shadowMap.enabled = false; sun.castShadow = false; } } fr = 0; slow = 0; } }
    const run = q.filter(x => x[0] <= now); q = q.filter(x => x[0] > now); run.forEach(x => x[1]());
    tw = tw.filter(w => { if (w.dead) return false; w.t = Math.min(1, w.t + dt / w.dur); w.f(w.t); if (w.t >= 1) { w.a.anim = null; w.dead = true; if (w.end) w.end(); return false; } return true; });
    acts.forEach(a => { a.look = a.anim ? a.look : a.mood === 'fear' && a.b.foe && Math.sin(now * 1.3 + a.ph) > -.2 ? A(a.b.foe).root.position : speaker && speaker !== a ? speaker.root.position : focus && Math.sin(now * .5 + a.ph) > -.55 ? focus : null; a.cam = baz + az; a.update(now, dt); });
    tulips.forEach((g, i) => { g.userData.t += dt; const k = Math.min(1, Math.max(0, g.userData.t - i * .012) / .28); g.scale.setScalar(Math.max(.01, k * (1 + Math.sin(k * Math.PI) * .35))); g.rotation.z = Math.sin(now * 2.2 + i) * .09; });
    dp.forEach((d, i) => { if (d.l > 0) { d.l -= dt * 1.7; d.v.y -= dt * 3.4; d.p.addScaledVector(d.v, dt); if (d.p.y < .03) d.p.y = .03; } const s = Math.max(.0001, d.l); dust.setMatrixAt(i, M4.makeScale(s, s, s).setPosition(d.p)); }); dust.instanceMatrix.needsUpdate = true;
    clouds.forEach((c, i) => { c.position.x += dt * (.35 + i * .1); if (c.position.x > 13) c.position.x = -13; });
    for (let i = 0; i < FN; i++) { const a = now * (.16 + i % 5 * .04) + i * 2.4, d = 4.8 + (i % 7) * .6; fp[i * 3] = Math.cos(a) * d; fp[i * 3 + 1] = .7 + Math.sin(now * 1.6 + i) * .4; fp[i * 3 + 2] = Math.sin(a * 1.1) * d; } fg.attributes.position.needsUpdate = true;
    day(); const tb = flip ? Math.PI : 0; baz += (tb - baz) * Math.min(1, dt * 5); shake = Math.max(0, shake - dt * .25); camAt(dist / zoom, baz + az, el0); cam.position.y += Math.sin(now * 60) * shake;
    if (speaker) { sayT -= dt; if (sayT <= 0) hush(); else { const p = scr(vA.copy(speaker.root.position).setY(speaker.root.position.y + speaker.m.h * speaker.size + .12), vA), w = bub.offsetWidth, h = bub.offsetHeight, x = Math.max(8, Math.min(W - w - 8, p[0] - w / 2)), y = Math.max(6, p[1] - h - 10); bub.style.transform = `translate(${x}px,${y}px)`; bub.style.setProperty('--tx', Math.max(14, Math.min(w - 14, p[0] - x)) + 'px'); } }
    else if (!over && !document.hidden && (idle -= dt) < 0) { idle = 13; const l = st.L.filter(b => !b.dead && b.col === st.turn && ['sleep', 'fear', 'calm'].includes(b.mood) && b.type !== 6), b = l[Math.floor(Math.random() * l.length)]; if (b) speak(A(b), say(b.mood === 'calm' ? 'calm' : b.mood, { f: b.foe && b.foe.name })); }
    R.render(sc, cam);
  }
  const ro = new ResizeObserver(fit); ro.observe(el); fit(); requestAnimationFrame(frame);
  this.debug = { get st() { return st; }, get calls() { return R.info.render; }, get pr() { return pr; }, set phase(v) { phase = v; } };
}
Living.ok = () => { try { const c = document.createElement('canvas'), g = c.getContext('webgl2') || c.getContext('webgl'); if (!g) return false; const x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return true; } catch (e) { return false; } };
Living.chronicle = (g, side) => chronicle(life(ChessCore(), g, g.moves.length).L, side);
window.Living = Living;
