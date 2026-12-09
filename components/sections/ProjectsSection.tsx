'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, FolderGit2, Lock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export interface ProjectCardItem {
  id: string;
  title: string;
  subtitle: string;
  img: string;
  url: string;
  note: string;
}

const PROJECTS: ProjectCardItem[] = [
  {
    id: 'diva',
    title: 'Diva 3D',
    subtitle: 'Next.js • Panoee 360°',
    img: '/diva.webp',
    url: 'https://diva-topaz-mu.vercel.app',
    note: '',
  },
  {
    id: 'seen',
    title: 'SEEN KV',
    subtitle: 'Next.js • Canvas • RBAC',
    img: '/seen.webp',
    url: 'https://seenkv.com/en',
    note: '',
  },
  {
    id: 'ousketch',
    title: 'Ousketch',
    subtitle: 'Expo • RN • Supabase',
    img: '/ousketch.webp',
    url: 'https://ousketch.com/',
    note: '',
  },
  {
    id: 'awwwards',
    title: 'Awwwards UI',
    subtitle: 'React • Tailwind • GSAP',
    img: '/zentry.webp',
    url: 'https://awwwords-winning-website.vercel.app/',
    note: '',
  },
  {
    id: 'brand-agency',
    title: 'Brand Agency',
    subtitle: 'React • Tailwind • GSAP',
    img: '/cocktail.webp',
    url: 'https://gsap-cocktails-vert-gamma.vercel.app/',
    note: '',
  },
  {
    id: 'byload',
    title: 'Byload UAE',
    subtitle: 'React • Tailwind CSS',
    img: '/Byload.webp',
    url: 'https://byload-uae.com/',
    note: '',
  },
  {
    id: 'techyardhub',
    title: 'Tech Yard Hub',
    subtitle: 'React • Tailwind CSS',
    img: '/Tech.webp',
    url: 'https://techyardhub.com/',
    note: '',
  },
  {
    id: 'swtyw',
    title: 'SWTYW',
    subtitle: 'Next.js • Tailwind CSS',
    img: '/swtyw.webp',
    url: 'https://swtyweg.com',
    note: '',
  },
  {
    id: 'telmeez',
    title: 'Telmeez',
    subtitle: 'Next.js • Tailwind CSS',
    img: '/telmeez.webp',
    url: 'https://telmeez-platform.vercel.app/',
    note: '',
  },
  {
    id: 'dfm-analyzer',
    title: 'DFM Analyzer',
    subtitle: 'React • AI Model • Clerk',
    img: '/DFM.webp',
    url: 'https://dfm-analyzer.vercel.app/',
    note: 'Private project — public access is not available',
  },
  {
    id: 'baumann',
    title: 'Baumann',
    subtitle: 'React • Strapi • AI Model',
    img: '/baumann.webp',
    url: '#',
    note: 'Private project — public access is not available',
  },
  {
    id: 'playo-estimator',
    title: 'Playo Estimator',
    subtitle: 'Next.js • Supabase',
    img: '/playo_estimator.webp',
    url: '#',
    note: 'Private project — public access is not available',
  },
  {
    id: 'dashboard-tech',
    title: 'Admin Dashboard',
    subtitle: 'React • Tailwind CSS',
    img: '/dashbordTech.webp',
    url: '#',
    note: 'Private project — public access is not available',
  },
  {
    id: 'jsdesign',
    title: 'JsDesign',
    subtitle: 'HTML5 • CSS3 • JavaScript',
    img: '/swaping.webp',
    url: 'https://2mohamedhssan.github.io/First-JsDesign/',
    note: '',
  },
  {
    id: 'dashboard-ui',
    title: 'Dashboard UI',
    subtitle: 'HTML5 • CSS3',
    img: '/dashbord.webp',
    url: 'https://2mohamedhssan.github.io/Dashboard-Design/index.html',
    note: '',
  },
  {
    id: 'awesome-design',
    title: 'Design Showcase',
    subtitle: 'HTML5 • CSS3',
    img: '/tempthree.webp',
    url: 'https://2mohamedhssan.github.io/Awesome-Design/',
    note: '',
  },
  {
    id: 'my-portfolio',
    title: 'myPortfolio',
    subtitle: 'Next.js • Tailwind UI',
    img: '/newportoflio.webp',
    url: 'https://portfolio-v418.vercel.app/',
    note: '',
  },
];

export default function ProjectsSection() {
  const trackRef = useRef<HTMLElement | null>(null);
  const bgWordRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const cardsStageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const metaRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const total = PROJECTS.length;
    const mid = (total - 1) / 2;

    const ctx = gsap.context(() => {
      const enterEase = gsap.parseEase('power3.out');
      const fanEase = gsap.parseEase('power2.out');
      const flatEase = gsap.parseEase('power3.inOut');
      const proxy = { p: 0 };

      const applyFrame = (p: number) => {
        const vw = window.innerWidth;
        const isMobile = vw < 640;
        const isTablet = vw >= 640 && vw < 1024;

        // 5 synchronized phases starting cleanly once Projects reaches the viewport top (start: 'top 15%'):
        // 0.00 -> 0.18 : Cards rise smoothly from bottom with staggered fade-up into stepped cascade
        // 0.18 -> 0.42 : Unfold stepped cascade into polar circular arc
        // 0.42 -> 0.65 : Flatten arc into horizontal lineup & align start edge to Project 1
        // 0.55 -> 0.66 : Reveal project titles & tech stack cleanly
        // 0.65 -> 1.00 : Glide horizontally across the full lineup until all 17 projects are shown
        const fanPhase = fanEase(gsap.utils.clamp(0, 1, (p - 0.18) / 0.24));
        const flatPhase = flatEase(gsap.utils.clamp(0, 1, (p - 0.42) / 0.23));
        const textPhase = gsap.utils.clamp(0, 1, (p - 0.55) / 0.11);
        const panPhase = gsap.utils.clamp(0, 1, (p - 0.65) / 0.35);

        const radius = isMobile ? 280 : isTablet ? 460 : 620;
        const maxAngle = isMobile ? 0.84 : 1.02;
        const cardWidth = isMobile ? 124 : isTablet ? 156 : 172;
        const rowSpacing = isMobile
          ? 144
          : isTablet
          ? 180
          : Math.max(Math.min(vw * 0.145, 204), 192);
        const stepGap = isMobile ? 5.5 : isTablet ? 6.5 : 7.5;

        // Exact horizontal overflow math so panning reveals Project #1 -> Project #17 edge-to-edge
        const safeMargin = isMobile ? 20 : 56;
        const halfContentSpan = mid * rowSpacing + cardWidth * 0.5;
        const halfViewportSpan = Math.max(vw * 0.5 - safeMargin, cardWidth * 0.5);
        const maxPanOffset = Math.max(0, halfContentSpan - halfViewportSpan);

        const stagePanX = flatPhase * maxPanOffset * (1 - 2 * panPhase);

        if (cardsStageRef.current) {
          gsap.set(cardsStageRef.current, {
            x: stagePanX,
            force3D: true,
          });
        }

        if (bgWordRef.current) {
          gsap.set(bgWordRef.current, {
            scale: 1.12 - flatPhase * 0.14,
            x: stagePanX * 0.1,
            opacity: 0.04 + Math.min(1, p * 3) * 0.045,
            force3D: true,
          });
        }

        cardRefs.current.forEach((card, i) => {
          if (!card) return;
          const norm = (i - mid) / Math.max(mid, 1);

          // Smooth bottom-to-top staggered fade-up inside the viewport (0.00 -> 0.18)
          const cardEnterRaw = gsap.utils.clamp(0, 1, (p - i * 0.0065) / 0.08);
          const cardEnter = enterEase(cardEnterRaw);

          // Stepped Cascade Pose balanced inside middle flex slot (never hits top header!)
          const cascadeStartY = (mid - i) * stepGap + 18;
          const cascadeScale = 0.96 - i * 0.016;
          const enterDropY = (1 - cardEnter) * 165;

          const angle = norm * maxAngle * fanPhase;
          const arcX = Math.sin(angle) * radius * fanPhase;
          const arcY =
            gsap.utils.interpolate(cascadeStartY, (1 - Math.cos(angle)) * radius * 0.42, fanPhase) +
            enterDropY;
          const arcRot = (angle * 180) / Math.PI;

          const rowX = (i - mid) * rowSpacing;

          const x = gsap.utils.interpolate(arcX, rowX, flatPhase);
          const y = gsap.utils.interpolate(arcY, 0, flatPhase);
          const rotation = gsap.utils.interpolate(arcRot, 0, flatPhase);
          const preFlatScale = gsap.utils.interpolate(
            0.88 + cardEnter * (cascadeScale - 0.88),
            0.93,
            fanPhase
          );
          const scale = gsap.utils.interpolate(preFlatScale, 1, flatPhase);

          gsap.set(card, {
            x,
            y,
            rotation,
            scale,
            opacity: cardEnter,
            zIndex: total + 12 - i,
            force3D: true,
          });

          const meta = metaRefs.current[i];
          if (meta) {
            gsap.set(meta, {
              opacity: textPhase,
              y: (1 - textPhase) * 12,
              force3D: true,
            });
          }
        });
      };

      applyFrame(0);

      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: track,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      gsap.to(proxy, {
        p: 1,
        ease: 'none',
        onUpdate: () => applyFrame(proxy.p),
        scrollTrigger: {
          trigger: track,
          start: 'top 15%',
          end: 'bottom bottom',
          scrub: 0.35,
          refreshPriority: 3,
          invalidateOnRefresh: true,
        },
      });
    }, track);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={trackRef}
      className="relative z-40 isolate w-full h-[460vh] bg-[#000000] text-white border-t border-amber-500/20 select-none"
    >
      {/* Flex-Column Sticky Stage ensures Header, Cards Stage, and Footer Pill NEVER overlap */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-16 sm:pt-20 pb-6 sm:pb-8">
        {/* Subtle Radial Obsidian/Gold Stage Backlight */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 70% 50% at 50% 52%, rgba(245,158,11,0.1) 0%, transparent 72%)',
          }}
        />

        {/* Oversized Background Typography Watermark */}
        <div
          ref={bgWordRef}
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        >
          <span className="font-black text-[18vw] sm:text-[15.5vw] tracking-tighter leading-none text-white whitespace-nowrap">
            PROJECTS
          </span>
        </div>

        {/* 1. DEDICATED TOP HEADER ZONE */}
        <div
          ref={headerRef}
          className="relative z-20 shrink-0 px-6 text-center pointer-events-none"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 font-mono text-[10px] tracking-[0.22em] uppercase mb-2 shadow-[0_0_20px_rgba(245,158,11,0.15)]">
            <FolderGit2 className="w-3 h-3 text-amber-400" />
            <span>04 // ENGINEERED PROJECTS</span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-none text-white">
            ENGINEERED{' '}
            <span className="bg-linear-to-r from-amber-100 via-amber-300 to-amber-500 bg-clip-text text-transparent">
              PROJECTS
            </span>
          </h2>
        </div>

        {/* 2. DEDICATED CENTER POLAR ARC & LINEUP CARDS ZONE */}
        <div
          ref={cardsStageRef}
          className="relative z-10 flex-1 w-full flex items-center justify-center will-change-transform"
        >
          {PROJECTS.map((item, i) => {
            const hasPublicUrl = item.url !== '#';
            const isRestricted = Boolean(item.note);

            return (
              <a
                key={item.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                href={hasPublicUrl ? item.url : undefined}
                target={hasPublicUrl ? '_blank' : undefined}
                rel={hasPublicUrl ? 'noreferrer' : undefined}
                title={item.note || `Open ${item.title}`}
                onClick={!hasPublicUrl ? (e) => e.preventDefault() : undefined}
                className={`group absolute w-[124px] sm:w-[156px] md:w-[172px] flex flex-col items-center will-change-transform ${
                  hasPublicUrl ? 'cursor-pointer' : 'cursor-default'
                }`}
              >
                {/* Sleek Showcase Frame (lifts smoothly upward on hover instead of scaling image) */}
                <div className="relative w-full aspect-[3/4] rounded-[18px] sm:rounded-[20px] p-1.5 bg-gradient-to-b from-amber-300/60 via-zinc-700/40 to-zinc-900 border border-amber-500/40 border-t-amber-300/80 group-hover:border-amber-300 group-hover:-translate-y-4 sm:group-hover:-translate-y-5 group-hover:shadow-[0_16px_40px_rgba(245,158,11,0.22),0_26px_60px_rgba(0,0,0,0.98)] shadow-[0_-8px_25px_rgba(0,0,0,0.85),0_22px_50px_rgba(0,0,0,0.95)] transition-[transform,border-color,box-shadow] duration-300 ease-out will-change-transform">
                  <div className="relative w-full h-full rounded-[13px] sm:rounded-[15px] overflow-hidden bg-[#060608]">
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover object-top select-none"
                    />
                    <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-200/80 to-transparent pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/15 pointer-events-none" />
                    <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/80 border border-amber-400/40 text-amber-300 group-hover:bg-amber-400 group-hover:text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                      {!hasPublicUrl || isRestricted ? (
                        <Lock className="w-3 h-3" />
                      ) : (
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </div>
                </div>

                {/* Clean Project Title & Tech Subtitle Only (No Color Dots) */}
                <div
                  ref={(el) => {
                    metaRefs.current[i] = el;
                  }}
                  className="mt-3 text-center opacity-0 whitespace-nowrap pointer-events-none"
                >
                  <div className="text-xs sm:text-sm font-black text-white tracking-tight group-hover:text-amber-300 transition-colors flex items-center justify-center gap-1">
                    {isRestricted && <Lock className="w-3 h-3 text-amber-400 shrink-0" />}
                    <span>{item.title}</span>
                  </div>
                  <div className="text-[10px] font-mono text-zinc-400 mt-0.5">
                    {item.subtitle}
                  </div>
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
