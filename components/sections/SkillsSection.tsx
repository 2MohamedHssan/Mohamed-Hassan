'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Terminal,
  Layers,
  Workflow,
  Smartphone,
  Globe,
  Orbit,
} from 'lucide-react';
import SkillsWebGLCore, { RippleTrigger } from '@/components/ui/SkillsWebGLCore';

gsap.registerPlugin(ScrollTrigger);

// ==================== REAL TECH SVG BRAND ICONS ====================
function ReactIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="-11.5 -10.23174 23 20.46348" fill="#F59E0B">
      <circle cx="0" cy="0" r="2.05" fill="#F59E0B" />
      <g stroke="#F59E0B" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

function NextIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 180 180" fill="none">
      <mask id="next-mask-gold" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180" style={{ maskType: 'alpha' }}>
        <circle cx="90" cy="90" r="90" fill="black" />
      </mask>
      <g mask="url(#next-mask-gold)">
        <circle cx="90" cy="90" r="90" fill="black" stroke="white" strokeWidth="6" />
        <path d="M149.508 157.438L69.1555 54H54V125.969H66.6025V69.8329L139.789 164.717C143.255 162.484 146.505 160.046 149.508 157.438Z" fill="white" />
        <rect x="115" y="54" width="12" height="72" fill="white" />
      </g>
    </svg>
  );
}

function TypeScriptIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 128 128">
      <path fill="#F59E0B" d="M0 0h128v128H0z" />
      <path fill="#000" d="m66.6 86.8c-.8 6.4-3.5 11.2-8.1 14.4-4.6 3.2-10.7 4.8-18.3 4.8-7.9 0-14.3-1.6-19.2-4.9-4.9-3.2-7.8-8.1-8.7-14.6l12.8-2.1c.6 3.8 2.2 6.7 4.8 8.6 2.6 1.9 6.1 2.9 10.4 2.9 4 0 7.1-.8 9.2-2.5 2.1-1.7 3.2-4.2 3.2-7.5 0-2.4-.8-4.4-2.5-6-1.7-1.6-4.5-3.1-8.5-4.5l-6.8-2.4c-6.1-2.1-10.6-4.8-13.5-8.1-2.9-3.3-4.3-7.5-4.3-12.7 0-5.8 2.1-10.5 6.4-14.1 4.3-3.6 10-5.4 17.2-5.4 7.2 0 13 1.6 17.4 4.8 4.4 3.2 7 7.7 7.7 13.5l-12.4 1.8c-.5-3.2-1.9-5.6-4.1-7.2-2.2-1.6-5.2-2.4-8.9-2.4-3.6 0-6.4.7-8.4 2.2s-3 3.6-3 6.3c0 2.2.7 4 2.2 5.4 1.5 1.4 4.1 2.7 7.8 3.9l6.7 2.3c6.3 2.2 11 5 13.9 8.3 3.1 3.2 4.6 7.6 4.6 13.1zm53.4-37.1h-16.7v55.3h-13.6v-55.3h-16.7v-10.9h47z" />
    </svg>
  );
}

function JavaScriptIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 630 630">
      <rect width="630" height="630" fill="#F59E0B" />
      <path fill="#000" d="m423.2 492.19c12.69 20.72 29.2 35.95 58.4 35.95 24.53 0 40.2-12.26 40.2-29.2 0-20.3-16.1-27.49-43.1-39.3l-14.8-6.35c-42.72-18.2-71.1-41-71.1-89.2 0-44.4 33.83-78.2 86.7-78.2 37.64 0 64.7 13.1 84.2 47.4l-46.1 29.6c-10.15-18.2-21.1-25.4-38.1-25.4-17.3 0-28.3 10.6-28.3 25 0 17.8 11 24.5 36.4 35.5l14.8 6.34c50.3 21.6 79.5 43.6 79.5 93.1 0 53.3-41.9 82.5-98.1 82.5-54.99 0-90.5-26.2-105.7-58.4zm-209.98 5.5c8.9 15.2 16.5 28 35.1 28 18.2 0 29.6-7.2 29.6-35.1v-194.24h57.1v195.5c0 57.1-33.8 83.3-83.3 83.3-44.8 0-71.5-23.7-84.6-52.9z" />
    </svg>
  );
}

function HTML5Icon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 128 128">
      <path fill="#D97706" d="M19.3 115.7L8.4 0h111.2l-10.9 115.7-44.7 12.3z" />
      <path fill="#F59E0B" d="M64 117.2V10.6h46.2l-9.1 96.5z" />
      <path fill="#050505" d="M64 48.9H44.6l-1.3-15h20.7V20.2H28.4l4.1 43.7H64zm0 37.8l-.2.1-15.3-4.1-1-11.2H33.8l1.9 21.9 28.3 7.8.2-.1z" />
      <path fill="#FFF" d="M63.9 48.9V33.9h20.7l-1.9 21.9H64v15H48.5l.7 7.7 14.8 4 14.8-4 1.7-18.7h13.7l-3.3 36.6-26.9 7.5v-13.8z" />
    </svg>
  );
}

function CSS3Icon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 128 128">
      <path fill="#B45309" d="M19.3 115.7L8.4 0h111.2l-10.9 115.7-44.7 12.3z" />
      <path fill="#F59E0B" d="M64 117.2V10.6h46.2l-9.1 96.5z" />
      <path fill="#050505" d="M64 48.9H44.6l-1.3-15h20.7V20.2H28.4l4.1 43.7H64zm0 37.8l-.2.1-15.3-4.1-1-11.2H33.8l1.9 21.9 28.3 7.8.2-.1z" />
      <path fill="#FFF" d="M63.9 63.9h19.3l-1.8 20.4-17.5 4.7V103l28.3-7.8 4.2-46.3H63.9zm0-29.9h37.1l1.3-13.8H63.9z" />
    </svg>
  );
}

function ThreeJSIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 128 128" fill="#F59E0B">
      <path d="M64 8L16 35.7v56.6L64 120l48-27.7V35.7L64 8zm0 14.8l35.1 20.3L64 63.4 28.9 43.1 64 22.8zM24 49.3l36 20.8v41.6L24 90.9V49.3zm44 62.4V70.1l36-20.8v41.6l-36 20.8z" />
    </svg>
  );
}

function TailwindIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#F59E0B">
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
    </svg>
  );
}

function ReduxIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 128 128" fill="#F59E0B">
      <path d="M88.5 76.2c-2.8 0-5.3 1.4-6.9 3.5-8.9-1.1-17-6.3-21.9-14.4 5-3.3 8.1-9.2 7.5-15.6-.7-7.7-6.8-13.9-14.5-14.6-8.4-.7-15.7 5.3-16.8 13.4-.8 5.9 1.7 11.7 6.3 15.2-3.4 9.1-11.2 15.7-20.9 17.5-1.5-2.6-4.3-4.3-7.6-4.3-4.9 0-8.9 4-8.9 8.9 0 4.9 4 8.9 8.9 8.9 3.8 0 7-2.4 8.3-5.7 11.9-2 21.8-9.5 26.8-20 4.8 6.9 12.1 11.7 20.6 13.1-.4 1-.6 2.1-.6 3.3 0 4.9 4 8.9 8.9 8.9s8.9-4 8.9-8.9c0-4.9-4-8.9-8.9-8.9z" />
      <circle cx="51.2" cy="51.2" r="5" fill="#FFF" />
    </svg>
  );
}

function SupabaseIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 109 113" fill="none">
      <path d="M63.7076 110.284C60.8481 113.885 55.0502 111.912 54.9813 107.314L53.9738 40.0627L99.1935 40.0627C107.384 40.0627 111.952 49.5228 106.859 55.9374L63.7076 110.284Z" fill="#F59E0B" />
      <path d="M45.317 2.07103C48.1765 -1.53037 53.9745 0.442937 54.0434 5.041L54.4849 72.2922H9.83113C1.64038 72.2922 -2.92775 62.8321 2.1655 56.4175L45.317 2.07103Z" fill="#FFF" />
    </svg>
  );
}

function StrapiIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 128 128">
      <path fill="#F59E0B" d="M44.5 16h67.5v67.5H78.2V49.8H44.5V16z" />
      <path fill="#FFF" d="M44.5 49.8h33.7v33.7H44.5V49.8z" opacity="0.6" />
      <path fill="#D97706" d="M10.8 49.8h33.7v33.7H10.8V49.8zM44.5 83.5h33.7v33.7H44.5V83.5z" />
    </svg>
  );
}

function GSAPIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="#F59E0B">
      <path d="M50 5L15 25v50l35 20 35-20V25L50 5zm20 60l-20 12-20-12V35l20-12 20 12v30z" />
      <circle cx="50" cy="50" r="10" fill="#FFF" />
    </svg>
  );
}

function GitIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 128 128" fill="#F59E0B">
      <path d="M125.7 57.6L70.4 2.3c-3-3-8-3-11 0L48.1 13.6l14.7 14.7c3.2-1.1 7-.3 9.5 2.2 2.5 2.5 3.3 6.3 2.2 9.5l14.2 14.2c3.2-1.1 7-.3 9.5 2.2 3.6 3.6 3.6 9.4 0 13s-9.4 3.6-13 0c-2.7-2.7-3.4-6.7-2-9.9L60 45.3v34.4c.8.4 1.6 1 2.3 1.7 3.6 3.6 3.6 9.4 0 13s-9.4 3.6-13 0c-3.6-3.6-3.6-9.4 0-13 .9-.9 2-1.6 3.2-2V44.7c-1.2-.4-2.3-1.1-3.2-2-2.7-2.7-3.4-6.8-2-10L32.8 17.9 2.3 48.4c-3 3-3 8 0 11l55.3 55.3c3 3 8 3 11 0l57.1-57.1c3-3 3-8 0-11z" />
    </svg>
  );
}

function GitHubIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#FFFFFF">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function JestIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 128 128" fill="#F59E0B">
      <path d="M64 4C30.9 4 4 30.9 4 64s26.9 60 60 60 60-26.9 60-60S97.1 4 64 4zm-4 96l-28-28 8.5-8.5 19.5 19.5 39.5-39.5 8.5 8.5L60 100z" />
    </svg>
  );
}

function SassIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 128 128">
      <rect width="128" height="128" rx="28" fill="#18181b" stroke="#F59E0B" strokeWidth="5" />
      <text x="64" y="76" fill="#F59E0B" fontSize="34" fontWeight="bold" fontFamily="monospace" textAnchor="middle">SCSS</text>
    </svg>
  );
}

function ZustandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 128 128">
      <circle cx="64" cy="64" r="54" fill="#18181b" stroke="#F59E0B" strokeWidth="6" />
      <path fill="#F59E0B" d="M38 42h52v11L53 79h37v11H38V79l37-26H38V42z" />
    </svg>
  );
}

// ==================== CLEAN DATA ARCHITECTURE ====================
interface SkillItem {
  id: string;
  name: string;
  role: string;
  detail: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface SkillCategory {
  number: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    number: '01',
    title: 'Front-End & 3D Architecture',
    subtitle: 'Interactive WebGL engines, spatial UI systems, and production SSR frameworks.',
    skills: [
      { id: 'react', name: 'React', role: 'Concurrent UI & Hooks', detail: 'Scalable component trees with custom hooks and concurrent rendering.', icon: ReactIcon },
      { id: 'nextjs', name: 'Next.js', role: 'App Router & SSR', detail: 'Full-stack routing, SEO metadata, and fast production builds.', icon: NextIcon },
      { id: 'react-native', name: 'React Native (Expo)', role: 'Cross-Platform Mobile', detail: 'Unified mobile applications sharing typed UI and API layers.', icon: Smartphone },
      { id: 'typescript', name: 'TypeScript', role: 'Strict Type Safety', detail: 'End-to-end typed contracts preventing runtime bugs across platforms.', icon: TypeScriptIcon },
      { id: 'javascript', name: 'JavaScript', role: 'ESNext & Async', detail: 'High-frequency event loops and non-blocking async streams.', icon: JavaScriptIcon },
      { id: 'threejs', name: 'Three.js', role: '3D Scenes & WebGL', detail: 'Real-time 3D real estate visualization, custom GLSL shaders & virtual tours.', icon: ThreeJSIcon },
      { id: 'gsap', name: 'GSAP', role: 'ScrollTrigger & Motion', detail: 'Hardware-accelerated timelines synced directly to scroll & 3D cameras.', icon: GSAPIcon },
      { id: 'html5', name: 'HTML5', role: 'Semantic Markup', detail: 'Accessible semantic hierarchies and WebGL canvas hosts.', icon: HTML5Icon },
      { id: 'css3', name: 'CSS3', role: 'Layouts & Keyframes', detail: 'Smooth sticky compositions and GPU-composited animations.', icon: CSS3Icon },
    ],
  },
  {
    number: '02',
    title: 'UI Styling, State & APIs',
    subtitle: 'Design systems, predictable global stores, and real-time data synchronization.',
    skills: [
      { id: 'tailwind', name: 'Tailwind CSS', role: 'Utility Design System', detail: 'Token-consistent dark, gold, and responsive multi-breakpoint interfaces.', icon: TailwindIcon },
      { id: 'scss', name: 'SCSS', role: 'Modular Stylesheets', detail: 'Structured styling architecture for complex enterprise dashboards.', icon: SassIcon },
      { id: 'shadcn', name: 'Shadcn UI', role: 'Accessible Primitives', detail: 'Keyboard-first dialogs, drawers, and admin tables built cleanly.', icon: Layers },
      { id: 'redux', name: 'Redux Toolkit', role: 'Global State Sync', detail: 'Deterministic multi-role admin permissions and enterprise data flows.', icon: ReduxIcon },
      { id: 'zustand', name: 'Zustand', role: 'Lightweight Store', detail: 'Ultra-fast state synchronization between 3D viewports and React UI.', icon: ZustandIcon },
      { id: 'react-query', name: 'React Query', role: 'Server State Caching', detail: 'Smart request deduplication, optimistic UI, and background syncing.', icon: ReactIcon },
      { id: 'rest-apis', name: 'Axios & REST APIs', role: 'Typed API Integration', detail: 'Resilient interceptors, auth refresh, and structured data adapters.', icon: Globe },
    ],
  },
  {
    number: '03',
    title: 'Backend & Cloud Services',
    subtitle: 'PostgreSQL cloud data layers and headless CMS content orchestration.',
    skills: [
      { id: 'supabase', name: 'Supabase', role: 'PostgreSQL & Real-Time', detail: 'Relational schemas, RLS security policies, auth, and live updates.', icon: SupabaseIcon },
      { id: 'strapi', name: 'Strapi CMS', role: 'Headless Content API', detail: 'Structured collections, RBAC workflows, and automated document APIs.', icon: StrapiIcon },
    ],
  },
  {
    number: '04',
    title: 'Testing, CI/CD & Tooling',
    subtitle: 'Automated quality assurance, monorepo tooling, and reliable release pipelines.',
    skills: [
      { id: 'jest', name: 'Jest', role: 'Unit & Snapshot Tests', detail: 'Strict unit test assertions guarding state reducers and business logic.', icon: JestIcon },
      { id: 'playwright', name: 'Playwright', role: 'Automated E2E Testing', detail: 'Full browser end-to-end flows verifying auth, dashboards, and forms.', icon: Terminal },
      { id: 'monorepo', name: 'Monorepo (Rush)', role: 'Scalable Workspace', detail: 'Shared package workspaces across multi-app engineering teams.', icon: Workflow },
      { id: 'git', name: 'Git', role: 'Version Control', detail: 'Clean commit graphs, isolated feature branching, and peer reviews.', icon: GitIcon },
      { id: 'github-actions', name: 'GitHub Actions', role: 'CI/CD Automation', detail: 'Automated lint, typecheck, and build verification before merge.', icon: GitHubIcon },
    ],
  },
];

// Tactile 3D-tilting skill monolith wired directly into the WebGL shader ripple surface
function SkillMonolithCard({
  skill,
  isFocused,
  onFocus,
}: {
  skill: SkillItem;
  isFocused: boolean;
  onFocus: (skillId: string, rect: DOMRect) => void;
}) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const Icon = skill.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(700px) rotateX(${(-py * 10).toFixed(2)}deg) rotateY(${(px * 12).toFixed(2)}deg) translateY(-3px)`;
  };

  const handleMouseEnter = () => {
    const el = cardRef.current;
    if (!el) return;
    onFocus(skill.id, el.getBoundingClientRect());
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = '';
  };

  return (
    <button
      ref={cardRef}
      type="button"
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleMouseEnter}
      className={`text-left group relative p-4 sm:p-5 rounded-2xl border transition-[border-color,background-color,box-shadow] duration-200 flex items-center gap-4 overflow-hidden cursor-pointer will-change-transform ${
        isFocused
          ? 'bg-[#0e0e13]/95 border-amber-400 shadow-[0_14px_34px_rgba(0,0,0,0.9),0_0_24px_rgba(245,158,11,0.2)]'
          : 'bg-[#07070a]/82 border-amber-500/20 hover:border-amber-400/70 hover:bg-[#0b0b10]/90'
      }`}
    >
      {/* Top metallic light catch edge */}
      <span
        className={`absolute top-0 inset-x-4 h-px bg-linear-to-r from-transparent via-amber-300 to-transparent transition-opacity duration-200 pointer-events-none ${
          isFocused ? 'opacity-90' : 'opacity-0 group-hover:opacity-65'
        }`}
      />

      <div
        className={`w-11 h-11 rounded-xl bg-black/85 border flex items-center justify-center shrink-0 transition-transform duration-200 ${
          isFocused
            ? 'border-amber-400/80 scale-105'
            : 'border-amber-500/25 group-hover:border-amber-400/55 group-hover:scale-105'
        }`}
      >
        <Icon className="w-6 h-6" />
      </div>

      <div className="min-w-0 flex-1">
        <h4
          className={`text-sm sm:text-base font-bold tracking-tight truncate transition-colors ${
            isFocused ? 'text-amber-300' : 'text-white group-hover:text-amber-200'
          }`}
        >
          {skill.name}
        </h4>
        <p className="text-[11px] font-mono text-zinc-400 truncate mt-0.5">
          {skill.role}
        </p>
      </div>
    </button>
  );
}

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [focusedSkillId, setFocusedSkillId] = useState<string>('threejs');
  const [rippleTrigger, setRippleTrigger] = useState<RippleTrigger | null>(null);

  const flatSkills = useMemo(
    () =>
      SKILL_CATEGORIES.flatMap((cat) =>
        cat.skills.map((skill) => ({
          ...skill,
          categoryNumber: cat.number,
          categoryTitle: cat.title,
        }))
      ),
    []
  );

  const focusedSkill = useMemo(
    () => flatSkills.find((s) => s.id === focusedSkillId) || flatSkills[0],
    [flatSkills, focusedSkillId]
  );

  const handleSkillFocus = useCallback((skillId: string, rect: DOMRect) => {
    setFocusedSkillId(skillId);
    const sec = sectionRef.current;
    if (!sec) return;
    const secRect = sec.getBoundingClientRect();
    const nx = Math.max(0.05, Math.min(0.95, (rect.left + rect.width * 0.5 - secRect.left) / Math.max(secRect.width, 1)));
    const ny = Math.max(0.05, Math.min(0.95, (rect.top + rect.height * 0.5 - secRect.top) / Math.max(secRect.height, 1)));
    setRippleTrigger({ id: Date.now() + Math.random(), nx, ny });
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-chapter-row',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            refreshPriority: 5,
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const FocusedIcon = focusedSkill.icon;

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative z-20 isolate w-full min-h-screen bg-[#000000] text-white py-24 md:py-32 px-5 sm:px-8 md:px-14 lg:px-20 overflow-x-clip select-none border-t border-amber-500/35 shadow-[0_-40px_100px_rgba(0,0,0,0.98)]"
    >
      {/* Glowing Golden Horizon Top Edge rising over Fixed About Me */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-linear-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_24px_#f59e0b] pointer-events-none z-20" />

      {/* Full-Bleed Atmospheric Three.js GLSL Wave Terrain & Sculpted Gold Knot */}
      <SkillsWebGLCore
        sectionRef={sectionRef}
        rippleTrigger={rippleTrigger}
        activeSkillKey={focusedSkill.id}
      />

      {/* Subtle Ambient Contrast Vignette over WebGL Edges (Zero CSS blur) */}
      <div
        className="absolute inset-0 pointer-events-none z-1"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 45%, transparent 20%, rgba(0,0,0,0.72) 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* ================= EDITORIAL HEADER & LIVE SHADER READOUT ================= */}
        <div className="skill-chapter-row flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 pb-8 border-b border-amber-500/20">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 font-mono text-xs tracking-[0.2em] uppercase mb-4 shadow-[0_0_20px_rgba(245,158,11,0.15)]">
              <Orbit className="w-3.5 h-3.5 text-amber-400" />
              <span>02 // TECHNICAL ARSENAL</span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none text-white">
              SKILLS &amp;{' '}
              <span className="bg-linear-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                EXPERTISE
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-zinc-400 font-light mt-3 max-w-xl leading-relaxed">
              Move across any stack module to send real-time GLSL waves through the Three.js terrain and inspect its role in production systems.
            </p>
          </div>

          {/* Live Telemetry Inspector Pill (Reacts instantly to hovered skill) */}
          <div className="w-full lg:max-w-md rounded-2xl bg-[#07070a]/90 border border-amber-400/40 p-4 flex items-center gap-3.5 shadow-[0_14px_40px_rgba(0,0,0,0.85)]">
            <div className="w-11 h-11 rounded-xl bg-black border border-amber-400/60 flex items-center justify-center shrink-0">
              <FocusedIcon className="w-6 h-6" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-amber-400 tracking-wider uppercase">
                  {focusedSkill.categoryNumber} // ACTIVE FOCUS
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              </div>
              <div className="text-sm sm:text-base font-black text-white truncate">
                {focusedSkill.name}
              </div>
              <p className="text-[11px] text-zinc-400 font-light leading-snug line-clamp-2">
                {focusedSkill.detail}
              </p>
            </div>
          </div>
        </div>

        {/* ================= 4 EDITORIAL CHAPTER INDEX STRIPS ================= */}
        <div className="divide-y divide-amber-500/15">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.number}
              className="skill-chapter-row py-10 first:pt-2 last:pb-2 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              {/* LEFT CHAPTER INDEX */}
              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="font-mono text-4xl sm:text-5xl font-black text-amber-400/85 tracking-tighter leading-none">
                    {category.number}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-widest border border-white/10 bg-[#08080a]/80 px-2.5 py-0.5 rounded-full">
                    {category.skills.length} Technologies
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  {category.title}
                </h3>

                <p className="text-xs sm:text-sm text-zinc-400 font-light mt-2 leading-relaxed max-w-sm">
                  {category.subtitle}
                </p>
              </div>

              {/* RIGHT 3D-TILTING MONOLITH TILES */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
                {category.skills.map((skill) => (
                  <SkillMonolithCard
                    key={skill.id}
                    skill={skill}
                    isFocused={focusedSkill.id === skill.id}
                    onFocus={handleSkillFocus}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
