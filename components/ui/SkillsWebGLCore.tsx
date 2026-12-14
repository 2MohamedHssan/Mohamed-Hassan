'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface RippleTrigger {
  id: number;
  clientX: number;
  clientY: number;
}

interface SkillsWebGLCoreProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  chapterRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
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

    float w1 = sin(pos.x * 0.42 + uTime * 0.65) * cos(pos.y * 0.36 + uTime * 0.45) * 0.5;
    float w2 = noise(vec2(pos.x * 0.32 - uTime * 0.25, pos.y * 0.32 + uTime * 0.18)) * 0.65;

    vec2 pointerWorld = vec2((uPointer.x - 0.5) * 20.0, (0.5 - uPointer.y) * 14.0);
    float dPtr = length(pos.xy - pointerWorld);
    float ptrWave = exp(-dPtr * 0.38) * 0.85 * sin(dPtr * 1.4 - uTime * 3.0);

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
    float contour = abs(fract(vElevation * 3.2 - 0.5) - 0.5) / 0.09;
    float line = 1.0 - smoothstep(0.0, 1.0, contour);

    vec3 obsidian = vec3(0.015, 0.015, 0.02);
    vec3 deepGold = vec3(0.72, 0.42, 0.03);
    vec3 brightGold = vec3(0.98, 0.76, 0.24);
    vec3 whiteSpark = vec3(1.0, 0.96, 0.86);

    vec3 color = mix(obsidian, deepGold, vCrest * 0.35);
    color += brightGold * line * (0.14 + vCrest * 0.32 + vRipple * 0.68);
    color += whiteSpark * vRipple * 0.28;

    float edgeX = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);
    float edgeY = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.82, vUv.y);
    float alpha = (0.34 + line * 0.46 + vRipple * 0.35) * edgeX * edgeY;

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.9));
  }
`;

// Custom GLSL Shader for Fresnel-Gold Architectural Surfaces
const GOLD_FRESNEL_VERTEX = `
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const GOLD_FRESNEL_FRAGMENT = `
  uniform float uPulse;
  uniform float uOpacityScale;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vec3 viewDir = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(normalize(vNormalView), viewDir), 0.0), 2.4);

    vec3 core = vec3(0.03, 0.03, 0.045);
    vec3 goldRim = vec3(0.96, 0.62, 0.04);
    vec3 highlight = vec3(1.0, 0.93, 0.72);

    vec3 col = mix(core, goldRim, fresnel * (0.9 + uPulse * 0.45));
    col += highlight * pow(fresnel, 4.2) * (0.6 + uPulse * 0.6);

    float alpha = (0.48 + fresnel * 0.48) * uOpacityScale;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
  }
`;

export default function SkillsWebGLCore({
  sectionRef,
  chapterRefs,
  rippleTrigger,
  activeSkillKey,
}: SkillsWebGLCoreProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  const rippleAgeRef = useRef(8.0);
  const rippleCenterRef = useRef(new THREE.Vector2(0.5, 0.5));
  const energyPulseRef = useRef(0);

  useEffect(() => {
    if (!rippleTrigger) return;
    const host = hostRef.current;
    if (host) {
      const rect = host.getBoundingClientRect();
      const nx = Math.max(0.04, Math.min(0.96, (rippleTrigger.clientX - rect.left) / Math.max(rect.width, 1)));
      const ny = Math.max(0.04, Math.min(0.96, (rippleTrigger.clientY - rect.top) / Math.max(rect.height, 1)));
      rippleCenterRef.current.set(nx, ny);
    }
    rippleAgeRef.current = 0.0;
    energyPulseRef.current = 1.0;
  }, [rippleTrigger]);

  useEffect(() => {
    energyPulseRef.current = 0.95;
  }, [activeSkillKey]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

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
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(0, -0.35, 10.8);
    camera.lookAt(0, 0, -1.2);

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      disposableGeometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      disposableMaterials.push(m);
      return m;
    };

    // ==================== 1. GLSL LIQUID-GOLD WAVE FLOOR ====================
    const waveGeo = trackGeo(new THREE.PlaneGeometry(26, 17, 84, 56));
    const waveUniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uRippleCenter: { value: new THREE.Vector2(0.5, 0.5) },
      uRippleAge: { value: 8.0 },
    };
    const waveMat = trackMat(
      new THREE.ShaderMaterial({
        uniforms: waveUniforms,
        vertexShader: WAVE_VERTEX_SHADER,
        fragmentShader: WAVE_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    const waveMesh = new THREE.Mesh(waveGeo, waveMat);
    waveMesh.rotation.x = -0.82;
    waveMesh.position.set(0, -2.55, -2.8);
    scene.add(waveMesh);

    // Shared architectural Fresnel gold material + fine gold wireframe material
    const sharedUniforms = {
      uPulse: { value: 0 },
      uOpacityScale: { value: 1 },
    };
    const goldFresnelMat = trackMat(
      new THREE.ShaderMaterial({
        uniforms: sharedUniforms,
        vertexShader: GOLD_FRESNEL_VERTEX,
        fragmentShader: GOLD_FRESNEL_FRAGMENT,
        transparent: true,
        depthWrite: false,
      })
    );
    const brightWireMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0xf59e0b,
        transparent: true,
        opacity: 0.45,
      })
    );
    const crispWhiteWireMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0xfef3c7,
        transparent: true,
        opacity: 0.3,
      })
    );

    // ==================== 2. TRAVELING ARCHITECTURAL CORE GROUP ====================
    const architectGroup = new THREE.Group();
    architectGroup.position.set(2.8, 0.1, -0.8);
    scene.add(architectGroup);

    // Outer Precision Astrolabe Gimbal Rings (stays wrapped around every chapter module)
    const gimbalOuterGeo = trackGeo(new THREE.TorusGeometry(2.35, 0.022, 16, 120));
    const gimbalMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        transparent: true,
        opacity: 0.48,
      })
    );
    const gimbalOuter = new THREE.Mesh(gimbalOuterGeo, gimbalMat);
    architectGroup.add(gimbalOuter);

    const gimbalInnerGeo = trackGeo(new THREE.TorusGeometry(1.98, 0.014, 12, 96));
    const gimbalInnerMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xfef3c7,
        transparent: true,
        opacity: 0.25,
      })
    );
    const gimbalInner = new THREE.Mesh(gimbalInnerGeo, gimbalInnerMat);
    gimbalInner.rotation.x = Math.PI * 0.35;
    architectGroup.add(gimbalInner);

    // ---------- MODULE 01: Front-End & 3D Spatial Viewport Polyhedron ----------
    const module1Group = new THREE.Group();
    architectGroup.add(module1Group);

    const icoGeo = trackGeo(new THREE.IcosahedronGeometry(1.05, 1));
    const icoMesh = new THREE.Mesh(icoGeo, goldFresnelMat);
    module1Group.add(icoMesh);

    const icoWireGeo = trackGeo(new THREE.EdgesGeometry(icoGeo));
    const icoWire = new THREE.LineSegments(icoWireGeo, brightWireMat);
    icoWire.scale.setScalar(1.015);
    module1Group.add(icoWire);

    // Three floating holographic UI planes orbiting the Spatial Core
    const planeGeo = trackGeo(new THREE.PlaneGeometry(1.25, 0.78));
    const planeEdges = trackGeo(new THREE.EdgesGeometry(planeGeo));
    const spatialPlanes: THREE.Group[] = [];
    for (let i = 0; i < 3; i++) {
      const pHolder = new THREE.Group();
      const angle = (i / 3) * Math.PI * 2;
      pHolder.position.set(Math.cos(angle) * 1.48, Math.sin(i * 1.4) * 0.42, Math.sin(angle) * 1.48);
      pHolder.lookAt(0, 0, 0);

      const pFillMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: 0xf59e0b,
          transparent: true,
          opacity: 0.08,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      pHolder.add(new THREE.Mesh(planeGeo, pFillMat));
      pHolder.add(new THREE.LineSegments(planeEdges, crispWhiteWireMat));
      module1Group.add(pHolder);
      spatialPlanes.push(pHolder);
    }

    // ---------- MODULE 02: UI Styling, State & APIs — Synchronized Data Lattice ----------
    const module2Group = new THREE.Group();
    architectGroup.add(module2Group);

    const nodeGeo = trackGeo(new THREE.BoxGeometry(0.38, 0.38, 0.38));
    const nodeEdges = trackGeo(new THREE.EdgesGeometry(nodeGeo));
    const stateCubes: THREE.Group[] = [];
    const offsets = [-0.62, 0.62];
    const cubeCenters: THREE.Vector3[] = [];

    for (const x of offsets) {
      for (const y of offsets) {
        for (const z of offsets) {
          const nodeGroup = new THREE.Group();
          nodeGroup.position.set(x, y, z);
          nodeGroup.add(new THREE.Mesh(nodeGeo, goldFresnelMat));
          nodeGroup.add(new THREE.LineSegments(nodeEdges, crispWhiteWireMat));
          module2Group.add(nodeGroup);
          stateCubes.push(nodeGroup);
          cubeCenters.push(new THREE.Vector3(x, y, z));
        }
      }
    }

    // Golden lattice lines connecting state nodes cleanly
    const latticePoints: number[] = [];
    for (let i = 0; i < cubeCenters.length; i++) {
      for (let j = i + 1; j < cubeCenters.length; j++) {
        if (cubeCenters[i].distanceTo(cubeCenters[j]) < 1.35) {
          latticePoints.push(
            cubeCenters[i].x,
            cubeCenters[i].y,
            cubeCenters[i].z,
            cubeCenters[j].x,
            cubeCenters[j].y,
            cubeCenters[j].z
          );
        }
      }
    }
    const latticeGeo = trackGeo(new THREE.BufferGeometry());
    latticeGeo.setAttribute('position', new THREE.Float32BufferAttribute(latticePoints, 3));
    module2Group.add(new THREE.LineSegments(latticeGeo, brightWireMat));

    // ---------- MODULE 03: Backend & Cloud Services — Supabase & Strapi Vault ----------
    const module3Group = new THREE.Group();
    architectGroup.add(module3Group);

    const discGeo = trackGeo(new THREE.CylinderGeometry(1.18, 1.18, 0.22, 6));
    const discEdges = trackGeo(new THREE.EdgesGeometry(discGeo));
    const vaultDiscs: THREE.Group[] = [];
    for (let i = 0; i < 3; i++) {
      const tier = new THREE.Group();
      tier.position.set(0, (i - 1) * 0.68, 0);
      tier.add(new THREE.Mesh(discGeo, goldFresnelMat));
      tier.add(new THREE.LineSegments(discEdges, crispWhiteWireMat));
      module3Group.add(tier);
      vaultDiscs.push(tier);
    }

    // Central luminous vertical data conduit joining all cloud tiers
    const beamGeo = trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 2.2, 16));
    const beamMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xfde68a,
        transparent: true,
        opacity: 0.38,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    module3Group.add(new THREE.Mesh(beamGeo, beamMat));

    // ---------- MODULE 04: Testing, CI/CD & Tooling — Verification Gyroscope ----------
    const module4Group = new THREE.Group();
    architectGroup.add(module4Group);

    const coreOctaGeo = trackGeo(new THREE.OctahedronGeometry(0.76, 0));
    const coreOcta = new THREE.Mesh(coreOctaGeo, goldFresnelMat);
    module4Group.add(coreOcta);
    module4Group.add(new THREE.LineSegments(trackGeo(new THREE.EdgesGeometry(coreOctaGeo)), crispWhiteWireMat));

    const gyroRings: THREE.Mesh[] = [];
    const gyroRadii = [1.05, 1.32, 1.56];
    gyroRadii.forEach((r) => {
      const rGeo = trackGeo(new THREE.TorusGeometry(r, 0.032, 12, 84));
      const rMesh = new THREE.Mesh(rGeo, brightWireMat);
      module4Group.add(rMesh);
      gyroRings.push(rMesh);
    });

    const modules = [module1Group, module2Group, module3Group, module4Group];

    // ==================== 3. FLOATING AMBIENT GOLD EMBER DUST ====================
    const dustCount = 160;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 20;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.4;
    }
    const dustGeo = trackGeo(new THREE.BufferGeometry());
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = trackMat(
      new THREE.PointsMaterial({
        color: 0xfde68a,
        size: 0.055,
        transparent: true,
        opacity: 0.44,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // Pointer tracking normalized cleanly against the sticky viewport canvas
    const targetPointer = new THREE.Vector2(0.5, 0.5);
    const smoothPointer = new THREE.Vector2(0.5, 0.5);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetPointer.x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      targetPointer.y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let isVisible = false;
    let rafId: number | null = null;
    const startTimeMs = performance.now();
    let lastTimeMs = startTimeMs;
    let smoothStagePos = 0;
    let prevCoreX = 2.8;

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

    const computeLiveStagePos = (): number => {
      const els = chapterRefs.current;
      const centers: number[] = [];
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        if (!el) return 0;
        const r = el.getBoundingClientRect();
        centers.push((r.top + r.bottom) * 0.5);
      }
      if (centers.length < 2) return 0;

      const targetY = window.innerHeight * 0.52;
      if (targetY <= centers[0]) return 0;
      const last = centers.length - 1;
      if (targetY >= centers[last]) return last;

      for (let i = 0; i < last; i++) {
        if (targetY >= centers[i] && targetY <= centers[i + 1]) {
          const span = Math.max(centers[i + 1] - centers[i], 1);
          return i + (targetY - centers[i]) / span;
        }
      }
      return 0;
    };

    const smoothstep = (x: number) => {
      const c = Math.max(0, Math.min(1, x));
      return c * c * (3 - 2 * c);
    };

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
      energyPulseRef.current = THREE.MathUtils.lerp(energyPulseRef.current, 0.0, 0.055);

      const rawStage = computeLiveStagePos();
      smoothStagePos = THREE.MathUtils.lerp(smoothStagePos, rawStage, 0.09);

      const isDesktop = window.innerWidth >= 1024;
      // Alternating Desktop X waypoints: Ch1 (+2.85 Right) -> Ch2 (-2.85 Left) -> Ch3 (+2.85 Right) -> Ch4 (-2.85 Left)
      const waypointsX = isDesktop ? [2.85, -2.85, 2.85, -2.85] : [0, 0, 0, 0];
      const segIdx = Math.min(2, Math.floor(smoothStagePos));
      const segFrac = smoothstep(smoothStagePos - segIdx);
      const flightTargetX = THREE.MathUtils.lerp(waypointsX[segIdx], waypointsX[segIdx + 1], segFrac);

      const velX = flightTargetX - prevCoreX;
      prevCoreX = flightTargetX;

      // Subtle forward push during mid-flight crossing + bank tilt
      const midCrossingArc = Math.sin(segFrac * Math.PI);
      architectGroup.position.x = flightTargetX;
      architectGroup.position.y = (isDesktop ? 0.15 : 0.65) + Math.sin(elapsed * 0.85) * 0.14;
      architectGroup.position.z = (isDesktop ? -0.7 : -2.6) + midCrossingArc * 0.95;

      architectGroup.rotation.z = THREE.MathUtils.lerp(architectGroup.rotation.z, -velX * 1.45, 0.14);
      architectGroup.rotation.y = (smoothPointer.x - 0.5) * 0.45 + smoothStagePos * 0.35;
      architectGroup.rotation.x = (smoothPointer.y - 0.5) * 0.3;

      const baseScale = isDesktop ? 1.0 : 0.72;
      architectGroup.scale.setScalar(baseScale);

      // Astrolabe outer rings rotate smoothly & pulse brighter when skills trigger
      gimbalOuter.rotation.x = elapsed * 0.25 + midCrossingArc * 0.5;
      gimbalOuter.rotation.y = elapsed * 0.32;
      gimbalInner.rotation.y = -elapsed * 0.38;
      gimbalInner.rotation.z = elapsed * 0.18;
      gimbalMat.opacity = 0.35 + energyPulseRef.current * 0.35 + midCrossingArc * 0.2;

      // Smoothly morph between the 4 architectural modules aligned with smoothStagePos
      for (let i = 0; i < modules.length; i++) {
        const dist = Math.abs(smoothStagePos - i);
        const w = smoothstep(Math.max(0, 1 - dist * 1.25));
        const mod = modules[i];
        mod.visible = w > 0.015;
        if (mod.visible) {
          mod.scale.setScalar(0.15 + w * 0.85);
          mod.rotation.y = elapsed * 0.28 + i * 0.8 + energyPulseRef.current * 0.25;
        }
      }

      // Per-module living micro-motion
      if (module1Group.visible) {
        icoMesh.rotation.x = elapsed * 0.22;
        icoWire.rotation.x = elapsed * 0.22;
        spatialPlanes.forEach((p, idx) => {
          const orbitAngle = elapsed * 0.45 + (idx / 3) * Math.PI * 2;
          p.position.x = Math.cos(orbitAngle) * 1.48;
          p.position.z = Math.sin(orbitAngle) * 1.48;
          p.position.y = Math.sin(elapsed * 1.2 + idx * 2.1) * 0.36;
          p.lookAt(0, 0, 0);
        });
      }

      if (module2Group.visible) {
        stateCubes.forEach((c, idx) => {
          const s = 0.92 + Math.sin(elapsed * 2.2 + idx * 0.7) * 0.14 + energyPulseRef.current * 0.12;
          c.scale.setScalar(s);
          c.rotation.x = elapsed * 0.4 + idx * 0.2;
          c.rotation.y = elapsed * 0.35;
        });
      }

      if (module3Group.visible) {
        vaultDiscs.forEach((d, idx) => {
          d.rotation.y = elapsed * (0.28 + idx * 0.12);
          d.position.y = (idx - 1) * (0.64 + Math.sin(elapsed * 1.6 + idx) * 0.06);
        });
      }

      if (module4Group.visible) {
        coreOcta.rotation.y = elapsed * 0.65;
        coreOcta.rotation.x = elapsed * 0.4;
        gyroRings[0].rotation.x = elapsed * 0.7;
        gyroRings[1].rotation.y = elapsed * 0.55;
        gyroRings[2].rotation.x = -elapsed * 0.45;
        gyroRings[2].rotation.z = elapsed * 0.3;
      }

      sharedUniforms.uPulse.value = energyPulseRef.current;
      sharedUniforms.uOpacityScale.value = isDesktop ? 1.0 : 0.48;
      brightWireMat.opacity = (0.38 + energyPulseRef.current * 0.42) * (isDesktop ? 1.0 : 0.5);

      waveUniforms.uTime.value = elapsed;
      waveUniforms.uPointer.value.copy(smoothPointer);
      waveUniforms.uRippleCenter.value.copy(rippleCenterRef.current);
      waveUniforms.uRippleAge.value = rippleAgeRef.current;

      dustPoints.rotation.y = elapsed * 0.03 + smoothStagePos * 0.12;

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, (smoothPointer.x - 0.5) * 0.7, 0.04);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, -0.35 + (0.5 - smoothPointer.y) * 0.45, 0.04);
      camera.lookAt(0, 0, -1.2);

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

      disposableGeometries.forEach((g) => g.dispose());
      disposableMaterials.forEach((m) => m.dispose());
      renderer.dispose();
      if (canvas.parentNode === host) {
        host.removeChild(canvas);
      }
    };
  }, [sectionRef, chapterRefs]);

  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      <div ref={hostRef} className="sticky top-0 h-screen w-full overflow-hidden" />
    </div>
  );
}
