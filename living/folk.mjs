// Tirik donalar: har biri kod bilan yasalgan, anime uslubida bo‘yalgan qahramon
import * as T from 'three';
import { SETS, setModel, emote } from './sets.mjs';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const TEAM = {
  1: { robe: '#FBF0DA', head: '#FFF9EE', trim: '#12908F', gold: '#E2A02C', dark: '#24304F', iris: '#12A39C', iris2: '#7DE8D8', soft: '#E6D3B0' },
  '-1': { robe: '#2A2F78', head: '#A5AEF7', trim: '#EE5A3A', gold: '#FFC04D', dark: '#12143A', iris: '#E4442C', iris2: '#FFC36B', soft: '#3D45A0' }
};
/* Kolleksiya: har bir libos ikkala tomon uchun ranglar va bezak beradi */
export const SKINS = {
  firuza: {},
  anor: { 1: { trim: '#B3203F', gold: '#E9A93A', iris: '#C2274A', iris2: '#FF9AA8', robe: '#FFF0E2' }, '-1': { robe: '#4A1030', head: '#F0A9B4', trim: '#E8B23C', gold: '#FFD87A', iris: '#D9304F', iris2: '#FFB38A', soft: '#7A2347' }, acc: 'scarf' },
  muz: { 1: { robe: '#E8F6FF', head: '#F6FCFF', trim: '#3E7BE0', gold: '#A9C8E8', iris: '#2F6FE0', iris2: '#9BE4FF', soft: '#BFDDF2' }, '-1': { robe: '#1F4C7A', head: '#BFE6FF', trim: '#7FE0F2', gold: '#DDF6FF', iris: '#1E9BD0', iris2: '#C8FAFF', soft: '#3A78A8' }, acc: 'crystal' },
  nilufar: { 1: { robe: '#FFEAF3', head: '#FFF7F4', trim: '#D8508E', gold: '#F0B65A', iris: '#C23C93', iris2: '#FFB0DC', soft: '#F3BFD4' }, '-1': { robe: '#4B2472', head: '#DDB8F7', trim: '#FF7FB4', gold: '#FFD08A', iris: '#C840B0', iris2: '#FFB6E6', soft: '#74419E' }, acc: 'wings' },
  tun: { 1: { robe: '#D9DBEA', head: '#F4F4FF', trim: '#4B3FA8', gold: '#C9B8FF', iris: '#5B46D8', iris2: '#C3B4FF', soft: '#AEB0D0' }, '-1': { robe: '#15132B', head: '#8D83C9', trim: '#8B5CF6', gold: '#D8C6FF', iris: '#A23BF0', iris2: '#F0B8FF', soft: '#2F2A58' }, acc: 'wings2' },
  quyosh: { 1: { robe: '#FFF3C9', head: '#FFFBEA', trim: '#D98A14', gold: '#FFC928', iris: '#C9720C', iris2: '#FFE27A', soft: '#F0D48A' }, '-1': { robe: '#5A2A0E', head: '#F5C48A', trim: '#FFB31F', gold: '#FFE27A', iris: '#E07A10', iris2: '#FFF0A0', soft: '#8A4A1C' }, acc: 'halo' }
};
export const colors = (col, skin) => SETS[skin] ? SETS[skin].c[col] : Object.assign({}, TEAM[col], (SKINS[skin] || {})[col]);
/* Bosqichli soya (cel shading) + yon tomondan yengil nur */
const grad = new T.DataTexture(new Uint8Array([120, 176, 255, 255]), 4, 1, T.RedFormat); grad.minFilter = grad.magFilter = T.NearestFilter; grad.needsUpdate = true;
export const mat = new T.MeshToonMaterial({ vertexColors: true, gradientMap: grad });
mat.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'float rim = 1. - max(0., dot(normalize(vViewPosition), normal)); outgoingLight += diffuseColor.rgb * smoothstep(.62, .7, rim) * .32;\n#include <opaque_fragment>'); };
const line = new T.MeshBasicMaterial({ color: '#141331', side: T.BackSide });
line.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normalize(normal) * .0135;'); };
line.defines = { USE_LINE_NORMAL: '' };
const flat = new T.MeshBasicMaterial({ vertexColors: true });
export const glowMat = new T.MeshBasicMaterial({ color: '#ffffff' });

const M = new T.Matrix4(), E = new T.Euler(), Qn = new T.Quaternion();
export function part(geo, col, p = [0, 0, 0], s = [1, 1, 1], r = [0, 0, 0]) {
  const g = geo.index ? geo.toNonIndexed() : geo; g.deleteAttribute('uv');
  g.applyMatrix4(M.compose(new T.Vector3(...p), Qn.setFromEuler(E.set(...r)), new T.Vector3(...s)));
  const c = new T.Color(col), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new T.BufferAttribute(a, 3)); return g;
}
const ball = (r, w = 16) => new T.SphereGeometry(r, w, Math.round(w * .75)), cyl = (a, b, h, n = 18) => new T.CylinderGeometry(a, b, h, n), cone = (r, h, n = 12) => new T.ConeGeometry(r, h, n);
const ring = (r, t) => new T.TorusGeometry(r, t, 8, 26), lathe = p => new T.LatheGeometry(p.map(q => new T.Vector2(q[0], q[1])), 28), FLAT = [Math.PI / 2, 0, 0], gem = r => new T.OctahedronGeometry(r);
const box = (a, b, c) => new T.BoxGeometry(a, b, c);
function hem(a, r, y, n, col, k = 1) { for (let i = 0; i < n; i++) { const t = i * Math.PI * 2 / n; a.push(part(gem(.028 * k), col, [Math.sin(t) * r, y, Math.cos(t) * r], [1, 1.3, .7], [0, t, 0])); } }
function arms(a, c, y, x, k = 1) { for (const s of [-1, 1]) a.push(part(cone(.1 * k, .34 * k, 12), c.robe, [s * x, y, .05], [1, 1, 1], [-.3, 0, s * .5]), part(ring(.082 * k, .018 * k), c.trim, [s * (x + .06 * k), y - .13 * k, .1], [1, 1, 1], [1.25, s * .3, 0]), part(ball(.06 * k, 10), c.head, [s * (x + .075 * k), y - .165 * k, .115])); }

const BUILD = {
  1(c) { // piyoda: do‘ppili yosh botir
    const a = [part(lathe([[0, 0], [.27, .01], [.285, .05], [.235, .2], [.17, .34], [.13, .45], [0, .47]]), c.robe), part(ring(.27, .024), c.trim, [0, .05, 0], [1, 1, 1], FLAT), part(ring(.195, .032), c.trim, [0, .275, 0], [1, .92, 1], FLAT), part(box(.075, .16, .03), c.trim, [.05, .2, .215], [1, 1, 1], [-.25, 0, .15]),
      part(box(.035, .2, .02), c.gold, [-.045, .385, .155], [1, 1, 1], [-.35, 0, -.35]), part(box(.035, .2, .02), c.gold, [.045, .385, .155], [1, 1, 1], [-.35, 0, .35]),
      part(ball(.215, 20), c.head, [0, .62, 0], [1, .95, .98]), part(ball(.21, 20), c.dark, [0, .655, -.03], [1.03, .92, 1.02]), part(cyl(.15, .208, .12, 20), c.trim, [0, .79, -.01]), part(ring(.205, .017), c.gold, [0, .735, -.01], [1, 1, 1], FLAT)];
    for (const x of [-1, 1]) a.push(part(ball(.08, 10), c.dark, [x * .1, .03, .18], [1, .6, 1.35]));
    for (let i = 0; i < 4; i++) { const t = i * 1.571; a.push(part(gem(.042), c.head, [Math.sin(t) * .178, .795, Math.cos(t) * .178 - .01], [.8, 1.1, .5], [-.4 * Math.cos(t), t, 0])); }
    arms(a, c, .36, .19, .9); return { g: a, eye: [.085, .615, .168, .058, .34], mouth: [0, .525, .195], h: .9 };
  },
  2(c) { // ot: egarlangan tulpor
    const a = [part(ball(.25, 20), c.robe, [0, .44, -.08], [.88, .86, 1.2]), part(ball(.2), c.robe, [0, .5, .12], [.92, 1.05, .9])];
    [[.62, .15, .165], [.72, .185, .145], [.81, .21, .132], [.89, .225, .128]].forEach(q => a.push(part(ball(q[2]), c.robe, [0, q[0], q[1]], [.86, 1, 1])));
    a.push(part(ball(.148, 18), c.robe, [0, .94, .26], [.9, .95, 1]), part(ball(.105, 16), c.head, [0, .845, .39], [.86, .8, 1.15]), part(cyl(.236, .25, .15, 22), c.trim, [0, .53, -.1], [.92, 1, 1.05]), part(ring(.248, .018), c.gold, [0, .455, -.1], [.92, 1.05, 1], FLAT), part(ball(.12), c.dark, [0, .645, -.1], [1.1, .45, 1.1]), part(ring(.118, .015), c.gold, [0, .855, .325], [.92, 1, 1], [.45, 0, 0]), part(ring(.185, .022), c.gold, [0, .6, .14], [.93, 1.05, 1], [1.05, 0, 0]), part(gem(.045), c.trim, [0, .52, .315]));
    for (const x of [-1, 1]) { a.push(part(cone(.048, .17, 8), c.robe, [x * .08, 1.1, .2], [1, 1, .65], [-.1, 0, -x * .16]), part(cone(.026, .11, 6), c.trim, [x * .081, 1.09, .222], [1, 1, .4], [-.1, 0, -x * .16]), part(ball(.016, 6), c.dark, [x * .042, .865, .505]));
      for (const z of [-.24, .13]) a.push(part(cyl(.066, .05, .26, 10), c.robe, [x * .125, .21, z]), part(cyl(.058, .072, .1, 10), c.trim, [x * .125, .1, z]), part(cyl(.074, .08, .06, 10), c.dark, [x * .125, .03, z])); }
    [[1.09, .17, .1], [1, .08, .12], [.89, .05, .12], [.78, .02, .11], [.68, -.02, .09]].forEach((q, i) => a.push(part(cone(q[2] * .72, .24, 7), i % 2 ? c.gold : c.trim, [0, q[0], q[1]], [.6, 1, 1], [-1.05 - i * .16, 0, 0])));
    a.push(part(cone(.05, .16, 7), c.trim, [0, 1.06, .345], [.8, 1, .7], [2.5, 0, 0]), part(ball(.075), c.trim, [0, .5, -.4], [.7, 1, .9]), part(ball(.08), c.trim, [0, .37, -.45], [.65, 1.5, .8]), part(cone(.06, .18, 8), c.gold, [0, .22, -.45], [.8, 1, .8], [Math.PI, 0, 0]));
    return { g: a, eye: [.1, .96, .352, .052, .5], mouth: [0, .79, .475], h: 1.15 };
  },
  3(c) { // fil: bezatilgan jangovar fil
    const a = [part(ball(.3, 20), c.robe, [0, .43, -.08], [1, .93, 1.08]), part(ball(.235, 20), c.robe, [0, .68, .15]), part(cyl(.265, .315, .2, 24), c.trim, [0, .55, -.12]), part(ring(.314, .021), c.gold, [0, .455, -.12], [1, 1, 1], FLAT), part(cyl(.13, .17, .1, 8), c.gold, [0, .7, -.17]), part(ball(.135, 14), c.trim, [0, .77, -.17], [1, .85, 1]), part(gem(.05), c.gold, [0, .92, -.17], [.7, 1.4, .7]),
      part(box(.18, .15, .03), c.trim, [0, .84, .32], [1, 1, 1], [-.75, 0, 0]), part(gem(.055), c.gold, [0, .83, .35], [.9, 1.2, .5], [-.7, 0, 0])];
    for (let i = 0; i < 10; i++) { const t = i * .628; a.push(part(ball(.022, 7), c.gold, [Math.sin(t) * .318, .42, Math.cos(t) * .318 - .12])); }
    for (const x of [-1, 1]) { a.push(part(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(x * .1, .56, .33), new T.Vector3(x * .13, .46, .46), new T.Vector3(x * .1, .53, .55)), 8, .026, 7), '#FFFFFF')); for (const z of [-.24, .1]) a.push(part(cyl(.095, .11, .26, 12), c.robe, [x * .155, .13, z]), part(ring(.108, .018), c.gold, [x * .155, .07, z], [1, 1, 1], FLAT)); }
    const tr = new T.TubeGeometry(new T.CatmullRomCurve3([[0, .04, 0], [0, -.12, .1], [0, -.27, .1], [0, -.33, .2], [0, -.27, .27]].map(p => new T.Vector3(...p))), 20, .056, 10);
    return { g: a, eye: [.112, .705, .345, .054, .42], mouth: [0, .53, .34], h: 1.02, trunk: [mergeGeometries([part(tr, c.robe), part(ball(.056, 10), c.robe, [0, -.27, .27]), part(ring(.06, .014), c.gold, [0, -.06, .075], [1, 1, 1], [.9, 0, 0])]), [0, .64, .35]], ear: [x => mergeGeometries([part(ball(.185, 14), c.robe, [x * .15, -.02, 0], [1, 1.18, .2]), part(ball(.13, 12), c.soft, [x * .155, -.03, .024], [1, 1.18, .2])]), [.17, .72, .1]] };
  },
  4(c) { // rux: koshinkor minora
    const a = [part(lathe([[0, .07], [.28, .07], [.29, .12], [.24, .19], [.215, .74], [.265, .82], [.27, .93], [0, .93]]), c.robe), part(ring(.268, .028), c.trim, [0, .14, 0], [1, 1, 1], FLAT), part(cyl(.226, .229, .085, 26), c.trim, [0, .735, 0]), part(ring(.268, .018), c.gold, [0, .83, 0], [1, 1, 1], FLAT), part(cyl(.19, .2, .06), c.dark, [0, .94, 0]), part(cyl(.012, .012, .34, 6), c.gold, [0, 1.12, 0]), part(cone(.085, .22, 3), c.trim, [.1, 1.21, 0], [1, 1, .15], [0, 0, -1.57]),
      part(cyl(.085, .085, .03, 18), c.dark, [0, .27, .225], [1, 1, 1], [1.5, 0, 0]), part(box(.17, .13, .03), c.dark, [0, .2, .235], [1, 1, 1], [-.1, 0, 0]), part(ring(.092, .017), c.gold, [0, .275, .23], [1, 1, .6], [-.05, 0, 0])];
    for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4 + .39; a.push(part(box(.115, .12, .07), c.robe, [Math.sin(t) * .228, .97, Math.cos(t) * .228], [1, 1, 1], [0, t, 0]), part(gem(.034), c.gold, [Math.sin(t - .39) * .228, .735, Math.cos(t - .39) * .228], [.8, 1.1, .5], [0, t - .39, 0])); }
    for (const x of [-1, 1]) a.push(part(ball(.1, 12), c.dark, [x * .14, .045, .13], [1, .62, 1.35])); arms(a, c, .46, .255, .8);
    return { g: a, eye: [.092, .565, .2, .062, .4], mouth: [0, .45, .232], h: 1.12 };
  },
  5(c) { // farzin: sallali dono vazir
    const a = [part(lathe([[0, 0], [.3, .01], [.315, .06], [.25, .24], [.175, .46], [.15, .62], [.13, .76], [0, .78]]), c.robe), part(ring(.3, .026), c.trim, [0, .06, 0], [1, 1, 1], FLAT), part(ring(.18, .034), c.gold, [0, .46, 0], [1, 1, 1], FLAT), part(gem(.055), c.trim, [0, .46, .21], [1, 1.2, .5]), part(lathe([[.2, .62], [.215, .6], [.15, .76], [.12, .78]]), c.trim),
      part(box(.07, .4, .02), c.trim, [0, .24, .25], [1, 1, 1], [-.32, 0, 0]), part(ball(.195, 20), c.head, [0, .9, 0], [1, .96, .97]), part(ball(.19, 18), c.dark, [0, .92, -.04], [1.03, .95, 1])];
    a.push(part(ring(.17, .062), c.head, [0, 1.055, -.03], [1, 1, 1], [1.38, .1, 0]), part(ring(.135, .062), c.soft, [0, 1.125, -.045], [1, 1, 1], [1.5, -.1, 0]), part(ball(.13), c.trim, [0, 1.17, -.05], [1, .8, 1]), part(gem(.055), c.gold, [0, 1.08, .175], [.9, 1.3, .6]), part(ball(.026, 8), c.trim, [0, 1.08, .205]), part(cone(.05, .28, 8), c.trim, [0, 1.3, .1], [1, 1, .35], [-.2, 0, 0]), part(cone(.022, .2, 6), c.gold, [0, 1.28, .118], [1, 1, .35], [-.2, 0, 0]), part(cone(.075, .22, 10), c.dark, [0, .735, .15], [1, 1, .55], [Math.PI - .2, 0, 0]));
    for (const x of [-1, 1]) a.push(part(cone(.032, .15, 7), c.dark, [x * .05, .815, .185], [1, 1, .5], [0, 0, x * 1.9])); hem(a, .262, .2, 10, c.gold); arms(a, c, .56, .2, 1.02);
    a.push(part(cyl(.032, .032, .2, 10), '#F4E3B8', [.29, .4, .17], [1, 1, 1], [.3, 0, .5]), part(ring(.034, .01), c.trim, [.29, .4, .17], [1, 1, 1], [1.8, .5, 0]));
    return { g: a, eye: [.08, .915, .158, .054, .36], mouth: [0, .815, .19], h: 1.4 };
  },
  6(c) { // shoh: tojli hukmdor
    const a = [part(lathe([[0, 0], [.33, .01], [.345, .07], [.28, .26], [.21, .48], [.185, .66], [.16, .8], [0, .82]]), c.robe), part(ring(.33, .036), c.head, [0, .06, 0], [1, 1, 1], FLAT), part(ring(.215, .036), c.gold, [0, .48, 0], [1, 1, 1], FLAT), part(gem(.065), c.trim, [0, .48, .25], [1, 1.2, .5]), part(ring(.17, .068), c.head, [0, .77, 0], [1.12, 1.05, .9], FLAT),
      part(new T.LatheGeometry([[.18, .74], [.25, .62], [.33, .3], [.372, .09], [.35, .09], [.3, .3], [.2, .66]].reverse().map(q => new T.Vector2(...q)), 24, 1.15, Math.PI * 2 - 2.3), c.trim, [0, 0, -.035]), part(box(.09, .5, .02), c.gold, [0, .27, .29], [1, 1, 1], [-.3, 0, 0]), part(ball(.21, 20), c.head, [0, .975, 0], [1, .96, .97]), part(ball(.205, 18), '#E9EDF9', [0, .99, -.045], [1.04, .95, 1]), part(ball(.14, 14), '#E9EDF9', [0, .82, .125], [1, 1.1, .62]), part(cone(.09, .2, 10), '#E9EDF9', [0, .68, .165], [1, 1, .55], [Math.PI - .12, 0, 0])];
    for (const x of [-1, 1]) a.push(part(cone(.036, .15, 7), '#FFFFFF', [x * .055, .89, .205], [1, 1, .55], [0, 0, x * 1.95])); hem(a, .3, .21, 12, c.gold); arms(a, c, .58, .23, 1.1);
    const k = [part(cyl(.208, .185, .1, 24), c.gold), part(ball(.165, 16), c.trim, [0, .05, 0], [1, .8, 1]), part(ring(.196, .016), c.dark, [0, -.035, 0], [1, 1, 1], FLAT), part(gem(.055), '#FFFFFF', [0, .24, 0], [.8, 1.2, .8])];
    for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4; k.push(part(cone(.052, .17, 5), c.gold, [Math.sin(t) * .188, .115, Math.cos(t) * .188]), part(gem(i % 2 ? .024 : .034), i % 2 ? c.head : c.trim, [Math.sin(t) * .205, 0, Math.cos(t) * .205])); }
    return { g: a, eye: [.086, .995, .17, .056, .36], mouth: [0, .885, .213], h: 1.5, crown: [mergeGeometries(k), [0, 1.175, -.01]] };
  }
};
function extras(a, c, acc, h, e) { // bo‘yga moslashuvchan bezaklar
  const y = e[1], z = e[2];
  if (acc === 'halo') { a.push(part(ring(.25, .02), c.gold, [0, y + .06, z - .36])); for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4; a.push(part(cone(.035, .13, 4), c.gold, [Math.sin(t) * .32, y + .06 + Math.cos(t) * .32, z - .36], [1, 1, .4], [0, 0, -t])); } }
  if (acc === 'wings' || acc === 'wings2') { const n = acc === 'wings' ? 3 : 4; for (const x of [-1, 1]) for (let i = 0; i < n; i++) a.push(part(acc === 'wings' ? ball(.13, 10) : cone(.07, .42, 4), i % 2 ? c.gold : c.trim, [x * (.27 + i * .02), y - .02 - i * .115, z - .36], acc === 'wings' ? [1.25 - i * .2, .5, .16] : [1, 1 - i * .14, .3], [0, 0, acc === 'wings' ? x * (.75 - i * .45) : -x * (.7 + i * .38)])); }
  if (acc === 'scarf') for (const x of [-1, 1]) a.push(part(box(.075, .36, .025), c.trim, [x * .06, y - .3, z - .4], [1, 1, 1], [.35, 0, x * .22]), part(ball(.05, 8), c.gold, [x * .03, y - .12, z - .36]));
  if (acc === 'crystal') [[-.13, .22], [0, .32], [.13, .22]].forEach(q => a.push(part(gem(.07), c.iris2, [q[0], y + q[1] * .5 - .02, z - .37], [.7, q[1] * 9, .7], [-.2, 0, -q[0] * 3])));
}
const cache = {};
export function model(type, col, skin = 'firuza') {
  if (SETS[skin]) return setModel(type, col, skin);
  const k = type * col + skin; if (cache[k]) return cache[k];
  const c = colors(col, skin), b = BUILD[type](c), e = b.eye; if ((SKINS[skin] || {}).acc) extras(b.g, c, SKINS[skin].acc, b.h, e);
  const r = e[3], m = { h: b.h, eye: e, mouth: b.mouth, main: mergeGeometries(b.g) }, two = f => mergeGeometries([-1, 1].flatMap(x => f(x).map(g => { g.rotateY(x * e[4]); g.translate(x * e[0], 0, 0); return g; })));
  const disc = (q, cl, x, y, z) => part(new T.CircleGeometry(q, 20), cl, [x, y, z], [1, 1.22, 1]);
  m.eyes = two(() => [part(ball(r, 16), '#FFFFFF', [0, 0, 0], [1, 1.24, .42]), part(new T.TorusGeometry(r * 1.01, r * .15, 6, 16, Math.PI), c.dark, [0, r * .06, r * .1], [1, 1.24, 1])]);
  m.pup = two(() => [disc(r * .74, c.dark, 0, 0, r * .44), disc(r * .62, c.iris, 0, 0, r * .48), disc(r * .42, c.iris2, 0, -r * .3, r * .5), disc(r * .33, c.dark, 0, r * .04, r * .54), disc(r * .22, '#FFFFFF', -r * .26, r * .4, r * .6), disc(r * .1, '#FFFFFF', r * .28, -r * .3, r * .6)]);
  m.brow = part(new T.CapsuleGeometry(r * .17, r * 1.1, 3, 7), type === 6 ? '#FFFFFF' : c.dark, [0, 0, 0], [1, 1, .7], [0, 0, Math.PI / 2]);
  if (b.trunk) m.trunk = b.trunk; if (b.crown) m.crown = b.crown; if (b.ear) m.ear = [b.ear[0](-1), b.ear[0](1), b.ear[1]];
  return cache[k] = m;
}
const hm = {}; function haloMat(c) { if (hm[c]) return hm[c]; const k = document.createElement('canvas'); k.width = k.height = 64; const g = k.getContext('2d'), q = g.createRadialGradient(32, 32, 3, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,.9)'); q.addColorStop(.45, 'rgba(255,255,255,.35)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); return hm[c] = new T.MeshBasicMaterial({ map: new T.CanvasTexture(k), color: c, transparent: true, opacity: .75, blending: T.AdditiveBlending, depthWrite: false }); }
const mouthG = part(ball(.042, 12), '#7A1F33'), ts = new T.MeshBasicMaterial({ vertexColors: true });

export class Actor {
  constructor(id, type, col, name, skin) {
    this.skin = skin; this.c = colors(col, skin);
    this.id = id; this.col = col; this.name = name; this.root = new T.Group(); this.body = new T.Group(); this.root.add(this.body);
    this.ph = (id * 2.399) % 6.283; this.blink = 1 + (id * .77) % 4; this.yaw = this.ty = 0; this.mood = 'calm'; this.look = null; this.talk = 0; this.joy = 0; this.anim = null; this.seat = false; this.cam = 0; this.size = 1; this.tx = this.tz = 0; this.sq = 1; this.kneel = 0; this.set(type);
  }
  set(type) {
    if (this.type === type) return; this.type = type; this.body.clear(); this.solid = []; const m = this.m = model(type, this.col, this.skin), add = (g, mt, p) => { const x = new T.Mesh(g, mt); (p || this.body).add(x); return x; };
    const Z = this.Z = SETS[this.skin], mt = Z ? Z.mat(this.col) : mat, ln = Z ? Z.line && Z.line(this.col) : line, solid = g => { const x = add(g, mt); x.castShadow = true; x.userData.mt = mt; this.solid.push(x); if (ln) add(g, ln, x); return x; };
    this.main = solid(m.main); const e = m.eye;
    if (Z) { this.turn = type === 2 ? Z.turn || 0 : 0; this.eyes = this.pup = this.mo = null; this.br = []; this.trunk = this.ears = null; this.crown = m.crown && solid(m.crown[0]); if (this.crown) this.crown.position.set(...m.crown[1]); if (!this.em) { this.em = new T.Sprite(emote('fear')); this.em.visible = false; this.em.renderOrder = 6; this.root.add(this.em); if (Z.halo) { const h = this.halo = new T.Mesh(new T.PlaneGeometry(1.25, 1.25), haloMat(Z.halo[this.col])); h.rotation.x = -Math.PI / 2; h.position.y = .018; this.root.add(h); } } return; } this.eyes = add(m.eyes, flat); this.pup = add(m.pup, flat); this.eyes.position.set(0, e[1], e[2]);
    this.br = [-1, 1].map(x => { const b = add(m.brow, flat); b.position.set(x * e[0], e[1] + e[3] * 1.8, e[2] + e[3] * .3); return b; }); this.mo = add(mouthG, ts); this.mo.position.set(...m.mouth);
    this.trunk = m.trunk && solid(m.trunk[0]); if (this.trunk) this.trunk.position.set(...m.trunk[1]); this.crown = m.crown && solid(m.crown[0]); if (this.crown) this.crown.position.set(...m.crown[1]);
    this.ears = m.ear && [-1, 1].map((x, i) => { const r = solid(m.ear[i]); r.position.set(x * m.ear[2][0], m.ear[2][1], m.ear[2][2]); return r; });
  }
  rest() { this.tx = this.tz = this.kneel = 0; this.sq = 1; this.fall = false; this.root.visible = true; this.root.rotation.set(0, this.yaw, 0); this.glow(false); if (this.crown) { this.body.add(this.crown); this.crown.scale.setScalar(1); this.crown.position.set(...this.m.crown[1]); this.crown.rotation.set(0, 0, 0); } }
  glow(on) { this.solid.forEach(s => { s.material = on ? glowMat : s.userData.mt; }); [this.eyes, this.pup, this.mo, ...this.br].forEach(x => { if (x) x.visible = !on; }); }
  update(t, dt) {
    const b = this.body, md = this.mood, e = this.m.eye, ph = this.ph, fear = md === 'fear' || md === 'panic', sleep = md === 'sleep', sad = md === 'sad';
    let d = this.ty - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); this.yaw += d * Math.min(1, dt * 6); this.root.rotation.y = this.yaw;
    const br = Math.sin(t * (sleep ? 1.1 : 2) + ph) * (sleep ? .03 : .014); let y = 0, sy = (1 + br) * this.sq, x = 0, rz = Math.sin(t * .9 + ph) * .02, rx = 0;
    if (fear) { x = Math.sin(t * 48 + ph) * (md === 'panic' ? .02 : .012); sy *= .93; rx = -.07; }
    if (md === 'eager') { y = Math.abs(Math.sin(t * 4.5 + ph)) * .045; rx = .09; }
    if (sleep) rx = .16 + Math.sin(t * 1.1 + ph) * .03; if (sad) rx = .13;
    if (this.picked) { y += Math.abs(Math.sin(t * 6)) * .1; sy *= 1 + Math.sin(t * 12) * .02; }
    if (this.joy > 0) { this.joy -= dt; y += Math.abs(Math.sin(t * 9 + ph)) * .2; rz += Math.sin(t * 9 + ph) * .12; }
    if (this.nope > 0) { this.nope -= dt; this.root.rotation.y += Math.sin(t * 16) * .3; }
    rx += (this.fall ? .5 : -(this.Z ? this.Z.tilt : .36) * Math.max(0, Math.cos(this.yaw - this.cam)) * (this.stage ? .25 : 1)); // kameraga boshini ko‘tarib qaraydi
    const w = this.size * Math.pow(1 / Math.max(.2, sy), .6); b.position.set(x, y, 0); b.scale.set(w, this.size * sy * (1 - this.kneel * .22), w); b.rotation.set(rx + this.tx, 0, rz + this.tz);
    if (this.Z) { if (this.turn) b.rotation.y = this.stage && !this.pose ? 0 : -this.turn * Math.max(0, Math.cos(this.yaw - this.cam)); // yuzsiz to‘plam: kayfiyat belgi va harakat bilan ko‘rinadi
      if (this.talk > 0) { this.talk -= dt; b.scale.y *= 1 + Math.sin(t * 22) * .03; } if (this.Z.float) b.position.y += .05 + Math.sin(t * 1.7 + ph) * .022;
      const on = md !== 'calm' && (md !== 'sad' && md !== 'sleep' || this.id % 5 === 2) && !this.seat && !this.stage && !this.fall && this.root.visible && this.size > .9; if (on) { this.em.material = emote(md); const q = .27 + Math.sin(t * 4 + ph) * .012; this.em.scale.set(q, q, q); this.em.position.set(.16, this.m.h * this.size + .1 + Math.sin(t * 2.4 + ph) * .025, 0); } this.em.visible = on; if (this.halo) this.halo.scale.setScalar(this.size); return;
    }
    this.blink -= dt; if (this.blink < -.13) this.blink = 1.8 + Math.random() * 4;
    const open = this.fall || sleep ? .08 : this.blink < 0 ? .08 : fear ? 1.16 : sad ? .7 : this.joy > 0 ? .5 : 1; this.eyes.scale.y += (open - this.eyes.scale.y) * Math.min(1, dt * 26); const oy = this.eyes.scale.y;
    let gx = 0, gy = 0; if (this.look) { const a = Math.atan2(this.look.x - this.root.position.x, this.look.z - this.root.position.z) - this.yaw; gx = Math.cos(a) < 0 ? Math.sign(Math.sin(a)) : Math.sin(a); gy = Math.cos(a) > 0 ? -.35 : 0; }
    const q = e[3] * .22, k = Math.min(1, dt * 9), P = this.pup.position; P.x += (gx * q - P.x) * k; P.y += (e[1] + gy * q - P.y) * k; P.z = e[2]; const ps = fear ? .7 : 1; this.pup.scale.set(ps, Math.min(ps, oy), 1); this.pup.visible = this.eyes.visible && oy > .25;
    const ang = fear || sad ? .42 : md === 'eager' ? -.42 : this.joy > 0 ? .25 : -.1, up = fear || this.joy > 0 ? .4 : 0;
    this.br.forEach((o, i) => { const s = i ? 1 : -1; o.rotation.z += (-s * ang - o.rotation.z) * k; o.position.y = e[1] + e[3] * (1.72 + up); });
    this.talk = Math.max(0, this.talk - dt); const op = this.talk > 0 ? .4 + Math.abs(Math.sin(t * 17 + ph)) * .8 : fear ? .6 : this.joy > 0 ? .9 : .16; this.mo.scale.set(fear ? .5 : this.joy > 0 ? 1 : .62, op, .3);
    if (this.trunk) this.trunk.rotation.set(this.joy > 0 || this.talk > 0 ? -.9 + Math.sin(t * 8) * .2 : Math.sin(t * 1.4 + ph) * .13, 0, Math.sin(t * 1.1 + ph) * .16);
    if (this.ears) this.ears.forEach((r, i) => { r.rotation.y = (i ? -1 : 1) * (.35 + Math.sin(t * (fear ? 14 : 2.2) + ph) * .28); });
  }
}
