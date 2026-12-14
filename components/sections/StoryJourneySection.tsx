'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layers, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CHAPTER_IMAGES = {
  spatial: '/diva.webp',
  kinetic: '/zentry.webp',
  production: '/seen.webp',
};

export default function StoryJourneySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const travelerRef = useRef<HTMLDivElement | null>(null);

  // Actual DOM slots in the vertical chapters that the image physically travels between
  const slot1Ref = useRef<HTMLDivElement | null>(null);
  const slot2Ref = useRef<HTMLDivElement | null>(null);
  const slot3Ref = useRef<HTMLDivElement | null>(null);

  // Layered screens inside the single traveling frame
  const img1Ref = useRef<HTMLImageElement | null>(null);
  const img2Ref = useRef<HTMLImageElement | null>(null);
  const img3Ref = useRef<HTMLImageElement | null>(null);
  const scanBeamRef = useRef<HTMLDivElement | null>(null);

  // Curved golden SVG flight path connecting Slot 1 -> Slot 2 -> Slot 3
  const flightSvgRef = useRef<SVGSVGElement | null>(null);
  const flightPathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const traveler = travelerRef.current;
    const s1 = slot1Ref.current;
    const s2 = slot2Ref.current;
    const s3 = slot3Ref.current;
    if (!section || !traveler || !s1 || !s2 || !s3) return;

    interface SlotPose {
      x: number;
      y: number;
      scale: number;
      cx: number;
      cy: number;
    }

    let baseW = 460;
    let baseH = 287.5;
    let pose1: SlotPose = { x: 0, y: 0, scale: 1, cx: 0, cy: 0 };
    let pose2: SlotPose = { x: 0, y: 0, scale: 1, cx: 0, cy: 0 };
    let pose3: SlotPose = { x: 0, y: 0, scale: 1, cx: 0, cy: 0 };
    let pathTotalLength = 1;

    const measureGeometry = () => {
      const secRect = section.getBoundingClientRect();
      const r1 = s1.getBoundingClientRect();
      const r2 = s2.getBoundingClientRect();
      const r3 = s3.getBoundingClientRect();

      baseW = Math.max(r1.width, 200);
      baseH = Math.max(r1.height, 125);

      // Sync traveler's intrinsic pixel size to Slot 1 so GPU scale handles Slot 2 & 3 seamlessly
      traveler.style.width = `${baseW}px`;
      traveler.style.height = `${baseH}px`;

      const toPose = (rect: DOMRect): SlotPose => {
        const cx = rect.left - secRect.left + rect.width / 2;
        const cy = rect.top - secRect.top + rect.height / 2;
        return {
          x: cx - baseW / 2,
          y: cy - baseH / 2,
          scale: rect.width / baseW,
          cx,
          cy,
        };
      };

      pose1 = toPose(r1);
      pose2 = toPose(r2);
      pose3 = toPose(r3);

      // Draw curved architectural flight path between the 3 slots
      if (flightSvgRef.current && flightPathRef.current) {
        const w = Math.max(secRect.width, 1);
        const h = Math.max(secRect.height, 1);
        flightSvgRef.current.setAttribute('viewBox', `0 0 ${w} ${h}`);

        const mid12Y = (pose1.cy + pose2.cy) / 2;
        const mid23Y = (pose2.cy + pose3.cy) / 2;
        const d = `M ${pose1.cx} ${pose1.cy} C ${pose1.cx} ${mid12Y}, ${pose2.cx} ${mid12Y}, ${pose2.cx} ${pose2.cy} C ${pose2.cx} ${mid23Y}, ${pose3.cx} ${mid23Y}, ${pose3.cx} ${pose3.cy}`;
        flightPathRef.current.setAttribute('d', d);

        pathTotalLength = Math.max(flightPathRef.current.getTotalLength(), 1);
        flightPathRef.current.style.strokeDasharray = `${pathTotalLength}`;
        flightPathRef.current.style.strokeDashoffset = `${pathTotalLength}`;
      }
    };

    const ctx = gsap.context(() => {
      const easeFlight = gsap.parseEase('power2.inOut');
      const proxy = { p: 0 };

      const applyJourney = (p: number) => {
        const isDesktop = window.innerWidth >= 1024;

        // 4 clean segments along vertical scroll:
        // 0.00 -> 0.08 : Docked in Chapter 1 Slot (Right)
        // 0.08 -> 0.44 : Smooth diagonal descent & glide into Chapter 2 Slot (Left)
        // 0.44 -> 0.56 : Docked comfortably in Chapter 2 Slot
        // 0.56 -> 0.94 : Smooth diagonal descent & expansion into Chapter 3 Panorama Slot (Center)
        // 0.94 -> 1.00 : Settled in Chapter 3 Panorama Slot
        const leg1 = easeFlight(gsap.utils.clamp(0, 1, (p - 0.08) / 0.36));
        const leg2 = easeFlight(gsap.utils.clamp(0, 1, (p - 0.56) / 0.38));

        let x = pose1.x;
        let y = pose1.y;
        let scale = pose1.scale;
        let rotY = isDesktop ? -7 : 0;
        let rotZ = 0;

        if (p <= 0.5) {
          x = gsap.utils.interpolate(pose1.x, pose2.x, leg1);
          y = gsap.utils.interpolate(pose1.y, pose2.y, leg1);
          scale = gsap.utils.interpolate(pose1.scale, pose2.scale, leg1);
          // Slight dynamic mid-flight tilt during diagonal descent
          const flightArc = Math.sin(leg1 * Math.PI);
          rotY = isDesktop ? gsap.utils.interpolate(-7, 8, leg1) : 0;
          rotZ = isDesktop ? -flightArc * 3.5 : flightArc * 2.5;
        } else {
          x = gsap.utils.interpolate(pose2.x, pose3.x, leg2);
          y = gsap.utils.interpolate(pose2.y, pose3.y, leg2);
          scale = gsap.utils.interpolate(pose2.scale, pose3.scale, leg2);
          const flightArc = Math.sin(leg2 * Math.PI);
          rotY = isDesktop ? gsap.utils.interpolate(8, 0, leg2) : 0;
          rotZ = isDesktop ? flightArc * 3 : -flightArc * 2;
        }

        gsap.set(traveler, {
          x,
          y,
          scale,
          rotateY: rotY,
          rotateZ: rotZ,
          transformPerspective: 1300,
          force3D: true,
        });

        // Crossfade internal showcase images cleanly mid-flight
        const img2Op = gsap.utils.clamp(0, 1, (p - 0.16) / 0.22);
        const img3Op = gsap.utils.clamp(0, 1, (p - 0.64) / 0.22);
        if (img1Ref.current) gsap.set(img1Ref.current, { opacity: 1 });
        if (img2Ref.current) gsap.set(img2Ref.current, { opacity: img2Op });
        if (img3Ref.current) gsap.set(img3Ref.current, { opacity: img3Op });

        // Golden scan glint during flight transitions
        if (scanBeamRef.current) {
          const beam =
            Math.sin(gsap.utils.clamp(0, 1, (p - 0.12) / 0.28) * Math.PI) +
            Math.sin(gsap.utils.clamp(0, 1, (p - 0.6) / 0.28) * Math.PI);
          gsap.set(scanBeamRef.current, {
            opacity: Math.min(1, beam) * 0.75,
            xPercent: -90 + ((p * 280) % 200),
            force3D: true,
          });
        }

        // Trace golden trajectory line cleanly alongside descent
        if (flightPathRef.current) {
          const trail = gsap.utils.clamp(0, 1, (p - 0.06) / 0.88);
          flightPathRef.current.style.strokeDashoffset = `${pathTotalLength * (1 - trail)}`;
        }
      };

      measureGeometry();
      applyJourney(0);

      // Subtle chapter copy entrance triggers
      gsap.utils.toArray<HTMLElement>('.story-copy-block').forEach((block) => {
        gsap.fromTo(
          block,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 80%',
              refreshPriority: 2,
              once: true,
            },
          }
        );
      });

      gsap.to(proxy, {
        p: 1,
        ease: 'none',
        onUpdate: () => applyJourney(proxy.p),
        scrollTrigger: {
          trigger: section,
          start: 'top 25%',
          end: 'bottom 80%',
          scrub: 0.3,
          refreshPriority: 2,
          invalidateOnRefresh: true,
          onRefresh: () => {
            measureGeometry();
            applyJourney(proxy.p);
          },
        },
      });
    }, section);

    const resizeObs = new ResizeObserver(() => {
      measureGeometry();
      ScrollTrigger.refresh();
    });
    resizeObs.observe(section);

    return () => {
      resizeObs.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative z-[43] isolate w-full bg-[#000000] text-white py-28 md:py-36 px-5 sm:px-8 md:px-14 lg:px-24 overflow-x-clip select-none border-t border-amber-500/20"
    >
      {/* Subtle Radial Obsidian/Gold Atmospheric Lighting (Zero CSS blur) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 75% 18%, rgba(245,158,11,0.08) 0%, transparent 45%), radial-gradient(circle at 25% 52%, rgba(245,158,11,0.08) 0%, transparent 45%), radial-gradient(circle at 50% 88%, rgba(245,158,11,0.09) 0%, transparent 48%)',
        }}
      />

      {/* Curved Golden SVG Trajectory Connecting Slots 1 -> 2 -> 3 */}
      <svg
        ref={flightSvgRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-45"
        preserveAspectRatio="none"
      >
        <path
          ref={flightPathRef}
          d="M 0 0"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDashoffset="0"
        />
      </svg>

      {/* ================= PERSISTENT TRAVELING SHOWCASE FRAME ================= */}
      {/* Moves physically down the section alongside scroll from Slot 1 -> Slot 2 -> Slot 3 */}
      <div
        ref={travelerRef}
        style={{ transformOrigin: 'center center' }}
        className="absolute top-0 left-0 z-20 rounded-3xl p-2 bg-gradient-to-b from-amber-300/65 via-zinc-700/45 to-zinc-900 border border-amber-400/60 shadow-[0_28px_75px_rgba(0,0,0,0.95),0_0_35px_rgba(245,158,11,0.16)] pointer-events-none will-change-transform"
      >
        <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#060608]">
          <img
            ref={img1Ref}
            src={CHAPTER_IMAGES.spatial}
            alt="Spatial 3D Platform"
            loading="eager"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          <img
            ref={img2Ref}
            src={CHAPTER_IMAGES.kinetic}
            alt="Kinetic Motion UI"
            loading="eager"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-top opacity-0"
          />
          <img
            ref={img3Ref}
            src={CHAPTER_IMAGES.production}
            alt="Production Architecture"
            loading="eager"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-top opacity-0"
          />
          <div
            ref={scanBeamRef}
            className="absolute inset-y-0 w-32 bg-gradient-to-r from-transparent via-amber-200/40 to-transparent skew-x-[-20deg] pointer-events-none opacity-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15 pointer-events-none" />
        </div>
      </div>

      {/* ================= SECTION CONTENT FLOW ================= */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Top Section Banner */}
        <div className="mb-16 md:mb-24 pb-8 border-b border-amber-500/15 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 font-mono text-xs tracking-[0.2em] uppercase mb-4 shadow-[0_0_20px_rgba(245,158,11,0.15)]">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              <span>05 // INTERACTIVE STORYFLOW</span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none text-white">
              FROM CONCEPT TO{' '}
              <span className="bg-linear-to-r from-amber-100 via-amber-300 to-amber-500 bg-clip-text text-transparent">
                MOTION
              </span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-mono text-zinc-400 max-w-md">
            Scroll down through each stage — watch the live preview descend and dock smoothly across chapters.
          </p>
        </div>

        {/* CHAPTER 1: CONTENT LEFT • VISUAL SLOT 1 RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-28 md:mb-40">
          <div className="story-copy-block lg:col-span-6 space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/35 text-amber-300 font-mono text-[10px] tracking-[0.2em] uppercase">
              Stage 01 // Spatial Architecture
            </span>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              IMMERSIVE{' '}
              <span className="bg-linear-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                3D INTERFACES
              </span>
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed max-w-xl">
              Engineering interactive real estate twins, vector SVG floor plans, and WebGL virtual tours calibrated for instant responsiveness on desktop and mobile.
            </p>
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-mono text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Three.js &amp; Custom GLSL Shaders</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-mono text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>360° Panoee &amp; Interactive Unit Maps</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div
              ref={slot1Ref}
              className="relative w-full max-w-[520px] aspect-[16/10] rounded-3xl border border-dashed border-amber-500/25 bg-[#060608]/40"
            >
              <span className="absolute -top-2 -left-2 text-amber-400/70 text-xs font-mono">⌜</span>
              <span className="absolute -top-2 -right-2 text-amber-400/70 text-xs font-mono">⌝</span>
              <span className="absolute -bottom-2 -left-2 text-amber-400/70 text-xs font-mono">⌞</span>
              <span className="absolute -bottom-2 -right-2 text-amber-400/70 text-xs font-mono">⌟</span>
            </div>
          </div>
        </div>

        {/* CHAPTER 2: VISUAL SLOT 2 LEFT • CONTENT RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-28 md:mb-40">
          <div className="lg:col-span-6 order-2 lg:order-1 flex justify-center lg:justify-start">
            <div
              ref={slot2Ref}
              className="relative w-full max-w-130 aspect-16/10 rounded-3xl border border-dashed border-amber-500/25 bg-[#060608]/40"
            >
              <span className="absolute -top-2 -left-2 text-amber-400/70 text-xs font-mono">⌜</span>
              <span className="absolute -top-2 -right-2 text-amber-400/70 text-xs font-mono">⌝</span>
              <span className="absolute -bottom-2 -left-2 text-amber-400/70 text-xs font-mono">⌞</span>
              <span className="absolute -bottom-2 -right-2 text-amber-400/70 text-xs font-mono">⌟</span>
            </div>
          </div>

          <div className="story-copy-block lg:col-span-6 order-1 lg:order-2 space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/35 text-amber-300 font-mono text-[10px] tracking-[0.2em] uppercase">
              Stage 02 // Scroll Choreography
            </span>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              FLUID MOTION{' '}
              <span className="bg-linear-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                WITHOUT JANK
              </span>
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed max-w-xl">
              Every transition runs purely on GPU transforms synchronized with GSAP ScrollTrigger — creating seamless storytelling across viewports.
            </p>
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-mono text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>60–120FPS Hardware Composited Transforms</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-mono text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Bidirectional Reversible Scroll Timing</span>
              </div>
            </div>
          </div>
        </div>

        {/* CHAPTER 3: CENTERED FINALE • EXPANDED VISUAL SLOT 3 BELOW */}
        <div className="flex flex-col items-center text-center">
          <div className="story-copy-block max-w-2xl space-y-4 mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/45 text-amber-300 font-mono text-[10px] tracking-[0.2em] uppercase">
              Stage 03 // Production Scale
            </span>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              DELIVERED FOR{' '}
              <span className="bg-linear-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                REAL-WORLD USERS
              </span>
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              Scalable Next.js platforms backed by clean TypeScript contracts, real-time cloud backends, and automated verification.
            </p>
          </div>

          <div
            ref={slot3Ref}
            className="relative w-full max-w-170 aspect-16/10 rounded-3xl border border-dashed border-amber-500/30 bg-[#060608]/40"
          >
            <span className="absolute -top-2 -left-2 text-amber-400/70 text-xs font-mono">⌜</span>
            <span className="absolute -top-2 -right-2 text-amber-400/70 text-xs font-mono">⌝</span>
            <span className="absolute -bottom-2 -left-2 text-amber-400/70 text-xs font-mono">⌞</span>
            <span className="absolute -bottom-2 -right-2 text-amber-400/70 text-xs font-mono">⌟</span>
          </div>
        </div>
      </div>
    </section>
  );
}
