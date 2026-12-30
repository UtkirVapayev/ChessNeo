// Tirik shaxmat sahnasi: Board bilan bir xil interfeys (sync, arrow, back)
import * as T from 'three';
import { Actor, SKINS } from './folk.mjs';
import { SETS, WORLDS, woodMat, stoneMat } from './sets.mjs';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { FX, canvasTex, starPath, clamp } from './fx.mjs';
import { life, about, danger, say, chronicle, ROLE } from './life.mjs';

const BIG = 1.24, pos = s => new T.Vector3((s & 7) - 3.5, 0, 3.5 - (s >> 4)), col = c => new T.Color(c), mix = (a, b, k) => a + (b - a) * k, ease = k => k * k * (3 - 2 * k);
// tong, tush, shom, tun: quyosh, osmon nuri, zamin tusi, quyosh joyi
const DAY = [[0, '#FFE3C2', 2.7, '#C9D4FF', 1.5, '#C8B7D6', [-6, 8, 5]], [.3, '#FFF7E8', 2.9, '#DDE8FF', 1.6, '#D9E4F2', [-4, 11, 5]], [.65, '#FFAF78', 2.8, '#E3B8DC', 1.5, '#E0A48C', [7, 7, 4]], [1, '#9FB2FF', 1.9, '#7580E0', 1.7, '#5C68B8', [5, 9, 5]]];
const poly = (g, x, y, r, n, rot, c) => { g.beginPath(); for (let i = 0; i < n; i++) g[i ? 'lineTo' : 'moveTo'](x + Math.sin(i * 6.2832 / n + rot) * r, y - Math.cos(i * 6.2832 / n + rot) * r); g.closePath(); g.fillStyle = c; g.fill(); };
const floorTex = () => { const t = canvasTex(512, 512, g => { g.fillStyle = '#24406B'; g.fillRect(0, 0, 512, 512); const st = (x, y) => { starPath(g, x, y, 168); g.fillStyle = '#1F6E86'; g.fill(); g.lineWidth = 9; g.strokeStyle = '#D9BE86'; g.stroke(); starPath(g, x, y, 96); g.fillStyle = '#24406B'; g.fill(); g.lineWidth = 6; g.stroke(); starPath(g, x, y, 44); g.fillStyle = '#D9BE86'; g.fill(); }; for (const x of [0, 512]) for (const y of [0, 512]) st(x, y); st(256, 256); for (const [x, y] of [[256, 0], [0, 256], [512, 256], [256, 512]]) { g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.strokeStyle = '#D9BE86'; g.lineWidth = 7; g.fillStyle = '#17325A'; g.fillRect(-46, -46, 92, 92); g.strokeRect(-46, -46, 92, 92); g.fillStyle = '#C4533F'; g.fillRect(-16, -16, 32, 32); g.restore(); } }); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(17, 17); return t; };
const carpetTex = () => canvasTex(1024, 1144, (g, w, h) => { const B = (m, c) => { g.fillStyle = c; g.fillRect(m, m, w - 2 * m, h - 2 * m); }; B(0, '#F2E2C0'); B(10, '#6E1730'); B(26, '#D9A441'); B(32, '#8E2038'); const edge = 66, run = (n, L, f) => { for (let i = 0; i < n; i++) f((i + .5) * L / n); }, m = (x, y) => { starPath(g, x, y, 25, 8, .7); g.fillStyle = '#F2E2C0'; g.fill(); starPath(g, x, y, 14); g.fillStyle = '#1C6A7C'; g.fill(); }, d = (x, y) => poly(g, x, y, 11, 4, 0, '#D9A441'); run(15, w - 64, q => { m(32 + q, edge); m(32 + q, h - edge); }); run(17, h - 64, q => { m(edge, 32 + q); m(w - edge, 32 + q); }); run(15, w - 64, q => { d(32 + q + 32, edge); d(32 + q + 32, h - edge); }); run(17, h - 64, q => { d(edge, 32 + q + 31); d(w - edge, 32 + q + 31); }); B(100, '#D9A441'); B(106, '#241D4F'); B(124, '#D9A441'); B(129, '#7A1A33'); });
const rimTex = () => canvasTex(1024, 1144, (g, w, h) => { g.fillStyle = '#2B1A22'; g.fillRect(0, 0, w, h); g.strokeStyle = '#D3A044'; g.lineWidth = 5; g.strokeRect(12, 12, w - 24, h - 24); for (const y of [60, h - 60]) for (let i = 0; i < 19; i++) { const x = 44 + i * 52; starPath(g, x, y, 24, 8, .72); g.lineWidth = 2.5; g.strokeStyle = '#8D6A33'; g.stroke(); poly(g, x, y, 7, 4, 0, '#D3A044'); } });

const envOf = R => { const g = new T.PMREMGenerator(R), t = g.fromScene(new RoomEnvironment(), .04).texture; g.dispose(); return t; };

function Living(el, o) {
  const C = ChessCore(), R = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }), sc = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, .5, 90), css = getComputedStyle(document.documentElement);
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; let pr = Math.min(window.devicePixelRatio || 1, 2); R.setPixelRatio(pr);
  el.classList.add('live'); el.appendChild(R.domElement); const bub = document.createElement('div'), info = document.createElement('div'); bub.className = 'bub'; bub.hidden = true; info.className = 'inf'; el.append(bub, info);

  /* ---- Dunyo ---- */
  const sun = new T.DirectionalLight(), sky = new T.HemisphereLight('#fff', '#8a7a55', 1.5), lamp = new T.PointLight('#FFB45A', 0, 14, 1.4); lamp.position.set(0, 3.2, 0);
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -6.5, right: 6.5, top: 6.5, bottom: -6.5, near: 1, far: 30 }); sun.shadow.bias = -.002; sun.shadow.normalBias = .03; sc.add(sun, sky, lamp);
  const lam = c => new T.MeshLambertMaterial({ color: c }), add = (g, m, x = 0, y = 0, z = 0) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); sc.add(q); return q; };
  const flags = [], flip0 = false;
  const setId = o.skin ? o.skin(1) : '', W0 = WORLDS[setId] || {}; if (SETS[setId]) sc.environment = envOf(R);
  const soft = canvasTex(128, 128, g => { const q = g.createRadialGradient(64, 64, 4, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.5, 'rgba(255,255,255,.5)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });
  const bg = new T.Color('#1B2A52'); sc.background = bg; sc.fog = new T.Fog(bg, 20, 44); const top = (w, h, map, y) => { const m = add(new T.PlaneGeometry(w, h), new T.MeshLambertMaterial({ map }), 0, y); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; return m; };
  const gm = top(68, 68, W0.floor ? W0.floor() : floorTex(), -.52).material; if (W0.mat !== null) top(12.4, 13.85, W0.mat ? W0.mat() : carpetTex(), -.5); add(new T.BoxGeometry(9, .5, 10.06), lam(W0.base || '#3A2530'), 0, -.27); top(8.96, 10.02, W0.rim ? W0.rim() : rimTex(), -.012); add(new T.BoxGeometry(8.2, .1, 8.2), W0.glow ? new T.MeshBasicMaterial({ color: W0.inlay }) : lam(W0.inlay || '#D9A441'), 0, -.052).receiveShadow = true;
  const tiles = new T.InstancedMesh(new T.BoxGeometry(.978, .1, .978), { wood: () => woodMat('tile'), stone: stoneMat, glaze: () => new T.MeshStandardMaterial({ roughness: .16, envMapIntensity: .8 }), matte: () => new T.MeshStandardMaterial({ roughness: .7, envMapIntensity: .4 }), neon: () => new T.MeshStandardMaterial({ roughness: .22, metalness: .3, envMapIntensity: .55 }) }[W0.tile] ? { wood: () => woodMat('tile'), stone: stoneMat, glaze: () => new T.MeshStandardMaterial({ roughness: .16, envMapIntensity: .8 }), matte: () => new T.MeshStandardMaterial({ roughness: .7, envMapIntensity: .4 }), neon: () => new T.MeshStandardMaterial({ roughness: .22, metalness: .3, envMapIntensity: .55 }) }[W0.tile]() : new T.MeshPhongMaterial({ shininess: 60, specular: 0x2a2a33 }), 64), M4 = new T.Matrix4(), sl = col(css.getPropertyValue('--sl').trim()).multiplyScalar(.82), sd = col(css.getPropertyValue('--sd').trim()).multiplyScalar(.86); tiles.receiveShadow = true; sc.add(tiles);
  for (let i = 0; i < 64; i++) { const p = pos((i >> 3) * 16 + (i & 7)); tiles.setMatrixAt(i, M4.makeTranslation(p.x, -.045, p.z)); tiles.setColorAt(i, ((i >> 3) + i) & 1 ? sl : sd); }
  const glow = new T.MeshBasicMaterial({ color: '#6B4A2A' }), halo = new T.MeshBasicMaterial({ map: soft, color: '#FFB45A', transparent: true, blending: T.AdditiveBlending, depthWrite: false }), brass = lam('#C8923A');
  if (W0.lamp !== 0) for (const x of [-4.3, 4.3]) for (const z of [-4.86, 4.86]) { add(new T.CylinderGeometry(.13, .17, .08, 8), brass, x, .03, z); add(new T.CylinderGeometry(.12, .1, .24, 8), glow, x, .19, z); add(new T.ConeGeometry(.16, .16, 8), brass, x, .39, z); add(new T.SphereGeometry(.035, 8, 6), brass, x, .49, z); const h = add(new T.PlaneGeometry(3.4, 3.4), halo, x, .01, z); h.rotation.x = -Math.PI / 2; }
  if (!W0.side || W0.side === 'pots') { const pot = lam('#1C7F8C'), leaf = lam('#3F8F4C'), bud = ['#E8483B', '#F6C64F', '#FFF4E0'].map(lam); for (const x of [-5.35, 5.35]) for (const z of [-6.2, -2.2, 2.2, 6.2]) { add(new T.CylinderGeometry(.42, .28, .5, 8), pot, x, -.25, z); add(new T.TorusGeometry(.42, .05, 6, 18), brass, x, .01, z).rotation.x = Math.PI / 2; for (let i = 0; i < 6; i++) { const a = i * 1.047, q = i ? .24 : 0, X = x + Math.sin(a) * q, Z = z + Math.cos(a) * q; add(new T.ConeGeometry(.09, .5, 5), leaf, X, .2, Z); const b = add(new T.SphereGeometry(.095, 8, 6), bud[(i + (z > 0 ? 1 : 0)) % 3], X, .5, Z); b.scale.y = 1.3; } } }
  if (W0.side === 'column') { const st = stoneMat(); st.color.set('#D6BC8C'); for (const x of [-5.5, 5.5]) for (const z of [-6.4, 6.4]) { add(new T.BoxGeometry(1, .3, 1), st, x, -.35, z).castShadow = true; add(new T.CylinderGeometry(.33, .38, 1.1, 14), st, x, .3, z).castShadow = true; add(new T.TorusGeometry(.36, .07, 7, 18), st, x, -.16, z).rotation.x = Math.PI / 2; add(new T.CylinderGeometry(.42, .3, .2, 14), st, x, .92, z); } }
  if (W0.side === 'banner') { const wood = lam('#5A3420'), gd = lam('#E2A83A'), c1 = lam('#17808E'), c2 = lam('#A81D2E'); c1.side = c2.side = T.DoubleSide; for (const x of [-5.2, 5.2]) for (const z of [-6.3, 6.3]) { add(new T.CylinderGeometry(.045, .055, 3, 8), wood, x, 1, z).castShadow = true; add(new T.OctahedronGeometry(.13), gd, x, 2.6, z).scale.y = 1.6; const s = new T.Shape(); s.moveTo(-.42, 0); s.lineTo(.42, 0); s.lineTo(.42, -1.25); s.lineTo(0, -1.6); s.lineTo(-.42, -1.25); const b = add(new T.ShapeGeometry(s), z > 0 === !flip0 ? c1 : c2, x * .97, 2.3, z); b.castShadow = true; add(new T.BoxGeometry(.98, .06, .06), gd, x * .97, 2.31, z); const q = new T.Mesh(new T.CircleGeometry(.24, 8), gd); q.position.set(0, -.62, .012); b.add(q); flags.push(b); } }
  if (W0.side === 'pylon') { const dk = lam('#1A1240'); for (const x of [-4.95, 4.95]) for (const z of [-5.5, 5.5]) { const c = new T.MeshBasicMaterial({ color: z > 0 ? '#2FE6FF' : '#FF2F93' }); add(new T.CylinderGeometry(.22, .3, .5, 6), dk, x, -.27, z); add(new T.CylinderGeometry(.05, .05, 1.5, 6), c, x, .6, z); add(new T.TorusGeometry(.2, .025, 5, 6), c, x, .9, z).rotation.x = Math.PI / 2; add(new T.OctahedronGeometry(.14), c, x, 1.5, z).scale.y = 1.5; const h = add(new T.PlaneGeometry(4.6, 4.6), new T.MeshBasicMaterial({ map: soft, color: c.color, transparent: true, opacity: .5, blending: T.AdditiveBlending, depthWrite: false }), x, -.5, z); h.rotation.x = -Math.PI / 2; } }
  const shade = new T.MeshBasicMaterial({ map: soft, color: '#0B1433', transparent: true, opacity: .2, depthWrite: false }), clouds = [0, 1].map(i => { const c = add(new T.PlaneGeometry(8 + i * 2, 5), shade, i * 11 - 9, .012 + i * .002, i * 4 - 3); c.rotation.x = -Math.PI / 2; return c; });
  const FN = 26, fp = new Float32Array(FN * 3), fg = new T.BufferGeometry(); fg.setAttribute('position', new T.BufferAttribute(fp, 3)); const fly = new T.Points(fg, new T.PointsMaterial({ color: '#FFE58A', size: .2, map: soft, depthWrite: false, transparent: true })); fly.frustumCulled = false; sc.add(fly);

  let ac = null;
  /* ---- Belgilar: lolalar, halqalar, chang ---- */
  const tulipG = new T.SphereGeometry(.13, 9, 7); tulipG.scale(1, 1.25, 1); tulipG.translate(0, .34, 0); const stemG = new T.CylinderGeometry(.02, .03, .3, 5); stemG.translate(0, .15, 0);
  const tulips = [], red = lam('#E5392F'), grn = lam('#3F9A4A'), gold = new T.MeshBasicMaterial({ color: '#FFC23D' }), hot = new T.MeshBasicMaterial({ color: '#FF4B33' }), hl = [0, 1, 2].map(i => { const m = add(new T.PlaneGeometry(.98, .98), new T.MeshBasicMaterial({ color: i < 2 ? '#F4B23E' : '#FF4B33', transparent: true, opacity: .5, depthWrite: false }), 0, .006); m.rotation.x = -Math.PI / 2; m.visible = false; return m; });
  function mark(list) {
    tulips.forEach(x => sc.remove(x)); tulips.length = 0;
    list.forEach(([s, cap, gd]) => { const g = new T.Group(); if (cap || gd) { const r = new T.Mesh(new T.TorusGeometry(.42, .045, 6, 26), gd ? gold : hot); r.rotation.x = Math.PI / 2; r.position.y = .04; g.add(r); } else g.add(new T.Mesh(tulipG, red), new T.Mesh(stemG, grn)); g.position.copy(pos(s)); g.scale.setScalar(.01); g.userData.t = 0; sc.add(g); tulips.push(g); });
  }
  const cv = R.domElement; let seq = null, stop = 0, busyT = 0, cine = { w: 0, tw: 0, look: new T.Vector3(), d: 7, a: 0, e: .5 };
  const audio = () => { if (!o.sound()) return null; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; } catch (e) { return null; } };
  const fx = FX(sc, el, { audio, face: o.face || (() => ''), run: (d, f) => { if (seq) seq.up.push({ a: seq.t, d, f }); else f(1); }, shake: x => { shake = Math.max(shake, x); }, filter: x => { cv.style.filter = x; } });
  const puff = (p, n) => fx.puffs(p, n, '#EADFC6', .6);

  /* ---- Ovoz: har bir dona o‘z tovushi bilan gapiradi ---- */
  const PITCH = [0, 520, 340, 150, 115, 300, 190];
  function voice(a, n) { if (!o.sound()) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); const f = PITCH[a.type] * (a.col > 0 ? 1.06 : .94) * (.94 + (a.id % 8) * .017); for (let i = 0; i < Math.min(9, n / 4); i++) { const t = ac.currentTime + i * .105, q = ac.createOscillator(), l = ac.createBiquadFilter(), g = ac.createGain(), k = f * (.88 + Math.random() * .3); q.type = 'sawtooth'; q.frequency.setValueAtTime(k, t); q.frequency.linearRampToValueAtTime(k * (.9 + Math.random() * .25), t + .08); l.type = 'bandpass'; l.frequency.value = 500 + Math.random() * 1100; l.Q.value = 2.5; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.16, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + .095); q.connect(l); l.connect(g); g.connect(ac.destination); q.start(t); q.stop(t + .1); } } catch (e) {} }

  /* ---- Holat ---- */
  let cineT = 0, acts = [], st = null, G = null, ply = -1, flip = false, az = 0, baz = 0, el0 = .98, zoom = 1, now = 0, focus = null, sel = null, legal = [], sure = 0, q = [], tw = [], shake = 0, phase = 0, over = false, idle = 6, speaker = null, sayT = 0, finaleDone = -1, vA = new T.Vector3(), alive = true;
  const later = (s, f) => q.push([now + s, f]), tween = (a, dur, f, end) => { if (a.anim) a.anim.kill(); const w = { a, t: 0, dur, f, end, kill() { this.dead = true; } }; a.anim = w; tw.push(w); };
  const A = x => acts[x.id], near = c => c === (flip ? -1 : 1);
  function speak(a, text, long) { if (!o.talk() && !long) return; speaker = a; sayT = Math.max(2.1, text.length * .068); a.talk = Math.min(1.3, text.length * .04); bub.textContent = text; bub.hidden = false; voice(a, text.length); idle = 11; }
  function hush() { speaker = null; bub.hidden = true; }
  function seat(b) { const dead = st.L.filter(x => x.dead && x.col === b.col).sort((x, y) => x.dead - y.dead), i = dead.indexOf(b); return new T.Vector3((-3.7 + i * .5) * (flip ? -1 : 1), -.05, (near(b.col) ? -4.62 : 4.62) * (flip ? -1 : 1)); }
  function place(b, a) { const p = b.dead ? seat(b) : pos(b.sq); a.seat = !!b.dead; a.goal = p; return p; }
  function face() { for (const b of st.L) { const a = A(b), toCam = flip ? Math.PI : 0; a.ty = b.dead ? toCam + (near(b.col) ? 0 : Math.PI) : !near(b.col) ? toCam : (st.turn === b.col && !over) || over ? toCam : toCam + Math.PI; a.mood = over ? 'calm' : b.mood; a.b = b; } }

  this.sync = function (g, n, fl, opt) { finaleDone = -1; busyT = 0;
    opt = opt || {}; const step = G === g && n === ply + 1, first = !acts.length || G !== g; if (fl !== flip) { flip = fl; if (first) baz = flip ? Math.PI : 0; }
    st = life(C, g, n); if (o.lesson && st.status !== 'mate') st.status = null; G = g; ply = n; sel = null; sure = 0; q = []; mark([]); info.textContent = ''; over = !!g.res && n === g.moves.length; legal = o.legal ? o.legal() : [];
    if (first) { acts.forEach(a => sc.remove(a.root)); acts = st.L.map(b => { const a = new Actor(b.id, b.type, b.col, b.name, o.skin ? o.skin(b.col) : 'firuza'); a.root.position.copy(place(b, a)); a.size = b.dead ? .6 : BIG; a.yaw = near(b.col) ? Math.PI : 0; sc.add(a.root); return a; }); acts.forEach(a => { a.picked = false; }); hush(); }
    acts.forEach(a => { a.picked = false; a.fall = false; });
    const e = st.ev; hl[0].visible = hl[1].visible = !!e; if (e) { hl[0].position.copy(pos(e.m & 127)).y = .006; hl[1].position.copy(pos(e.m >> 7 & 127)).y = .006; }
    const k = st.L.find(b => b.type === 6 && b.col === st.turn); hl[2].visible = st.check; if (st.check) hl[2].position.copy(pos(k.sq)).y = .008;
    settle(); const mode = o.fx ? o.fx() : 2; cineT = 0; acts.forEach(a => { if (a.crown) a.rest(); });
    if (step && e) { if (e.v && mode) { st.L.forEach(b => { const x = A(b); if (b !== e.a && b !== e.v && x.anim) { x.anim.kill(); x.anim = null; x.root.position.copy(place(b, x)); x.size = b.dead ? .6 : BIG; } }); cineT = battle(e, mode); } else walk(e); } else st.L.forEach(b => { const a = A(b), p = place(b, a), f = a.root.position.clone(), s = a.size, z = b.dead ? .6 : BIG; if (a.type !== b.type) { a.set(b.type); } if (f.distanceTo(p) > .01 || s !== z || a.anim) tween(a, .38, x => { a.root.position.lerpVectors(f, p, ease(x)); a.root.position.y += Math.sin(x * Math.PI) * .4; a.size = mix(s, z, x); }); });
    if (!seq) face(); if (e) focus = pos(e.m >> 7 & 127); if (step && e) react(e, k); if (!step && !first) hush();
    if (first && !n && !over && !o.lesson) later(.9, () => speak(A(st.L.find(b => b.type === 6 && near(b.col))), 'Hammamiz tayyormiz. Buyruq bering!'));
    if (over && first) finale();
  };
  /* ---- Jang rejissurasi ---- */
  function direct(ev, up, end) { ev.sort((x, y) => x[0] - y[0]); seq = { t: 0, ev, up, end }; }
  function settle() { // sahnani istalgan lahzada to‘g‘ri holatga keltirib yopadi
    if (!seq) return; const e = seq.end; seq = null; stop = 0; cine.tw = 0; cv.style.filter = ''; fx.clear(); acts.forEach(a => { a.stage = false; a.root.visible = true; }); if (e) e();
  }
  const clear = (p, ca, keep) => acts.forEach(x => { if (keep.includes(x)) return; const d = x.root.position.clone().sub(p).setY(0), along = d.x * Math.sin(ca) + d.z * Math.cos(ca), side = Math.abs(d.x * Math.cos(ca) - d.z * Math.sin(ca)); if (along > .3 && side < 1.15 + along * .1) x.root.visible = false; }), reveal = () => acts.forEach(x => { x.root.visible = true; }); // kadrni to‘sgan donalar yashirinadi
  function camFor(yaw) { let best = 0, bd = 9; for (const q of [yaw + 1.57, yaw - 1.57, yaw]) { const d = Math.atan2(Math.sin(q - baz - az), Math.cos(q - baz - az)); if (Math.abs(d) < Math.abs(bd)) { bd = d; best = d; } } return baz + az + clamp(best, -.75, .75); }
  function battle(e, mode) {
    const a = A(e.a), v = A(e.v), f = a.root.position.clone(), sp = v.root.position.clone().setY(0), p = place(e.a, a), seatP = place(e.v, v), full = mode > 1, dir = sp.clone().sub(f).setY(0); if (dir.lengthSq() < .01) dir.set(0, 0, 1); dir.normalize();
    [a, v].forEach(x => { if (x.anim) x.anim.kill(); x.anim = null; x.rest(); x.stage = full; }); const S = BIG, yaw = Math.atan2(dir.x, dir.z), D = fx.DEATH[v.type], T0 = full ? .95 : .1, K = fx.ATTACK[a.type], hit = T0 + K.d, t1 = hit + .1, end = t1 + D.d, caz = camFor(yaw), ev = [], up = [], c = a.c, K0 = Math.min(Math.max(K.far, v.type > 1 && v.type < 4 ? .98 : .86), Math.max(1, sp.distanceTo(f))), near0 = sp.clone().addScaledVector(dir, -K0), rest0 = sp.clone().addScaledVector(dir, -Math.max(K0, 1.35));
    a.yaw = a.ty = yaw; v.ty = yaw + Math.PI; v.mood = 'panic'; a.mood = 'eager'; a.size = v.size = S;
    if (full) { fx.cutin(a, v, a.name, v.name); fx.snd('cut'); cine.look.copy(sp).setY(.5); cine.a = caz; cine.e = .52; cine.d = 7.4; ev.push([.5, () => { cine.tw = 1; clear(sp, caz, [a, v]); }], [.92, () => { fx.hideCut(); }]); }
    a.trail = null; K.go({ a, f, near: near0, sp, dir, az: caz, S, c, at: (t, fn) => ev.push([T0 + t, fn]), run: (t, d, fn) => up.push({ a: T0 + t, d, f: fn }) });
    if (full) { const mid = new T.Vector3(); up.push({ a: .4, d: hit - .4, f: k => { const w = 1 - k * k * k * k, h = a.root.visible ? a.root.position : near0; mid.copy(h).sub(sp).multiplyScalar(.5 * w); const far = mid.length(); cine.look.copy(sp).setY(.5).add(mid); cine.look.y = Math.min(2.2, cine.look.y); cine.d = 7.4 + Math.max(far * 1.55, K.slash === false && a.type === 5 ? 1.8 * w : 0); if (k >= 1) { cine.look.copy(sp).setY(.5); cine.d = 7.4; } } }); }
    ev.push([hit - .2, () => { fx.lines(1, full ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.45)', .5, .5); }]);
    ev.push([hit, () => { for (let i = 0; i < 4; i++) fx.ghost(a, i, '#fff', 0).visible = false; stop = full ? .13 : .07; shake = .15; fx.snd('hit'); if (K.slash !== false) fx.slash(sp, caz, a.id % 2 ? .7 : -.7, c.gold, K.big ? 1.6 : 1); else { fx.ring(sp.clone().setY(.4), 1.7, .35, '#FFFFFF'); fx.puffs(sp, 8, c.iris2, .8); } if (full) { cv.style.filter = 'grayscale(1) contrast(4) invert(1)'; fx.lines(1.2, 'rgba(10,10,30,.9)', .5, .5); } for (let i = 0; i < 12; i++) fx.P.star.add(sp.clone().setY(.6), new T.Vector3(Math.random() * 6 - 3, Math.random() * 3.4, Math.random() * 6 - 3), { life: .4, size: .06 + Math.random() * .1, drag: 3, color: i % 2 ? '#FFFFFF' : c.gold, rot: [-.5, caz, Math.random() * 6] }); }]);
    up.push({ a: t1, d: .35, f: k => { a.root.position.lerpVectors(near0, rest0, ease(k)); } });
    up.push({ a: hit, d: .1, f: k => { v.tx = -.3 * k; a.tx *= 1 - k; a.tz *= 1 - k; a.sq += (1 - a.sq) * k; } });
    ev.push([hit + .045, () => { cv.style.filter = ''; }], [t1, () => { fx.lines(0); fx.flash('rgba(255,255,255,.5)', 160); v.tx = 0; if (o.talk()) voice(v, 14); if (full) fx.word(D.word, v.c.iris2); }]);
    D.go({ v, p: sp, dir, az: caz, S, look: cine.look, at: (t, fn) => ev.push([t1 + t, fn]), run: (t, d, fn) => up.push({ a: t1 + t, d, f: fn }) });
    if (e.castle) 0; up.push({ a: end - .55, d: .4, f: k => { a.root.position.lerpVectors(rest0, p, k); a.root.position.y = Math.sin(k * Math.PI) * .3; } }); ev.push([end - .3, () => { cine.tw = 0; reveal(); }]);
    direct(ev, up, () => { a.rest(); v.rest(); a.root.position.copy(p); a.size = S; a.joy = .9; if (e.promo) { a.set(e.promo); a.rest(); fx.puffs(p, 16, '#FFE9A8'); a.joy = 1.6; } v.root.position.copy(seatP); v.size = .6; v.mood = 'calm'; fx.ring(seatP, .5, .4, '#FFFFFF', .12); face(); });
    return end;
  }
  this.busy = () => alive && !document.hidden && (!!seq || now < busyT);
  this.skip = settle;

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
    const a = A(e.a), t0 = 1 + cineT, X = cineT ? cineT - .9 : 0;
    if (over || st.status) { busyT = now + 1.4 + cineT; return later(cineT ? cineT + .5 : 1.1, () => { if (over || st.status) finale(); }); }
    if (e.promo) return later(t0, () => speak(a, say('promo', { r: ROLE[e.promo] })));
    if (e.v) { const v = e.v; later(1.5 + X, () => speak(A(v), say('out'))); if (!st.check) { later(4.2 + X, () => { if (!sel) speak(a, say(e.a.caps > 2 ? 'vet' : 'cap')); }); return; } }
    if (st.check) return later(e.v ? 3.6 + X : .8, () => speak(A(king), say('check')));
    if (e.castle) return later(t0, () => speak(a, say('castle')));
    const sc2 = st.L.filter(b => !b.dead && b.mood === 'fear' && b.col === st.turn && b.type !== 6).sort((x, y) => y.type - x.type)[0];
    if (sc2 && sc2.foe === e.a) return later(.9, () => speak(A(sc2), say('fear', { f: e.a.name })));
    if (Math.random() < .4) later(.5, () => speak(a, say('move', { type: a.type })));
  }
  function finale() {
    if (seq) return later(.2, finale); if (finaleDone === ply) return; finaleDone = ply; const mate = st.status === 'mate', w = G.res ? G.res.win : mate ? -st.turn : 0, party = () => { st.L.forEach(b => { const a = A(b); a.mood = w && b.col === -w ? 'sad' : 'calm'; if (w && b.col === w) a.joy = 5; }); const k = st.L.find(b => b.type === 6 && b.col === (w || 1)); speak(A(k), say(w ? 'win' : 'draw')); busyT = now + 2.2; }; hush();
    const kb = w && st.L.find(b => b.type === 6 && b.col === -w), mode = o.fx ? o.fx() : 2; if (!w) return party(); const k = A(kb), D = fx.DEATH[6]; if (!mode || !mate) { k.fall = true; k.kneel = 1; return party(); }
    const p = pos(kb.sq), ev = [], up = []; k.rest(); k.stage = true; k.mood = 'panic'; k.ty = baz + az; cine.look.copy(p).setY(.62); cine.a = baz + az + .35; cine.e = .5; cine.d = 6.6; cine.tw = 1; clear(p, cine.a, [k]); for (const a of acts) if (a !== k) a.mood = 'calm';
    D.go({ v: k, p, dir: new T.Vector3(0, 0, 1), az: cine.a, S: BIG, look: cine.look, at: (t, f) => ev.push([t + .35, f]), run: (t, d, f) => up.push({ a: t + .35, d, f }) }); ev.push([.9, () => fx.word(D.word, '#FFFFFF')], [D.d + .2, () => { cine.tw = 0; reveal(); }]); up.push({ a: D.d, d: .6, f() {} });
    direct(ev, up, () => { const C0 = new T.Vector3(...k.m.crown[1]); k.fall = true; k.kneel = 1; k.tx = .38; k.root.add(k.crown); k.crown.scale.setScalar(BIG); k.crown.position.set(.62, .2, C0.z + .6).multiplyScalar(BIG); k.crown.rotation.z = -1.9; party(); });
  }

  /* ---- Barmoq ---- */
  const scr = (v, out) => { out.copy(v).project(cam); return [(out.x + 1) / 2 * el.clientWidth, (1 - out.y) / 2 * el.clientHeight]; };
  function tap(x, y) {
    if (seq) return settle(); if (!st) return; let best = null, bd = 1e9; const tmp = new T.Vector3(), size = (() => { const a = scr(tmp.set(-.5, 0, 0), new T.Vector3()), b = scr(tmp.set(.5, 0, 0), new T.Vector3()); return Math.hypot(a[0] - b[0], a[1] - b[1]); })();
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
  const pt = new Map(); let mv = 0, pin = 0; 
  cv.addEventListener('pointerdown', e => { pt.set(e.pointerId, [e.clientX, e.clientY]); if (pt.size === 1) mv = 0; else { mv = 99; pin = 0; } try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
  cv.addEventListener('pointermove', e => { const p = pt.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; if (pt.size === 1) { mv += Math.hypot(dx, dy); if (mv > 9) { az = Math.max(-.9, Math.min(.9, az - dx * .006)); el0 = Math.max(.5, Math.min(1.5, el0 + dy * .005)); } } p[0] = e.clientX; p[1] = e.clientY; if (pt.size === 2) { const v = [...pt.values()], d = Math.hypot(v[0][0] - v[1][0], v[0][1] - v[1][1]); if (pin) zoom = Math.max(1, Math.min(2.2, zoom * d / pin)); pin = d; } });
  cv.addEventListener('pointerup', e => { const one = pt.size === 1; pt.delete(e.pointerId); pin = 0; if (one && mv <= 9) { const r = cv.getBoundingClientRect(); tap(e.clientX - r.left, e.clientY - r.top); } }); cv.addEventListener('pointercancel', e => { pt.delete(e.pointerId); pin = 0; });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (alive && el.isConnected) { alive = false; o.lost(); } });

  this.arrow = function (u) { if (!u || !st) return; const f = C.sq(u.slice(0, 2)), t = C.sq(u.slice(2, 4)), b = st.at[f]; pick(null); mark([[f, 0, 1], [t, 0, 1]]); if (b) { sel = b; A(b).picked = true; speak(A(b), say('hint'), true); info.textContent = `${b.name} (${ROLE[b.type]}) ${u.slice(2, 4)} katagiga yurmoqchi.`; } };
  /* Darslar uchun: yulduz nishonlar va gapirtirish */
  const starG = (() => { const s = new T.Shape(); for (let i = 0; i < 16; i++) { const t = i * Math.PI / 8, r = i % 2 ? .19 : .3; s[i ? 'lineTo' : 'moveTo'](Math.sin(t) * r, Math.cos(t) * r); } const g = new T.ExtrudeGeometry(s, { depth: .07, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 1 }); g.translate(0, 0, -.035); return g; })(), starM = lam('#FFC531'); starM.emissive.set('#7A4A00'); let goals = [];
  this.stars = l => { const keep = goals.filter(g => l.includes(g.userData.s)); goals.filter(g => !keep.includes(g)).forEach(g => { fx.ring(g.position, .8, .4, '#FFD75A', 0); for (let i = 0; i < 10; i++) fx.P.star.add(g.position, new T.Vector3(Math.random() * 4 - 2, Math.random() * 3, Math.random() * 4 - 2), { life: .5, size: .12, drag: 2, color: i % 2 ? '#FFE27A' : '#FFFFFF', rot: [-.5, baz, 0] }); fx.snd('ding'); sc.remove(g); }); goals = keep; l.forEach(s => { if (!goals.some(g => g.userData.s === s)) { const m = new T.Mesh(starG, starM); m.position.copy(pos(s)).setY(.5); m.userData.s = s; m.castShadow = true; sc.add(m); goals.push(m); } }); };
  this.tell = (s, text) => { const b = st && st.at[s]; if (b) speak(A(b), text, true); };
  this.hush = hush; this.back = () => pick(null); this.pickAt = tap; this.where = s => { const p = scr((st.at[s] ? pos(s).setY(.42) : pos(s).setY(.08)), new T.Vector3()); return p; };

  /* ---- Kamera va halqa ---- */
  let W = 0, H = 0, dist = 18;
  function camAt(d, a, e2) { cam.position.set(Math.sin(a) * Math.cos(e2) * d, Math.sin(e2) * d, Math.cos(a) * Math.cos(e2) * d); cam.lookAt(0, .1, 0); cam.updateMatrixWorld(); }
  const vB = new T.Vector3(), vC = new T.Vector3();
  function camCine(dt) { cine.w += (cine.tw - cine.w) * Math.min(1, dt * 7); if (cine.w < .004) { cine.w = cine.tw ? cine.w : 0; if (!cine.w) return; } const k = cine.w; vB.set(Math.sin(cine.a) * Math.cos(cine.e), Math.sin(cine.e), Math.cos(cine.a) * Math.cos(cine.e)).multiplyScalar(cine.d).add(cine.look); cam.position.lerp(vB, k); cam.lookAt(vC.set(0, .1, 0).lerp(cine.look, k)); cam.updateMatrixWorld(); }
  function fit() { W = el.clientWidth; H = el.clientHeight; if (!W || !H) return; R.setSize(W, H); cam.aspect = W / H; cam.updateProjectionMatrix(); const P = [[-4.1, 0, 4.1], [4.1, 0, 4.1], [-4.1, 0, 4.9], [-4, 1.3, -4], [0, .4, -4.9]]; for (dist = 9; dist < 45; dist += .25) { camAt(dist, 0, el0); if (P.every(p => { vA.set(...p).project(cam); return Math.abs(vA.x) < .995 && Math.abs(vA.y) < .96; })) break; } }
  function day() { const g = W0.phase != null ? W0.phase : o.phase != null ? o.phase : over ? phase : Math.min(1, ply / 90); if (o.phase != null || W0.phase != null) phase = g; phase += (g - phase) * .02; let i = 0; while (i < 2 && phase > DAY[i + 1][0]) i++; const a = DAY[i], b = DAY[i + 1], k = Math.max(0, Math.min(1, (phase - a[0]) / (b[0] - a[0]))); sun.color.set(a[1]).lerp(col(b[1]), k); sun.intensity = mix(a[2], b[2], k); sky.color.set(a[3]).lerp(col(b[3]), k); sky.intensity = mix(a[4], b[4], k); bg.set(W0.bg ? W0.bg[0] : '#2E4468').lerp(col(W0.bg ? W0.bg[1] : '#161B45'), phase); if (W0.floor) { sun.intensity *= .64; sky.intensity *= .46; } gm.color.set(a[5]).lerp(col(b[5]), k).multiplyScalar(W0.floorMul || .62); if (W0.glow) gm.color.set('#FFFFFF').multiplyScalar(1.6); sun.position.set(...a[6].map((x, j) => mix(x, b[6][j], k))); const nt = Math.max(0, (phase - .6) / .4); lamp.intensity = W0.lamp === 0 ? 0 : nt * 14; halo.opacity = nt * .8; glow.color.set('#8A5E32').lerp(col('#FFC76B'), nt); fly.material.color.set('#FFFDF0').lerp(col('#FFE066'), nt); shade.opacity = .2 * (1 - nt); }
  let slow = 0, fr = 0, prev = performance.now();
  function frame(ts) {
    if (!alive || !el.isConnected) { alive = false; ro.disconnect(); R.dispose(); R.forceContextLoss(); if (ac) ac.close(); return; }
    requestAnimationFrame(frame); let raw = (ts - prev) / 1000, dt = Math.min(.05, Math.max(0, raw)); prev = ts; if (!st || !W) return; now += dt; let sdt = dt; if (stop > 0) { stop -= dt; sdt = 0; }
    if (seq) { const q = seq, t = q.t += sdt; while (seq === q && q.ev.length && q.ev[0][0] <= t) q.ev.shift()[1](); if (seq === q) { q.up = q.up.filter(u => { if (t < u.a) return true; const k = Math.min(1, (t - u.a) / u.d); u.f(k, sdt); return k < 1; }); if (!q.up.length && !q.ev.length) settle(); } }
    fx.update(sdt, dt);
    if (raw < .5 && ++fr > 40) { slow += raw; if (fr === 100) { const av = slow / 60; if (av > .034) { if (pr > 1) { pr = Math.max(1, pr * .75); R.setPixelRatio(pr); R.setSize(W, H); } else if (R.shadowMap.enabled) { R.shadowMap.enabled = false; sun.castShadow = false; } } fr = 0; slow = 0; } }
    const run = q.filter(x => x[0] <= now); q = q.filter(x => x[0] > now); run.forEach(x => x[1]());
    tw = tw.filter(w => { if (w.dead) return false; w.t = Math.min(1, w.t + dt / w.dur); w.f(w.t); if (w.t >= 1) { w.a.anim = null; w.dead = true; if (w.end) w.end(); return false; } return true; });
    acts.forEach(a => { a.look = a.anim ? a.look : a.mood === 'fear' && a.b.foe && Math.sin(now * 1.3 + a.ph) > -.2 ? A(a.b.foe).root.position : speaker && speaker !== a ? speaker.root.position : focus && Math.sin(now * .5 + a.ph) > -.55 ? focus : null; a.cam = baz + az; a.update(now, a.stage && stop > 0 ? 0 : dt); });
    tulips.forEach((g, i) => { g.userData.t += dt; const k = Math.min(1, Math.max(0, g.userData.t - i * .012) / .28); g.scale.setScalar(Math.max(.01, k * (1 + Math.sin(k * Math.PI) * .35))); g.rotation.z = Math.sin(now * 2.2 + i) * .09; });
    clouds.forEach((c, i) => { c.position.x += dt * (.35 + i * .1); if (c.position.x > 14) c.position.x = -14; });
    for (let i = 0; i < FN; i++) { const a = now * (.16 + i % 5 * .04) + i * 2.4, d = 4.8 + (i % 7) * .6; fp[i * 3] = Math.cos(a) * d; fp[i * 3 + 1] = .7 + Math.sin(now * 1.6 + i) * .4; fp[i * 3 + 2] = Math.sin(a * 1.1) * d; } fg.attributes.position.needsUpdate = true;
    flags.forEach((f, i) => { f.rotation.y = Math.sin(now * 1.1 + i) * .22; });
    goals.forEach((g, i) => { g.rotation.set(-.8, baz + az, now * .9 + i, 'YXZ'); g.position.y = .5 + Math.sin(now * 2.4 + i) * .06; });
    day(); const tb = flip ? Math.PI : 0; baz += (tb - baz) * Math.min(1, dt * 5); shake = Math.max(0, shake - dt * .25); camAt(dist / zoom, baz + az, el0); camCine(dt); cam.position.y += Math.sin(now * 60) * shake;
    if (speaker) { sayT -= dt; if (sayT <= 0) hush(); else { const p = scr(vA.copy(speaker.root.position).setY(speaker.root.position.y + speaker.m.h * speaker.size + .12), vA), w = bub.offsetWidth, h = bub.offsetHeight, x = Math.max(8, Math.min(W - w - 8, p[0] - w / 2)), y = Math.max(6, p[1] - h - 10); bub.style.transform = `translate(${x}px,${y}px)`; bub.style.setProperty('--tx', Math.max(14, Math.min(w - 14, p[0] - x)) + 'px'); } }
    else if (!over && !seq && !document.hidden && (idle -= dt) < 0) { idle = 13; const l = st.L.filter(b => !b.dead && b.col === st.turn && ['sleep', 'fear', 'calm'].includes(b.mood) && b.type !== 6), b = l[Math.floor(Math.random() * l.length)]; if (b) speak(A(b), say(b.mood === 'calm' ? 'calm' : b.mood, { f: b.foe && b.foe.name })); }
    R.render(sc, cam);
  }
  const ro = new ResizeObserver(fit); ro.observe(el); fit(); requestAnimationFrame(frame);
  this.where2 = () => seq && seq.t; this.debug = { get acts() { return acts; }, get seq() { return seq; }, get cine() { return cine; }, get st() { return st; }, get calls() { return R.info.render; }, get pr() { return pr; }, set phase(v) { phase = v; } };
}
Living.ok = () => { try { const c = document.createElement('canvas'), g = c.getContext('webgl2') || c.getContext('webgl'); if (!g) return false; const x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return true; } catch (e) { return false; } };
Living.danger = danger; Living.skins = Object.keys(SKINS); Living.sets = Object.keys(SETS);
Living.portrait = (type, c, w, h, group, skin) => { // ilova rasmlari uchun: shaffof fonda qahramon
  const R = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }), sc = new T.Scene(), cam = new T.PerspectiveCamera(24, w / h, .1, 50), sun = new T.DirectionalLight('#FFF3E0', 2.35); R.setSize(w, h); if (SETS[skin]) { sc.environment = envOf(R); sun.intensity = 1.7; } sun.position.set(-3, 5, 5); sc.add(sun, new T.HemisphereLight('#DDE6FF', '#8A7A9A', SETS[skin] ? .65 : 1.7));
  const put = (t, k, x, z, y, m) => { const a = new Actor(3, t, k, '', skin || 'firuza'); a.root.position.set(x, 0, z); a.yaw = a.ty = y; a.stage = a.pose = true; a.mood = m || 'calm'; a.blink = 9; for (let i = 0; i < 30; i++) a.update(.4, .05); sc.add(a.root); return a; };
  if (group === 'set') { [[2, 1, -.72, .1, .1], [5, 1, .02, -.3, .1], [4, -1, .8, -.05, -.25]].forEach(q => put(...q)); cam.position.set(0, 1.35, 4.7); cam.lookAt(0, .6, 0); }
  else if (group === 'six') { [1, 4, 2, 3, 5, 6].forEach((t, i) => put(t, c, -2.35 + i * .94, 0, i < 3 ? .25 : -.25)); cam.position.set(0, 1.4, 4.4); cam.lookAt(0, .62, 0); }
  else if (group === 'trio') { [[5, c, -.02, -.1, .1], [1, c, -.62, .35, .3], [2, c, .68, .2, -.4]].forEach(q => put(...q)); cam.position.set(0, 1.25, 4.6); cam.lookAt(0, .66, 0); }
  else if (group) { [[6, 1, -.42, 0, .12], [5, -1, .48, -.05, -.15], [3, 1, -1.22, .2, .3], [2, -1, 1.22, .25, -.45], [4, -1, 1.95, -.25, -.4], [4, 1, -1.98, -.3, .4], [1, 1, -.62, .85, .15], [1, -1, .62, .85, -.2]].forEach(q => put(...q, q[0] === 1 ? 'eager' : 'calm')); cam.position.set(0, 1.3, 5.55); cam.lookAt(0, .7, 0); }
  else if (SETS[skin]) { const a = put(type, c, 0, 0, type === 2 ? 0 : c > 0 ? .3 : -.3), H = a.m.h; cam.position.set(0, H * .5 + .34, .95 + H * 1.95); cam.lookAt(0, H * .5 + .01, 0); }
  else { const a = put(type, c, 0, 0, c > 0 ? .38 : -.38, 'calm'), y = type === 6 ? 1.02 : a.m.eye[1] - .02, d = type === 4 ? 2.9 : type === 3 ? 2.6 : 2.25; cam.position.set(0, y + .16, d); cam.lookAt(0, y, 0); }
  R.render(sc, cam); const u = R.domElement.toDataURL('image/webp', .9); R.dispose(); R.forceContextLoss(); return u; };
Living.chronicle = (g, side) => chronicle(life(ChessCore(), g, g.moves.length).L, side);
window.Living = Living;
