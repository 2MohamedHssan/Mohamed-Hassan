'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import {
  FolderGit2,
  ArrowUpRight,
  Lock,
  Globe,
  ChevronLeft,
  ChevronRight,
  Layers,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export interface ProjectItem {
  id: string;
  url: string;
  tools: string[];
  imgsrc: string;
  pname: string;
  category: 'Nextjs' | 'Reactjs' | 'Expo' | 'JavaScript' | 'HTML&CSS';
  note: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'baumann',
    url: '#',
    tools: ['React.js', 'Tailwind', 'Strapi', 'AI Model'],
    imgsrc: '/baumann.webp',
    pname: 'Baumann',
    category: 'Reactjs',
    note: 'Private project — public access is not available',
  },
  {
    id: 'seen',
    url: 'https://seenkv.com/en',
    tools: ['Next.js', 'Tailwind', 'Canvas', 'Backend integration', 'RBAC'],
    imgsrc: '/seen.webp',
    pname: 'SEEN',
    category: 'Nextjs',
    note: '',
  },
  {
    id: 'diva',
    url: 'https://diva-topaz-mu.vercel.app',
    tools: ['Next.js', 'Tailwind', 'Panoee', 'Interactive 360 viewer'],
    imgsrc: '/diva.webp',
    pname: 'Diva',
    category: 'Nextjs',
    note: '',
  },
  {
    id: 'ousketch',
    url: 'https://ousketch.com/',
    tools: ['Expo', 'React Native', 'Nativewind', 'Supabase'],
    imgsrc: '/ousketch.webp',
    pname: 'Ousketch',
    category: 'Expo',
    note: '',
  },
  {
    id: 'techyardhub',
    url: 'https://techyardhub.com/',
    tools: ['React.js', 'Tailwind'],
    imgsrc: '/Tech.webp',
    pname: 'TECH YARD HUB',
    category: 'Reactjs',
    note: '',
  },
  {
    id: 'swtyw',
    url: 'https://swtyweg.com',
    tools: ['Next.js', 'Tailwind'],
    imgsrc: '/swtyw.webp',
    pname: 'SWTYW',
    category: 'Nextjs',
    note: '',
  },
  {
    id: 'playo-estimator',
    url: '#',
    tools: ['Next.js', 'Tailwind', 'Supabase'],
    imgsrc: '/playo_estimator.webp',
    pname: 'Playo Estimator',
    category: 'Nextjs',
    note: 'Private project — public access is not available',
  },
  {
    id: 'brand-agency',
    url: 'https://gsap-cocktails-vert-gamma.vercel.app/',
    tools: ['React.js', 'Tailwind', 'GSAP'],
    imgsrc: '/cocktail.webp',
    pname: 'BRAND AGENCY',
    category: 'Reactjs',
    note: '',
  },
  {
    id: 'byload',
    url: 'https://byload-uae.com/',
    tools: ['React.js', 'Tailwind'],
    imgsrc: '/Byload.webp',
    pname: 'Byload',
    category: 'Reactjs',
    note: '',
  },
  {
    id: 'dashboard-tech',
    url: '#',
    tools: ['React.js', 'Tailwind'],
    imgsrc: '/dashbordTech.webp',
    pname: 'Dashboard',
    category: 'Reactjs',
    note: 'Private project — public access is not available',
  },
  {
    id: 'dfm-analyzer',
    url: 'https://dfm-analyzer.vercel.app/',
    tools: ['React.js', 'Tailwind', 'AI Model', 'Clerk'],
    imgsrc: '/DFM.webp',
    pname: 'DFM Analyzer',
    category: 'Reactjs',
    note: 'Private project — public access is not available',
  },
  {
    id: 'jsdesign',
    url: 'https://2mohamedhssan.github.io/First-JsDesign/',
    tools: ['HTML5', 'CSS3', 'JavaScript'],
    imgsrc: '/swaping.webp',
    pname: 'JsDesign',
    category: 'JavaScript',
    note: '',
  },
  {
    id: 'awwwards-winning',
    url: 'https://awwwords-winning-website.vercel.app/',
    tools: ['React', 'TailwindCss', 'GSAP'],
    imgsrc: '/zentry.webp',
    pname: 'Awwwards Winning',
    category: 'Reactjs',
    note: '',
  },
  {
    id: 'dashboard-ui',
    url: 'https://2mohamedhssan.github.io/Dashboard-Design/index.html',
    tools: ['HTML5', 'CSS3'],
    imgsrc: '/dashbord.webp',
    pname: 'Dashboard',
    category: 'HTML&CSS',
    note: '',
  },
  {
    id: 'awesome-design',
    url: 'https://2mohamedhssan.github.io/Awesome-Design/',
    tools: ['HTML5', 'CSS3'],
    imgsrc: '/tempthree.webp',
    pname: 'Design',
    category: 'HTML&CSS',
    note: '',
  },
  {
    id: 'telmeez',
    url: 'https://telmeez-platform.vercel.app/',
    tools: ['Next.js', 'Tailwind'],
    imgsrc: '/telmeez.webp',
    pname: 'Telmeez',
    category: 'Nextjs',
    note: '',
  },
  {
    id: 'my-portfolio',
    url: 'https://portfolio-v418.vercel.app/',
    tools: ['Next.js', 'Tailwind'],
    imgsrc: '/newportoflio.webp',
    pname: 'myPortfolio',
    category: 'Nextjs',
    note: '',
  },
];

const CATEGORIES = ['All', 'Nextjs', 'Reactjs', 'Expo', 'JavaScript', 'HTML&CSS'] as const;

function getDomainLabel(url: string): string {
  if (!url || url === '#') return 'private-internal.sys';
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

// Graceful preview surface: renders project screenshot when present in /public, or sleek obsidian CAD preview fallback
function ProjectPreviewSurface({
  project,
  className = '',
  compact = false,
}: {
  project: ProjectItem;
  className?: string;
  compact?: boolean;
}) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project.imgsrc]);

  const domain = getDomainLabel(project.url);
  const isPrivate = Boolean(project.note) || project.url === '#';

  return (
    <div className={`relative w-full h-full bg-[#050507] overflow-hidden ${className}`}>
      {!imgError ? (
        <Image
          src={project.imgsrc}
          alt={project.pname}
          fill
          sizes={
            compact
              ? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
              : '(max-width: 1024px) 100vw, 58vw'
          }
          priority={!compact}
          onError={() => setImgError(true)}
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#060609]">
          {/* Subtle Architectural Grid */}
          <div
            className="absolute inset-0 opacity-[0.08] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(rgba(245, 158, 11, 0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(245, 158, 11, 0.35) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(245,158,11,0.14) 0%, transparent 65%)',
            }}
          />

          {/* Top Fake Browser Chrome */}
          <div className="relative z-10 flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400/80" />
              <span className="w-2 h-2 rounded-full bg-white/25" />
              <span className="w-2 h-2 rounded-full bg-white/25" />
            </div>
            <span className="text-[10px] font-mono text-zinc-400 truncate max-w-45">
              {domain}
            </span>
          </div>

          {/* Center Display Monogram & Name */}
          <div className="relative z-10 my-auto text-center px-2">
            <span className="block font-mono text-[10px] tracking-[0.25em] uppercase text-amber-400/90 mb-1">
              {project.category} // BUILD
            </span>
            <div
              className={`font-black tracking-tight text-white uppercase leading-tight ${
                compact ? 'text-xl sm:text-2xl' : 'text-3xl sm:text-4xl'
              }`}
            >
              {project.pname}
            </div>
          </div>

          {/* Bottom Status Strip */}
          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-zinc-400 pt-2 border-t border-white/10">
            <span>{project.tools.slice(0, 2).join(' • ')}</span>
            <span className={isPrivate ? 'text-amber-300' : 'text-white'}>
              {isPrivate ? 'PRIVATE VAULT' : 'PRODUCTION LIVE'}
            </span>
          </div>
        </div>
      )}

      {/* Subtle Bottom Scrim for Readability */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-black/75 to-transparent pointer-events-none" />
    </div>
  );
}

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[1].id); // Start spotlight on SEEN (live)
  const [showAll, setShowAll] = useState<boolean>(false);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const displayedProjects = useMemo(() => {
    if (activeCategory !== 'All' || showAll) return filteredProjects;
    return filteredProjects.slice(0, 6);
  }, [filteredProjects, activeCategory, showAll]);

  const activeProject = useMemo(
    () => PROJECTS.find((p) => p.id === selectedId) || PROJECTS[0],
    [selectedId]
  );

  const activeIndexInFiltered = useMemo(() => {
    const idx = filteredProjects.findIndex((p) => p.id === activeProject.id);
    return idx >= 0 ? idx : 0;
  }, [filteredProjects, activeProject.id]);

  // Refresh GSAP triggers below (#certifications pin) whenever grid height changes
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [activeCategory, showAll]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-reveal',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            refreshPriority: 3,
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSelectCategory = (cat: string) => {
    setActiveCategory(cat);
    const list = cat === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === cat);
    if (list.length > 0 && !list.some((p) => p.id === selectedId)) {
      setSelectedId(list[0].id);
    }
  };

  const stepSpotlight = (dir: -1 | 1) => {
    if (filteredProjects.length === 0) return;
    const nextIdx = (activeIndexInFiltered + dir + filteredProjects.length) % filteredProjects.length;
    setSelectedId(filteredProjects[nextIdx].id);
  };

  const handleCardSpotlight = (id: string) => {
    setSelectedId(id);
    if (spotlightRef.current && window.innerWidth < 1024) {
      spotlightRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const isSpotlightLive = activeProject.url !== '#';
  const isSpotlightRestricted = Boolean(activeProject.note);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-40 isolate w-full min-h-screen bg-[#000000] text-white py-28 md:py-36 px-5 sm:px-8 md:px-14 lg:px-24 overflow-x-clip select-none border-t border-amber-500/20"
    >
      {/* Subtle Ambient Gold Radial Lighting (Zero CSS blur) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 75% 22%, rgba(245,158,11,0.09) 0%, transparent 48%), radial-gradient(circle at 20% 78%, rgba(245,158,11,0.05) 0%, transparent 45%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* ================= HEADER & CATEGORY FILTERS ================= */}
        <div className="project-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-amber-500/20">
          <div>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 font-mono text-xs tracking-[0.2em] uppercase mb-4 shadow-[0_0_20px_rgba(245,158,11,0.15)]">
              <FolderGit2 className="w-3.5 h-3.5 text-amber-400" />
              <span>04 // SELECTED WORKS</span>
            </div>

            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-none text-white">
              ENGINEERED{' '}
              <span className="bg-linear-to-r from-amber-100 via-amber-300 to-amber-500 bg-clip-text text-transparent">
                PROJECTS
              </span>
            </h2>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const count =
                cat === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat).length;
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl font-mono text-xs uppercase tracking-wider border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-400 text-black font-black border-white shadow-[0_0_20px_rgba(245,158,11,0.4)]'
                      : 'bg-[#08080b] border-amber-500/20 text-zinc-300 hover:border-amber-400/60 hover:text-white'
                  }`}
                >
                  {cat}{' '}
                  <span className={isSelected ? 'text-black/75' : 'text-amber-400'}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= TIER 1: CINEMA SPOTLIGHT VIEWPORT ================= */}
        <div
          ref={spotlightRef}
          className="project-reveal relative rounded-3xl bg-[#07070a] border border-amber-500/35 shadow-[0_25px_75px_rgba(0,0,0,0.95)] overflow-hidden mb-10"
        >
          {/* CAD Corner Brackets */}
          <span className="absolute top-3 left-3.5 text-amber-400 text-xs font-mono pointer-events-none z-20">⌜</span>
          <span className="absolute top-3 right-3.5 text-amber-400 text-xs font-mono pointer-events-none z-20">⌝</span>
          <span className="absolute bottom-3 left-3.5 text-amber-400 text-xs font-mono pointer-events-none z-20">⌞</span>
          <span className="absolute bottom-3 right-3.5 text-amber-400 text-xs font-mono pointer-events-none z-20">⌟</span>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT 7 COLS: LARGE VISUAL PREVIEW STAGE */}
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] border-b lg:border-b-0 lg:border-r border-amber-500/20 group overflow-hidden">
              <ProjectPreviewSurface project={activeProject} />

              {/* Floating Top-Left Availability Pill */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-black/90 border border-amber-400/40 text-amber-300 font-mono text-[10px] tracking-widest uppercase">
                  SPOTLIGHT // {String(activeIndexInFiltered + 1).padStart(2, '0')} OF{' '}
                  {String(filteredProjects.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* RIGHT 5 COLS: PROJECT TELEMETRY & LIVE ACTION */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#08080c]">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/35 text-amber-300 font-mono text-[11px] uppercase">
                    <Layers className="w-3.5 h-3.5 text-amber-400" />
                    {activeProject.category}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => stepSpotlight(-1)}
                      title="Previous Project"
                      className="p-2 rounded-xl bg-white/[0.04] hover:bg-amber-500/20 border border-white/10 hover:border-amber-400/50 text-zinc-300 hover:text-amber-300 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepSpotlight(1)}
                      title="Next Project"
                      className="p-2 rounded-xl bg-white/[0.04] hover:bg-amber-500/20 border border-white/10 hover:border-amber-400/50 text-zinc-300 hover:text-amber-300 transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-2">
                  {activeProject.pname}
                </h3>

                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 mb-5">
                  <Globe className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="truncate">{getDomainLabel(activeProject.url)}</span>
                </div>

                {/* Private Notice when applicable */}
                {isSpotlightRestricted && (
                  <div className="mb-5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center gap-2.5 text-xs font-mono text-amber-200">
                    <Lock className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{activeProject.note}</span>
                  </div>
                )}

                {/* Stack Tags */}
                <div className="mb-6">
                  <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2.5">
                    Technology Stack
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 rounded-lg bg-white/[0.04] border border-amber-500/25 text-xs font-mono text-zinc-200"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="pt-5 border-t border-white/10 flex items-center justify-between gap-3">
                {isSpotlightLive && !isSpotlightRestricted ? (
                  <a
                    href={activeProject.url}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-black text-xs font-mono uppercase tracking-wider transition-colors shadow-[0_0_25px_rgba(245,158,11,0.35)]"
                  >
                    <span>Visit Live Deployment</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : isSpotlightLive && isSpotlightRestricted ? (
                  <a
                    href={activeProject.url}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-amber-500/15 border border-amber-500/35 text-amber-300 font-bold text-xs font-mono uppercase tracking-wider transition-colors"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>View Protected Portal</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <div className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-zinc-400 font-mono text-xs uppercase tracking-wider">
                    <Lock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Enterprise Private System</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ================= TIER 2: CLEAN 3-COLUMN EXHIBITION GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedProjects.map((project, idx) => {
            const isSelected = project.id === activeProject.id;
            const isLive = project.url !== '#';
            const hasNote = Boolean(project.note);

            return (
              <div
                key={project.id}
                onClick={() => handleCardSpotlight(project.id)}
                className={`group relative rounded-2xl bg-[#07070a] border transition-all duration-300 overflow-hidden cursor-pointer flex flex-col ${
                  isSelected
                    ? 'border-amber-400 shadow-[0_0_30px_rgba(245,158,11,0.22)] -translate-y-0.5'
                    : 'border-amber-500/20 hover:border-amber-400/65 hover:-translate-y-0.5'
                }`}
              >
                {/* Thumbnail Preview */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10">
                  <ProjectPreviewSurface project={project} compact />

                  {/* Category Badge */}
                  <span className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full bg-black/90 border border-amber-500/35 text-amber-300 font-mono text-[10px] uppercase tracking-wider">
                    {project.category}
                  </span>

                  {/* Status / External Link Icon */}
                  {isLive ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      title={`Open ${project.pname}`}
                      className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/90 hover:bg-amber-400 border border-amber-400/40 text-amber-300 hover:text-black flex items-center justify-center transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <span
                      title={project.note || 'Private Project'}
                      className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/90 border border-white/15 text-amber-400 flex items-center justify-center"
                    >
                      <Lock className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

                {/* Card Footer Info */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="text-base sm:text-lg font-black text-white tracking-tight group-hover:text-amber-200 transition-colors truncate">
                        {project.pname}
                      </h3>
                      <span className="font-mono text-[10px] text-zinc-500 shrink-0">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    {hasNote && (
                      <p className="text-[10px] font-mono text-amber-300/80 mb-2 truncate">
                        {project.note}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[10px] font-mono text-zinc-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ================= EXPAND ALL 17 PROJECTS TOGGLE ================= */}
        {activeCategory === 'All' && PROJECTS.length > 6 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#09090d] hover:bg-amber-500/15 border border-amber-500/35 hover:border-amber-400 text-xs font-mono uppercase tracking-widest text-amber-300 transition-all cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
            >
              <span>
                {showAll
                  ? 'Show Featured Top 6'
                  : `Explore All ${PROJECTS.length} Projects (+${PROJECTS.length - 6} More)`}
              </span>
              {showAll ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
