// OrthoViewer: draws one example model in a canvas. Draws only when something moves.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { build, logoReady } from './models.js';

function shadowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 64);
  g.addColorStop(0, 'rgba(11,13,40,.42)'); g.addColorStop(.45, 'rgba(11,13,40,.17)'); g.addColorStop(1, 'rgba(11,13,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

const bytes = b => { const s = atob(b), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };
const LOOK = { EyeWhite: ['#d9d2c8', .12], EyeIris: ['#3a2010', .1], EyePupil: ['#050505', .05], 'Royal blue': ['#0a0ff0', .3, .2], Liner: ['#e9e6e0', .6], Shoe: ['#c9ccd4', .55], Gold: ['#dcb545', .24, .95], Titanium: ['#c9ccd4', .27, .95], Graphite: ['#23262f', .4, .5], Strap: ['#20232c', .9] };
const image = async (b64, srgb) => { const t = new THREE.Texture(await createImageBitmap(new Blob([bytes(b64)], { type: 'image/jpeg' }), { imageOrientation: 'flipY' })); t.flipY = false; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t; };
let clothTex = null;
function cloth() { // fine knit
  if (clothTex) return clothTex; const N = 128, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), d = x.createImageData(N, N);
  for (let i = 0; i < N * N; i++) { const a = i % N, b = i / N | 0, h = 120 + 70 * Math.sin(a / N * Math.PI * 32) + 38 * Math.sin(b / N * Math.PI * 64 + (a >> 2)) + 24 * (Math.random() - .5); d.data.set([h, h, h, 255], i * 4); }
  x.putImageData(d, 0, 0); clothTex = new THREE.CanvasTexture(c); clothTex.wrapS = clothTex.wrapT = THREE.RepeatWrapping; clothTex.anisotropy = 8; return clothTex;
}
let coilTex = null;
function coils() { // height of each tiny coil, tiled
  if (coilTex) return coilTex; const N = 256, H = new Float32Array(N * N), r = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  for (let k = 0; k < 1500; k++) { const cx = r() * N, cy = r() * N, R = 3 + r() * 3.4, h = .45 + .55 * r(); for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) { const q = 1 - Math.hypot(x, y) / R; if (q > 0) { const i = ((cy + y + N | 0) % N) * N + ((cx + x + N | 0) % N); H[i] = Math.max(H[i], h * Math.pow(q, .55)); } } }
  const d = new Uint8Array(N * N * 4); for (let i = 0; i < N * N; i++) d.set([H[i] * 255, 0, 0, 255], i * 4);
  coilTex = new THREE.DataTexture(d, N, N); coilTex.wrapS = coilTex.wrapT = THREE.RepeatWrapping; coilTex.magFilter = THREE.LinearFilter; coilTex.minFilter = THREE.LinearMipmapLinearFilter; coilTex.generateMipmaps = true; coilTex.anisotropy = 8; coilTex.needsUpdate = true; return coilTex;
}
function hair(P, N, I, mask, len) { // layered coils grown from the scalp
  const n = P.length / 3, K = len > 1 ? 30 : 16, p = new Float32Array(n * 3 * K), nn = new Float32Array(n * 3 * K), a = new Float32Array(n * 4 * K), ix = new Uint32Array(I.length * K); let cx = 0, cy = 0, cz = 0;
  for (let i = 0; i < n; i++) { cx += P[3 * i] / n; cz += P[3 * i + 2] / n; } cy = Math.max(...Array.from({ length: n }, (_, i) => P[3 * i + 1])) - .11;
  for (let k = 0; k < K; k++) { const t = k / (K - 1);
    for (let i = 0; i < n; i++) { const j = k * n + i, h = mask[i] / 255, L = len / 100 * (.25 + .75 * Math.min(1, Math.max(0, (h - .25) / .6)));
      for (let c = 0; c < 3; c++) { p[3 * j + c] = P[3 * i + c] + N[3 * i + c] * (L * t + .0004); nn[3 * j + c] = N[3 * i + c]; }
      const dx = P[3 * i] - cx, dy = P[3 * i + 1] - cy, dz = P[3 * i + 2] - cz, l = Math.hypot(dx, dy, dz) || 1, th = Math.acos(Math.min(1, Math.max(-1, dy / l))), f = Math.hypot(dx, dz) || 1; a.set([th * dx / f, th * dz / f, t, h], 4 * j); }
    for (let i = 0; i < I.length; i++) ix[k * I.length + i] = I[i] + k * n; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); g.setAttribute('coil', new THREE.BufferAttribute(a, 4)); g.setIndex(new THREE.BufferAttribute(ix, 1));
  const m = new THREE.MeshStandardMaterial({ color: '#1a1412', roughness: .7, envMapIntensity: .55, side: THREE.DoubleSide });
  m.onBeforeCompile = s => { s.uniforms.coilMap = { value: coils() };
    s.vertexShader = 'attribute vec4 coil;varying vec4 vCoil;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvCoil=coil;');
    s.fragmentShader = 'uniform sampler2D coilMap;varying vec4 vCoil;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      float ch=texture2D(coilMap,vCoil.xy*${len > 1 ? '1.9' : '2.6'}).r; float edge=smoothstep(.12,.55,vCoil.w); if(ch*edge<vCoil.z*.93+.04) discard; diffuseColor.rgb*=.12+1.25*vCoil.z*vCoil.z;`).replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
      { vec2 q=vCoil.xy*${len > 1 ? '1.9' : '2.6'}; float e=.006; float hx=texture2D(coilMap,q+vec2(e,0.)).r-texture2D(coilMap,q-vec2(e,0.)).r, hy=texture2D(coilMap,q+vec2(0.,e)).r-texture2D(coilMap,q-vec2(0.,e)).r; normal=normalize(normal-vec3(hx,hy,0.)*1.3); }`); };
  const o = new THREE.Mesh(g, m); o.name = 'Body'; o.raycast = () => {}; return o;
}
async function person(url, kind) { // a clothed figure, plus the device moved onto it
  const d = await (await fetch(url)).json(), root = new THREE.Group(), dev = build(kind), mats = {};
  const tex = await image(d.skinjpg, true), pores = d.skinn ? await image(d.skinn, false) : null, tone = n => ({ '#eef0f5': '#b3b7c1', '#eceef4': '#b3b7c1', '#1a2fd6': '#2038cf' }[n] || n);
  const mat = n => mats[n] || (mats[n] = n === 'Logo' ? dev.group.getObjectByProperty('isMesh', true) && (() => { let k; dev.group.traverse(o => { if (o.isMesh && o.material.name === 'Logo') k = o.material; }); return k; })() : n === 'Skin' ? new THREE.MeshPhysicalMaterial({ map: tex, normalMap: pores, normalScale: new THREE.Vector2(.55, .55), color: '#f2f4f2', roughness: .56, specularIntensity: .6, sheen: .18, sheenColor: new THREE.Color('#8a6a58'), sheenRoughness: .5, envMapIntensity: .85, vertexColors: true }) : n === 'Shirt' || n === 'Shorts' ? new THREE.MeshPhysicalMaterial({ color: tone(n === 'Shirt' ? d.shirt : d.shorts), roughness: .92, sheen: .12, sheenRoughness: .6, sheenColor: new THREE.Color('#ffffff'), bumpMap: cloth(), bumpScale: .12, side: THREE.DoubleSide, envMapIntensity: .8, vertexColors: true }) : n.startsWith('Eye') ? new THREE.MeshPhysicalMaterial({ color: LOOK[n][0], roughness: LOOK[n][1], clearcoat: 1, clearcoatRoughness: .03 }) : new THREE.MeshStandardMaterial({ color: LOOK[n][0], roughness: LOOK[n][1], metalness: LOOK[n][2] || 0 }));
  for (const m of d.meshes) {
    const q = new Uint16Array(bytes(m.p).buffer), P = new Float32Array(q.length), ib = bytes(m.i).buffer, I = m.c < 65536 ? new Uint16Array(ib) : new Uint32Array(ib);
    for (let i = 0; i < q.length; i++) P[i] = (m.lo[i % 3] + q[i] / 65535 * (m.hi[i % 3] - m.lo[i % 3])) / 100;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setIndex(new THREE.BufferAttribute(I, 1));
    if (m.uv) g.setAttribute('uv', new THREE.BufferAttribute(Float32Array.from(new Int16Array(bytes(m.uv).buffer), x => x / (m.m === 'Skin' ? 4096 : 1024)), 2));
    g.computeVertexNormals(); const N = g.attributes.normal, sum = new Map(); // smooth across texture seams
    for (let i = 0; i < m.c; i++) { const k = q[3 * i] + ',' + q[3 * i + 1] + ',' + q[3 * i + 2], a = sum.get(k) || [0, 0, 0]; a[0] += N.getX(i); a[1] += N.getY(i); a[2] += N.getZ(i); sum.set(k, a); }
    for (let i = 0; i < m.c; i++) { const a = sum.get(q[3 * i] + ',' + q[3 * i + 1] + ',' + q[3 * i + 2]), l = Math.hypot(...a) || 1; N.setXYZ(i, a[0] / l, a[1] / l, a[2] / l); }
    if (m.m === 'Hair') { root.add(hair(P, N.array, I, bytes(m.h), m.len)); continue; }
    if (m.o) { const ao = bytes(m.o), c = new Float32Array(m.c * 3); for (let i = 0; i < m.c; i++) { const k = .28 + .72 * Math.min(1, ao[i] / 255 * 1.12), w = m.m === 'Skin' ? .82 : 1; c[3 * i] = Math.pow(k, w); c[3 * i + 1] = Math.pow(k, 1.02); c[3 * i + 2] = Math.pow(k, 1.0); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); }
    else if (mat(m.m).vertexColors) g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(m.c * 3).fill(1), 3));
    if (m.m === 'Shirt' || m.m === 'Shorts') { const u = new Float32Array(m.c * 2); for (let i = 0; i < m.c; i++) { u[2 * i] = (P[3 * i] + P[3 * i + 2] * .8) * 22; u[2 * i + 1] = P[3 * i + 1] * 22; } g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); }
    const o = new THREE.Mesh(g, mat(m.m)); o.name = m.n; root.add(o);
  }
  const M = new THREE.Matrix4().set(...d.m.flat()), move = p => { // p in cm, device space
    if (d.ext && p.y > 17) p.y += d.ext; if (d.sq !== 1 && p.y > 57 + d.ext) p.y = 57 + d.ext + (p.y - 57 - d.ext) * d.sq; return p.applyMatrix4(M).multiplyScalar(.01); };
  if (kind !== 'brace') dev.group.traverse(o => { if (!o.isMesh) return; const g = o.geometry.clone().applyMatrix4(o.matrixWorld), p = g.attributes.position, x = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { move(x.fromBufferAttribute(p, i).multiplyScalar(100)); p.setXYZ(i, x.x, x.y, x.z); } g.computeVertexNormals(); g.attributes.normal.array.set(turned(o, M)); g.computeBoundingSphere(); g.computeBoundingBox(); const c = new THREE.Mesh(g, o.material); c.name = o.name; root.add(c); });
  const R = new THREE.Matrix3().setFromMatrix4(M), box = new THREE.Box3().setFromObject(root);
  return { group: root, box, who: true, kind, view: kind === 'arm' ? [-14, 4] : [22, 4], spots: dev.spots.map((s, i) => ({ p: move(s.p.clone().multiplyScalar(100).add(new THREE.Vector3(kind === 'brace' && i ? -2.6 : 0, 0, 0))), n: s.n.clone().applyMatrix3(R).normalize() })) };
}
function turned(o, M) { // original smooth normals, turned with the device
  const n = o.geometry.attributes.normal, m = new THREE.Matrix3().getNormalMatrix(new THREE.Matrix4().multiplyMatrices(M, o.matrixWorld)), v = new THREE.Vector3(), out = new Float32Array(n.count * 3);
  for (let i = 0; i < n.count; i++) { v.fromBufferAttribute(n, i).applyMatrix3(m).normalize(); out.set([v.x, v.y, v.z], i * 3); } return out;
}

function mount(stage, canvas, opts = {}) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true }); } catch (e) { return null; }
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .98;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, .05, 20);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .03).texture; scene.environmentIntensity = .7;
  const key = new THREE.DirectionalLight('#fff6ea', 2.6); key.position.set(-1.2, 2.2, 2.2); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 5; key.shadow.bias = -.0004; key.shadow.normalBias = .004; scene.add(key, key.target);
  const rim = new THREE.DirectionalLight('#8fa4ff', 2.2); rim.position.set(-2, 1.2, -1.8); scene.add(rim);
  const warm = new THREE.DirectionalLight('#ffd9a0', 2.0); warm.position.set(2.2, 1.6, -1.8); scene.add(warm);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const cache = {}, ray = new THREE.Raycaster(); let cur = null, raf = 0, dead = false;
  const v = { yaw: 0, pitch: .15, zoom: 1, x: 0, y: 0, z: 0 }, t = { ...v };
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const want = () => { if (!raf && !dead) raf = requestAnimationFrame(frame); };

  function size() { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); renderer.setSize(w, h, false); cam.aspect = w / h; cam.setViewOffset(w, h, 0, -26, w, h); cam.updateProjectionMatrix(); want(); }
  function place() {
    if (!cur) return; const b = cur.box, c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3());
    const tan = Math.tan(cam.fov * Math.PI / 360), wide = Math.hypot(s.x, s.z);
    const d = Math.max(s.y / 2 / tan * 1.42, wide / 2 / tan / cam.aspect * 1.25) / v.zoom + wide / 3;
    c.lerp(new THREE.Vector3(v.x, v.y, v.z), clamp((v.zoom - 1) / .8, 0, 1)); // closer in, aim at the chosen part
    cam.position.set(c.x + d * Math.sin(v.yaw) * Math.cos(v.pitch), c.y + d * Math.sin(v.pitch), c.z + d * Math.cos(v.yaw) * Math.cos(v.pitch)); cam.lookAt(c); cam.updateMatrixWorld();
  }
  function pins() {
    const els = stage.querySelectorAll('[data-spot]'), w = stage.clientWidth, h = stage.clientHeight;
    els.forEach((el, i) => {
      const s = cur && cur.spots[i]; if (!s) { el.style.visibility = 'hidden'; return; }
      const q = s.p.clone().project(cam), away = cam.position.clone().sub(s.p), dist = away.length(), near = cur.who ? .02 : .006; away.normalize();
      ray.set(cam.position, away.clone().negate()); ray.far = dist - near;
      const hidden = ray.intersectObject(cur.group, true).some(k => k.object.name !== 'Leg');
      el.style.visibility = 'visible'; el.style.opacity = hidden ? '.4' : '1';
      if (Math.abs(q.x) > .97 || Math.abs(q.y) > .97) el.style.visibility = 'hidden';
      el.style.left = (q.x + 1) / 2 * w + 'px'; el.style.top = (1 - q.y) / 2 * h + 'px';
    });
  }
  function frame() {
    raf = 0; if (dead) return; const k = calm.matches ? 1 : .16; let moving = false;
    for (const p in v) { const d = t[p] - v[p]; if (Math.abs(d) > .0006) { v[p] += d * k; moving = true; } else v[p] = t[p]; }
    place(); renderer.render(scene, cam); pins(); if (moving) want();
  }
  function show(m, keep) {
    if (cur) scene.remove(cur.group); cur = m; scene.add(cur.group); cur.group.traverse(o => { if (o.isMesh && o.material.name !== 'Logo' && o.material.name !== 'Leg') { o.castShadow = !o.geometry.attributes.coil; o.receiveShadow = true; } });
    { const c = cur.box.getCenter(new THREE.Vector3()), s = cur.box.getSize(new THREE.Vector3()).length() * .55; key.target.position.copy(c); key.position.copy(c).add(new THREE.Vector3(-1.2, 2.2, 2.2).normalize().multiplyScalar(s * 2.5)); Object.assign(key.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: s * .5, far: s * 5 }); key.shadow.camera.updateProjectionMatrix(); key.target.updateMatrixWorld(); }
    const c = cur.box.getCenter(new THREE.Vector3()), s = cur.box.getSize(new THREE.Vector3()); floor.position.set(c.x, cur.box.min.y - .001, c.z); floor.scale.set(s.x * (cur.who ? 1.5 : 2.1), s.z * (cur.who ? 1.9 : 1.7), 1);
    home(); v.yaw = calm.matches ? t.yaw : t.yaw - .7; v.pitch = t.pitch; v.zoom = t.zoom; aim(0); if (cur.who && (cur.kind === 'arm' || cur.kind === 'brace')) { aim(1); t.zoom = v.zoom = cur.kind === 'arm' ? 1.75 : 1.6; } v.x = t.x; v.y = t.y; v.z = t.z; want();
  }
  let ask = 0;
  async function setModel(kind, who) {
    const k = kind + (who ? '+' : ''), n = ++ask;
    if (cache[k]) return show(cache[k]);
    if (!who || !opts.people) return show(cache[k] = build(kind));
    if (opts.busy) opts.busy(true);
    try { const m = cache[k] || (cache[k] = await person(opts.people[kind], kind)); if (n === ask && !dead) show(m); }
    catch (e) { if (n === ask && !dead) { show(cache[kind] || (cache[kind] = build(kind))); if (opts.nobody) opts.nobody(); } }
    if (n === ask && opts.busy && !dead) opts.busy(false);
  }
  const home = () => { t.yaw = cur.view[0] * Math.PI / 180; t.pitch = cur.view[1] * Math.PI / 180; t.zoom = 1; want(); };
  const aim = i => { const s = cur.spots[i]; if (s) { const c = cur.box.getCenter(new THREE.Vector3()); t.x = (s.p.x + c.x) / 2; t.y = s.p.y; t.z = (s.p.z + c.z) / 2; if (cur.who) { t.x = s.p.x; t.z = s.p.z; } } };
  const turn = a => { t.yaw += a; want(); }, zoom = f => { t.zoom = clamp(t.zoom * f, .8, cur && cur.who ? 5 : 3); want(); };
  const look = i => { const s = cur.spots[i]; if (!s) return; let y = cur.who && cur.kind === 'arm' ? -.62 + i * .1 : Math.atan2(s.n.x, s.n.z) + (i % 2 ? -.35 : .35); y += Math.round((t.yaw - y) / (2 * Math.PI)) * 2 * Math.PI; t.yaw = y; aim(i); if (cur.who && t.zoom < 2.1) t.zoom = 2.1; want(); };

  const pts = new Map(); let gap = 0;
  const down = e => { pts.set(e.pointerId, [e.clientX, e.clientY]); try { canvas.setPointerCapture(e.pointerId); } catch (_) {} gap = 0; };
  const move = e => {
    const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 1) { t.yaw -= dx * .009; t.pitch = clamp(t.pitch + dy * .006, -.25, 1.2); want(); }
    else { const [a, b] = [...pts.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) zoom(g / gap); gap = g; }
  };
  const up = e => { pts.delete(e.pointerId); gap = 0; };
  const wheel = e => { if (document.activeElement !== canvas && !e.ctrlKey) return; e.preventDefault(); zoom(Math.exp(-e.deltaY * .0016)); };
  const keyd = e => { const m = { ArrowLeft: () => turn(-.3), ArrowRight: () => turn(.3), '+': () => zoom(1.2), '=': () => zoom(1.2), '-': () => zoom(1 / 1.2) }[e.key]; if (m) { e.preventDefault(); m(); } };
  canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', wheel, { passive: false }); canvas.addEventListener('keydown', keyd);
  const ro = new ResizeObserver(size); ro.observe(stage); size();
  logoReady.then(want);
  if (opts.model) setModel(opts.model, opts.who);
  return { setModel, home, turn, zoom, look, refresh: want, dispose() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); } };
}
export { mount };
