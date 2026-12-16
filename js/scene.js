// WebGL stage: the Geo K constellation + a solid extruded K mark that travels the page.
// Everything here is driven by scroll POSITION (not triggers), so it is instant in both
// directions and never "replays".
import * as THREE from 'three';
import { RoomEnvironment } from '../vendor/RoomEnvironment.js';

// Geo K wireframe, straight from the brand file (viewBox 176 x 389)
const GEO = 'M62.7084 129.766L54.7308 193.345M62.7084 129.766L93.1682 158.534M62.7084 129.766L16.8898 94.2301M62.7084 129.766L31.9634 66.1296M154.33 150.798L108.519 140.282L62.7084 129.766M27.0831 150.798L16.8898 94.2301L0.0965576 0.191406M0.0965576 0.191406L31.9634 66.1296M93.1682 211.96L154.33 150.798L175.361 129.766L99.937 74.0045L0.0965576 0.191406V388.191L175.603 388.191L113.233 325.588M0.0965576 0.191406L55.3352 72.1748M0.0965576 0.191406L14.6321 238.31M46.5115 258.616L54.7308 193.345M46.5115 258.616L14.6321 238.31M46.5115 258.616L41.1931 294.878M46.5115 258.616L70.9277 315.521M46.5115 258.616L113.233 325.588M46.5115 258.616L93.1682 211.96M46.5115 258.616L27.0831 150.798M54.7308 193.345L93.1682 158.534M54.7308 193.345L93.1682 211.96M93.1682 158.534V211.96M93.1682 158.534L154.33 150.798M175.361 129.766L108.519 140.282M175.361 129.766L115.348 100.971M31.9634 66.1296L55.3352 72.1748M31.9634 66.1296L108.519 140.282M55.3352 72.1748L99.937 74.0045M55.3352 72.1748L108.519 140.282M55.3352 72.1748L115.348 100.971M0.0965576 388.191L14.6321 238.31M140.55 363.856L66.0928 376.757L0.0965576 388.191M0.0965576 388.191L15.9603 352.171M14.6321 238.31L41.1931 294.878M14.6321 238.31L27.0831 150.798M41.1931 294.878L70.9277 315.521M41.1931 294.878L15.9603 352.171M41.1931 294.878L46.5115 331.801M175.603 388.191L140.55 363.856M70.9277 315.521L113.233 325.588M140.55 363.856L114.981 346.102L70.9277 315.521M70.9277 315.521L66.0928 376.757M15.9603 352.171L46.5115 331.801L70.9277 315.521M66.0928 376.757L15.9603 352.171M66.0928 376.757L114.981 346.102M108.519 140.282L115.348 100.971';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

function parseGeo(d) {
  const tok = d.match(/[MLV]|-?\d*\.?\d+/g);
  const verts = [], index = new Map(), edges = [];
  const vid = (x, y) => {
    const k = Math.round(x) + ',' + Math.round(y);
    if (!index.has(k)) { index.set(k, verts.length); verts.push([x, y]); }
    return index.get(k);
  };
  let i = 0, cmd = 'M', cx = 0, cy = 0, cur = -1;
  while (i < tok.length) {
    if (/[MLV]/.test(tok[i])) { cmd = tok[i++]; continue; }
    if (cmd === 'V') { cy = +tok[i++]; } else { cx = +tok[i++]; cy = +tok[i++]; }
    const n = vid(cx, cy);
    if (cmd !== 'M' && cur !== n) edges.push([cur, n]);
    cur = n; if (cmd === 'M') cmd = 'L';
  }
  return { verts, edges };
}

function rand(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

function dotTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, '#fff'); grd.addColorStop(.35, 'rgba(255,255,255,.9)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

export function createScene(canvas, state) {
  const makeRenderer = (el) => {
    const r = new THREE.WebGLRenderer({ canvas: el, antialias: true, alpha: true, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.15;
    r.autoClear = false;
    return r;
  };
  const renderer = makeRenderer(canvas);
  // A second canvas stacked above the footer: inside the footer the solid K is drawn here instead,
  // so the footer's backdrop blur softens the constellation but never the K.
  // It's only created once the footer gets close, so page load sets up one GL context, not two.
  let kRenderer = null, kEnv = null;
  const footerEl = document.querySelector('.footer');
  function ensureK() {
    if (kRenderer) return;
    const kCanvas = document.createElement('canvas');
    kCanvas.id = 'stage-k'; kCanvas.setAttribute('aria-hidden', 'true');
    canvas.after(kCanvas);
    kRenderer = makeRenderer(kCanvas);
    if (slow) kRenderer.setPixelRatio(1);
    kRenderer.setSize(window.innerWidth, window.innerHeight, false);
    kEnv = envFor(kRenderer);
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.z = 10;
  const HALF_H = Math.tan(THREE.MathUtils.degToRad(17.5)) * 10;
  let halfW = HALF_H, aspect = 1;

  // environment maps are GPU textures, so each renderer (GL context) needs its own
  const envFor = (r) => new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture;
  const env = envFor(renderer);

  // ---------- Geo K constellation ----------
  const { verts, edges } = parseGeo(GEO);
  const r = rand(7);
  const S = 7.4 / 389;
  const base = verts.map(([x, y]) => new THREE.Vector3((x - 88) * S, (194.5 - y) * S, (r() - .5) * 2.6));
  const far = base.map(() => {
    const v = new THREE.Vector3(r() - .5, r() - .5, r() - .5).normalize();
    return v.multiplyScalar(5 + r() * 9).add(new THREE.Vector3(0, 0, -4));
  });
  const live = base.map((v) => v.clone());

  const linePos = new Float32Array(edges.length * 6);
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
  const lineMat = new THREE.LineBasicMaterial({ transparent: true, opacity: .5, depthWrite: false });
  const lines = new THREE.LineSegments(lineGeo, lineMat);

  const ptPos = new Float32Array(base.length * 3);
  const ptGeo = new THREE.BufferGeometry();
  ptGeo.setAttribute('position', new THREE.BufferAttribute(ptPos, 3));
  const dot = dotTexture();
  const ptMat = new THREE.PointsMaterial({ size: .13, map: dot, transparent: true, depthWrite: false, sizeAttenuation: true });
  const points = new THREE.Points(ptGeo, ptMat);

  const geo = new THREE.Group();
  geo.add(lines, points);
  scene.add(geo);

  // ---------- Dust ----------
  const N = 700, dustPos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    dustPos[i * 3] = (r() - .5) * 34; dustPos[i * 3 + 1] = (r() - .5) * 24; dustPos[i * 3 + 2] = -r() * 16 + 2;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({ size: .045, map: dot, transparent: true, opacity: .55, depthWrite: false });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  // ---------- Solid K mark (same two triangles as the logo, extruded) ----------
  const tri = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x - 10.9, 24 - y) : s.moveTo(x - 10.9, 24 - y))); s.closePath(); return s; };
  const kGeo = new THREE.ExtrudeGeometry(
    [tri([[0, 0], [21.7536, 16.1414], [0, 37.964]]), tri([[0, 48], [21.7536, 48], [0, 26.6016]])],
    { depth: 7, bevelEnabled: true, bevelThickness: .7, bevelSize: .55, bevelSegments: 3 }
  );
  kGeo.translate(0, 0, -3.5);
  kGeo.scale(.052, .052, .052);
  const kMat = new THREE.MeshPhysicalMaterial({ transparent: true, roughness: .22, metalness: .15, clearcoat: 1, clearcoatRoughness: .12, envMapIntensity: 1.1 });
  const kMesh = new THREE.Mesh(kGeo, kMat);
  // 浅色半透明细描边：只增强棱线，不再有黑色轮廓
  const kEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(kGeo, 30),
    new THREE.LineBasicMaterial({ transparent: true, opacity: .32, depthWrite: false })
  );
  kEdges.scale.setScalar(1.004);
  // layer 1 = the solid K and its lights; layer 0 = constellation + dust
  kMesh.layers.set(1); kEdges.layers.set(1);
  const kSpin = new THREE.Group(); kSpin.add(kMesh, kEdges);
  const kPivot = new THREE.Group(); kPivot.add(kSpin);
  scene.add(kPivot);

  const key = new THREE.PointLight(0xffffff, 60, 30); key.position.set(3, 3, 6); scene.add(key);
  const rim = new THREE.PointLight(0xff5a3c, 40, 30); rim.position.set(-4, -2, 3); scene.add(rim);
  key.layers.set(1); rim.layers.set(1);

  // ---------- Theme ----------
  function setTheme(c) {
    lineMat.color.set(c.fg); ptMat.color.set(c.accent); dustMat.color.set(c.fg);
    kMat.color.set(c.k); kEdges.material.color.set(c.kEdge); rim.color.set(c.hot);
    lineMat.opacity = c.lineOpacity; lineMat.userData.base = c.lineOpacity;
  }

  // ---------- Scroll poses ----------
  let poses = [];
  function measure() {
    const w = window.innerWidth, h = window.innerHeight;
    aspect = w / h; halfW = HALF_H * aspect;
    renderer.setSize(w, h, false); kRenderer?.setSize(w, h, false);
    camera.aspect = aspect; camera.updateProjectionMatrix();
    poses = [...document.querySelectorAll('[data-pose]')].map((el) => {
      const b = el.getBoundingClientRect();
      // optional data-pose-mobile overrides the pose on portrait screens
      const pose = (aspect < 1 && el.dataset.poseMobile) || el.dataset.pose;
      const [x, y, s, rx, ry, rz] = pose.split(',').map(Number);
      return { c: b.top + window.scrollY + Math.min(b.height, h * 1.4) / 2, x, y, s, rx, ry, rz };
    });
    state.docH = document.documentElement.scrollHeight;
  }

  const cur = { x: .5, y: 0, s: 0, rx: 0, ry: 0, rz: 0 };
  let spin = 0, spinV = 0, last = 0, dockRy = null, lastHand = -1;
  const logoEl = document.querySelector('.footer__logo');
  // face-on height of the solid K at scale 1 (48-unit mark × .052, plus the bevel's outward .55 on each side)
  const K_H = (48 + 1.1) * .052;
  const impulse = (v = 5) => { spinV += v; };

  // Safety net for machines that can't draw the scene smoothly (no graphics acceleration):
  // if frames keep taking over ~45ms, draw at 1x resolution and every other frame.
  // Anything that runs the scene smoothly never enters this mode, so it stays full resolution.
  let slow = false, skip = false, warm = 0;
  const frameTimes = [];
  function render(t) {
    if (!slow && last) {
      frameTimes.push(t - last);
      if (frameTimes.length > 40) frameTimes.shift();
      if (++warm > 60 && frameTimes.length === 40) {
        const med = [...frameTimes].sort((a, b) => a - b)[20];
        if (med > 45) { slow = true; renderer.setPixelRatio(1); kRenderer?.setPixelRatio(1); measure(); }
      }
    }
    if (slow && (skip = !skip)) return;
    const dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
    const vh = window.innerHeight, sc = state.scroll, mid = sc + vh / 2;

    // pose blend between neighbouring sections
    let a = poses[0], b = poses[0], k = 0;
    for (let i = 0; i < poses.length - 1; i++) {
      if (mid >= poses[i].c) { a = poses[i]; b = poses[i + 1]; k = clamp((mid - a.c) / (b.c - a.c)); }
    }
    if (a) {
      k = smooth(k);
      const e = 1 - Math.pow(.0015, dt); // frame-rate independent damping
      const narrow = clamp(aspect / 1.5, .5, 1);
      for (const p of ['x', 'y', 's', 'rx', 'ry', 'rz']) cur[p] = lerp(cur[p], lerp(a[p], b[p], k), e);
      kPivot.position.set(cur.x * halfW * (aspect < 1 ? .55 : 1), cur.y * HALF_H, 0);
      kPivot.scale.setScalar(cur.s * narrow);
    }
    // m: 0 → 1 over the last stretch of the page, as the K docks into the footer logo's K
    const m = logoEl ? smooth(clamp(1 - (state.docH - vh - sc) / (vh * .7))) : 0;

    spinV *= Math.pow(.04, dt);
    spin += (.22 + spinV + Math.abs(state.vel) * .012) * dt * (1 - m) * (1 - m);
    kPivot.position.y += Math.sin(t * .0011) * .08;

    let rx = cur.rx + state.my * -.35, ry = cur.ry + spin + state.mx * .5, rz = cur.rz;
    if (m > 0) {
      // land face-on, on the next full turn in the spin direction (target is held until the K leaves again)
      if (dockRy === null) dockRy = Math.ceil(ry / (Math.PI * 2)) * Math.PI * 2;
      rx = lerp(rx, 0, m); ry = lerp(ry, dockRy, m); rz = lerp(rz, 0, m);

      // footer logo K in world units (logo viewBox 203×77; its K spans x 167.93–202.73, y 0–76.79)
      const r = logoEl.getBoundingClientRect(), u = r.width / 203, px2w = HALF_H / (vh / 2);
      const tx = (r.left + 185.332 * u - window.innerWidth / 2) * px2w;
      const ty = -(r.top + 38.395 * u - vh / 2) * px2w;
      const ts = (76.79 * u * px2w) / K_H;
      kPivot.position.set(lerp(kPivot.position.x, tx, m), lerp(kPivot.position.y, ty, m), 0);
      kPivot.scale.setScalar(lerp(kPivot.scale.x, ts, m));
    } else dockRy = null;
    kSpin.rotation.set(rx, ry, rz);

    // hand-off: the solid K fades out as the flat logo K fades in right on top of it
    const hand = smooth(clamp((m - .9) / .1));
    // 页尾词标的 K 由 3D 模型本人担任：K 始终可见，不淡出
    kMat.opacity = 1;
    kPivot.visible = true;
    if (hand !== lastHand) { logoEl?.style.setProperty('--k-op', hand.toFixed(3)); lastHand = hand; }

    key.position.set(state.mx * 6, state.my * 4 + 1.5, 6);

    // constellation: scatters as you leave the hero, re-forms at the very end
    // phones: copy sits over the lines almost immediately, so scatter + fade over a much shorter scroll
    const mobile = aspect < 1;
    const out = smooth(clamp(sc / (vh * (mobile ? .3 : .85))));
    const back = smooth(clamp((sc - (state.docH - vh * 1.9)) / (vh * .8)));
    const sct = out * (1 - back);
    for (let i = 0; i < base.length; i++) {
      live[i].lerpVectors(base[i], far[i], sct);
      ptPos[i * 3] = live[i].x; ptPos[i * 3 + 1] = live[i].y; ptPos[i * 3 + 2] = live[i].z;
    }
    for (let i = 0; i < edges.length; i++) {
      const p = live[edges[i][0]], q = live[edges[i][1]];
      linePos.set([p.x, p.y, p.z, q.x, q.y, q.z], i * 6);
    }
    lineGeo.attributes.position.needsUpdate = true; ptGeo.attributes.position.needsUpdate = true;
    lineMat.opacity = (lineMat.userData.base ?? .5) * (1 - sct * .82);
    geo.position.x = lerp(halfW * .42, 0, sct) * (aspect < 1 ? .3 : 1);
    geo.rotation.y = lerp(state.mx * .32 + Math.sin(t * .0003) * .12, t * .00004, sct);
    geo.rotation.x = lerp(state.my * -.2, 0, sct);

    dust.rotation.y = t * .00002 + state.mx * .04;
    dust.position.y = (sc / vh) * .5 + state.my * .1;

    // split the screen at the footer's top edge: K above it on the main canvas, K below it on the top canvas
    const w = window.innerWidth;
    const fTop = footerEl ? footerEl.getBoundingClientRect().top : Infinity;
    if (fTop < vh * 2.5) ensureK();
    const split = clamp(fTop, 0, vh);
    const drawK = (r, e, y, h) => {
      r.setScissorTest(false); r.clear();
      if (!kPivot.visible || h <= 0) return;
      r.setScissorTest(true); r.setScissor(0, y, w, h);
      camera.layers.set(1); scene.environment = e;
      r.render(scene, camera);
      r.setScissorTest(false);
    };
    drawK(renderer, env, vh - split, split);      // scissor y counts from the bottom
    camera.layers.set(0);
    renderer.render(scene, camera);                // constellation after the K, so lines behind it stay hidden
    if (kRenderer) drawK(kRenderer, kEnv, 0, vh - split);
  }

  measure();
  return { render, measure, setTheme, impulse };
}
