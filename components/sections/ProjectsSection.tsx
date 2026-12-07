'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FolderGit2,
  Cpu,
  CheckCircle2,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: string;
  title: string;
  category: string;
  client: string;
  year: string;
  role: string;
  description: string;
  architecture: string[];
  metrics: { label: string; value: string }[];
  tags: string[];
}

const PROJECTS: Project[] = [
  {
    id: 'diva-3d',
    title: 'DIVA Interactive 3D Real Estate',
    category: 'Spatial 3D & Floor Plans',
    client: 'KV Studio',
    year: '2026',
    role: 'Front-End Developer',
    description:
      'Interactive real estate platform built with Next.js and Tailwind CSS, featuring SVG-based floor plans, 3D property exploration, and API integration.',
    architecture: [
      'SVG-based interactive floor plans synced with unit availability and property metadata',
      '3D property exploration and smooth spatial tours optimized across desktop and mobile',
      'Reusable Next.js component architecture with clean REST API integration',
    ],
    metrics: [
      { label: 'Floor Plans', value: 'SVG Dynamic' },
      { label: '3D Explore', value: 'Smooth 60FPS' },
      { label: 'Stack', value: 'Next.js / 3D' },
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'Three.js', 'Tailwind CSS', 'REST APIs'],
  },
  {
    id: 'speech-ai',
    title: 'Speech Therapy Platform',
    category: 'AI Pronunciation & EdTech',
    client: 'Production Platform',
    year: '2025 - 2026',
    role: 'Front-End Developer',
    description:
      'AI-powered pronunciation assessment for children with per-session accuracy scoring, progress tracking for students and parents, and an admin dashboard.',
    architecture: [
      'AI-powered pronunciation assessment calculating per-session percentage accuracy scores',
      'Cumulative progress tracking views designed for both students and parents',
      'Centralized admin dashboard overseeing sessions, cohorts, and performance curves',
    ],
    metrics: [
      { label: 'Scoring', value: '% Per Session' },
      { label: 'Portals', value: 'Student / Parent' },
      { label: 'Oversight', value: 'Admin Panel' },
    ],
    tags: ['React', 'Next.js', 'TypeScript', 'AI APIs', 'Tailwind CSS'],
  },
  {
    id: 'b2b-platform',
    title: 'B2B Multi-Dashboard Platform',
    category: 'Enterprise Commerce & Logistics',
    client: 'B2B Ecosystem',
    year: '2025',
    role: 'Front-End Developer',
    description:
      'Multi-dashboard system for vendors, factories, admins, and logistics with order tracking, electronic payments, and revenue analytics.',
    architecture: [
      'Dedicated multi-stakeholder dashboards for vendors, factories, admins, and logistics',
      'End-to-end order lifecycle tracking, electronic payments, and real-time financial transfers',
      'Interactive data visualization charts delivering revenue and workflow analytics',
    ],
    metrics: [
      { label: 'Dashboards', value: '4 User Roles' },
      { label: 'Payments', value: 'Real-Time Sync' },
      { label: 'Analytics', value: 'Revenue Charts' },
    ],
    tags: ['React', 'TypeScript', 'Redux Toolkit', 'Axios', 'Tailwind CSS'],
  },
  {
    id: 'seen-platform',
    title: 'SEEN Learning & Career Platform',
    category: 'EdTech & Resumable Streaming',
    client: 'SEEN',
    year: '2025',
    role: 'Front-End Developer',
    description:
      'Learning and career platform featuring video courses, event and workshop booking, and resumable chunked video uploads that recover from connection loss.',
    architecture: [
      'Resumable chunked video upload pipeline engineered to recover seamlessly from connection loss',
      'Video course playback combined with event and workshop reservation workflows',
      'Clean TypeScript state management and responsive component library',
    ],
    metrics: [
      { label: 'Uploads', value: 'Chunked Resume' },
      { label: 'Booking', value: 'Events / Live' },
      { label: 'Reliability', value: 'Loss Recovery' },
    ],
    tags: ['Next.js', 'TypeScript', 'React Query', 'Tailwind CSS', 'REST APIs'],
  },
  {
    id: 'ousketch-mobile',
    title: 'Ousketch Cross-Platform App',
    category: 'Mobile Engineering',
    client: 'Ousketch',
    year: '2025',
    role: 'Front-End / Mobile Developer',
    description:
      'Cross-platform mobile app built with React Native and Expo, delivering responsive mobile interfaces and clean API integration.',
    architecture: [
      'Single shared codebase targeting iOS and Android via React Native and Expo',
      'Reusable mobile UI primitives with smooth gesture navigation',
      'Reliable state synchronization and REST API data fetching',
    ],
    metrics: [
      { label: 'Platforms', value: 'iOS & Android' },
      { label: 'Framework', value: 'RN + Expo' },
      { label: 'Architecture', value: 'Modular UI' },
    ],
    tags: ['React Native', 'Expo', 'TypeScript', 'Zustand', 'REST APIs'],
  },
];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project>(PROJECTS[0]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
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

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-40 isolate w-full min-h-screen bg-[#000000] text-white py-28 md:py-36 px-6 md:px-14 lg:px-24 overflow-x-clip select-none border-t border-amber-500/20"
    >
      {/* Subtle Ambient Gold Radial Lighting (Zero CSS blur) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 75% 28%, rgba(245,158,11,0.08) 0%, transparent 48%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* ================= HEADER ================= */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-amber-500/15">
          <div>
            <div className="project-reveal inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 font-mono text-xs tracking-[0.2em] uppercase mb-4 shadow-[0_0_20px_rgba(245,158,11,0.15)]">
              <FolderGit2 className="w-3.5 h-3.5 text-amber-400" />
              <span>04 // KEY PROJECTS</span>
            </div>
            <h2 className="project-reveal text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-none text-white">
              ENGINEERED{' '}
              <span className="bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500 bg-clip-text text-transparent">
                PROJECTS
              </span>
            </h2>
          </div>

          <div className="project-reveal flex items-center gap-4 text-xs font-mono text-zinc-400">
            <div className="px-4 py-2.5 rounded-2xl bg-white/[0.03] border border-amber-500/20">
              <span className="text-zinc-500 block text-[10px]">TOTAL SHOWCASED</span>
              <span className="text-amber-300 font-bold text-sm">5 KEY PLATFORMS</span>
            </div>
            <div className="px-4 py-2.5 rounded-2xl bg-white/[0.03] border border-amber-500/20">
              <span className="text-zinc-500 block text-[10px]">ENGINEERING</span>
              <span className="text-white font-bold text-sm">CLEAN TYPESCRIPT</span>
            </div>
          </div>
        </div>

        {/* ================= PROJECTS GRID ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT COLUMN: PROJECT CARDS LIST */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {PROJECTS.map((project, idx) => {
              const isSelected = selectedProject.id === project.id;
              return (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className={`project-reveal relative rounded-3xl p-6 sm:p-8 bg-[#080808] border transition-all duration-300 cursor-pointer group shadow-xl ${
                    isSelected
                      ? 'border-amber-400/80 shadow-[0_0_35px_rgba(245,158,11,0.2)] bg-[#0d0d0d]'
                      : 'border-amber-500/20 hover:border-amber-400/50 hover:bg-[#0a0a0a]'
                  }`}
                >
                  {isSelected && (
                    <>
                      <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-amber-400 pointer-events-none" />
                      <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-amber-400 pointer-events-none" />
                      <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-amber-400 pointer-events-none" />
                      <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-amber-400 pointer-events-none" />
                    </>
                  )}

                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-black text-amber-400 tracking-wider">
                        // 0{idx + 1}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 font-mono text-[10px] tracking-wide uppercase">
                        {project.client}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-zinc-400">{project.year}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white group-hover:text-amber-200 transition-colors mb-2 flex items-center justify-between">
                    <span>{project.title}</span>
                    <ArrowUpRight
                      className={`w-5 h-5 transition-transform duration-300 ${
                        isSelected ? 'text-amber-400 translate-x-0.5 -translate-y-0.5' : 'text-zinc-500 group-hover:text-white'
                      }`}
                    />
                  </h3>

                  <div className="text-xs font-mono text-amber-400/90 mb-3">{project.role}</div>

                  <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[11px] font-mono text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT COLUMN: ARCHITECTURAL TELEMETRY INSPECTOR (STICKY) */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-3xl p-6 sm:p-8 bg-[#080808] border border-amber-500/30 shadow-[0_20px_60px_rgba(0,0,0,0.85)]">
              <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-amber-400 pointer-events-none" />
              <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-amber-400 pointer-events-none" />
              <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-amber-400 pointer-events-none" />
              <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-amber-400 pointer-events-none" />

              <div className="flex items-center justify-between pb-4 mb-6 border-b border-amber-500/20">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 font-mono text-[10px] tracking-wider uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                  PROJECT INSPECTOR
                </span>
                <span className="font-mono text-xs text-zinc-400">{selectedProject.year}</span>
              </div>

              <h4 className="text-2xl font-black tracking-tight text-white mb-1">
                {selectedProject.title}
              </h4>
              <p className="text-xs font-mono text-amber-400 mb-6">
                {selectedProject.category} • {selectedProject.client}
              </p>

              <div className="grid grid-cols-3 gap-2.5 mb-6">
                {selectedProject.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3 rounded-2xl bg-white/[0.03] border border-amber-500/20 text-center"
                  >
                    <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-1">
                      {m.label}
                    </div>
                    <div className="text-xs sm:text-sm font-black font-mono text-amber-300">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mb-6">
                <div className="text-xs font-mono text-zinc-400 tracking-wider uppercase mb-3 flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-amber-400" />
                  <span>KEY HIGHLIGHTS:</span>
                </div>
                <div className="flex flex-col gap-2.5">
                  {selectedProject.architecture.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-white/[0.02] border border-white/10 flex items-start gap-2.5 text-xs text-zinc-300 leading-relaxed font-light"
                    >
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-amber-500/20 flex items-center justify-between text-xs font-mono text-zinc-400">
                <span className="flex items-center gap-1.5 text-white">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>Clean Code Architecture</span>
                </span>
                <span className="text-amber-300 font-bold">Production Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
