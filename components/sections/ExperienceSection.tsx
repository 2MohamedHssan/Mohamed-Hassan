'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  MapPin,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceItem {
  number: string;
  company: string;
  logo: string;
  isDarkLogo?: boolean;
  role: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  achievements: string[];
  techStack: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    number: '01',
    company: 'KV Studio',
    logo: '/kv.webp',
    isDarkLogo: true,
    role: 'Front-End Developer',
    period: 'August 2026 – Present',
    location: 'Remote',
    type: 'Part-time',
    summary:
      'Building interactive real estate apps with Next.js, React, and TypeScript—combining 3D visualization, interactive floor plans, and virtual tours with smooth cross-device performance.',
    achievements: [
      'Build interactive real estate apps with Next.js, React, and TypeScript, including 3D visualization, interactive floor plans, and virtual tours.',
      'Design reusable components and a scalable architecture, optimizing performance for 3D and media-heavy experiences across devices.',
      'Implement advanced animations and interactive UI for engaging user journeys.',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind CSS'],
  },
  {
    number: '02',
    company: 'Uni & Do',
    logo: '/uni&do.webp',
    role: 'Front-End Developer',
    period: 'July 2025 – November 2026',
    location: 'Remote',
    type: 'Production Systems',
    summary:
      'Developed internal dashboards managing company operations across departments, paired with automated document generation and decoupled real-time WebSocket services.',
    achievements: [
      'Developed internal dashboards managing company operations across departments, with interactive charts for business growth and workflow trends.',
      'Extracted real-time WebSocket logic from Strapi into a standalone Express.js microservice, reducing server RAM load.',
      'Automated report generation with Excel and Word export features, eliminating manual file creation.',
    ],
    techStack: ['React', 'TypeScript', 'Strapi', 'WebSockets', 'Express.js', 'REST APIs'],
  },
  {
    number: '03',
    company: 'Tech-Yard Hub',
    logo: '/techyardhub.webp',
    role: 'Front-End Developer',
    period: 'February 2025 – July 2025',
    location: 'On-site',
    type: 'E-Commerce Admin',
    summary:
      'Built a full-featured admin dashboard for an Apple devices e-commerce platform, centralizing product management, CV submissions, and multi-role access control.',
    achievements: [
      'Built a full-featured admin dashboard for an Apple devices e-commerce platform, covering product management and employee CV submissions.',
      'Implemented front-end role-based access control for Admin and Data Entry roles.',
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'RBAC', 'REST APIs'],
  },
  {
    number: '04',
    company: 'Ideas & Concepts',
    logo: '/ideas&concepts.webp',
    role: 'Full-Stack Intern (Node.js & React)',
    period: 'January 2025 – May 2025',
    location: 'Internship',
    type: 'Full-Stack',
    summary:
      'Gaining hands-on experience in full-stack development using Node.js and React. Working on backend APIs and front-end interfaces.',
    achievements: [
      'Built responsive front-end interfaces with React, JavaScript, and Tailwind CSS.',
      'Worked on back-end APIs using Node.js, Express.js, and MongoDB with Git workflows.',
    ],
    techStack: ['React', 'Tailwind CSS', 'Git', 'JavaScript', 'Node.js', 'MongoDB', 'Express.js'],
  },
  {
    number: '05',
    company: 'NCPC',
    logo: '/ncpc.webp',
    role: 'IT Support',
    period: 'September 2023 – September 2024',
    location: 'On-site',
    type: 'Infrastructure & Support',
    summary:
      'Provided technical support, troubleshooting hardware and software issues, and maintaining network infrastructure.',
    achievements: [
      'Troubleshot hardware and software issues across workstations to keep daily operations smooth.',
      'Maintained network infrastructure, configuration, and LAN/WAN connectivity.',
    ],
    techStack: ['IT', 'Network+', 'CompTIA A+', 'CCNA'],
  },
];

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stackItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardSurfaceRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // 1. Header entrance
      gsap.fromTo(
        '.exp-reveal',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            refreshPriority: 4,
            once: true,
          },
        }
      );

      // 2. Sticky Stack Depth Scaling (each card recedes subtly as the next card stacks over it)
      stackItemRefs.current.forEach((_item, idx) => {
        const currentSurface = cardSurfaceRefs.current[idx];
        const nextItem = stackItemRefs.current[idx + 1];
        if (!currentSurface || !nextItem) return;

        const targetScale = 1 - (EXPERIENCES.length - idx) * 0.016;

        gsap.to(currentSurface, {
          scale: targetScale,
          opacity: 0.68,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: nextItem,
            start: 'top 82%',
            end: 'top 28%',
            scrub: 0.12,
            refreshPriority: 4,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative z-30 isolate w-full bg-[#000000] text-white py-28 md:py-36 px-6 md:px-14 lg:px-24 overflow-x-clip select-none border-t border-amber-500/20"
    >
      {/* Subtle Ambient Gold Radial Lighting (Zero CSS blur) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 22% 25%, rgba(245,158,11,0.08) 0%, transparent 48%), radial-gradient(circle at 78% 75%, rgba(245,158,11,0.06) 0%, transparent 45%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* ================= HEADER ================= */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-amber-500/15">
          <div>
            <div className="exp-reveal inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 font-mono text-xs tracking-[0.2em] uppercase mb-4 shadow-[0_0_20px_rgba(245,158,11,0.15)]">
              <Briefcase className="w-3.5 h-3.5 text-amber-400" />
              <span>03 // PROFESSIONAL EXPERIENCE</span>
            </div>
            <h2 className="exp-reveal text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-none text-white">
              CAREER{' '}
              <span className="bg-linear-to-r from-amber-100 via-amber-300 to-amber-500 bg-clip-text text-transparent">
                EXPERIENCE
              </span>
            </h2>
          </div>

          <div className="exp-reveal flex items-center gap-4 text-xs font-mono text-zinc-400">
            <div className="px-4 py-2.5 rounded-2xl bg-[#09090b] border border-amber-500/25">
              <span className="text-zinc-500 block text-[10px]">EXPERIENCE</span>
              <span className="text-amber-300 font-bold text-sm">NEARLY 2 YEARS</span>
            </div>
            <div className="px-4 py-2.5 rounded-2xl bg-[#09090b] border border-amber-500/25">
              <span className="text-zinc-500 block text-[10px]">CAREER SCOPE</span>
              <span className="text-white font-bold text-sm">5 CAREER ROLES</span>
            </div>
          </div>
        </div>

        {/* ================= STICKY STACKING CARDS DECK ================= */}
        <div className="relative flex flex-col gap-8 sm:gap-12 pb-20 md:pb-28">
          {EXPERIENCES.map((exp, idx) => (
            <div
              key={exp.company}
              ref={(el) => {
                stackItemRefs.current[idx] = el;
              }}
              style={{
                top: `${72 + idx * 18}px`,
                zIndex: 10 + idx,
              }}
              className="sticky w-full"
            >
              <div
                ref={(el) => {
                  cardSurfaceRefs.current[idx] = el;
                }}
                className="relative rounded-3xl bg-[#09090b] border border-amber-500/30 hover:border-amber-400/70 transition-colors duration-300 shadow-[0_-16px_40px_rgba(0,0,0,0.92),0_18px_42px_rgba(0,0,0,0.9)] overflow-hidden group will-change-transform"
              >
                {/* Luminous Top Horizon Gold Edge */}
                <div className="absolute top-0 inset-x-0 h-[1.5px] bg-linear-to-r from-transparent via-amber-400/80 to-transparent pointer-events-none" />

                {/* CAD Corner Brackets */}
                <span className="absolute top-2.5 left-3 text-amber-400/80 text-xs font-mono pointer-events-none">⌜</span>
                <span className="absolute top-2.5 right-3 text-amber-400/80 text-xs font-mono pointer-events-none">⌝</span>
                <span className="absolute bottom-2.5 left-3 text-amber-400/80 text-xs font-mono pointer-events-none">⌞</span>
                <span className="absolute bottom-2.5 right-3 text-amber-400/80 text-xs font-mono pointer-events-none">⌟</span>

                {/* Sticky Header Strip (Remains visible when stacked under next card) */}
                <div className="px-6 sm:px-8 py-3.5 bg-[#0d0d10] border-b border-amber-500/20 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-black text-amber-400 tracking-widest">
                      {exp.number} //
                    </span>
                    <div
                      className={`relative w-7 h-7 rounded-lg overflow-hidden border border-amber-400/40 shrink-0 ${
                        exp.isDarkLogo ? 'bg-[#000000]' : 'bg-white'
                      }`}
                    >
                      <Image
                        src={exp.logo}
                        alt={`${exp.company} emblem`}
                        fill
                        sizes="28px"
                        className="object-contain p-0.5"
                      />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/35 text-amber-300 font-mono text-xs font-bold tracking-wide">
                      {exp.company}
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1 text-xs font-mono text-zinc-400">
                      <MapPin className="w-3 h-3 text-amber-400" />
                      {exp.location}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-xs text-amber-400">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span>{exp.period}</span>
                    <span className="text-zinc-600 hidden sm:inline">•</span>
                    <span className="text-zinc-400 hidden sm:inline">{exp.type}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 md:p-7 flex flex-col md:flex-row gap-4 md:gap-7 items-start">
                  {/* Framed Company Brand Plaque */}
                  <div className="flex items-center gap-4 w-full md:w-auto shrink-0">
                    <div className="relative shrink-0 p-1.5 rounded-2xl bg-linear-to-b from-amber-500/25 via-white/5 to-transparent border border-amber-500/35 shadow-[0_12px_30px_rgba(0,0,0,0.7)]">
                      <div
                        className={`relative w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-xl overflow-hidden ${
                          exp.isDarkLogo ? 'bg-[#000000]' : 'bg-white'
                        }`}
                      >
                        <Image
                          src={exp.logo}
                          alt={`${exp.company} logo`}
                          fill
                          sizes="(max-width: 768px) 80px, 96px"
                          className="object-contain p-1.5 sm:p-2 transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>

                    {/* Mobile Role Title inline beside logo to save vertical height */}
                    <div className="md:hidden min-w-0">
                      <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight group-hover:text-amber-200 transition-colors">
                        {exp.role}
                      </h3>
                      <span className="text-[11px] font-mono text-zinc-400">
                        {exp.location} • {exp.type}
                      </span>
                    </div>
                  </div>

                  {/* Role Details & Achievements */}
                  <div className="flex-1 min-w-0">
                    <div className="hidden md:flex items-center justify-between gap-2 mb-3">
                      <h3 className="text-2xl lg:text-3xl font-black text-white tracking-tight group-hover:text-amber-200 transition-colors">
                        {exp.role}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm md:text-base text-zinc-300 font-light leading-relaxed mb-4 md:mb-5 max-w-4xl">
                      {exp.summary}
                    </p>

                    {/* Key Achievements */}
                    <div className="space-y-2 mb-6">
                      {exp.achievements.map((ach, aIdx) => (
                        <div
                          key={aIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 font-light leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <span>{ach}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                      {exp.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-white/4 border border-white/10 text-[11px] font-mono text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
