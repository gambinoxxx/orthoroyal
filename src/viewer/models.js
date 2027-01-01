// Orthoroyal example models. Units: centimetres while building, scaled to metres at the end (real size, for AR).
import * as THREE from 'three';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const smooth = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

function cat(arr, t) { // Catmull-Rom through numbers, t in 0..1
  const n = arr.length - 1, f = Math.min(n - 1e-6, Math.max(0, t * n)), i = Math.floor(f), u = f - i;
  const p0 = arr[Math.max(0, i - 1)], p1 = arr[i], p2 = arr[i + 1], p3 = arr[Math.min(n, i + 2)];
  return 0.5 * (2 * p1 + (p2 - p0) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (3 * p1 - p0 - 3 * p2 + p3) * u * u * u);
}

// Sweep a superellipse along a path. s = [[x,y,z, ru, rv], ...]; U and V are the section axes (fixed, or V from the tangent).
function loft(s, o = {}) {
  const { U = [1, 0, 0], W = null, n = 2, seg = 56, steps = (s.length - 1) * 8, caps = true, deform = null, uv = 6, linear = false } = o;
  const pos = [], uvs = [], idx = [], u = V(...U).normalize();
  const at = (k, t) => { if (!linear) return cat(s.map(r => r[k]), t); const f = Math.min(s.length - 1.000001, t * (s.length - 1)), i = Math.floor(f); return lerp(s[i][k], s[i + 1][k], f - i); };
  const P = t => V(at(0, t), at(1, t), at(2, t));
  const around = Math.max(1, Math.round(6.28 * s.reduce((q, r) => q + r[3] + r[4], 0) / s.length / 2 / uv));
  let len = 0, prev = P(0);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, c = P(t); len += c.distanceTo(prev); prev = c;
    const tan = P(Math.min(1, t + .004)).sub(P(Math.max(0, t - .004))).normalize();
    const w = W ? V(...W).normalize() : tan.clone().cross(u).normalize();
    const uu = W ? u : w.clone().cross(tan).normalize();
    const ru = Math.max(.001, at(3, t)), rv = Math.max(.001, at(4, t));
    const e = 2 / (typeof n === 'function' ? n(t) : n);
    for (let j = 0; j <= seg; j++) {
      const a = j / seg * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      const p = c.clone().addScaledVector(uu, Math.sign(ca) * Math.abs(ca) ** e * ru).addScaledVector(w, Math.sign(sa) * Math.abs(sa) ** e * rv);
      if (deform) deform(p, t, a);
      pos.push(p.x, p.y, p.z); uvs.push(j / seg * around, len / uv);
    }
  }
  const row = seg + 1;
  for (let i = 0; i < steps; i++) for (let j = 0; j < seg; j++) { const a = i * row + j, b = a + 1, c = a + row, d = c + 1; idx.push(a, c, b, b, c, d); }
  if (caps) for (const end of caps === 'start' ? [0] : caps === 'end' ? [steps] : [0, steps]) {
    const b = pos.length / 3, c = V(0, 0, 0);
    for (let j = 0; j < seg; j++) c.add(V(...pos.slice((end * row + j) * 3, (end * row + j) * 3 + 3)));
    c.divideScalar(seg);
    for (let j = 0; j <= seg; j++) { const k = (end * row + j) * 3; pos.push(pos[k], pos[k + 1], pos[k + 2]); uvs.push(0, 0); }
    pos.push(c.x, c.y, c.z); uvs.push(0, 0);
    for (let j = 0; j < seg; j++) end ? idx.push(b + j, row + b, b + j + 1) : idx.push(b + j, b + j + 1, row + b);
  }
  let g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); g.setIndex(idx);
  // make faces point outward whatever the sweep direction
  g.computeVertexNormals();
  const nn = g.attributes.normal; for (let i = 0; i <= steps; i++) { // join the seam
    const a = i * row, b = a + seg, m = V(nn.getX(a) + nn.getX(b), nn.getY(a) + nn.getY(b), nn.getZ(a) + nn.getZ(b)).normalize(); nn.setXYZ(a, m.x, m.y, m.z); nn.setXYZ(b, m.x, m.y, m.z);
  }
  { // face outward (or inward for the inside of a cup)
    const P2 = g.attributes.position, ix = g.index.array, c = V(0, 0, 0), A = V(0, 0, 0), B = V(0, 0, 0), C = V(0, 0, 0); let vol = 0;
    for (let i = 0; i < P2.count; i++) c.add(A.fromBufferAttribute(P2, i)); c.divideScalar(P2.count);
    for (let i = 0; i < ix.length; i += 3) { A.fromBufferAttribute(P2, ix[i]).sub(c); B.fromBufferAttribute(P2, ix[i + 1]).sub(c); C.fromBufferAttribute(P2, ix[i + 2]).sub(c); vol += A.dot(B.cross(C)); }
    if ((vol < 0) !== !!o.inward) { for (let i = 0; i < ix.length; i += 3) { const q = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = q; } for (let i = 0; i < nn.array.length; i++) nn.array[i] *= -1; }
  }
  return g;
}

function weave() { // carbon twill
  const N = 128, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), k = N / 8;
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const over = ((i + j) % 4) < 2, g = over ? x.createLinearGradient(i * k, 0, (i + 1) * k, 0) : x.createLinearGradient(0, j * k, 0, (j + 1) * k);
    const a = over ? '#2a2d38' : '#15171f', b = over ? '#4a4e5d' : '#262935';
    g.addColorStop(0, a); g.addColorStop(.5, b); g.addColorStop(1, a); x.fillStyle = g; x.fillRect(i * k, j * k, k + 1, k + 1);
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

let logoTex = null; export const logoReady = new Promise(done => { if (typeof Image === 'undefined') return done(); logoTex = new THREE.Texture(new Image()); logoTex.colorSpace = THREE.SRGBColorSpace; logoTex.anisotropy = 8; logoTex.image.onload = () => { logoTex.needsUpdate = true; done(); }; logoTex.image.src = '/3d/logo.png'; });
// The Orthoroyal logo, wrapped on the surface like a transfer print. az: 0 faces front, in degrees.
function brand(g, M, names, { y, w, az = 0, cz = 0, name = 'Socket', lift = .05 }) {
  g.updateMatrixWorld(true); const on = g.children.filter(o => o.isMesh && names.includes(o.material.name) && o.name === name), ray = new THREE.Raycaster(), h = w * 536 / 992, A = az * Math.PI / 180;
  const hit = (a, yy) => { const d = V(Math.sin(a), 0, Math.cos(a)); ray.set(V(d.x * 30, yy, cz + d.z * 30), d.clone().negate()); const k = ray.intersectObjects(on)[0]; return k ? k.point.addScaledVector(d, lift) : null; };
  const c0 = hit(A, y), R = Math.hypot(c0.x, c0.z - cz), nu = 40, nv = 22, p = [], uv = [], ix = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv, q = hit(A + (u - .5) * w / R, y + (v - .5) * h) || c0; p.push(q.x, q.y, q.z); uv.push(u, v); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; ix.push(a, b, c, b, d, c); }
  const k = new THREE.BufferGeometry(); k.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); k.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); k.setIndex(ix); k.computeVertexNormals(); add(g, k, M.logo, name);
}

function mats() {
  const S = (name, color, metalness, roughness, x = {}) => Object.assign(new THREE.MeshStandardMaterial({ color, metalness, roughness, ...x }), { name });
  return {
    carbon: S('Carbon', '#ffffff', .35, .3, { map: weave() }),
    plate: S('Carbon plate', '#c9cbd6', .1, .62, { map: weave() }),
    blue: S('Royal blue', '#0a0ff0', .2, .3),
    gold: S('Gold', '#dcb545', .95, .24),
    metal: S('Titanium', '#c9ccd4', .95, .27),
    dark: S('Graphite', '#23262f', .55, .4),
    rubber: S('Rubber', '#15171c', 0, .82),
    liner: S('Liner', '#e9e6e0', 0, .6),
    inner: S('Inner', '#c9ccd6', 0, .75),
    strap: S('Strap', '#20232c', 0, .9),
    logo: S('Logo', '#ffffff', .1, .35, { map: logoTex, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    leg: S('Leg', '#a9b6e6', 0, .55, { transparent: true, opacity: .34, depthWrite: false })
  };
}

const add = (g, geo, m, name) => { const o = new THREE.Mesh(geo, m); if (name) o.name = name; g.add(o); return o; };
const cyl = (g, m, r1, r2, h, y, x = 0, z = 0, seg = 48) => { const o = add(g, new THREE.CylinderGeometry(r1, r2, h, seg), m); o.position.set(x, y, z); return o; };
const cylX = (g, m, r, h, x, y, z) => { const o = cyl(g, m, r, r, h, y, x, z); o.rotation.z = Math.PI / 2; return o; };
const ringed = (g, m, r, y, t = .22, z = 0, x = 0) => { const o = add(g, new THREE.TorusGeometry(r, t, 14, 64), m); o.rotation.x = Math.PI / 2; o.position.set(x, y, z); return o; };

function carbonFoot(g, M) { // energy-return foot, ankle at x0 z0, sole on y=0
  for (const x of [-1.72, 1.72]) {
    const w = 1.56;
    add(g, loft([[x * .8, 8.6, -1.5, w * .8, .5], [x * .82, 8.5, .8, w * .82, .55], [x * .88, 6.6, 3.2, w * .9, .55], [x, 3.6, 5.4, w, .5], [x * 1.08, 1.8, 9.5, w * 1.12, .42], [x * 1.12, 1.15, 14, w * 1.2, .34], [x * 1.05, 1.35, 18.2, w * 1.05, .26], [x * .95, 1.95, 20, w * .72, .2]], { n: 5, steps: 60, uv: 2.6, seg: 36 }), M.plate, 'Foot');
    add(g, loft([[x * 1.1, .5, 11.2, w * 1.0, .32], [x * 1.12, .42, 14, w * 1.12, .42], [x * 1.05, .62, 17.6, w * .98, .4], [x * .98, 1.05, 19.3, w * .6, .2]], { n: 4, seg: 32 }), M.rubber, 'Foot');
  }
  add(g, loft([[0, 2.6, 8.6, 2.2, .3], [0, 2.2, 5.5, 2.4, .42], [0, 2.0, 1.5, 2.55, .45], [0, 1.6, -2.5, 2.6, .45], [0, 1.35, -5.2, 2.4, .4], [0, 1.6, -6.6, 1.7, .25]], { n: 5, steps: 48, uv: 2.6 }), M.plate, 'Foot');
  add(g, loft([[0, .62, -1.6, 2.2, .3], [0, .5, -3.6, 2.5, .5], [0, .62, -5.6, 2.2, .5], [0, 1.0, -6.7, 1.4, .25]], { n: 4 }), M.rubber, 'Foot');
  add(g, loft([[0, 8.7, 0, 2.7, 2.0], [0, 9.5, 0, 2.6, 1.9], [0, 10.1, 0, 2.1, 1.7]], { n: 4, W: [0, 0, 1] }), M.metal, 'Foot');
  for (const x of [-1.5, 1.5]) cyl(g, M.gold, .42, .42, .5, 9.15 + .75, x * .0, 0);
}

function clamp(g, M, y, up) { // tube clamp with bolts and the pyramid it grips
  cyl(g, M.metal, 2.15, 2.15, 2.7, y); cyl(g, M.dark, 2.22, 2.22, .35, y + (up ? -.8 : .8));
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4, b = cyl(g, M.gold, .34, .34, .5, y + .2, Math.cos(a) * 2.15, Math.sin(a) * 2.15, 20); b.rotation.set(0, -a, Math.PI / 2, 'YXZ'); }
  cyl(g, M.metal, up ? 1.7 : 2.0, up ? 2.0 : 1.7, .8, y + (up ? 1.7 : -1.7));
}

// Open cup: up the outside, over the rim, down the inside.
function cup(g, M, outer, trim, mat, name, wall = .42) {
  const top = outer[outer.length - 1], ins = outer.slice(2).reverse().map(r => [r[0], r[1], r[2], r[3] - wall, r[4] - wall]);
  const y1 = top[1], y0 = outer[Math.floor(outer.length / 2)][1];
  const shape = p => { const a = Math.atan2(p.z - top[2], p.x - top[0]); p.y += trim(a) * smooth(y0, y1, p.y); };
  add(g, loft(outer, { W: [0, 0, 1], deform: shape, steps: 70, uv: 3, seg: 88, caps: 'start' }), mat, name);
  add(g, loft([[top[0], y1, top[2], top[3] - wall, top[4] - wall], ...ins.slice(1)], { W: [0, 0, 1], deform: shape, steps: 60, seg: 88, caps: 'end', inward: true }), M.inner, name);
  const rim = []; for (let i = 0; i < 96; i++) { const a = i / 96 * Math.PI * 2, p = V(top[0] + Math.cos(a) * (top[3] - wall / 2), y1, top[2] + Math.sin(a) * (top[4] - wall / 2)); shape(p); rim.push(p); }
  add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rim, true), 180, .34, 12, true), M.gold, name);
  return shape;
}

function belowKnee(M) {
  const g = new THREE.Group();
  carbonFoot(g, M); clamp(g, M, 11.6, false);
  cyl(g, M.metal, 1.5, 1.5, 11, 17.2).name = 'Pylon'; clamp(g, M, 22.8, true);
  cyl(g, M.dark, 3.1, 2.6, .9, 25.1); ringed(g, M.gold, 3.05, 25.5, .14);
  const trim = a => 1.7 * Math.cos(2 * a) + 1.6 * Math.sin(a) - .2; // wings at the sides, tab in front, low behind
  cup(g, M, [[0, 25.3, 0, .6, .6], [0, 25.6, 0, 2.6, 2.6], [0, 27.4, .1, 4.1, 4.2], [0, 31, .2, 4.9, 5.1], [0, 36, .3, 5.4, 5.7], [0, 41, .3, 5.8, 5.9], [0, 45, .2, 6.1, 5.9], [0, 47.5, .1, 6.2, 5.8]], trim, M.carbon, 'Socket');
  // blue band laid just over the carbon
  add(g, loft([[0, 32.6, .22, 5.10, 5.32], [0, 33.2, .24, 5.2, 5.43], [0, 34.4, .27, 5.33, 5.59], [0, 35, .29, 5.36, 5.65]], { W: [0, 0, 1], seg: 80, caps: false }), M.blue, 'Socket');
  brand(g, M, ['Carbon'], { y: 40.6, w: 9, az: 20 });
  return { g, spots: [{ p: [0, 30.4, 5.3], n: [0, 0, 1] }, { p: [0, 17.5, 1.6], n: [0, 0, 1] }, { p: [1.4, 2.6, 12.5], n: [.3, 1, .4] }], view: [38, 12] };
}

function aboveKnee(M) {
  const g = new THREE.Group();
  carbonFoot(g, M); clamp(g, M, 11.6, false);
  cyl(g, M.metal, 1.5, 1.5, 15, 20.5); clamp(g, M, 28.6, true);
  // microprocessor-style knee
  add(g, loft([[0, 30.4, -.4, 2.3, 2.4], [0, 31.6, -.5, 2.8, 2.9], [0, 37, -.7, 3.2, 3.6], [0, 43, -.5, 3.45, 3.9], [0, 47, -.1, 3.3, 3.5], [0, 48.6, .1, 2.6, 2.6]], { W: [0, 0, 1], n: 3.2 }), M.dark, 'Knee');
  add(g, loft([[0, 33, 2.35, 1.6, .75], [0, 37, 2.6, 2.0, .75], [0, 42.5, 3.05, 2.2, .75], [0, 45.6, 2.95, 1.7, .55]], { W: [0, 0, 1], n: 3 }), M.blue, 'Knee');
  cylX(g, M.dark, 2.75, 5.6, 0, 48.6, 0); for (const x of [-1, 1]) { cylX(g, M.metal, 2.3, .7, x * 3.05, 48.6, 0); cylX(g, M.gold, 1.15, .5, x * 3.4, 48.6, 0); }
  add(g, loft([[0, 49.8, 0, 2.3, 2.1], [0, 52.4, 0, 2.2, 2.0]], { W: [0, 0, 1], n: 3 }), M.metal, 'Knee');
  cyl(g, M.metal, 2.0, 1.7, 1.4, 53.0); cyl(g, M.dark, 3.4, 2.9, .9, 54.1); ringed(g, M.gold, 3.35, 54.5, .15);
  const trim = a => 2.6 * Math.cos(a) + .7 * Math.sin(a) - .5; // higher on the outer hip side
  cup(g, M, [[0, 54.3, 0, .6, .6], [0, 54.7, 0, 3, 3], [0, 57, 0, 5.1, 5.1], [0, 62, 0, 6.3, 6.4], [0, 69, .1, 7.3, 7.5], [0, 76, .2, 8.2, 8.4], [0, 81, .2, 8.8, 8.9], [0, 83.5, .2, 9.2, 9.1]], trim, M.blue, 'Socket');
  add(g, loft([[0, 56.95, 0, 5.13, 5.13], [0, 59, 0, 5.82, 5.86], [0, 62, 0, 6.36, 6.46], [0, 64.6, .03, 6.76, 6.9]], { W: [0, 0, 1], seg: 80, uv: 3, caps: false }), M.carbon, 'Socket');
  ringed(g, M.gold, 6.82, 64.6, .12, .03);
  brand(g, M, ['Royal blue'], { y: 73.2, w: 12.5, az: 20 });
  return { g, spots: [{ p: [0, 60.5, 6.2], n: [0, 0, 1] }, { p: [0, 41, 4.0], n: [0, 0, 1] }, { p: [0, 21, 1.6], n: [0, 0, 1] }, { p: [1.4, 2.6, 12.5], n: [.3, 1, .4] }], view: [38, 9] };
}

function finger(g, M, base, dirs, lens, r) { // dirs: bend angle of each joint, about x
  let p = V(...base), up = V(0, 1, 0), ang = 0; const fan = base[3] || 0;
  lens.forEach((L, i) => {
    ang += dirs[i]; const d = V(Math.sin(fan), Math.cos(ang) * Math.cos(fan), Math.sin(ang)).normalize(), rr = r * (1 - i * .1);
    const c = add(g, new THREE.CapsuleGeometry(rr, L - rr * .9, 10, 24), i === lens.length - 1 ? M.rubber : M.dark, 'Hand'); c.quaternion.setFromUnitVectors(up, d); c.position.copy(p).addScaledVector(d, L / 2);
    const j = cylX(g, M.metal, rr * .82, rr * 2.12, p.x, p.y, p.z); j.name = 'Hand';
    p = p.clone().addScaledVector(d, L);
  });
}

function armHand(M) {
  const g = new THREE.Group();
  const outer = [[0, 25, 0, 2.9, 2.6], [0, 22, 0, 3.25, 2.95], [0, 17, 0, 3.95, 3.7], [0, 11, 0, 4.75, 4.6], [0, 5, 0, 5.3, 5.2], [0, 1.6, 0, 5.5, 5.4]];
  const trim = a => -(1.5 * Math.cos(2 * a) - 1.5 * Math.sin(a) * .8) * .8 + .2;
  const shape = p => { p.y += trim(Math.atan2(p.z, p.x)) * smooth(11, 1.6, p.y); };
  add(g, loft(outer, { W: [0, 0, 1], deform: shape, steps: 60, uv: 3, seg: 88, caps: 'start' }), M.carbon, 'Socket');
  add(g, loft(outer.slice().reverse().map(r => [r[0], r[1], r[2], r[3] - .42, r[4] - .42]), { W: [0, 0, 1], deform: shape, steps: 60, seg: 88, caps: 'end', inward: true }), M.inner, 'Socket');
  const rim = []; for (let i = 0; i < 96; i++) { const a = i / 96 * Math.PI * 2, p = V(Math.cos(a) * 5.3, 1.6, Math.sin(a) * 5.2); shape(p); rim.push(p); }
  add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rim, true), 180, .32, 12, true), M.gold, 'Socket');
  add(g, loft([[0, 25.05, 0, 2.97, 2.67], [0, 23.4, 0, 3.12, 2.82], [0, 20.6, 0, 3.47, 3.19], [0, 18.2, 0, 3.82, 3.56]], { W: [0, 0, 1], seg: 80, caps: false }), M.blue, 'Socket');
  ringed(g, M.gold, 3.66, 18.2, .12).scale.set(1.045, .97, 1);
  cyl(g, M.metal, 2.55, 2.75, 1.5, 25.6); ringed(g, M.gold, 2.55, 26.4, .16); cyl(g, M.dark, 2.3, 2.45, 1.4, 27.1);
  // palm
  add(g, loft([[0, 27.4, 0, 2.2, 1.6], [0, 28.8, .1, 2.9, 1.75], [-.1, 31.5, .2, 3.75, 1.75], [-.1, 34.5, .15, 4.1, 1.55], [-.1, 36.6, 0, 4.05, 1.25], [-.1, 37.3, 0, 3.6, .8]], { W: [0, 0, 1], n: 3 }), M.dark, 'Hand');
  add(g, loft([[-.1, 29.6, -1.35, 1.7, .5], [-.1, 32, -1.35, 2.9, .5], [-.1, 34.6, -1.18, 3.2, .5], [-.1, 36, -.95, 2.7, .4]], { W: [0, 0, 1], n: 3 }), M.blue, 'Hand');
  finger(g, M, [2.95, 37.2, 0, .07], [.16, .3, .28], [4.3, 2.7, 2.3], .86);
  finger(g, M, [.95, 37.7, 0, .015], [.14, .27, .25], [4.8, 3.0, 2.4], .9);
  finger(g, M, [-1.1, 37.5, 0, -.04], [.18, .3, .27], [4.5, 2.8, 2.3], .86);
  finger(g, M, [-3.05, 36.8, 0, -.12], [.22, .34, .3], [3.5, 2.2, 2.0], .76);
  // thumb
  let p = V(3.1, 30.4, .7); [[V(.72, .55, .42), 3.4, 1.05, M.dark], [V(.42, .85, .35), 3.1, .95, M.dark], [V(.12, .95, .3), 2.5, .88, M.rubber]].forEach(([d, L, r, m]) => {
    d.normalize(); const c = add(g, new THREE.CapsuleGeometry(r, L - r * .9, 10, 24), m, 'Hand'); c.quaternion.setFromUnitVectors(V(0, 1, 0), d); c.position.copy(p).addScaledVector(d, L / 2);
    const s = add(g, new THREE.SphereGeometry(r * .98, 24, 16), M.metal, 'Hand'); s.position.copy(p); p = p.clone().addScaledVector(d, L);
  });
  brand(g, M, ['Carbon'], { y: 11.6, w: 7.8, az: -95 }); brand(g, M, ['Carbon'], { y: 11.6, w: 7.8, az: 85 });
  return { g, spots: [{ p: [-3.5, 20.6, .9], n: [-1, 0, .3] }, { p: [-2.8, 25.7, .7], n: [-1, 0, .3] }, { p: [-4.1, 33.4, .6], n: [-1, 0, .3] }], view: [-64, 8] };
}

function kneeBrace(M) {
  const g = new THREE.Group();
  const L = [[0, 0, -.4, 4.6, 4.7], [0, 6, -.9, 5.7, 6.0], [0, 12, -.8, 5.9, 6.2], [0, 17.5, 0, 5.6, 5.9], [0, 21, .5, 5.9, 6.4], [0, 25, .3, 6.3, 6.7], [0, 32, 0, 7.4, 7.7], [0, 40, 0, 8.4, 8.6]];
  const R = y => { let lo = 0, hi = 1; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; cat(L.map(r => r[1]), m) < y ? lo = m : hi = m; } return [2, 3, 4].map(k => cat(L.map(r => r[k]), lo)); };
  add(g, loft(L, { W: [0, 0, 1], steps: 60, seg: 64 }), M.leg, 'Leg');
  const arc = (y, a0, a1, h, th, m, name, gap = .45, o = {}) => { const [cz, rx, rz] = R(y), s = []; for (let i = 0; i <= 14; i++) { const a = lerp(a0, a1, i / 14) * Math.PI / 180, k = Math.abs(i / 14 - .5) * 2; s.push([Math.sin(a) * (rx + gap), y + (o.lift || 0) * (1 - k * k), cz + Math.cos(a) * (rz + gap), h * lerp(o.mid ?? 1, 1, k * k), th]); } return add(g, loft(s, { U: [0, 1, 0], n: 5, steps: 70, uv: 2.6, seg: 32 }), m, name); };
  arc(33.5, -98, 98, 3.0, .28, M.dark, 'Frame', .5, { mid: 1.25, lift: 1.2 }); brand(g, M, ['Graphite'], { y: 34.7, w: 9.8, az: 22, name: 'Frame', lift: .07 });
  arc(9.5, -98, 98, 2.6, .28, M.dark, 'Frame', .5, { mid: 1.3, lift: -1 }); arc(9.5, -60, 60, .38, .1, M.gold, 'Frame', .92, { lift: -1 });
  for (const y of [35.2, 29.6]) arc(y, 88, 272, 1.25, .16, M.strap, 'Straps', .34); for (const y of [13.2, 7.2]) arc(y, 88, 272, 1.15, .16, M.strap, 'Straps', .34);
  const hy = 21.5;
  for (const x of [-1, 1]) {
    const bar = (ys, w) => add(g, loft(ys.map(y => { const [cz, rx] = R(y); return [x * (rx + 1.0), y, lerp(cz, .4, .5), .26, w]; }), { W: [0, 0, 1], n: 5, steps: 40 }), M.blue, 'Frame');
    bar([hy, 25, 29, 33, 36], 1.1); bar([hy, 18, 14, 10.5, 7.5], 1.0);
    const hx = x * (R(hy)[1] + 1.1);
    cylX(g, M.metal, 2.55, .9, hx, hy, .5); cylX(g, M.dark, 2.1, 1.25, hx, hy, .5); cylX(g, M.gold, 1.0, 1.6, hx, hy, .5);
    cylX(g, M.strap, 2.6, .6, x * (R(hy)[1] + .35), hy, .5);
    for (const y of [35.2, 29.6, 13.2, 7.2]) { const [cz, rx] = R(y); add(g, loft([[x * (rx + .72), y - 1.35, cz - 1.2, .2, .8], [x * (rx + .72), y + 1.35, cz - 1.2, .2, .8]], { W: [0, 0, 1], n: 6, steps: 4 }), M.metal, 'Straps'); }
  }
  return { g, spots: [{ p: [0, 8.5, R(9.5)[0] + R(9.5)[2] + .9], n: [0, 0, 1] }, { p: [R(hy)[1] + 2.0, hy, .5], n: [1, 0, 0] }, { p: [R(29.6)[1] + 1.1, 29.6, R(29.6)[0] - 1.2], n: [1, 0, -.1] }], view: [48, 9] };
}


export const KINDS = { below: belowKnee, above: aboveKnee, arm: armHand, brace: kneeBrace };
export function build(kind) {
  const M = mats(), m = (KINDS[kind] || belowKnee)(M); m.g.scale.setScalar(.01); m.g.name = kind; m.g.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(m.g);
  return { group: m.g, box, view: m.view, spots: m.spots.map(s => ({ p: V(...s.p).multiplyScalar(.01), n: V(...s.n).normalize() })) };
}
