/*
 * Methane film: a WebGL story driven by scroll.
 * 01 Noise  methane molecules (CH4) drift in the dark
 * 02 Core   a 79-atom fcc nickel cluster splits methane: H2 streams away, carbon stays
 * The geometry for two further scenes (graphene sheet, nanotube) is kept below;
 * they play only if matching .scene articles exist in the page.
 * No libraries. The cursor moves the light.
 */
(() => {
  'use strict';

  const film = document.getElementById('film');
  const canvas = document.getElementById('filmCanvas');
  const scenes = [...document.querySelectorAll('.scene')];
  const railItems = [...document.querySelectorAll('.rail-item')];
  const NS = Math.max(1, Math.min(4, scenes.length));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stats = (window.filmStats = { fps: 0, atoms: 0, bonds: 0, webgl: false });

  /* ---------- Scroll → scene state (works with or without WebGL) ---------- */
  let sceneState = 0;
  let activeScene = -1;
  const smooth = x => x * x * (3 - 2 * x);
  const clamp01 = x => (x < 0 ? 0 : x > 1 ? 1 : x);

  function readScroll() {
    const rect = film.getBoundingClientRect();
    const span = rect.height - window.innerHeight;
    const p = span > 0 ? clamp01(-rect.top / span) : 0;
    const seg = p * NS;
    const i = Math.min(NS - 1, Math.floor(seg));
    const f = seg - i;
    sceneState = i >= NS - 1 ? NS - 1 : i + smooth(clamp01((f - 0.5) / 0.5));
    film.style.setProperty('--film-progress', p.toFixed(4));
    if (i !== activeScene) {
      activeScene = i;
      scenes.forEach((s, k) => s.classList.toggle('is-active', k === i));
      railItems.forEach((r, k) => {
        r.classList.toggle('is-active', k === i);
        if (k === i) r.setAttribute('aria-current', 'step'); else r.removeAttribute('aria-current');
      });
      film.dataset.scene = String(i);
    }
  }
  railItems.forEach((item, k) => {
    item.addEventListener('click', event => {
      event.preventDefault();
      const span = film.offsetHeight - window.innerHeight;
      window.scrollTo({ top: film.offsetTop + span * ((k + 0.3) / NS), behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });
  window.addEventListener('scroll', readScroll, { passive: true });
  window.addEventListener('resize', readScroll);
  readScroll();

  /* ---------- WebGL ---------- */
  let gl = null;
  try { gl = canvas.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'high-performance' }); } catch (e) { gl = null; }
  if (!gl) { film.classList.add('no-webgl'); return; }
  stats.webgl = true;

  let seed = 23;
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const rs = (a, b) => a + (b - a) * rand();
  function unit() {
    let x, y, z, l;
    do { x = rs(-1, 1); y = rs(-1, 1); z = rs(-1, 1); l = x * x + y * y + z * z; } while (l > 1 || l < 0.01);
    l = Math.sqrt(l);
    return [x / l, y / l, z / l];
  }
  function fibSphere(n, r) {
    const pts = [], g = Math.PI * (3 - Math.sqrt(5));
    for (let k = 0; k < n; k++) {
      const y = 1 - (2 * (k + 0.5)) / n, rr = Math.sqrt(1 - y * y), a = k * g;
      pts.push([Math.cos(a) * rr * r, y * r, Math.sin(a) * rr * r]);
    }
    return pts;
  }

  /* ---------- geometry ---------- */
  const compact = Math.min(window.innerWidth, window.innerHeight) < 700;
  const atomScale = compact ? 1.15 : 1;
  const NX = compact ? 8 : 10, NY = 5;
  const ACC = 0.2;                                   // C–C bond length (world units)
  const SQ3 = Math.sqrt(3);
  const M = 4 * NX * NY;                             // methane molecules = carbon atoms
  const W = NX * SQ3 * ACC, H = NY * 3 * ACC;
  const RT = W / (2 * Math.PI);                      // nanotube radius
  const KAPPA = 1 / RT;
  const KC = Math.round(M * 0.3);                    // molecules already split in scene 2
  // (n,0) zigzag tube: the circumference is NX lattice constants (a = 2.46 Å)
  document.querySelectorAll('[data-cnt-n]').forEach(e => { e.textContent = `(${NX},0)`; });
  document.querySelectorAll('[data-cnt-d]').forEach(e => { e.textContent = ((NX * 0.246) / Math.PI).toFixed(2); });

  // graphene slots (rectangular honeycomb patch), ordered from the centre outward
  let slots = [];
  const cell = [[0, 0], [SQ3 / 2, 0.5], [SQ3 / 2, 1.5], [0, 2]];
  for (let ix = 0; ix < NX; ix++) for (let iy = 0; iy < NY; iy++) {
    cell.forEach(c => slots.push([(ix * SQ3 + c[0]) * ACC - W / 2 + (SQ3 / 4) * ACC, (iy * 3 + c[1]) * ACC - H / 2 + ACC / 2]));
  }
  slots.sort((a, b) => (a[0] ** 2 + a[1] ** 2) - (b[0] ** 2 + b[1] ** 2));
  const sheetBonds = [], seamBonds = [];
  for (let a = 0; a < M; a++) for (let b = a + 1; b < M; b++) {
    const dx = Math.abs(slots[a][0] - slots[b][0]), dy = slots[a][1] - slots[b][1];
    if (dx * dx + dy * dy < (ACC * 1.1) ** 2) sheetBonds.push(a, b);
    else {
      const px = W - dx;
      if (px * px + dy * dy < (ACC * 1.1) ** 2) seamBonds.push(a, b);
    }
  }

  // nickel catalyst particle
  const niLocal = [];
  const HA = 0.106;                                  // half the fcc lattice constant (world units)
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) for (let k = -3; k <= 3; k++) {
    if ((i + j + k) & 1 || Math.abs(i) + Math.abs(j) + Math.abs(k) > 4) continue;
    niLocal.push([i * HA, j * HA, k * HA]);
  }
  const NNI = niLocal.length;                        // 79 atoms
  const NI_R = 0.34;
  const niSurface = fibSphere(KC, NI_R + 0.1);
  const TIP = [0, H / 2 + NI_R + 0.08, 0];
  const OY = -(NI_R + 0.08) / 2 - 0.22;              // centre the tube + catalyst as one group, clear of the header

  // methane template: C at centre, H on tetrahedral directions
  const TETRA = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => v.map(c => (c / SQ3) * 0.17));

  /* ---------- particles: [0,M) carbon, [M,5M) hydrogen, [5M, 5M+NNI) nickel ---------- */
  const H0 = M, NI0 = 5 * M, N = 5 * M + NNI;
  stats.atoms = N;
  const C_ = 0, H_ = 1, NI = 2;
  const kind = i => (i < H0 ? C_ : i < NI0 ? H_ : NI);
  const RADIUS = [0.05, 0.032, 0.074];
  const COLOR = [[0.6, 0.67, 0.75], [0.9, 0.93, 0.97], [0.82, 0.67, 0.45]];
  const GLOW = [0.3, 0.92, 0.84];
  const BOND_W = [0.014, 0.012, 0.018, 0.018];       // C–H, H–H, C–C, seam (world half-width)

  const mol = [];
  for (let m = 0; m < M; m++) {
    const dir = unit();
    mol.push({
      gel: [rs(-3.6, 3.6), rs(-2.2, 2.2), rs(-2.0, 2.0)],
      axis: unit(), speed: rs(0.3, 0.7) * (rand() < 0.5 ? -1 : 1), phase: rs(0, 6.28),
      halo: [dir[0] * rs(1.25, 2.5), dir[1] * rs(1.0, 1.9), dir[2] * rs(1.25, 2.5)],
      f: [rs(0.15, 0.35), rs(0.15, 0.35), rs(0.15, 0.35)], p: [rs(0, 6.28), rs(0, 6.28), rs(0, 6.28)]
    });
  }
  const pairs = [];   // two H2 per molecule
  for (let k = 0; k < M * 2; k++) {
    const d = unit(), bg = unit();
    pairs.push({ dir: d, phase: rand(), speed: rs(0.08, 0.14), axis: unit(), bg: [bg[0] * rs(2.6, 3.8), bg[1] * rs(1.6, 2.4), bg[2] * rs(1.8, 2.8)], p: rs(0, 6.28) });
  }
  const delay = new Float32Array(N);
  for (let i = 0; i < N; i++) delay[i] = rand();

  /* ---------- helpers ---------- */
  const tmp = [0, 0, 0];
  function rotateAxis(v, axis, ang, out) {
    const c = Math.cos(ang), s = Math.sin(ang), ux = axis[0], uy = axis[1], uz = axis[2];
    const dot = ux * v[0] + uy * v[1] + uz * v[2];
    out[0] = v[0] * c + (uy * v[2] - uz * v[1]) * s + ux * dot * (1 - c);
    out[1] = v[1] * c + (uz * v[0] - ux * v[2]) * s + uy * dot * (1 - c);
    out[2] = v[2] * c + (ux * v[1] - uy * v[0]) * s + uz * dot * (1 - c);
  }
  // sheet / tube frame → world: gentle yaw, diagonal tilt, slight pitch
  let yawC = 1, yawS = 0, spin = 0;
  const TZ = -0.42, czz = Math.cos(TZ), szz = Math.sin(TZ), TX = 0.3, cxx = Math.cos(TX), sxx = Math.sin(TX);
  function sheetToWorld(x, y, z, out, o) {
    y += OY;
    const x1 = x * yawC + z * yawS, z1 = -x * yawS + z * yawC;          // yaw about y
    const x2 = x1 * czz - y * szz, y2 = x1 * szz + y * czz;             // tilt about z
    out[o] = x2;
    out[o + 1] = y2 * cxx - z1 * sxx;                                   // pitch about x
    out[o + 2] = y2 * sxx + z1 * cxx;
  }
  function sheetPoint(m, t, roll, out, o) {
    const x = slots[m][0], y = slots[m][1];
    const ripple = (1 - roll) * 0.08 * Math.sin(1.7 * x + 0.9 * t) * Math.cos(1.3 * y + 0.6 * t);
    let X, Z;
    const k = roll * KAPPA;
    if (k < 1e-4) { X = x; Z = ripple; }
    else {
      const th = x * k;
      X = Math.sin(th) / k;
      Z = (1 - Math.cos(th)) / k - RT * roll + ripple;
    }
    if (spin !== 0) {           // spin the finished tube about its own axis
      const c = Math.cos(spin), s = Math.sin(spin), xs = X * c + Z * s;
      Z = -X * s + Z * c; X = xs;
    }
    sheetToWorld(X, y, Z, out, o);
  }
  function gelCenter(m, t, out) {
    const g = mol[m];
    out[0] = g.gel[0] + 0.3 * Math.sin(t * g.f[0] + g.p[0]);
    out[1] = g.gel[1] + 0.25 * Math.sin(t * g.f[1] + g.p[1]);
    out[2] = g.gel[2] + 0.3 * Math.sin(t * g.f[2] + g.p[2]);
  }
  function haloCenter(m, t, out) {
    const g = mol[m], a = t * 0.12 + g.phase * 0.05, c = Math.cos(a), s = Math.sin(a);
    out[0] = g.halo[0] * c + g.halo[2] * s;
    out[1] = g.halo[1] + 0.08 * Math.sin(t * 0.5 + g.phase);
    out[2] = -g.halo[0] * s + g.halo[2] * c;
  }
  const ctr = [0, 0, 0];
  function methaneAtom(m, h, center, t, out, o) {
    const g = mol[m];
    if (h < 0) { out[o] = center[0]; out[o + 1] = center[1]; out[o + 2] = center[2]; return; }
    rotateAxis(TETRA[h], g.axis, g.phase + t * g.speed, tmp);
    out[o] = center[0] + tmp[0]; out[o + 1] = center[1] + tmp[1]; out[o + 2] = center[2] + tmp[2];
  }
  function streamU(pi, t) { const p = pairs[pi]; return (p.phase + t * p.speed) % 1; }
  function h2Atom(pi, side, base, t, out, o) {
    const p = pairs[pi];
    rotateAxis([0.045, 0, 0], p.axis, t * 0.8 + p.p, tmp);
    const sg = side ? 1 : -1;
    out[o] = base[0] + tmp[0] * sg; out[o + 1] = base[1] + tmp[1] * sg; out[o + 2] = base[2] + tmp[2] * sg;
  }

  function scenePos(scene, i, t, out, o, roll) {
    const k = kind(i);
    if (k === NI) {
      const l = niLocal[i - NI0], a = t * 0.3, c = Math.cos(a), s = Math.sin(a);
      const lx = l[0] * c + l[2] * s, lz = -l[0] * s + l[2] * c;
      if (scene <= 1) { out[o] = lx; out[o + 1] = l[1]; out[o + 2] = lz; return; }
      sheetToWorld(TIP[0], TIP[1], TIP[2], out, o);
      out[o] += lx; out[o + 1] += l[1]; out[o + 2] += lz;
      return;
    }
    if (k === C_) {
      const m = i;
      if (scene === 0) { gelCenter(m, t, ctr); methaneAtom(m, -1, ctr, t, out, o); return; }
      if (scene === 1) {
        if (m < KC) {
          const p = niSurface[m], a = t * 0.3, c = Math.cos(a), s = Math.sin(a);
          out[o] = p[0] * c + p[2] * s; out[o + 1] = p[1]; out[o + 2] = -p[0] * s + p[2] * c;
          return;
        }
        haloCenter(m, t, ctr); methaneAtom(m, -1, ctr, t, out, o); return;
      }
      sheetPoint(m, t, scene === 3 ? 1 : roll || 0, out, o);
      return;
    }
    // hydrogen
    const j = i - H0, m = Math.floor(j / 4), h = j % 4, pi = m * 2 + (h >> 1), side = h & 1;
    if (scene === 0) { gelCenter(m, t, ctr); methaneAtom(m, h, ctr, t, out, o); return; }
    if (scene === 1 && m >= KC) { haloCenter(m, t, ctr); methaneAtom(m, h, ctr, t, out, o); return; }
    if (scene === 1) {
      const p = pairs[pi], u = streamU(pi, t), r = NI_R + 0.15 + u * 2.8;
      ctr[0] = p.dir[0] * r; ctr[1] = p.dir[1] * r * 0.8; ctr[2] = p.dir[2] * r;
      h2Atom(pi, side, ctr, t, out, o);
      return;
    }
    const p = pairs[pi];
    ctr[0] = p.bg[0] + 0.25 * Math.sin(t * 0.2 + p.p);
    ctr[1] = p.bg[1] + 0.3 * Math.sin(t * 0.17 + p.p * 2);
    ctr[2] = p.bg[2];
    h2Atom(pi, side, ctr, t, out, o);
  }
  function sceneScale(scene, i, t) {
    const k = kind(i);
    if (k === NI) return scene === 0 ? 0 : 1;
    if (k === H_) {
      const j = i - H0, m = Math.floor(j / 4);
      if (scene === 1 && m < KC) { const u = streamU(m * 2 + ((j % 4) >> 1), t); return u > 0.8 ? (1 - u) / 0.2 : 1; }
      if (scene >= 2) return (m * 2 + ((j % 4) >> 1)) % 6 === 0 ? 0.8 : 0;
    }
    return 1;
  }
  // bond states: methane intact / H2 pair / graphene
  function intact(scene, i) {
    const k = kind(i);
    if (k === NI) return 0;
    const m = k === C_ ? i : Math.floor((i - H0) / 4);
    if (scene === 0) return 1;
    if (scene === 1) return m >= KC ? 1 : 0;
    return 0;
  }
  const isGraphene = (scene, i) => (kind(i) === C_ && scene >= 2 ? 1 : 0);
  const isH2 = (scene, i) => (kind(i) === H_ && intact(scene, i) === 0 && scene >= 1 ? 1 : 0);
  const molOf = i => (i < H0 ? i : i < NI0 ? Math.floor((i - H0) / 4) : i);
  function delayFor(i, from) {
    const k = kind(i);
    if (from === 1 && k === C_) return (0.6 * i) / M;        // the sheet grows from the centre outward
    if (from === 2) return 0;
    return delay[molOf(i)] * (k === NI ? 0.2 : 0.5);
  }

  /* ---------- shaders ---------- */
  // EXT_frag_depth lets every atom write a true sphere depth, so spheres and
  // bond cylinders intersect correctly instead of overlapping as flat discs.
  const fragDepth = gl.getExtension('EXT_frag_depth');
  const FD_HEAD = fragDepth ? '#extension GL_EXT_frag_depth : enable\n' : '';
  const fd = expr => (fragDepth ? `gl_FragDepthEXT = ${expr};` : '');
  const PROJ = `
    uniform vec2 uView;
    uniform mat3 uRot;
    uniform vec2 uShift;
    vec4 project(vec3 p, out float w) {
      vec3 r = uRot * p;
      w = 8.0 - r.z;
      float zn = (w - 4.0) / 8.0 * 2.0 - 1.0;
      return vec4(r.x * uView.y / uView.x + uShift.x * w, r.y * uView.y + uShift.y * w, zn * w, w);
    }`;
  const BG = 'vec3(0.027, 0.075, 0.122)';
  const FOG = 'clamp(1.3 - (w - 6.0) / 4.6, 0.18, 1.0)';
  const atomVS = `
    precision highp float;
    attribute vec3 aPos;
    attribute float aSize;
    attribute vec3 aColor;
    attribute float aMetal;
    uniform float uPx;
    ${PROJ}
    varying vec3 vColor;
    varying float vFog, vRad, vMetal;
    void main() {
      float w;
      gl_Position = project(aPos, w);
      gl_PointSize = aSize * 2.0 * uView.y / w * uPx;
      if (aSize < 0.002) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      vColor = aColor;
      vRad = aSize;
      vMetal = aMetal;
      vFog = ${FOG};
    }`;
  const atomFS = `${FD_HEAD}
    precision highp float;
    uniform vec3 uLight;
    varying vec3 vColor;
    varying float vFog, vRad, vMetal;
    void main() {
      vec2 p = gl_PointCoord * 2.0 - 1.0;
      p.y = -p.y;
      float r2 = dot(p, p);
      if (r2 > 1.0) discard;
      vec3 n = vec3(p, sqrt(1.0 - r2));
      vec3 L = normalize(uLight);
      float ndl = dot(n, L);
      float wrap = max((ndl + 0.3) / 1.3, 0.0);
      vec3 hv = normalize(L + vec3(0.0, 0.0, 1.0));
      float nh = max(dot(n, hv), 0.0);
      float edge = mix(0.42, 1.0, smoothstep(0.0, 0.75, n.z));
      vec3 col = vColor * (0.08 + 0.86 * wrap) * edge;
      col += mix(vec3(pow(nh, 60.0) * 0.42), vColor * pow(nh, 18.0) * 1.05, vMetal);
      col += vec3(0.2, 0.62, 0.66) * pow(1.0 - n.z, 3.0) * 0.16;
      gl_FragColor = vec4(mix(${BG}, col, vFog), 1.0);
      ${fd('gl_FragCoord.z - vRad * n.z / 8.0')}
    }`;
  // bonds: camera-facing quads shaded as cylinders, half in each atom's colour
  const bondVS = `
    precision highp float;
    attribute vec3 aA;
    attribute vec3 aB;
    attribute float aVis;
    attribute vec2 aCorner;
    attribute float aWid;
    attribute vec3 aColA;
    attribute vec3 aColB;
    uniform vec2 uRes;
    uniform float uPx;
    ${PROJ}
    varying vec3 vColA, vColB;
    varying float vSide, vT, vFog, vHalf;
    void main() {
      float wa, wb;
      vec4 pa = project(aA, wa);
      vec4 pb = project(aB, wb);
      vec2 d = (pb.xy / pb.w - pa.xy / pa.w) * uRes;
      float len = length(d);
      vec2 nrm = len > 1e-4 ? vec2(-d.y, d.x) / len : vec2(0.0, 1.0);
      bool atA = aCorner.x < 0.5;
      vec4 p = atA ? pa : pb;
      float w = atA ? wa : wb;
      float hw = aWid * aVis;
      float px = hw * uView.y / w * uPx;
      gl_Position = vec4(p.xy + nrm * aCorner.y * px / (uRes * 0.5) * p.w, p.z, p.w);
      if (aVis < 0.02) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      vColA = aColA; vColB = aColB;
      vSide = aCorner.y; vT = aCorner.x; vHalf = hw;
      vFog = ${FOG};
    }`;
  const bondFS = `${FD_HEAD}
    precision highp float;
    varying vec3 vColA, vColB;
    varying float vSide, vT, vFog, vHalf;
    void main() {
      float nz = sqrt(max(1.0 - vSide * vSide, 0.0));
      vec3 base = vT < 0.5 ? vColA : vColB;
      vec3 col = base * (0.14 + 0.66 * nz) + vec3(pow(nz, 24.0) * 0.18);
      gl_FragColor = vec4(mix(${BG}, col, vFog), 1.0);
      ${fd('gl_FragCoord.z - vHalf * nz / 8.0')}
    }`;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  function program(vs, fs) {
    const p = gl.createProgram();
    gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {};
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const name = gl.getActiveUniform(p, i).name; u[name] = gl.getUniformLocation(p, name); }
    return { p, u, a: name => gl.getAttribLocation(p, name) };
  }
  let atomProg, bondProg;
  try {
    atomProg = program(atomVS, atomFS);
    bondProg = program(bondVS, bondFS);
  } catch (err) {
    console.warn('Film disabled:', err);
    film.classList.add('no-webgl');
    stats.webgl = false;
    return;
  }

  /* ---------- buffers ---------- */
  const positions = new Float32Array(N * 3);
  const sizes = new Float32Array(N);
  const colors = new Float32Array(N * 3);
  const metal = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const c = COLOR[kind(i)];
    colors[i * 3] = c[0]; colors[i * 3 + 1] = c[1]; colors[i * 3 + 2] = c[2];
    metal[i] = kind(i) === NI ? 1 : 0;
  }
  const carbonColors = colors.subarray(0, M * 3);
  const lockM = new Float32Array(N), lockG = new Float32Array(N), lockH = new Float32Array(N);

  const allBonds = [];   // [a, b, type] 0 C–H, 1 H–H, 2 graphene, 3 seam
  for (let m = 0; m < M; m++) {
    for (let h = 0; h < 4; h++) allBonds.push(m, H0 + m * 4 + h, 0);
    allBonds.push(H0 + m * 4, H0 + m * 4 + 1, 1, H0 + m * 4 + 2, H0 + m * 4 + 3, 1);
  }
  for (let b = 0; b < sheetBonds.length; b += 2) allBonds.push(sheetBonds[b], sheetBonds[b + 1], 2);
  for (let b = 0; b < seamBonds.length; b += 2) allBonds.push(seamBonds[b], seamBonds[b + 1], 3);
  const nBonds = allBonds.length / 3;

  // static per-vertex data: corner (t, side), half-width, colour at each end
  const CORNERS = [[0, -1], [0, 1], [1, -1], [1, 1]];
  const bondStatic = new Float32Array(nBonds * 4 * 9);
  const bondDyn = new Float32Array(nBonds * 4 * 7);    // A, B, visibility
  const bondIdx = new Uint16Array(nBonds * 6);
  const shade = 0.82;
  for (let b = 0; b < nBonds; b++) {
    const ca = COLOR[kind(allBonds[b * 3])], cb = COLOR[kind(allBonds[b * 3 + 1])];
    const wid = BOND_W[allBonds[b * 3 + 2]] * atomScale;
    for (let v = 0; v < 4; v++) {
      const o = (b * 4 + v) * 9;
      bondStatic.set([CORNERS[v][0], CORNERS[v][1], wid, ca[0] * shade, ca[1] * shade, ca[2] * shade, cb[0] * shade, cb[1] * shade, cb[2] * shade], o);
    }
    bondIdx.set([b * 4, b * 4 + 1, b * 4 + 2, b * 4 + 1, b * 4 + 3, b * 4 + 2], b * 6);
  }

  const posBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, posBuf); gl.bufferData(gl.ARRAY_BUFFER, positions, gl.DYNAMIC_DRAW);
  const sizeBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, sizeBuf); gl.bufferData(gl.ARRAY_BUFFER, sizes, gl.DYNAMIC_DRAW);
  const colBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, colBuf); gl.bufferData(gl.ARRAY_BUFFER, colors, gl.DYNAMIC_DRAW);
  const metalBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, metalBuf); gl.bufferData(gl.ARRAY_BUFFER, metal, gl.STATIC_DRAW);
  const bondStaticBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, bondStaticBuf); gl.bufferData(gl.ARRAY_BUFFER, bondStatic, gl.STATIC_DRAW);
  const bondDynBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, bondDynBuf); gl.bufferData(gl.ARRAY_BUFFER, bondDyn, gl.DYNAMIC_DRAW);
  const bondIdxBuf = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bondIdxBuf); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, bondIdx, gl.STATIC_DRAW);

  function attrib(prog, name, buf, n, stride, offset) {
    const loc = prog.a(name);
    if (loc < 0) return -1;
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, n, gl.FLOAT, false, stride * 4, offset * 4);
    return loc;
  }
  const disable = locs => locs.forEach(l => { if (l >= 0) gl.disableVertexAttribArray(l); });

  /* ---------- view ---------- */
  const FOCAL = 1 / Math.tan((38 * Math.PI) / 180 / 2);
  let width = 0, height = 0, dpr = 1, shiftX = 0, shiftY = 0, zoom = 1;
  const mouse = { x: 0.35, y: 0.45, tx: 0.35, ty: 0.45 };
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth; height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const wide = width > 900;
    shiftX = wide ? 0.42 : 0;
    shiftY = wide ? 0 : 0.4;
    zoom = Math.min(1, Math.max(0.45, ((width / height) * 8) / (3.9 * FOCAL)));
  }
  window.addEventListener('resize', resize);
  resize();
  window.addEventListener('pointermove', e => {
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1);
  }, { passive: true });
  function rotation(yaw, pitch) {
    const c1 = Math.cos(yaw), s1 = Math.sin(yaw), c2 = Math.cos(pitch), s2 = Math.sin(pitch);
    return new Float32Array([c1, s2 * s1, -c2 * s1, 0, c2, s2, s1, -s2 * c1, c2 * c1]);
  }
  function setCommon(prog, rot) {
    gl.uniform2f(prog.u.uView, width / height, FOCAL * zoom);
    gl.uniformMatrix3fv(prog.u.uRot, false, rot);
    gl.uniform2f(prog.u.uShift, shiftX, shiftY);
  }

  const A = new Float32Array(N * 3), B = new Float32Array(N * 3);
  let visible = true, running = false;
  let last = performance.now(), clock = 0, frames = 0, fpsTime = last;
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
  }).observe(film);
  gl.clearColor(0.027, 0.075, 0.122, 1);

  function frame(now) {
    if (!visible) { running = false; return; }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    clock += dt * (reduceMotion ? 0.25 : 1);
    frames++;
    if (now - fpsTime > 500) { stats.fps = Math.round((frames * 1000) / (now - fpsTime)); frames = 0; fpsTime = now; }
    mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 3);
    mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 3);

    const s = sceneState;
    const i0 = Math.min(NS - 1, Math.floor(s));
    const i1 = Math.min(NS - 1, i0 + 1);
    const f = s - i0;

    const yaw = 0.3 * Math.sin(clock * 0.13);
    yawC = Math.cos(yaw); yawS = Math.sin(yaw);
    if (s > 2.97) spin += dt * 0.45 * (reduceMotion ? 0.25 : 1);
    else spin *= 0.9;
    if (Math.abs(spin) < 1e-4) spin = 0;
    const roll = i0 === 2 ? smooth(clamp01(f * 1.25)) : i0 === 3 ? 1 : 0;

    for (let i = 0; i < N; i++) {
      const o = i * 3, k = kind(i);
      let g = 0;
      if (i0 === 2 && k !== H_) {
        scenePos(2, i, clock, positions, o, roll);           // roll the sheet as one piece
        g = roll;
      } else {
        scenePos(i0, i, clock, A, o, 0);
        if (f > 0 && i1 !== i0) {
          scenePos(i1, i, clock, B, o, i1 === 3 ? 1 : 0);
          g = smooth(clamp01(f * 1.6 - delayFor(i, i0)));
          const lift = Math.sin(g * Math.PI) * 0.25 * (delay[molOf(i)] - 0.5);
          positions[o] = A[o] + (B[o] - A[o]) * g;
          positions[o + 1] = A[o + 1] + (B[o + 1] - A[o + 1]) * g + lift;
          positions[o + 2] = A[o + 2] + (B[o + 2] - A[o + 2]) * g;
        } else {
          positions[o] = A[o]; positions[o + 1] = A[o + 1]; positions[o + 2] = A[o + 2];
        }
      }
      const s0 = sceneScale(i0, i, clock), s1 = sceneScale(i1, i, clock);
      sizes[i] = RADIUS[k] * atomScale * (s0 + (s1 - s0) * g);
      lockM[i] = intact(i0, i) + (intact(i1, i) - intact(i0, i)) * g;
      lockG[i] = isGraphene(i0, i) + (isGraphene(i1, i) - isGraphene(i0, i)) * g;
      lockH[i] = isH2(i0, i) + (isH2(i1, i) - isH2(i0, i)) * g;
    }

    // energy pulse along the nanotube
    const live = clamp01(s - 2);
    if (s > 1.9) {
      const pY = -H / 2 - 0.5 + ((clock * 0.28) % 1) * (H + 1.0);
      const c = COLOR[C_];
      for (let m = 0; m < M; m++) {
        const d = (slots[m][1] - pY) / 0.32;
        const e = Math.exp(-d * d) * live;
        carbonColors[m * 3] = c[0] + (GLOW[0] - c[0]) * e;
        carbonColors[m * 3 + 1] = c[1] + (GLOW[1] - c[1]) * e;
        carbonColors[m * 3 + 2] = c[2] + (GLOW[2] - c[2]) * e;
      }
    }

    // bonds: each fades in or out with the state of its two atoms
    const hR = RADIUS[H_] * atomScale;
    let nb = 0;
    for (let b = 0; b < nBonds; b++) {
      const a = allBonds[b * 3], c = allBonds[b * 3 + 1], ty = allBonds[b * 3 + 2];
      let v;
      if (ty === 0) v = clamp01((Math.min(lockM[a], lockM[c]) - 0.85) / 0.15) * clamp01(sizes[c] / hR);
      else if (ty === 1) v = clamp01((Math.min(lockH[a], lockH[c]) - 0.85) / 0.15) * clamp01(sizes[a] / hR);
      else if (ty === 2) v = clamp01((Math.min(lockG[a], lockG[c]) - 0.9) / 0.1);
      else v = clamp01((s - 2.88) / 0.1);
      if (v > 0.02) nb++;
      const ax = positions[a * 3], ay = positions[a * 3 + 1], az = positions[a * 3 + 2];
      const cx = positions[c * 3], cy = positions[c * 3 + 1], cz = positions[c * 3 + 2];
      for (let q = 0; q < 4; q++) {
        const o = (b * 4 + q) * 7;
        bondDyn[o] = ax; bondDyn[o + 1] = ay; bondDyn[o + 2] = az;
        bondDyn[o + 3] = cx; bondDyn[o + 4] = cy; bondDyn[o + 5] = cz;
        bondDyn[o + 6] = v;
      }
    }
    stats.bonds = nb;

    const rot = rotation(mouse.x * 0.22 + 0.06 * Math.sin(clock * 0.07), -mouse.y * 0.12 + 0.05);

    gl.depthMask(true);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);

    // atoms
    gl.useProgram(atomProg.p);
    setCommon(atomProg, rot);
    gl.uniform1f(atomProg.u.uPx, height * dpr * 0.5);
    gl.uniform3f(atomProg.u.uLight, mouse.x * 1.3 - 0.35, mouse.y * 1.3 + 0.55, 1.0);
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, positions);
    gl.bindBuffer(gl.ARRAY_BUFFER, sizeBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, sizes);
    if (s > 1.9) { gl.bindBuffer(gl.ARRAY_BUFFER, colBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, carbonColors); }
    const atomLocs = [
      attrib(atomProg, 'aPos', posBuf, 3, 3, 0),
      attrib(atomProg, 'aSize', sizeBuf, 1, 1, 0),
      attrib(atomProg, 'aColor', colBuf, 3, 3, 0),
      attrib(atomProg, 'aMetal', metalBuf, 1, 1, 0)
    ];
    gl.drawArrays(gl.POINTS, 0, N);
    disable(atomLocs);

    // bonds
    if (nb > 0) {
      gl.useProgram(bondProg.p);
      setCommon(bondProg, rot);
      gl.uniform1f(bondProg.u.uPx, height * dpr * 0.5);
      gl.uniform2f(bondProg.u.uRes, canvas.width, canvas.height);
      gl.bindBuffer(gl.ARRAY_BUFFER, bondDynBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, bondDyn);
      const bondLocs = [
        attrib(bondProg, 'aA', bondDynBuf, 3, 7, 0),
        attrib(bondProg, 'aB', bondDynBuf, 3, 7, 3),
        attrib(bondProg, 'aVis', bondDynBuf, 1, 7, 6),
        attrib(bondProg, 'aCorner', bondStaticBuf, 2, 9, 0),
        attrib(bondProg, 'aWid', bondStaticBuf, 1, 9, 2),
        attrib(bondProg, 'aColA', bondStaticBuf, 3, 9, 3),
        attrib(bondProg, 'aColB', bondStaticBuf, 3, 9, 6)
      ];
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bondIdxBuf);
      gl.drawElements(gl.TRIANGLES, nBonds * 6, gl.UNSIGNED_SHORT, 0);
      disable(bondLocs);
    }
    requestAnimationFrame(frame);
  }
})();
