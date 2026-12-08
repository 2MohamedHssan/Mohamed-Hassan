'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import FluidSimulation, {
  FluidSimulationHandle,
} from '@/components/ui/FluidSimulation';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from '@/components/ui/SocialIcons';
import { Mail, Phone, Copy, Check, GraduationCap, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// ==================== CONTACT CONFIG ====================
const CONTACT = {
  email: 'mohamed.web.contactme@gmail.com',
  phone: '01121702436',
  whatsapp: '01013026172',
  github: 'https://github.com/2MohamedHssan',
  linkedin: 'https://www.linkedin.com/in/med0-hassan/',
};

// ==================== METALLIC CHROME GRADIENT STYLES ====================
const CHROME_TEXT_STYLE: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(180deg, #ffffff 0%, #e4e4e7 34%, #a1a1aa 65%, #27272a 100%)',
};

const MOLTEN_TEXT_STYLE: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(180deg, #ffffff 0%, #fde68a 35%, #f59e0b 75%, #b45309 100%)',
};

export default function HeroCinematic() {
  // Stage, Track & Simulation Refs
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const portalRunwayRef = useRef<HTMLDivElement | null>(null);
  const shakeWrapperRef = useRef<HTMLDivElement | null>(null);
  const fluidLayerRef = useRef<HTMLDivElement | null>(null);
  const fluidRef = useRef<FluidSimulationHandle | null>(null);

  // Aperture & HUD Refs
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const laserBeamRef = useRef<HTMLDivElement | null>(null);
  const hudStatusRef = useRef<HTMLDivElement | null>(null);

  // Title Refs (Inner = Intro Timeline, Outer Scroll Wrap = ScrollTrigger Timeline)
  const heroTitleRef = useRef<HTMLDivElement | null>(null);
  const scrollMohamedRef = useRef<HTMLSpanElement | null>(null);
  const scrollHassanRef = useRef<HTMLSpanElement | null>(null);
  const scrollSubtitleRef = useRef<HTMLDivElement | null>(null);
  const mohamedWordRef = useRef<HTMLSpanElement | null>(null);
  const hassanWordRef = useRef<HTMLSpanElement | null>(null);
  const moltenMohamedRef = useRef<HTMLSpanElement | null>(null);
  const moltenHassanRef = useRef<HTMLSpanElement | null>(null);
  const subtitleRef = useRef<HTMLDivElement | null>(null);
  const scrollPromptRef = useRef<HTMLAnchorElement | null>(null);

  // Impact FX Refs
  const seamFlashRef = useRef<HTMLDivElement | null>(null);
  const shockwaveRef = useRef<HTMLDivElement | null>(null);
  const shockwaveWhiteRef = useRef<HTMLDivElement | null>(null);
  const weldSeamRef = useRef<HTMLDivElement | null>(null);
  const flareRef = useRef<HTMLDivElement | null>(null);
  const glintRef = useRef<HTMLDivElement | null>(null);
  const ambientFlashRef = useRef<HTMLDivElement | null>(null);
  const sparksCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // About Split-Aperture & Stage Refs
  const aboutApertureLayerRef = useRef<HTMLDivElement | null>(null);
  const apertureWorldRef = useRef<HTMLDivElement | null>(null);
  const topLaserBladeRef = useRef<HTMLDivElement | null>(null);
  const bottomLaserBladeRef = useRef<HTMLDivElement | null>(null);
  const aboutStageRef = useRef<HTMLDivElement | null>(null);
  const photoCardRef = useRef<HTMLDivElement | null>(null);
  const portraitInnerMaskRef = useRef<HTMLDivElement | null>(null);
  const portraitScanRef = useRef<HTMLDivElement | null>(null);
  const aboutTextRef = useRef<HTMLDivElement | null>(null);

  // Visibility & Scroll tracking
  const isVisibleRef = useRef(true);
  const scrollProgressRef = useRef(0);

  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(CONTACT.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  // ==================== GOLDEN WELDING SPARKS ENGINE ====================
  const triggerSparks = useCallback((count = 100) => {
    const canvas = sparksCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = (canvas.width = canvas.clientWidth);
    const height = (canvas.height = canvas.clientHeight);
    const centerX = width * 0.5;
    const centerY = height * 0.5;

    interface SparkParticle {
      x: number;
      y: number;
      prevX: number;
      prevY: number;
      vx: number;
      vy: number;
      color: string;
      size: number;
      life: number;
      decay: number;
    }

    const sparkColors = ['#ffffff', '#fffbeb', '#fef08a', '#facc15', '#f59e0b', '#d97706'];
    const sparks: SparkParticle[] = Array.from({ length: count }, (_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 28 + 6;
      return {
        x: centerX + (Math.random() - 0.5) * 40,
        y: centerY + (Math.random() - 0.5) * 20,
        prevX: centerX,
        prevY: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 9,
        color: sparkColors[i % sparkColors.length],
        size: Math.random() * 2.5 + 1.2,
        life: 1.0,
        decay: Math.random() * 0.024 + 0.014,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      let activeCount = 0;

      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        if (s.life <= 0) continue;
        activeCount++;
        s.prevX = s.x;
        s.prevY = s.y;
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.48;
        s.vx *= 0.98;
        s.vy *= 0.98;
        s.life -= s.decay;

        ctx.beginPath();
        ctx.moveTo(s.prevX, s.prevY);
        ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size;
        ctx.lineCap = 'round';
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (activeCount > 0) {
        requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };
    render();
  }, []);

  // ==================== REUSABLE FORGE IMPACT FX ====================
  const fireImpactBurst = useCallback(
    (sparkCount = 95, fluidCount = 9) => {
      triggerSparks(sparkCount);
      fluidRef.current?.burst(0.5, 0.5, fluidCount);

      if (shakeWrapperRef.current) {
        gsap.timeline()
          .to(shakeWrapperRef.current, { x: -16, y: 12, rotate: -0.7, duration: 0.035 })
          .to(shakeWrapperRef.current, { x: 14, y: -10, rotate: 0.6, duration: 0.035 })
          .to(shakeWrapperRef.current, { x: -10, y: 8, rotate: -0.4, duration: 0.04 })
          .to(shakeWrapperRef.current, { x: 0, y: 0, rotate: 0, duration: 0.08 });
      }

      if (mohamedWordRef.current && hassanWordRef.current) {
        gsap.timeline()
          .to(mohamedWordRef.current, { x: -16, duration: 0.06, ease: 'power2.out' })
          .to(mohamedWordRef.current, { x: 0, duration: 0.22, ease: 'elastic.out(1, 0.45)' });
        gsap.timeline()
          .to(hassanWordRef.current, { x: 16, duration: 0.06, ease: 'power2.out' })
          .to(hassanWordRef.current, { x: 0, duration: 0.22, ease: 'elastic.out(1, 0.45)' });
      }

      if (seamFlashRef.current) {
        gsap.fromTo(seamFlashRef.current, { scale: 0.3, opacity: 1 }, { scale: 2.8, opacity: 0, duration: 0.4, ease: 'power2.out' });
      }
      if (shockwaveRef.current) {
        gsap.fromTo(shockwaveRef.current, { scale: 0.2, opacity: 1 }, { scale: 5.5, opacity: 0, duration: 0.5, ease: 'power2.out' });
      }
      if (shockwaveWhiteRef.current) {
        gsap.fromTo(shockwaveWhiteRef.current, { scale: 0.1, opacity: 0.9 }, { scale: 4.2, opacity: 0, duration: 0.45, ease: 'power2.out' });
      }
      if (weldSeamRef.current) {
        gsap.fromTo(weldSeamRef.current, { scaleY: 0, opacity: 1 }, { scaleY: 1.2, opacity: 1, duration: 0.08 });
        gsap.to(weldSeamRef.current, { opacity: 0.35, scaleY: 0.65, duration: 1.6, delay: 0.08, ease: 'power2.out' });
      }
      if (ambientFlashRef.current) {
        gsap.fromTo(ambientFlashRef.current, { opacity: 0.35 }, { opacity: 0, duration: 0.35, ease: 'power2.out' });
      }
      if (flareRef.current) {
        gsap.fromTo(flareRef.current, { scaleX: 0, opacity: 0.95 }, { scaleX: 2.5, opacity: 0, duration: 0.45, ease: 'power2.out' });
      }
      if (moltenMohamedRef.current && moltenHassanRef.current) {
        gsap.fromTo([moltenMohamedRef.current, moltenHassanRef.current], { opacity: 1 }, { opacity: 0, duration: 2.2, ease: 'power2.out' });
      }
      if (glintRef.current) {
        gsap.fromTo(glintRef.current, { x: '-150%' }, { x: '250%', duration: 1.0, ease: 'power2.inOut', delay: 0.15 });
      }
    },
    [triggerSparks]
  );

  // ==================== ON-DEMAND 3D MOUSE PARALLAX ====================
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let animId: number | null = null;

    const tick = () => {
      animId = null;
      if (!isVisibleRef.current) return;

      currentX += (mouseX - currentX) * 0.07;
      currentY += (mouseY - currentY) * 0.07;

      const p = scrollProgressRef.current;

      if (p < 0.32 && heroTitleRef.current) {
        gsap.set(heroTitleRef.current, {
          rotateY: currentX * 8,
          rotateX: -currentY * 6,
          transformPerspective: 1100,
        });
      } else if (p > 0.62 && window.scrollY < window.innerHeight * 2.15 && photoCardRef.current) {
        gsap.set(photoCardRef.current, {
          rotateY: currentX * 6,
          rotateX: -currentY * 5,
          transformPerspective: 1000,
        });
      }

      if (Math.abs(mouseX - currentX) > 0.002 || Math.abs(mouseY - currentY) > 0.002) {
        animId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisibleRef.current) return;
      const rect = viewport.getBoundingClientRect();
      mouseX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      mouseY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      if (animId === null) {
        animId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    observer.observe(viewport);
    viewport.addEventListener('pointermove', onPointerMove);

    return () => {
      observer.disconnect();
      viewport.removeEventListener('pointermove', onPointerMove);
      if (animId !== null) cancelAnimationFrame(animId);
    };
  }, []);

  // ==================== GSAP CINEMATIC CHOREOGRAPHY (ZERO PIN CLASH!) ====================
  useEffect(() => {
    const viewport = viewportRef.current;
    const runway = portalRunwayRef.current;
    if (!viewport || !runway) return;

    const isReloadedScrolled = window.scrollY > 40;
    let handleAboutAnchorClick: ((e: MouseEvent) => void) | null = null;

    const ctx = gsap.context(() => {
      // 1. CINEMATIC FORGE COLLISION INTRO (Inner Elements Only)
      const introTl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      if (mohamedWordRef.current && hassanWordRef.current) {
        gsap.set(mohamedWordRef.current, {
          x: -600,
          y: -26,
          z: -540,
          scale: 0.35,
          rotateX: 22,
          rotateY: 36,
          rotateZ: -7,
          opacity: 0,
        });

        gsap.set(hassanWordRef.current, {
          x: 600,
          y: 26,
          z: -540,
          scale: 0.35,
          rotateX: -22,
          rotateY: -36,
          rotateZ: 7,
          opacity: 0,
        });
      }

      if (hudStatusRef.current) {
        introTl
          .fromTo(hudStatusRef.current, { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0.1)
          .to(hudStatusRef.current, { opacity: 0, y: -10, duration: 0.35 }, 0.65);
      }

      if (laserBeamRef.current) {
        introTl
          .fromTo(laserBeamRef.current, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.55, ease: 'power3.inOut' }, 0.2)
          .to(laserBeamRef.current, { scaleY: 28, opacity: 0, duration: 0.35, ease: 'power2.out' }, 0.7);
      }

      if (curtainRef.current) {
        introTl.to(curtainRef.current, { opacity: 0, duration: 0.45, ease: 'power2.inOut' }, 0.65);
      }

      if (mohamedWordRef.current && hassanWordRef.current) {
        introTl.to(
          [mohamedWordRef.current, hassanWordRef.current],
          { x: 0, y: 0, z: 0, scale: 1, rotateX: 0, rotateY: 0, rotateZ: 0, opacity: 1, duration: 0.95, ease: 'power4.in' },
          0.85
        );

        introTl.addLabel('impact');

        introTl.call(() => {
          if (window.scrollY <= 40) {
            triggerSparks(110);
            fluidRef.current?.burst(0.5, 0.5, 10);
          }
        }, [], 'impact');

        if (shakeWrapperRef.current) {
          introTl
            .to(shakeWrapperRef.current, { x: -18, y: 14, rotate: -0.8, duration: 0.035, ease: 'none' }, 'impact')
            .to(shakeWrapperRef.current, { x: 16, y: -12, rotate: 0.7, duration: 0.035, ease: 'none' })
            .to(shakeWrapperRef.current, { x: -12, y: 9, rotate: -0.5, duration: 0.04, ease: 'none' })
            .to(shakeWrapperRef.current, { x: 8, y: -6, rotate: 0.3, duration: 0.04, ease: 'none' })
            .to(shakeWrapperRef.current, { x: -4, y: 3, rotate: -0.15, duration: 0.05, ease: 'none' })
            .to(shakeWrapperRef.current, { x: 0, y: 0, rotate: 0, duration: 0.08, ease: 'power2.out' });
        }

        introTl
          .to(mohamedWordRef.current, { x: -18, duration: 0.05, ease: 'power2.out' }, 'impact')
          .to(mohamedWordRef.current, { x: 0, duration: 0.25, ease: 'elastic.out(1, 0.42)' }, 'impact+=0.05')
          .to(hassanWordRef.current, { x: 18, duration: 0.05, ease: 'power2.out' }, 'impact')
          .to(hassanWordRef.current, { x: 0, duration: 0.25, ease: 'elastic.out(1, 0.42)' }, 'impact+=0.05');

        if (seamFlashRef.current) {
          introTl.fromTo(seamFlashRef.current, { scale: 0.25, opacity: 1 }, { scale: 2.8, opacity: 0, duration: 0.4, ease: 'power2.out' }, 'impact');
        }
        if (shockwaveRef.current) {
          introTl.fromTo(shockwaveRef.current, { scale: 0.2, opacity: 1 }, { scale: 5.5, opacity: 0, duration: 0.5, ease: 'power2.out' }, 'impact');
        }
        if (shockwaveWhiteRef.current) {
          introTl.fromTo(shockwaveWhiteRef.current, { scale: 0.1, opacity: 0.95 }, { scale: 4.4, opacity: 0, duration: 0.45, ease: 'power2.out' }, 'impact');
        }
        if (weldSeamRef.current) {
          introTl
            .fromTo(weldSeamRef.current, { scaleY: 0, opacity: 1 }, { scaleY: 1.3, opacity: 1, duration: 0.07, ease: 'power1.out' }, 'impact')
            .to(weldSeamRef.current, { opacity: 0.35, scaleY: 0.65, duration: 1.8, ease: 'power2.out' });
        }
        if (flareRef.current) {
          introTl.fromTo(flareRef.current, { scaleX: 0, opacity: 0.95 }, { scaleX: 2.6, opacity: 0, duration: 0.45, ease: 'power2.out' }, 'impact');
        }
        if (ambientFlashRef.current) {
          introTl.fromTo(ambientFlashRef.current, { opacity: 0.35 }, { opacity: 0, duration: 0.35, ease: 'power2.out' }, 'impact');
        }
        if (moltenMohamedRef.current && moltenHassanRef.current) {
          introTl.fromTo([moltenMohamedRef.current, moltenHassanRef.current], { opacity: 1 }, { opacity: 0, duration: 2.4, ease: 'power2.out' }, 'impact');
        }
        if (subtitleRef.current) {
          introTl.fromTo(subtitleRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' }, 'impact+=0.25');
        }
        if (glintRef.current) {
          introTl.fromTo(glintRef.current, { x: '-150%' }, { x: '250%', duration: 1.1, ease: 'power2.inOut' }, 'impact+=0.3');
        }
      }

      // 2. STICKY RUNWAY TIMELINE (NO GSAP PIN — Zero Pin-Spacer Conflicts!)
      // Drives Hero -> Golden Split-Aperture -> Settled Fixed About Me
      const apertureProxy = { open: 0 };
      let seamSparkFired = false;

      const applyApertureSplit = (open: number) => {
        const clamped = Math.max(0, Math.min(1, open));
        const insetPct = (1 - clamped) * 50;

        if (aboutApertureLayerRef.current) {
          aboutApertureLayerRef.current.style.visibility = clamped <= 0.005 ? 'hidden' : 'visible';
          aboutApertureLayerRef.current.style.clipPath = `inset(${insetPct.toFixed(2)}% 0% ${insetPct.toFixed(2)}% 0%)`;
          aboutApertureLayerRef.current.style.pointerEvents = clamped > 0.72 ? 'auto' : 'none';
        }

        if (aboutStageRef.current) {
          aboutStageRef.current.style.pointerEvents = clamped > 0.72 ? 'auto' : 'none';
        }

        if (fluidLayerRef.current) {
          fluidLayerRef.current.style.visibility = clamped > 0.96 ? 'hidden' : 'visible';
        }

        if (topLaserBladeRef.current && bottomLaserBladeRef.current) {
          topLaserBladeRef.current.style.top = `${insetPct.toFixed(2)}%`;
          bottomLaserBladeRef.current.style.top = `${(100 - insetPct).toFixed(2)}%`;
        }
      };

      applyApertureSplit(0);

      const scrubTl = gsap.timeline({
        scrollTrigger: {
          trigger: runway,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: 0.12,
          refreshPriority: 10,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
            if (self.progress > 0.25 && !seamSparkFired) {
              seamSparkFired = true;
              triggerSparks(85);
              fluidRef.current?.burst(0.5, 0.5, 6);
            } else if (self.progress < 0.08) {
              seamSparkFired = false;
            }
          },
        },
      });

      // Beat 1 (0.00 -> 0.28): Hero recedes gracefully in 3D depth
      scrubTl
        .to(scrollSubtitleRef.current, { opacity: 0, y: 12, duration: 0.14, ease: 'power1.out' }, 0)
        .to(scrollPromptRef.current, { opacity: 0, y: 16, duration: 0.12, ease: 'power1.out' }, 0)
        .to(scrollMohamedRef.current, { xPercent: -35, scale: 0.88, opacity: 0, duration: 0.26, ease: 'power2.inOut' }, 0)
        .to(scrollHassanRef.current, { xPercent: 35, scale: 0.88, opacity: 0, duration: 0.26, ease: 'power2.inOut' }, 0)
        .to(weldSeamRef.current, { opacity: 0, duration: 0.16, ease: 'power1.out' }, 0.05);

      // Beat 2 (0.12 -> 0.28): Golden Horizon Optical Seam ignites across center
      if (topLaserBladeRef.current && bottomLaserBladeRef.current) {
        scrubTl.fromTo(
          [topLaserBladeRef.current, bottomLaserBladeRef.current],
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.16, ease: 'power3.out' },
          0.12
        );
      }

      // Beat 3 (0.28 -> 0.72): Dual Golden Blades split up & down, unveiling Fixed About Me
      scrubTl.to(
        apertureProxy,
        {
          open: 1,
          duration: 0.44,
          ease: 'power2.inOut',
          onUpdate: () => applyApertureSplit(apertureProxy.open),
        },
        0.28
      );

      if (topLaserBladeRef.current && bottomLaserBladeRef.current) {
        scrubTl.to(
          [topLaserBladeRef.current, bottomLaserBladeRef.current],
          { opacity: 0.2, duration: 0.14, ease: 'power2.out' },
          0.7
        );
      }

      // Beat 4 (0.28 -> 0.78): About Chamber zooms & settles cleanly
      if (apertureWorldRef.current) {
        scrubTl.fromTo(apertureWorldRef.current, { scale: 1.07 }, { scale: 1, duration: 0.48, ease: 'power2.out' }, 0.28);
      }

      if (photoCardRef.current) {
        scrubTl.fromTo(photoCardRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.36, ease: 'power3.out' }, 0.34);
      }

      if (portraitInnerMaskRef.current) {
        scrubTl.fromTo(
          portraitInnerMaskRef.current,
          { clipPath: 'inset(14% 0% 14% 0% round 12px)', scale: 1.12 },
          { clipPath: 'inset(0% 0% 0% 0% round 12px)', scale: 1, duration: 0.42, ease: 'power3.out' },
          0.34
        );
      }

      if (aboutTextRef.current) {
        scrubTl.fromTo(aboutTextRef.current, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.34, ease: 'power3.out' }, 0.38);
      }

      scrubTl.fromTo(
        '.about-cinematic-item',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.04, duration: 0.28, ease: 'power3.out' },
        0.4
      );

      if (portraitScanRef.current) {
        scrubTl.fromTo(
          portraitScanRef.current,
          { yPercent: -10, opacity: 0.85 },
          { yPercent: 1050, opacity: 0, duration: 0.22, ease: 'power2.inOut' },
          0.66
        );
      }

      // Holding plateau so About Me is settled cleanly before Skills curtain reaches bottom edge
      scrubTl.to({}, { duration: 0.22 }, 0.78);

      // 3. WHEN SKILLS CURTAIN RISES OVER FIXED ABOUT ME:
      // Tween aboutStageRef (separate element from apertureWorldRef!) so reverse scroll-up has ZERO scale conflict!
      const skillsEl = document.getElementById('skills');
      if (skillsEl && aboutStageRef.current) {
        gsap.fromTo(
          aboutStageRef.current,
          { scale: 1, opacity: 1, y: 0 },
          {
            scale: 0.94,
            opacity: 0.28,
            y: -24,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: skillsEl,
              start: 'top bottom',
              end: 'top top',
              scrub: 0.12,
              refreshPriority: 9,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (isReloadedScrolled) {
        introTl.progress(1);
        ScrollTrigger.refresh();
      }

      // Smooth anchor click handler for #about links (jumps right to settled About Me)
      handleAboutAnchorClick = (e: MouseEvent) => {
        const target = e.target as HTMLElement | null;
        if (!target?.closest('a[href="#about"]')) return;
        const st = scrubTl.scrollTrigger;
        if (st) {
          e.preventDefault();
          const destinationY = st.start + (st.end - st.start) * 0.92;
          window.scrollTo({ top: destinationY, behavior: 'smooth' });
        }
      };

      document.addEventListener('click', handleAboutAnchorClick);
    }, viewport);

    return () => {
      if (handleAboutAnchorClick) {
        document.removeEventListener('click', handleAboutAnchorClick);
      }
      ctx.revert();
    };
  }, [triggerSparks]);

  return (
    <>
      {/* STICKY STAGE VIEWPORT: Stays fixed at top: 0 while Hero transitions to About Me, AND stays fixed while Skills slides UP over it! */}
      <div
        ref={viewportRef}
        className="sticky top-0 z-10 w-full h-screen bg-[#000000] text-white overflow-hidden flex items-center justify-center cursor-default select-none isolate"
      >
        {/* Black Opening Shutter Curtain */}
        <div ref={curtainRef} className="absolute inset-0 z-50 bg-[#000000] pointer-events-none" />

        {/* Tech Calibration HUD */}
        <div
          ref={hudStatusRef}
          className="absolute top-24 left-1/2 -translate-x-1/2 z-55 pointer-events-none opacity-0 flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/85 border border-amber-500/30 text-[10px] font-mono text-amber-300 tracking-[0.25em] uppercase shadow-[0_0_25px_rgba(245,158,11,0.25)]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span>SPATIAL CORE INITIALIZED // 3D ENGINE READY</span>
        </div>

        {/* Razor-sharp Golden Horizon Laser Beam */}
        <div
          ref={laserBeamRef}
          className="absolute left-0 right-0 top-1/2 -translate-y-1/2 z-45 pointer-events-none flex items-center justify-center opacity-0 scale-x-0"
        >
          <div className="w-full h-0.5 bg-linear-to-r from-transparent via-amber-300 to-transparent shadow-[0_0_20px_#f59e0b,0_0_40px_#ffffff]" />
          <div className="absolute w-3 h-3 rounded-full bg-white shadow-[0_0_25px_#f59e0b,0_0_10px_#ffffff]" />
        </div>

        {/* WebGL Fluid Simulation */}
        <div ref={fluidLayerRef} className="absolute inset-0 z-0 pointer-events-auto">
          <FluidSimulation
            ref={fluidRef}
            splatRadius={0.35}
            curl={30}
            densityDissipation={0.98}
            velocityDissipation={0.2}
            pressure={0.8}
            bloom={true}
            sunrays={true}
            shading={true}
            colorful={true}
            immediate={true}
            initialSplatCount={3}
            auto={false}
            interval={0}
          />
        </div>

        {/* Deep Vignette */}
        <div className="absolute inset-0 z-1 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.5)_60%,rgba(0,0,0,0.96)_100%)]" />

        {/* Gold Ambient Backlight */}
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(245,158,11,0.11) 0%, rgba(245,158,11,0.03) 36%, transparent 65%)',
          }}
        />

        {/* Ambient Room Flash */}
        <div
          ref={ambientFlashRef}
          className="absolute inset-0 z-15 bg-linear-to-r from-amber-200/20 via-white/30 to-amber-200/20 pointer-events-none mix-blend-screen opacity-0"
        />

        {/* Anamorphic Horizontal Lens Flare Beam */}
        <div
          ref={flareRef}
          className="absolute left-0 right-0 top-1/2 -translate-y-1/2 z-35 pointer-events-none flex items-center justify-center opacity-0 scale-x-0"
        >
          <div className="w-full h-1 bg-linear-to-r from-transparent via-amber-200 to-transparent shadow-[0_0_35px_#f59e0b]" />
        </div>

        {/* Welding Sparks Canvas */}
        <canvas ref={sparksCanvasRef} className="absolute inset-0 z-30 pointer-events-none w-full h-full" />

        {/* ============================================================== */}
        {/* STAGE 1: HERO FORGE TITLE                                      */}
        {/* ============================================================== */}
        <div
          ref={shakeWrapperRef}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none"
        >
          <div
            ref={heroTitleRef}
            onClick={() => fireImpactBurst(95, 9)}
            title="Click to re-strike the steel forge"
            style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
            className="relative px-4 text-center cursor-pointer pointer-events-auto"
          >
            <div
              ref={seamFlashRef}
              style={{
                background:
                  'radial-gradient(circle, #ffffff 0%, rgba(253, 230, 138, 0.9) 30%, rgba(245, 158, 11, 0.55) 58%, transparent 78%)',
              }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full pointer-events-none opacity-0 mix-blend-screen z-40"
            />
            <div
              ref={shockwaveRef}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border-2 border-amber-300 pointer-events-none opacity-0 scale-50 z-40"
            />
            <div
              ref={shockwaveWhiteRef}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full border-2 border-white pointer-events-none opacity-0 scale-50 z-40"
            />
            <div
              ref={weldSeamRef}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[3px] h-36 bg-gradient-to-b from-transparent via-amber-200 to-transparent shadow-[0_0_25px_#f59e0b] opacity-0 pointer-events-none z-35"
            />

            <h1 className="relative text-5xl sm:text-8xl md:text-9xl lg:text-[10.5rem] font-black tracking-tight leading-none flex flex-wrap justify-center items-center gap-x-5 sm:gap-x-8 md:gap-x-12">
              <span ref={scrollMohamedRef} style={{ transformStyle: 'preserve-3d' }} className="relative inline-block">
                <span ref={mohamedWordRef} style={{ transformStyle: 'preserve-3d' }} className="relative inline-block">
                  <span
                    style={CHROME_TEXT_STYLE}
                    className="inline-block bg-clip-text text-transparent drop-shadow-[0_2px_1px_rgba(255,255,255,0.65)] drop-shadow-[0_15px_35px_rgba(0,0,0,0.95)]"
                  >
                    MOHAMED
                  </span>
                  <span
                    ref={moltenMohamedRef}
                    aria-hidden="true"
                    style={MOLTEN_TEXT_STYLE}
                    className="absolute inset-0 inline-block bg-clip-text text-transparent pointer-events-none opacity-0 drop-shadow-[0_0_25px_rgba(245,158,11,0.85)]"
                  >
                    MOHAMED
                  </span>
                </span>
              </span>

              <span ref={scrollHassanRef} style={{ transformStyle: 'preserve-3d' }} className="relative inline-block">
                <span ref={hassanWordRef} style={{ transformStyle: 'preserve-3d' }} className="relative inline-block">
                  <span
                    style={CHROME_TEXT_STYLE}
                    className="inline-block bg-clip-text text-transparent drop-shadow-[0_2px_1px_rgba(255,255,255,0.65)] drop-shadow-[0_15px_35px_rgba(0,0,0,0.95)]"
                  >
                    HASSAN
                  </span>
                  <span
                    ref={moltenHassanRef}
                    aria-hidden="true"
                    style={MOLTEN_TEXT_STYLE}
                    className="absolute inset-0 inline-block bg-clip-text text-transparent pointer-events-none opacity-0 drop-shadow-[0_0_25px_rgba(245,158,11,0.85)]"
                  >
                    HASSAN
                  </span>
                </span>
              </span>

              <div ref={glintRef} className="absolute inset-0 pointer-events-none overflow-hidden mix-blend-screen opacity-70">
                <div className="w-36 h-full bg-linear-to-r from-transparent via-white/95 to-transparent skew-x-[-30deg]" />
              </div>
            </h1>

            <div ref={scrollSubtitleRef} className="pointer-events-none">
              <div ref={subtitleRef} className="mt-6 flex flex-col items-center gap-2.5 opacity-0 pointer-events-none">
                <div className="text-xs sm:text-sm md:text-base font-mono font-bold tracking-[0.35em] uppercase text-zinc-300">
                  FRONT-END DEVELOPER
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-[10px] sm:text-xs font-mono tracking-widest uppercase shadow-[0_0_20px_rgba(245,158,11,0.15)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>3D ANIMATION &amp; THREE.JS SPECIALIST</span>
                </div>
              </div>
            </div>
          </div>

          <a
            ref={scrollPromptRef}
            href="#about"
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-65 hover:opacity-100 transition-opacity cursor-pointer pointer-events-auto"
          >
            <div className="w-5 h-8 rounded-full border border-amber-400/40 flex items-start justify-center p-1">
              <div className="w-1 h-2 rounded-full bg-amber-400 animate-bounce" />
            </div>
            <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-amber-300">SCROLL</span>
          </a>
        </div>

        {/* ============================================================== */}
        {/* STAGE 2: WIDESCREEN SPLIT-APERTURE ABOUT ME CHAMBER            */}
        {/* ============================================================== */}
        <div
          ref={aboutApertureLayerRef}
          style={{ clipPath: 'inset(50% 0% 50% 0%)' }}
          className="absolute inset-0 z-30 bg-[#000000] flex items-center justify-center pointer-events-none will-change-[clip-path]"
        >
          <div
            className="absolute inset-0 opacity-[0.035] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(rgba(245, 158, 11, 0.28) 1px, transparent 1px), linear-gradient(90deg, rgba(245, 158, 11, 0.28) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 28% 50%, rgba(245,158,11,0.11) 0%, transparent 48%), radial-gradient(circle at 76% 45%, rgba(245,158,11,0.06) 0%, transparent 45%)',
            }}
          />

          <div ref={apertureWorldRef} className="relative z-10 w-full flex items-center justify-center will-change-transform">
            <div
              ref={aboutStageRef}
              className="relative w-full max-w-5xl px-5 sm:px-8 md:px-12 pt-20 lg:pt-12 pb-6 flex flex-col lg:flex-row items-center justify-center gap-5 sm:gap-8 lg:gap-14 pointer-events-none will-change-transform"
            >
              {/* PHOTO CARD WITH IRIS SHUTTER & SCANLINE */}
              <div
                ref={photoCardRef}
                style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
                className="relative w-[155px] sm:w-[215px] md:w-[260px] lg:w-[310px] aspect-[4/5] rounded-2xl p-2 bg-gradient-to-b from-amber-500/25 via-white/5 to-transparent border border-amber-500/40 shadow-[0_25px_60px_rgba(0,0,0,0.95)] opacity-0 shrink-0 pointer-events-auto group"
              >
                <span className="absolute -top-1.5 -left-1.5 text-amber-400 text-xs font-mono select-none">⌜</span>
                <span className="absolute -top-1.5 -right-1.5 text-amber-400 text-xs font-mono select-none">⌝</span>
                <span className="absolute -bottom-1.5 -left-1.5 text-amber-400 text-xs font-mono select-none">⌞</span>
                <span className="absolute -bottom-1.5 -right-1.5 text-amber-400 text-xs font-mono select-none">⌟</span>

                <div ref={portraitInnerMaskRef} className="relative w-full h-full rounded-xl overflow-hidden bg-[#050505]">
                  <Image
                    src="/mohamed.JPG"
                    alt="Mohamed Hassan"
                    fill
                    sizes="(max-width: 768px) 220px, 310px"
                    priority
                    className="object-cover object-top contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  <div
                    ref={portraitScanRef}
                    className="absolute inset-x-0 top-0 h-10 pointer-events-none opacity-0"
                    style={{
                      background:
                        'linear-gradient(180deg, transparent 0%, rgba(245,158,11,0.55) 50%, #ffffff 52%, transparent 100%)',
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
                </div>
              </div>

              {/* ABOUT CONTENT */}
              <div
                ref={aboutTextRef}
                className="w-full max-w-[490px] flex flex-col justify-center text-center lg:text-left opacity-0 pointer-events-auto"
              >
                <div className="about-cinematic-item inline-flex items-center gap-2 self-center lg:self-start px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase mb-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>01 // ABOUT ME</span>
                </div>

                <h2 className="about-cinematic-item text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-none">
                  MOHAMED{' '}
                  <span className="bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500 bg-clip-text text-transparent">
                    HASSAN
                  </span>
                </h2>

                <p className="about-cinematic-item text-xs sm:text-sm font-mono text-amber-300 mt-1.5">
                  Front-End Developer (React / Next.js / TypeScript)
                </p>

                <p className="about-cinematic-item text-xs sm:text-sm text-zinc-300 font-light leading-relaxed mt-3">
                  Front-End Developer with nearly 2 years of experience building production-ready React and Next.js applications, including data-driven dashboards, interactive 3D real estate experiences, and AI-powered features.
                </p>

                <div className="about-cinematic-item flex flex-wrap justify-center lg:justify-start gap-2 mt-3.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-amber-500/20 text-[11px] font-mono text-zinc-300">
                    <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
                    B.Sc. Computer Science
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-amber-500/20 text-[11px] font-mono text-zinc-300">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    Nearly 2 Yrs Exp • Worldwide
                  </span>
                </div>

                <div className="about-cinematic-item flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mt-4 pt-4 border-t border-amber-500/20">
                  <button
                    onClick={copyEmail}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-[11px] sm:text-xs font-mono text-amber-300 transition-colors cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate max-w-[165px] sm:max-w-none">{CONTACT.email}</span>
                    {copiedEmail ? <Check className="w-3 h-3 text-amber-400" /> : <Copy className="w-3 h-3 text-zinc-400" />}
                  </button>

                  <a
                    href={`tel:${CONTACT.phone}`}
                    title="Call"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-[11px] sm:text-xs font-mono text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-amber-400" />
                    <span>{CONTACT.phone}</span>
                  </a>

                  <a
                    href={`https://wa.me/2${CONTACT.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    title="WhatsApp"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-[11px] sm:text-xs font-mono text-amber-300 transition-colors"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 text-amber-400" />
                    <span>WhatsApp • {CONTACT.whatsapp}</span>
                  </a>

                  <a
                    href={CONTACT.github}
                    target="_blank"
                    rel="noreferrer"
                    title="GitHub"
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-zinc-300 hover:text-white transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>

                  <a
                    href={CONTACT.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    title="LinkedIn"
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-zinc-300 hover:text-amber-400 transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* STAGE 3: DUAL SYNCHRONIZED GOLDEN APERTURE LASER BLADES */}
        <div
          ref={topLaserBladeRef}
          style={{ top: '50%' }}
          className="absolute left-0 right-0 -translate-y-1/2 z-45 pointer-events-none opacity-0 scale-x-0"
        >
          <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-amber-300 to-transparent shadow-[0_0_24px_#f59e0b,0_0_12px_#ffffff]" />
        </div>

        <div
          ref={bottomLaserBladeRef}
          style={{ top: '50%' }}
          className="absolute left-0 right-0 -translate-y-1/2 z-45 pointer-events-none opacity-0 scale-x-0"
        >
          <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-amber-300 to-transparent shadow-[0_0_24px_#f59e0b,0_0_12px_#ffffff]" />
        </div>
      </div>

      {/* SCROLL RUNWAY FOR HERO -> ABOUT TRANSITION (Zero GSAP pin-spacer!) */}
      <div ref={portalRunwayRef} className="relative h-[140vh] pointer-events-none select-none">
        <div id="about" className="absolute top-[115vh] pointer-events-none" />
      </div>
    </>
  );
}
