import * as THREE from 'three';

/**
 * createConstellation(container, groups, { reducedMotion, onReady })
 * groups: [{ name, items: [string] }]
 * Label HTML dibuat di dalam container dan diposisikan setiap frame.
 */
export function createConstellation(container, groups, { reducedMotion = false } = {}) {
  const canvas = document.createElement('canvas');
  canvas.className = 'const-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  container.appendChild(canvas);
  const labelLayer = document.createElement('div');
  labelLayer.className = 'const-labels';
  labelLayer.setAttribute('aria-hidden', 'true');
  container.appendChild(labelLayer);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  const root = new THREE.Group();
  scene.add(root);

  const hubColor = new THREE.Color(0xe9c98f);
  const itemColor = new THREE.Color(0xc9d3ff);
  const nodes = [];
  const lineMats = [];

  // Pusat tiap kelompok tersebar rata di permukaan bola (fibonacci sphere)
  const n = groups.length;
    // Pusat kelompok di cincin miring, naik-turun bergantian supaya label tidak bertumpuk
  const hubs = groups.map((g, i) => {
    const a = (i / n) * Math.PI * 2;
    return new THREE.Vector3(Math.cos(a) * 3.6, (i % 2 ? 1 : -1) * 0.5, Math.sin(a) * 3.6);
  });

  const hubGeo = new THREE.SphereGeometry(0.11, 20, 14);
  const itemGeo = new THREE.SphereGeometry(0.055, 14, 10);

  groups.forEach((g, gi) => {
    const hubPos = hubs[gi];
    const hubMat = new THREE.MeshBasicMaterial({ color: hubColor, transparent: true });
    const hub = new THREE.Mesh(hubGeo, hubMat);
    hub.position.copy(hubPos);
    root.add(hub);
    nodes.push({ mesh: hub, group: gi, label: g.name, hub: true });

    const pts = [];
    g.items.forEach((item, ii) => {
      const a = (ii / g.items.length) * Math.PI * 2 + gi;
      const off = new THREE.Vector3(Math.cos(a), Math.sin(a * 1.3) * 0.7, Math.sin(a)).multiplyScalar(1.15 + (ii % 2) * 0.45);
      const p = hubPos.clone().add(off);
      const m = new THREE.Mesh(itemGeo, new THREE.MeshBasicMaterial({ color: itemColor, transparent: true }));
      m.position.copy(p);
      root.add(m);
      nodes.push({ mesh: m, group: gi, label: item, hub: false });
      pts.push(hubPos, p);
    });
    const lm = new THREE.LineBasicMaterial({ color: 0x9fb0e6, transparent: true, opacity: 0.35 });
    lineMats.push({ mat: lm, group: gi });
    root.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), lm));
  });

  // Garis tipis antar pusat kelompok
  const hubPts = [];
  hubs.forEach((h, i) => { hubPts.push(h, hubs[(i + 1) % hubs.length]); });
  const hubLine = new THREE.LineBasicMaterial({ color: 0xe9c98f, transparent: true, opacity: 0.18 });
  root.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(hubPts), hubLine));

  // Bintang latar
  const sg = new THREE.BufferGeometry();
  const sp = new Float32Array(600 * 3);
  for (let i = 0; i < sp.length; i++) sp[i] = (Math.random() - 0.5) * 40;
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0x8090c0, size: 0.04, transparent: true, opacity: 0.6 })));

  const labels = nodes.map((nd) => {
    const el = document.createElement('span');
    el.className = nd.hub ? 'const-label const-hub' : 'const-label';
    el.textContent = nd.label;
    labelLayer.appendChild(el);
    return el;
  });

  let active = -1;
  const setActive = (gi) => {
    active = gi;
    nodes.forEach((nd, i) => {
      const on = active < 0 || nd.group === active;
      nd.mesh.material.opacity = on ? 1 : 0.15;
      labels[i].style.opacity = on ? '' : '0.12';
    });
    lineMats.forEach((l) => { l.mat.opacity = active < 0 || l.group === active ? 0.35 : 0.05; });
  };

  // Drag untuk memutar
  let dragging = false, lx = 0, ly = 0, vx = 0, vy = 0;
  const rot = { x: 0.78, y: 0.3 };
  const down = (e) => { dragging = true; lx = e.clientX; ly = e.clientY; container.setPointerCapture?.(e.pointerId); };
  const move = (e) => {
    if (!dragging) return;
    vx = (e.clientX - lx) * 0.005; vy = (e.clientY - ly) * 0.005;
    rot.y += vx; rot.x = Math.max(-1, Math.min(1, rot.x + vy));
    lx = e.clientX; ly = e.clientY;
    if (reducedMotion) draw();
  };
  const up = () => { dragging = false; };
  container.addEventListener('pointerdown', down);
  container.addEventListener('pointermove', move);
  container.addEventListener('pointerup', up);
  container.addEventListener('pointerleave', up);

  const resize = () => {
    const w = container.clientWidth, h = container.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w < 600 ? 16 : 12.5;
    camera.updateProjectionMatrix();
    draw();
  };
  const ro = new ResizeObserver(resize);

  const v = new THREE.Vector3();
  function draw() {
    root.rotation.set(rot.x, rot.y, 0);
    renderer.render(scene, camera);
    const w = container.clientWidth, h = container.clientHeight;
    nodes.forEach((nd, i) => {
      nd.mesh.getWorldPosition(v);
      const depth = v.z;
      v.project(camera);
      const el = labels[i];
      el.style.transform = `translate(${(v.x * 0.5 + 0.5) * w}px, ${(-v.y * 0.5 + 0.5) * h}px) translate(-50%, ${nd.hub ? '-170%' : '-150%'})`;
      const fade = Math.max(0.25, Math.min(1, (depth + 4) / 6));
      el.style.setProperty('--depth', fade.toFixed(2));
    });
  }

  let raf = 0, running = false;
  const clock = new THREE.Clock();
  function loop() {
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!dragging) {
      vx *= 0.95; vy *= 0.95;
      rot.y += vx + dt * 0.08;
    }
    draw();
    if (running) raf = requestAnimationFrame(loop);
  }
  const io = new IntersectionObserver(([e]) => {
    if (reducedMotion) return;
    if (e.isIntersecting && !running) { running = true; clock.getDelta(); raf = requestAnimationFrame(loop); }
    else if (!e.isIntersecting) { running = false; cancelAnimationFrame(raf); }
  });
  ro.observe(container);
  io.observe(container);
  resize();

  return {
    setActive,
    dispose() {
      running = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      container.removeEventListener('pointerdown', down);
      container.removeEventListener('pointermove', move);
      container.removeEventListener('pointerup', up);
      container.removeEventListener('pointerleave', up);
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); });
      renderer.dispose();
      canvas.remove(); labelLayer.remove();
    },
  };
}
