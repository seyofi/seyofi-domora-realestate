/* Domora: a real Three.js scene (not the hand-rolled SDF shader kit/scene.js
   uses elsewhere) for the build-CTA showcase. Same five-tower silhouette as
   the original, rebuilt as real geometry with PBR materials, drag-to-rotate
   (OrbitControls, rotate-only), idle auto-spin that yields to the user, and
   a scroll-tied nudge via the GSAP ScrollTrigger already loaded on this page.
   Visibility-gated and paused under prefers-reduced-motion / tab-hidden. */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

(function () {
  'use strict';
  var host = document.getElementById('three-skyline');
  if (!host) return;
  var box = host.closest('.scene') || host.parentElement;
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var cols = (host.dataset.colors || '#11161D,#F0E4CC,#B68D4C,#171D26').split(',');
  var NIGHT = cols[0], SKY = cols[1], ACCENT = cols[2], GROUND = cols[3];

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  } catch (e) { renderer = null; }
  if (!renderer || !renderer.getContext()) { box.classList.add('no-gl'); return; }

  renderer.setClearColor(NIGHT, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  host.appendChild(renderer.domElement);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 20);
  camera.position.set(1.15, 0.78, 1.75);
  camera.lookAt(0, 0.35, 0);

  scene.add(new THREE.HemisphereLight(SKY, GROUND, 1.1));
  var key = new THREE.DirectionalLight(0xfff2de, 1.6);
  key.position.set(-1.4, 2.4, 2.2);
  scene.add(key);
  var rim = new THREE.DirectionalLight(ACCENT, 0.5);
  rim.position.set(2, 1, -1.5);
  scene.add(rim);

  var ground = new THREE.Mesh(
    new THREE.CircleGeometry(2.6, 48),
    new THREE.MeshStandardMaterial({ color: GROUND, roughness: 0.95, metalness: 0 })
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  var towers = new THREE.Group();
  var layout = [
    { x: -0.38, w: 0.13, h: 0.40, accent: false },
    { x: -0.19, w: 0.15, h: 0.66, accent: false },
    { x: 0.00, w: 0.14, h: 0.94, accent: true },
    { x: 0.19, w: 0.15, h: 0.56, accent: false },
    { x: 0.38, w: 0.13, h: 0.34, accent: false }
  ];
  var bodyMat = new THREE.MeshStandardMaterial({ color: NIGHT, roughness: 0.55, metalness: 0.25 });
  var accentMat = new THREE.MeshStandardMaterial({ color: ACCENT, roughness: 0.32, metalness: 0.65 });
  layout.forEach(function (t) {
    var mesh = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.w), t.accent ? accentMat : bodyMat);
    mesh.position.set(t.x, t.h / 2, 0);
    towers.add(mesh);
  });
  scene.add(towers);

  function size() {
    var w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  var controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 0.35, 0);
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minPolarAngle = Math.PI * 0.28;
  controls.maxPolarAngle = Math.PI * 0.52;
  controls.autoRotate = !reduced;
  controls.autoRotateSpeed = 1.1;
  var idleTimer;
  controls.addEventListener('start', function () {
    controls.autoRotate = false;
    clearTimeout(idleTimer);
  });
  controls.addEventListener('end', function () {
    if (reduced) return;
    idleTimer = setTimeout(function () { controls.autoRotate = true; }, 2200);
  });

  var visible = false, raf = 0;
  function frame() {
    raf = 0;
    if (!visible || document.hidden) return;
    controls.update();
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  function wake() { if (!raf && visible) raf = requestAnimationFrame(frame); }

  size();
  controls.update();
  renderer.render(scene, camera);
  box.classList.add('has-gl');

  new ResizeObserver(function () { size(); if (!visible) renderer.render(scene, camera); }).observe(host);
  new IntersectionObserver(function (es) {
    visible = es[0].isIntersecting;
    if (visible) wake();
  }, { rootMargin: '100px' }).observe(box);
  document.addEventListener('visibilitychange', wake);
  renderer.domElement.addEventListener('webglcontextlost', function (e) {
    e.preventDefault();
    cancelAnimationFrame(raf);
    box.classList.remove('has-gl');
    box.classList.add('no-gl');
  });

  /* a small scroll-tied nudge, matching kit/motion.js's GSAP ScrollTrigger setup */
  if (!reduced && window.gsap && window.ScrollTrigger) {
    gsap.to(towers.rotation, {
      y: 0.5,
      ease: 'none',
      scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true }
    });
  }
})();
