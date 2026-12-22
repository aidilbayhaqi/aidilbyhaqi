import * as THREE from 'three';

const NOISE = /* glsl */ `
vec3 hash3(vec3 p){ p = vec3(dot(p,vec3(127.1,311.7,74.7)), dot(p,vec3(269.5,183.3,246.1)), dot(p,vec3(113.5,271.9,124.6))); return fract(sin(p)*43758.5453123); }
float noise(vec3 p){
  vec3 i = floor(p); vec3 f = fract(p); f = f*f*(3.0-2.0*f);
  float n = mix(mix(mix(dot(hash3(i+vec3(0,0,0)),vec3(1.0)), dot(hash3(i+vec3(1,0,0)),vec3(1.0)), f.x),
                    mix(dot(hash3(i+vec3(0,1,0)),vec3(1.0)), dot(hash3(i+vec3(1,1,0)),vec3(1.0)), f.x), f.y),
                mix(mix(dot(hash3(i+vec3(0,0,1)),vec3(1.0)), dot(hash3(i+vec3(1,0,1)),vec3(1.0)), f.x),
                    mix(dot(hash3(i+vec3(0,1,1)),vec3(1.0)), dot(hash3(i+vec3(1,1,1)),vec3(1.0)), f.x), f.y), f.z);
  return n / 3.0;
}
float fbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++){ s += a * noise(p); p *= 2.03; a *= 0.5; } return s; }
`;

function makePlanet(radius) {
  const geo = new THREE.SphereGeometry(radius, 128, 96);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uSun: { value: new THREE.Vector3(1, 0.35, 0.6).normalize() },
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vN; varying vec3 vP; varying vec3 vView;
      void main(){
        vN = normalize(mat3(modelMatrix) * normal);
        vP = position;
        vec4 wp = modelMatrix * vec4(position,1.0);
        vView = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uSun; uniform float uTime;
      varying vec3 vN; varying vec3 vP; varying vec3 vView;
      ${NOISE}
      void main(){
        vec3 p = normalize(vP);
        float lat = p.y;
        float warp = fbm(p * 3.0 + vec3(0.0, 0.0, uTime * 0.01));
        float bands = sin((lat + warp * 0.35) * 18.0) * 0.5 + 0.5;
        float detail = fbm(p * 9.0 + warp);
        vec3 deep = vec3(0.06, 0.08, 0.17);
        vec3 mid  = vec3(0.17, 0.21, 0.36);
        vec3 pale = vec3(0.55, 0.58, 0.68);
        vec3 col = mix(deep, mid, bands);
        col = mix(col, pale, smoothstep(0.55, 0.85, detail) * 0.35);
        float diff = max(dot(vN, uSun), 0.0);
        float term = smoothstep(-0.05, 0.35, dot(vN, uSun));
        vec3 lit = col * (0.08 + 1.05 * diff);
        lit += vec3(0.95, 0.72, 0.42) * pow(1.0 - abs(dot(vN, uSun) - 0.05), 18.0) * 0.18 * term;
        float rim = pow(1.0 - max(dot(vN, vView), 0.0), 3.0);
        lit += vec3(0.48, 0.62, 1.0) * rim * (0.25 + 0.75 * term);
        gl_FragColor = vec4(lit, 1.0);
      }`,
  });
  return new THREE.Mesh(geo, mat);
}

function makeAtmosphere(radius) {
  const geo = new THREE.SphereGeometry(radius * 1.06, 96, 64);
  const mat = new THREE.ShaderMaterial({
    uniforms: { uSun: { value: new THREE.Vector3(1, 0.35, 0.6).normalize() } },
    vertexShader: /* glsl */ `
      varying vec3 vN; varying vec3 vView;
      void main(){ vN = normalize(mat3(modelMatrix)*normal); vec4 wp = modelMatrix*vec4(position,1.0); vView = normalize(cameraPosition - wp.xyz); gl_Position = projectionMatrix*viewMatrix*wp; }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uSun; varying vec3 vN; varying vec3 vView;
      void main(){
        float rim = pow(1.0 - abs(dot(vN, vView)), 4.0);
        float side = smoothstep(-0.4, 0.6, dot(vN, uSun));
        vec3 c = mix(vec3(0.35,0.48,0.95), vec3(0.98,0.82,0.58), side * 0.35);
        gl_FragColor = vec4(c, rim * (0.25 + 0.75 * side));
      }`,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide,
  });
  return new THREE.Mesh(geo, mat);
}

function makeRing(inner, outer) {
  const geo = new THREE.RingGeometry(inner, outer, 256, 1);
  const mat = new THREE.ShaderMaterial({
    uniforms: { uInner: { value: inner }, uOuter: { value: outer } },
    vertexShader: /* glsl */ `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);} `,
    fragmentShader: /* glsl */ `
      uniform float uInner; uniform float uOuter; varying vec3 vP;
      float h(float x){ return fract(sin(x*91.3458)*47453.5453); }
      void main(){
        float r = (length(vP.xy) - uInner) / (uOuter - uInner);
        float band = 0.55 + 0.45 * sin(r * 90.0 + h(floor(r*40.0)) * 6.0);
        float gap = smoothstep(0.58, 0.6, r) * (1.0 - smoothstep(0.63, 0.65, r));
        float edge = smoothstep(0.0, 0.06, r) * (1.0 - smoothstep(0.9, 1.0, r));
        float a = edge * band * (1.0 - gap * 0.9) * 0.42;
        vec3 c = mix(vec3(0.86,0.76,0.58), vec3(0.62,0.66,0.8), r);
        gl_FragColor = vec4(c, a);
      }`,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  return new THREE.Mesh(geo, mat);
}

function makeStars(count, spread, size, color) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const r = spread * (0.35 + Math.random() * 0.65);
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.6;
    pos[i * 3 + 2] = r * Math.cos(ph);
    seed[i] = Math.random();
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uSize: { value: size }, uColor: { value: new THREE.Color(color) }, uPR: { value: 1 } },
    vertexShader: /* glsl */ `
      attribute float aSeed; uniform float uTime; uniform float uSize; uniform float uPR; varying float vTw;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position,1.0);
        vTw = 0.55 + 0.45 * sin(uTime * (0.6 + aSeed) + aSeed * 40.0);
        gl_PointSize = uSize * uPR * (0.5 + aSeed) * (60.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; varying float vTw;
      void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(uColor, a * vTw); }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  return new THREE.Points(geo, mat);
}

// Satelit kecil: badan, dua panel surya, dan antena parabola.
function makeSatellite(scale = 1) {
  const g = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0xd9dbe3, metalness: 0.85, roughness: 0.35 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xc9a46a, metalness: 1, roughness: 0.3 });
  const panel = new THREE.MeshStandardMaterial({ color: 0x23325c, metalness: 0.4, roughness: 0.25, emissive: 0x0b1430 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.32), gold);
  g.add(body);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.1, 8), metal);
  arm.rotation.z = Math.PI / 2;
  g.add(arm);
  for (const s of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.01, 0.2), panel);
    p.position.x = s * 0.4;
    g.add(p);
    const frame = new THREE.LineSegments(new THREE.EdgesGeometry(p.geometry), new THREE.LineBasicMaterial({ color: 0x8796c4, transparent: true, opacity: 0.6 }));
    frame.position.copy(p.position);
    g.add(frame);
  }
  const dish = new THREE.Mesh(new THREE.SphereGeometry(0.1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2.6), metal);
  dish.position.z = 0.22;
  dish.rotation.x = -Math.PI / 2;
  g.add(dish);
  g.scale.setScalar(scale);
  return g;
}

function makeOrbit(radius, tilt, color = 0xa8b4d8, opacity = 0.22) {
  const pts = [];
  for (let i = 0; i <= 256; i++) {
    const a = (i / 256) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
  }
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
  const holder = new THREE.Group();
  holder.rotation.set(tilt[0], tilt[1], tilt[2]);
  holder.add(line);
  return holder;
}

const PRESETS = {
  home: {
    planet: { r: 2.2, pos: [0, 0, 0] },
    ring: [2.9, 4.6],
    satellites: 4,
    path: [
      { p: 0, cam: [0.6, 0.5, 10.5], look: [-3.1, 0.15, 0] },
      { p: 0.3, cam: [5.2, 2.4, 6.4], look: [-0.6, 0, 0] },
      { p: 0.62, cam: [-6.2, -1.2, 5.6], look: [0.8, 0, 0] },
      { p: 1, cam: [0.8, 7.5, 11], look: [0, 0, 0] },
    ],
  },
  header: {
    planet: { r: 1.6, pos: [0, 0, 0] },
    ring: [2.1, 3.4],
    satellites: 2,
    path: [
      { p: 0, cam: [-0.4, 1.4, 8.5], look: [-2.4, 0, 0] },
      { p: 1, cam: [2.6, 3.2, 7.2], look: [-1.2, 0, 0] },
    ],
  },
  about: {
    planet: { r: 1.25, pos: [0, 0, 0] },
    ring: null,
    satellites: 3,
    orbitBase: 1.9,
    path: [
      { p: 0, cam: [1.2, -0.6, 8.2], look: [-0.9, -1.9, 0] },
      { p: 1, cam: [-1.6, 1.8, 7.4], look: [-0.4, -1.2, 0] },
    ],
  },
  horizon: {
    planet: { r: 9, pos: [0, -10.6, 0] },
    ring: null,
    satellites: 1,
    path: [
      { p: 0, cam: [0, 0.4, 9], look: [0, 0.2, 0] },
      { p: 1, cam: [1.2, 1.1, 8.4], look: [0, -0.2, 0] },
    ],
  },
};

const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);

function samplePath(path, p) {
  let i = 0;
  while (i < path.length - 2 && p > path[i + 1].p) i++;
  const a = path[i], b = path[i + 1];
  const t = ease(Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p))));
  return {
    cam: a.cam.map((v, k) => lerp(v, b.cam[k], t)),
    look: a.look.map((v, k) => lerp(v, b.look[k], t)),
  };
}

/**
 * createSpace(canvas, { preset, getProgress, reducedMotion })
 * getProgress: function returning 0..1 (scroll progress for this scene)
 */
export function createSpace(canvas, { preset = 'home', getProgress = () => 0, reducedMotion = false } = {}) {
  const cfg = PRESETS[preset];
  const small = window.innerWidth < 760;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  const pr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);
  renderer.setPixelRatio(pr);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(small ? 52 : 40, 1, 0.1, 400);

  const sunDir = new THREE.Vector3(1, 0.35, 0.6).normalize();
  scene.add(new THREE.AmbientLight(0x6070a0, 0.5));
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.4);
  sun.position.copy(sunDir).multiplyScalar(20);
  scene.add(sun);

  const world = new THREE.Group();
  scene.add(world);

  const planet = makePlanet(cfg.planet.r);
  planet.position.set(...cfg.planet.pos);
  world.add(planet);
  const atmo = makeAtmosphere(cfg.planet.r);
  atmo.position.copy(planet.position);
  world.add(atmo);

  let ring = null;
  if (cfg.ring) {
    ring = makeRing(cfg.ring[0], cfg.ring[1]);
    ring.rotation.set(-Math.PI / 2 + 0.38, 0.18, 0);
    ring.position.copy(planet.position);
    world.add(ring);
  }

  const sats = [];
  const tilts = [[0.42, 0, 0.2], [-0.3, 0.4, -0.5], [0.9, -0.2, 0.3], [0.15, 0.9, -0.8]];
  for (let i = 0; i < cfg.satellites; i++) {
    const radius = preset === 'horizon' ? 11.5 : cfg.planet.r * (cfg.orbitBase ?? 1.75) + i * cfg.planet.r * 0.3;
    const orbit = makeOrbit(radius, tilts[i % tilts.length], 0xa8b4d8, preset === 'horizon' ? 0.12 : 0.16);
    orbit.position.copy(planet.position);
    world.add(orbit);
    const sat = makeSatellite(preset === 'home' ? 0.28 : 0.36);
    orbit.add(sat);
    sats.push({ sat, radius, speed: 0.06 + i * 0.025, phase: i * 1.7 });
  }

  const starCount = small ? 0.5 : 1;
  const starsFar = makeStars(Math.round(2600 * starCount), 160, 1.1, 0xc9d3ff);
  const starsNear = makeStars(Math.round(700 * starCount), 70, 1.9, 0xfff2dc);
  scene.add(starsFar, starsNear);
  [starsFar, starsNear].forEach((s) => { s.material.uniforms.uPR.value = pr; });

  // Sedikit debu nebula di belakang planet
  const dust = makeStars(Math.round(500 * starCount), 26, 5.5, 0x4d5ea8);
  dust.material.uniforms.uSize.value = 6;
  dust.position.set(-6, 1, -14);
  scene.add(dust);

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e) => {
    mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
    mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  if (!reducedMotion) window.addEventListener('pointermove', onMove, { passive: true });

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Di layar sempit, geser planet ke tengah supaya tidak terpotong
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  let progress = getProgress();
  const camPos = new THREE.Vector3();
  const lookAt = new THREE.Vector3();
  const initial = samplePath(cfg.path, progress);
  camPos.set(...initial.cam);
  lookAt.set(...initial.look);

  const clock = new THREE.Clock();
  let raf = 0;
  let visible = true;
  let running = false;

  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    progress = getProgress();
    const target = samplePath(cfg.path, progress);
    if (small) target.look[0] *= 0.3;
    const k = reducedMotion ? 1 : 1 - Math.pow(0.0025, dt);
    camPos.x = lerp(camPos.x, target.cam[0], k);
    camPos.y = lerp(camPos.y, target.cam[1], k);
    camPos.z = lerp(camPos.z, target.cam[2], k);
    lookAt.x = lerp(lookAt.x, target.look[0], k);
    lookAt.y = lerp(lookAt.y, target.look[1], k);
    lookAt.z = lerp(lookAt.z, target.look[2], k);

    mouse.x = lerp(mouse.x, mouse.tx, 0.04);
    mouse.y = lerp(mouse.y, mouse.ty, 0.04);
    camera.position.set(camPos.x + mouse.x * 0.35, camPos.y - mouse.y * 0.2, camPos.z);
    camera.lookAt(lookAt);

    const spin = reducedMotion ? 0 : t;
    planet.rotation.y = spin * 0.03 + progress * 1.6;
    planet.material.uniforms.uTime.value = spin;
    if (ring) ring.rotation.z = spin * 0.01;
    sats.forEach((s) => {
      const a = s.phase + spin * s.speed + progress * 2.2;
      s.sat.position.set(Math.cos(a) * s.radius, 0, Math.sin(a) * s.radius);
      s.sat.rotation.y = -a + Math.PI / 2;
      s.sat.rotation.x = spin * 0.2;
    });
    starsFar.rotation.y = spin * 0.002 + progress * 0.25;
    starsNear.rotation.y = spin * 0.004 + progress * 0.5;
    starsFar.material.uniforms.uTime.value = spin;
    starsNear.material.uniforms.uTime.value = spin;
    dust.material.uniforms.uTime.value = spin * 0.3;

    renderer.render(scene, camera);
    if (running) raf = requestAnimationFrame(frame);
  }

  function start() {
    if (running || reducedMotion) return;
    running = true;
    clock.getDelta();
    raf = requestAnimationFrame(frame);
  }
  function stop() { running = false; cancelAnimationFrame(raf); }

  // Reduced motion: gambar ulang hanya saat scroll/resize, tanpa loop
  const onScrollStatic = () => requestAnimationFrame(frame);
  if (reducedMotion) {
    frame();
    window.addEventListener('scroll', onScrollStatic, { passive: true });
    window.addEventListener('resize', onScrollStatic);
  }

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !document.hidden) start(); else stop();
  }, { threshold: 0 });
  io.observe(canvas);
  const onVis = () => { if (document.hidden) stop(); else if (visible) start(); };
  document.addEventListener('visibilitychange', onVis);
  start();

  return {
    dispose() {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScrollStatic);
      window.removeEventListener('resize', onScrollStatic);
      document.removeEventListener('visibilitychange', onVis);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
      });
      renderer.dispose();
    },
  };
}
