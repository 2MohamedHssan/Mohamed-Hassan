'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface RippleTrigger {
  id: number;
  nx: number; // 0..1 screen normalized X within section
  ny: number; // 0..1 screen normalized Y within section
}

interface SkillsWebGLCoreProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  rippleTrigger: RippleTrigger | null;
  activeSkillKey: string;
}

// Custom GLSL Vertex Shader: Sculpted Liquid-Gold Wave Terrain with Mouse & Skill Shockwave Ripples
const WAVE_VERTEX_SHADER = `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec2 uRippleCenter;
  uniform float uRippleAge;
  varying float vElevation;
  varying float vCrest;
  varying float vRipple;
  varying vec2 vUv;

  // Lightweight 2D smooth value noise for organic obsidian silk waves
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Flowing architectural wave harmonics
    float w1 = sin(pos.x * 0.42 + uTime * 0.65) * cos(pos.y * 0.36 + uTime * 0.45) * 0.55;
    float w2 = noise(vec2(pos.x * 0.32 - uTime * 0.25, pos.y * 0.32 + uTime * 0.18)) * 0.72;

    // Interactive magnetic cursor depression / crest wave
    vec2 pointerWorld = vec2((uPointer.x - 0.5) * 20.0, (0.5 - uPointer.y) * 14.0);
    float dPtr = length(pos.xy - pointerWorld);
    float ptrWave = exp(-dPtr * 0.38) * 0.85 * sin(dPtr * 1.4 - uTime * 3.0);

    // Triggered skill shockwave expanding radially across the WebGL floor
    vec2 rippleWorld = vec2((uRippleCenter.x - 0.5) * 20.0, (0.5 - uRippleCenter.y) * 14.0);
    float dRip = length(pos.xy - rippleWorld);
    float ringRadius = uRippleAge * 9.5;
    float ringBand = exp(-pow((dRip - ringRadius) * 0.72, 2.0)) * exp(-uRippleAge * 0.85);
    float ripWave = ringBand * 1.15;

    float elevation = w1 + w2 + ptrWave + ripWave;
    pos.z += elevation;

    vElevation = elevation;
    vCrest = smoothstep(0.35, 1.45, elevation);
    vRipple = clamp(ringBand + exp(-dPtr * 0.45) * 0.55, 0.0, 1.0);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

// Custom GLSL Fragment Shader: Deep Obsidian Silk with Specular Gold Contour Lines & Edge Fade
const WAVE_FRAGMENT_SHADER = `
  varying float vElevation;
  varying float vCrest;
  varying float vRipple;
  varying vec2 vUv;

  void main() {
    // Crisp topographic gold contour lines along wave ridges
    float contour = abs(fract(vElevation * 3.2 - 0.5) - 0.5) / 0.09;
    float line = 1.0 - smoothstep(0.0, 1.0, contour);

    vec3 obsidian = vec3(0.015, 0.015, 0.02);
    vec3 deepGold = vec3(0.72, 0.42, 0.03);
    vec3 brightGold = vec3(0.98, 0.76, 0.24);
    vec3 whiteSpark = vec3(1.0, 0.96, 0.86);

    vec3 color = mix(obsidian, deepGold, vCrest * 0.35);
    color += brightGold * line * (0.14 + vCrest * 0.32 + vRipple * 0.65);
    color += whiteSpark * vRipple * 0.25;

    // Smooth radial & vertical edge vignette so WebGL blends seamlessly into #000000
    float edgeX = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);
    float edgeY = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.82, vUv.y);
    float alpha = (0.38 + line * 0.48 + vRipple * 0.35) * edgeX * edgeY;

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.92));
  }
`;

// Custom GLSL Shader for Sculpted Obsidian & Fresnel-Gold Centerpiece Knot
const KNOT_VERTEX_SHADER = `
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const KNOT_FRAGMENT_SHADER = `
  uniform float uPulse;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vec3 viewDir = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(normalize(vNormalView), viewDir), 0.0), 2.8);

    vec3 core = vec3(0.03, 0.03, 0.04);
    vec3 goldRim = vec3(0.96, 0.62, 0.04);
    vec3 highlight = vec3(1.0, 0.92, 0.68);

    vec3 col = mix(core, goldRim, fresnel * (0.85 + uPulse * 0.45));
    col += highlight * pow(fresnel, 4.5) * (0.55 + uPulse * 0.55);

    gl_FragColor = vec4(col, 0.42 + fresnel * 0.52);
  }
`;

export default function SkillsWebGLCore({
  sectionRef,
  rippleTrigger,
  activeSkillKey,
}: SkillsWebGLCoreProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  const rippleAgeRef = useRef(8.0);
  const rippleCenterRef = useRef(new THREE.Vector2(0.5, 0.5));
  const knotBoostRef = useRef(0);

  useEffect(() => {
    if (!rippleTrigger) return;
    rippleCenterRef.current.set(rippleTrigger.nx, rippleTrigger.ny);
    rippleAgeRef.current = 0.0;
    knotBoostRef.current = 1.0;
  }, [rippleTrigger]);

  useEffect(() => {
    knotBoostRef.current = 0.95;
  }, [activeSkillKey]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    // Create a fresh canvas per effect mount so React StrictMode double-mount never reuses a disposed WebGL context
    const canvas = document.createElement('canvas');
    canvas.className = 'w-full h-full block';
    host.appendChild(canvas);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      if (canvas.parentNode === host) host.removeChild(canvas);
      return;
    }

    const width = Math.max(host.clientWidth, 320);
    const height = Math.max(host.clientHeight, 320);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 80);
    camera.position.set(0, -1.5, 10.5);
    camera.lookAt(0, 0.4, 0);

    // 1. FULL-BLEED GLSL LIQUID-GOLD CONTOUR WAVE MESH
    const waveGeo = new THREE.PlaneGeometry(24, 16, 84, 56);
    const waveUniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uRippleCenter: { value: new THREE.Vector2(0.5, 0.5) },
      uRippleAge: { value: 8.0 },
    };

    const waveMat = new THREE.ShaderMaterial({
      uniforms: waveUniforms,
      vertexShader: WAVE_VERTEX_SHADER,
      fragmentShader: WAVE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const waveMesh = new THREE.Mesh(waveGeo, waveMat);
    waveMesh.rotation.x = -0.78;
    waveMesh.position.set(0, -1.8, -2.5);
    scene.add(waveMesh);

    // 2. SCULPTED FRESNEL-GOLD TORUS KNOT IN UPPER RIGHT ATMOSPHERIC DEPTH
    const knotGeo = new THREE.TorusKnotGeometry(1.75, 0.42, 160, 28, 2, 3);
    const knotUniforms = { uPulse: { value: 0 } };
    const knotMat = new THREE.ShaderMaterial({
      uniforms: knotUniforms,
      vertexShader: KNOT_VERTEX_SHADER,
      fragmentShader: KNOT_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    knotMesh.position.set(3.4, 1.85, -3.2);
    scene.add(knotMesh);

    // Subtle wire outline overlay on TorusKnot for crisp architectural precision
    const knotWireGeo = new THREE.WireframeGeometry(knotGeo);
    const knotWireMat = new THREE.LineBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.08,
    });
    const knotWire = new THREE.LineSegments(knotWireGeo, knotWireMat);
    knotMesh.add(knotWire);

    // 3. FLOATING AMBIENT GOLD EMBER DUST
    const dustCount = 140;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 20;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.5;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xfde68a,
      size: 0.055,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // Track pointer smoothly relative to section without triggering React re-renders
    const targetPointer = new THREE.Vector2(0.5, 0.5);
    const smoothPointer = new THREE.Vector2(0.5, 0.5);

    const handlePointerMove = (e: PointerEvent) => {
      const targetEl = sectionRef.current || host;
      const rect = targetEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetPointer.x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      targetPointer.y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let isVisible = false;
    let rafId: number | null = null;
    const startTimeMs = performance.now();
    let lastTimeMs = startTimeMs;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 300);
        const h = Math.max(entry.contentRect.height, 300);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      }
    });
    resizeObserver.observe(host);

    const animate = () => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      const nowMs = performance.now();
      const dt = Math.min((nowMs - lastTimeMs) / 1000, 0.05);
      lastTimeMs = nowMs;
      const elapsed = (nowMs - startTimeMs) / 1000;

      smoothPointer.lerp(targetPointer, 0.08);
      rippleAgeRef.current = Math.min(rippleAgeRef.current + dt * 1.4, 8.0);
      knotBoostRef.current = THREE.MathUtils.lerp(knotBoostRef.current, 0.0, 0.05);

      waveUniforms.uTime.value = elapsed;
      waveUniforms.uPointer.value.copy(smoothPointer);
      waveUniforms.uRippleCenter.value.copy(rippleCenterRef.current);
      waveUniforms.uRippleAge.value = rippleAgeRef.current;

      knotUniforms.uPulse.value = knotBoostRef.current;
      knotWireMat.opacity = 0.07 + knotBoostRef.current * 0.16;

      // Sculpted knot glides gently & responds to pointer parallax + skill pulses
      knotMesh.rotation.x = elapsed * 0.14 + (smoothPointer.y - 0.5) * 0.35;
      knotMesh.rotation.y = elapsed * 0.2 + (smoothPointer.x - 0.5) * 0.45 + knotBoostRef.current * 0.35;
      knotMesh.position.y = 1.85 + Math.sin(elapsed * 0.7) * 0.18;

      dustPoints.rotation.y = elapsed * 0.03;

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, (smoothPointer.x - 0.5) * 0.9, 0.04);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, -1.5 + (0.5 - smoothPointer.y) * 0.55, 0.04);
      camera.lookAt(0, 0.2, -1.5);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    const observerTarget = sectionRef.current || host;
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && rafId === null) {
          lastTimeMs = performance.now();
          rafId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(observerTarget);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);

      waveGeo.dispose();
      waveMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      knotWireGeo.dispose();
      knotWireMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
      if (canvas.parentNode === host) {
        host.removeChild(canvas);
      }
    };
  }, [sectionRef]);

  return <div ref={hostRef} className="absolute inset-0 pointer-events-none z-0 overflow-hidden" />;
}
