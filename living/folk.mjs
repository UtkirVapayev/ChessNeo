// Tirik donalar: har biri kod bilan yasalgan chinni qahramon
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const TEAM = {
  1: { robe: '#F6E7C8', head: '#FFF7E8', trim: '#17939A', gold: '#E9A52F', dark: '#1D2A44' },
  '-1': { robe: '#2B3580', head: '#8E9BF0', trim: '#FF8246', gold: '#FFC857', dark: '#0E1433' }
};
const mat = new T.MeshPhongMaterial({ vertexColors: true, shininess: 38, specular: 0x333333 });
const white = new T.MeshPhongMaterial({ color: 0xffffff, shininess: 80 }), black = new T.MeshPhongMaterial({ color: 0x0b1020, shininess: 120, specular: 0x999999 });
const M = new T.Matrix4(), E = new T.Euler(), Qn = new T.Quaternion();
function part(geo, col, p = [0, 0, 0], s = [1, 1, 1], r = [0, 0, 0]) {
  let g = geo.index ? geo.toNonIndexed() : geo; g.deleteAttribute('uv');
  g.applyMatrix4(M.compose(new T.Vector3(...p), Qn.setFromEuler(E.set(...r)), new T.Vector3(...s)));
  const c = new T.Color(col), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new T.BufferAttribute(a, 3)); return g;
}
const ball = (r, w = 14) => new T.SphereGeometry(r, w, Math.round(w * .7));
const cyl = (a, b, h, n = 16) => new T.CylinderGeometry(a, b, h, n);
const cone = (r, h, n = 10) => new T.ConeGeometry(r, h, n);
const ring = (r, t) => new T.TorusGeometry(r, t, 7, 22);
const lathe = pts => new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), 22);
const FLAT = [Math.PI / 2, 0, 0];

const BUILD = {
  1(c) { // piyoda: do‘ppili yigitcha
    const a = [part(lathe([[0, 0], [.27, .02], [.28, .07], [.21, .3], [.12, .44], [0, .46]]), c.robe), part(ring(.235, .025), c.trim, [0, .22, 0], [1, 1, 1], FLAT),
      part(ball(.19), c.head, [0, .58, 0]), part(cyl(.13, .178, .11), c.trim, [0, .725, 0]), part(ring(.176, .016), c.gold, [0, .675, 0], [1, 1, 1], FLAT)];
    for (let i = 0; i < 4; i++) a.push(part(ball(.026, 7), c.head, [Math.sin(i * 1.571 + .785) * .157, .74, Math.cos(i * 1.571 + .785) * .157]));
    for (const x of [-1, 1]) a.push(part(ball(.062, 9), c.head, [x * .225, .31, .08]), part(ball(.085, 9), c.dark, [x * .1, .03, .18], [1, .6, 1.3]));
    return { g: a, eye: [.082, .605, .15, .07], mouth: [0, .5, .178], h: .8 };
  },
  2(c) { // ot
    const a = [part(ball(.24), c.robe, [0, .42, -.05], [.92, .9, 1.25]), part(cyl(.12, .19, .4), c.robe, [0, .62, .14], [1, 1, 1], [.42, 0, 0]), part(ball(.15), c.robe, [0, .82, .24], [.95, 1, 1.05]),
      part(ball(.115), c.head, [0, .72, .37], [1, .9, 1.15]), part(cyl(.235, .25, .14), c.trim, [0, .5, -.08], [.98, 1, 1.05]), part(ring(.13, .016), c.gold, [0, .75, .29], [1, 1, 1], [.5, 0, 0])];
    for (const x of [-1, 1]) { a.push(part(cone(.05, .15, 7), c.robe, [x * .085, 1, .2], [1, 1, .7], [-.1, 0, -x * .2]), part(ball(.018, 6), c.dark, [x * .045, .73, .5]));
      for (const z of [-.22, .13]) a.push(part(cyl(.062, .07, .28, 9), c.robe, [x * .13, .17, z]), part(cyl(.075, .08, .07, 9), c.dark, [x * .13, .035, z])); }
    for (let i = 0; i < 5; i++) a.push(part(ball(.07, 8), c.trim, [0, .98 - i * .1, .13 - i * .055], [.6, 1.1, 1]));
    a.push(part(cone(.07, .32, 8), c.trim, [0, .36, -.38], [1, 1, 1], [.5, 0, 0]));
    return { g: a, eye: [.095, .87, .34, .068], mouth: [0, .665, .485], h: 1.05 };
  },
  3(c) { // fil: haqiqiy fil
    const a = [part(ball(.29), c.robe, [0, .43, -.07], [1, .95, 1.1]), part(ball(.225), c.robe, [0, .66, .17]), part(cyl(.27, .3, .16), c.trim, [0, .56, -.12], [1, 1, 1]), part(ring(.3, .02), c.gold, [0, .49, -.12], [1, 1, 1], FLAT),
      part(cone(.1, .13, 10), c.trim, [0, .91, .13]), part(ball(.032, 7), c.gold, [0, .985, .13])];
    for (const x of [-1, 1]) { a.push(part(cone(.03, .16, 7), '#FFFFFF', [x * .1, .5, .37], [1, 1, 1], [2.2, 0, 0])); for (const z of [-.22, .1]) a.push(part(cyl(.095, .105, .26, 10), c.robe, [x * .15, .13, z]), part(ring(.1, .014), c.gold, [x * .15, .05, z], [1, 1, 1], FLAT)); }
    const tr = new T.TubeGeometry(new T.CatmullRomCurve3([[0, .02, 0], [0, -.13, .1], [0, -.28, .1], [0, -.34, .2]].map(p => new T.Vector3(...p))), 14, .058, 8);
    return { g: a, eye: [.105, .72, .345, .066], mouth: [0, .5, .33], h: 1, trunk: [part(tr, c.head), [0, .62, .36]], ear: [x => part(ball(.17, 10), c.head, [x * .14, -.02, 0], [1, 1.15, .22]), [.17, .7, .12]] };
  },
  4(c) { // rux: yuradigan minora
    const a = [part(lathe([[0, .06], [.29, .06], [.3, .12], [.235, .2], [.215, .7], [.255, .78], [.26, .9], [0, .9]]), c.robe), part(ring(.225, .022), c.trim, [0, .7, 0], [1, 1, 1], FLAT), part(ring(.27, .026), c.trim, [0, .15, 0], [1, 1, 1], FLAT), part(cyl(.012, .012, .3, 5), c.dark, [0, 1.08, 0]), part(cone(.08, .2, 3), c.trim, [.09, 1.16, 0], [1, 1, .15], [0, 0, -1.57])];
    for (let i = 0; i < 7; i++) { const t = i * Math.PI * 2 / 7; a.push(part(new T.BoxGeometry(.12, .1, .08), c.robe, [Math.sin(t) * .215, .94, Math.cos(t) * .215], [1, 1, 1], [0, t, 0])); }
    for (const x of [-1, 1]) a.push(part(ball(.1, 9), c.dark, [x * .13, .045, .12], [1, .6, 1.4]), part(new T.BoxGeometry(.05, .11, .03), c.dark, [x * .2, .33, .125], [1, 1, 1], [0, x * .95, 0]));
    return { g: a, eye: [.095, .56, .195, .078], mouth: [0, .42, .226], h: 1.05 };
  },
  5(c) { // farzin: sallali dono vazir
    const a = [part(lathe([[0, 0], [.3, .02], [.31, .07], [.2, .42], [.14, .74], [0, .78]]), c.robe), part(ring(.2, .03), c.gold, [0, .43, 0], [1, 1, 1], FLAT), part(ring(.29, .024), c.trim, [0, .1, 0], [1, 1, 1], FLAT), part(ball(.18), c.head, [0, .9, 0]),
      part(ball(.215), c.trim, [0, 1.13, -.05], [1, .6, 1]), part(ring(.165, .052), c.head, [0, 1.075, -.04], [1, 1, 1], [1.35, .1, 0]), part(ball(.042, 8), c.gold, [0, 1.13, .16]), part(cone(.045, .24, 7), c.gold, [0, 1.29, .1], [1, 1, .4], [-.25, 0, 0]), part(cone(.09, .24, 9), c.dark, [0, .73, .14], [1, 1, .6], [Math.PI - .15, 0, 0]), part(new T.BoxGeometry(.06, .6, .02), c.trim, [0, .38, .245], [1, 1, 1], [-.22, 0, 0])];
    for (const x of [-1, 1]) a.push(part(cone(.1, .36, 9), c.robe, [x * .2, .53, .04], [1, 1, 1], [-.25, 0, x * .45]), part(ball(.06, 9), c.head, [x * .275, .38, .12]));
    return { g: a, eye: [.078, .935, .145, .066], mouth: [0, .83, .172], h: 1.35 };
  },
  6(c) { // shoh
    const a = [part(lathe([[0, 0], [.33, .02], [.34, .09], [.25, .42], [.18, .76], [0, .8]]), c.robe), part(ring(.325, .034), c.trim, [0, .07, 0], [1, 1, 1], FLAT), part(ring(.175, .062), c.trim, [0, .75, 0], [1.1, 1, 1], FLAT), part(ring(.245, .03), c.gold, [0, .43, 0], [1, 1, 1], FLAT), part(ball(.2), c.head, [0, .95, 0]),
      part(ball(.13), '#E8ECF6', [0, .8, .13], [1.05, 1.15, .6]), part(cyl(.2, .18, .11), c.gold, [0, 1.12, 0]), part(ball(.16), c.trim, [0, 1.16, 0], [1, .75, 1])];
    for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3; a.push(part(cone(.05, .14, 6), c.gold, [Math.sin(t) * .175, 1.23, Math.cos(t) * .175]), part(ball(.024, 6), c.trim, [Math.sin(t) * .178, 1.31, Math.cos(t) * .178])); }
    a.push(part(ball(.05, 9), c.gold, [0, 1.32, 0]));
    for (const x of [-1, 1]) a.push(part(cone(.11, .38, 9), c.robe, [x * .23, .54, .04], [1, 1, 1], [-.25, 0, x * .45]), part(ball(.066, 9), c.head, [x * .31, .38, .13]));
    return { g: a, eye: [.086, .995, .16, .07], mouth: [0, .87, .212], h: 1.45 };
  }
};
const cache = {};
function model(type, col) {
  const k = type * col; if (cache[k]) return cache[k];
  const c = TEAM[col], b = BUILD[type](c), e = b.eye, m = { h: b.h, eye: e, mouth: b.mouth, main: mergeGeometries(b.g) };
  const pair = (r, z, w) => mergeGeometries([-1, 1].map(x => { const g = ball(r, w); g.translate(x * e[0], 0, z); return g; }));
  m.eyes = pair(e[3], 0, 12); m.pup = pair(e[3] * .56, e[3] * .62, 8);
  m.brow = part(new T.CapsuleGeometry(e[3] * .16, e[3] * 1.15, 3, 6), col > 0 ? '#6A4A2C' : '#FFC857', [0, 0, 0], [1, 1, 1], [0, 0, Math.PI / 2]);
  if (b.trunk) m.trunk = b.trunk; if (b.ear) m.ear = [b.ear[0](-1), b.ear[0](1), b.ear[1]];
  return cache[k] = m;
}
const mouthG = ball(.045, 10);

export class Actor {
  constructor(id, type, col, name) {
    this.id = id; this.col = col; this.name = name; this.root = new T.Group(); this.body = new T.Group(); this.root.add(this.body);
    this.ph = (id * 2.399) % 6.283; this.blink = 1 + (id * .77) % 4; this.yaw = this.ty = 0; this.mood = 'calm'; this.look = null; this.talk = 0; this.joy = 0; this.lean = 0; this.anim = null; this.seat = false; this.cam = 0; this.size = 1; this.set(type);
  }
  set(type) {
    if (this.type === type) return; this.type = type; this.body.clear(); const m = this.m = model(type, this.col), add = (g, mt) => { const x = new T.Mesh(g, mt); this.body.add(x); return x; };
    this.main = add(m.main, mat); this.main.castShadow = true;
    const e = m.eye; this.eyes = add(m.eyes, white); this.pup = add(m.pup, black); this.eyes.position.set(0, e[1], e[2]);
    this.br = [-1, 1].map(x => { const b = add(m.brow, mat); b.position.set(x * e[0], e[1] + e[3] * 1.4, e[2] + e[3] * .55); return b; });
    this.mo = add(mouthG, black); this.mo.position.set(...m.mouth);
    this.trunk = m.trunk && add(m.trunk[0], mat); if (this.trunk) { this.trunk.position.set(...m.trunk[1]); this.trunk.castShadow = true; }
    this.ears = m.ear && [-1, 1].map((x, i) => { const r = add(m.ear[i], mat); r.position.set(x * m.ear[2][0], m.ear[2][1], m.ear[2][2]); return r; });
  }
  update(t, dt) {
    const b = this.body, md = this.mood, e = this.m.eye, ph = this.ph, fear = md === 'fear' || md === 'panic', sleep = md === 'sleep', sad = md === 'sad';
    let d = this.ty - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); this.yaw += d * Math.min(1, dt * 6); this.root.rotation.y = this.yaw;
    const br = Math.sin(t * (sleep ? 1.1 : 2) + ph) * (sleep ? .03 : .014); let y = 0, sy = 1 + br, x = 0, rz = Math.sin(t * .9 + ph) * .02, rx = 0;
    if (fear) { x = Math.sin(t * 48 + ph) * (md === 'panic' ? .02 : .012); sy *= .93; rx = -.07; }
    if (md === 'eager') { y = Math.abs(Math.sin(t * 4.5 + ph)) * .045; rx = .09; }
    if (sleep) rx = .16 + Math.sin(t * 1.1 + ph) * .03; if (sad) rx = .13;
    if (this.picked) { y += Math.abs(Math.sin(t * 6)) * .1; sy *= 1 + Math.sin(t * 12) * .02; }
    if (this.joy > 0) { this.joy -= dt; y += Math.abs(Math.sin(t * 9 + ph)) * .2; rz += Math.sin(t * 9 + ph) * .12; }
    if (this.nope > 0) { this.nope -= dt; this.root.rotation.y += Math.sin(t * 16) * .3; }
    this.lean += ((this.fall ? 1.45 : 0) - this.lean) * Math.min(1, dt * 3.5);
    rx -= .4 * Math.max(0, Math.cos(this.yaw - this.cam)) * (this.fall ? 0 : 1); // kameraga boshini ko‘tarib qaraydi
    b.position.set(x, y, 0); b.scale.set(this.size * (2 - sy), this.size * sy, this.size * (2 - sy)); b.rotation.set(rx + this.lean, 0, rz);
    // ko‘z va qosh
    this.blink -= dt; if (this.blink < -.13) this.blink = 1.8 + Math.random() * 4;
    const open = this.fall || sleep ? .1 : this.blink < 0 ? .1 : fear ? 1.22 : sad ? .72 : this.joy > 0 ? .55 : 1; this.eyes.scale.y += (open - this.eyes.scale.y) * Math.min(1, dt * 26); this.pup.visible = this.eyes.scale.y > .3;
    let gx = 0, gy = 0; if (this.look) { const a = Math.atan2(this.look.x - this.root.position.x, this.look.z - this.root.position.z) - this.yaw; gx = Math.sin(a); gy = Math.cos(a) > 0 ? -.35 : 0; if (Math.cos(a) < 0) gx = Math.sign(gx); }
    const q = e[3] * .36, k = Math.min(1, dt * 9), P = this.pup.position; P.x += (gx * q - P.x) * k; P.y += (e[1] + gy * q - P.y) * k; P.z = e[2] + (fear ? .004 : 0); const ps = fear ? .72 : md === 'eager' ? 1.15 : 1; this.pup.scale.set(1, ps, 1);
    const ang = fear || sad ? .42 : md === 'eager' ? -.42 : this.joy > 0 ? .3 : .16, up = fear || this.joy > 0 ? .5 : 0;
    this.br.forEach((o, i) => { const s = i ? 1 : -1; o.rotation.z += (-s * ang - o.rotation.z) * k; o.position.y = e[1] + e[3] * (1.5 + up); });
    this.talk = Math.max(0, this.talk - dt); const op = this.talk > 0 ? .5 + Math.abs(Math.sin(t * 17 + ph)) * .9 : fear ? .75 : this.joy > 0 ? 1 : .24; this.mo.scale.set(fear ? .6 : this.joy > 0 ? 1.2 : .9, op, .35);
    if (this.trunk) this.trunk.rotation.set(this.joy > 0 || this.talk > 0 ? -.9 + Math.sin(t * 8) * .2 : Math.sin(t * 1.4 + ph) * .13, 0, Math.sin(t * 1.1 + ph) * .16);
    if (this.ears) this.ears.forEach((r, i) => { r.rotation.y = (i ? -1 : 1) * (.35 + Math.sin(t * (fear ? 14 : 2.2) + ph) * .28); });
  }
}
