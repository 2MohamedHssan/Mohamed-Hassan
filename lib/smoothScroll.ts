'use client';

import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollToPlugin);

type TargetResolver = () => number;

const customResolvers = new Map<string, TargetResolver>();
let activeScrollTween: gsap.core.Tween | null = null;

/**
 * Registers a dynamic vertical scroll-Y resolver for virtual/runway section anchors (like #about).
 */
export function registerScrollTarget(href: string, resolver: TargetResolver): () => void {
  customResolvers.set(href, resolver);
  return () => {
    if (customResolvers.get(href) === resolver) {
      customResolvers.delete(href);
    }
  };
}

/**
 * Computes the exact document Y coordinate for any section href or top anchor.
 */
export function resolveScrollDestination(href: string): number | null {
  if (typeof window === 'undefined') return null;

  if (href === '#top' || href === '#' || href === '/') {
    return 0;
  }

  const custom = customResolvers.get(href);
  if (custom) {
    return Math.max(0, custom());
  }

  const id = href.startsWith('#') ? href.slice(1) : href;
  const el = document.getElementById(id);
  if (!el) return null;

  const rect = el.getBoundingClientRect();
  const baseTop = rect.top + window.scrollY;

  // Land cleanly after the Projects sticky cascade entrance so cards are immediately framed
  if (id === 'projects') {
    const enterLead = Math.min(window.innerHeight * 0.52, 420);
    return Math.max(0, baseTop + enterLead);
  }

  return Math.max(0, baseTop);
}

/**
 * Smoothly glides the viewport to the requested anchor via GSAP ScrollToPlugin.
 * Automatically releases control if the user manually scrolls or touches the screen.
 */
export function smoothScrollTo(href: string): void {
  if (typeof window === 'undefined') return;

  const targetY = resolveScrollDestination(href);
  if (targetY === null) return;

  if (activeScrollTween) {
    activeScrollTween.kill();
    activeScrollTween = null;
  }

  const distance = Math.abs(targetY - window.scrollY);
  if (distance < 2) return;

  // Respect user's reduced-motion preference cleanly
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo({ top: targetY });
    return;
  }

  // Adaptive cinematic duration scaled by travel distance (0.75s -> 1.65s)
  const duration = Math.min(1.65, Math.max(0.75, 0.55 + distance / 3600));

  activeScrollTween = gsap.to(window, {
    duration,
    scrollTo: {
      y: targetY,
      autoKill: true,
    },
    ease: 'power3.inOut',
    overwrite: 'auto',
    onComplete: () => {
      activeScrollTween = null;
    },
    onInterrupt: () => {
      activeScrollTween = null;
    },
  });
}
