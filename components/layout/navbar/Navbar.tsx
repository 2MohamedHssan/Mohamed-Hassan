'use client';

import Image from 'next/image';
import NavLinks from './NavLinks';
import MobileBtn from './MobileBtn';
import MobileMenue from './MobileMenue';
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { smoothScrollTo } from '@/lib/smoothScroll';

function Navbar() {
  const [open, setOpen] = useState(false);
  const [showNav, setShowNav] = useState(true);

  const handleNavigate = useCallback((href: string) => {
    setOpen(false);
    smoothScrollTo(href);
  }, []);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let isShown = true;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;

      if (currentScrollY < 50) {
        if (!isShown) {
          isShown = true;
          setShowNav(true);
        }
        lastScrollY = currentScrollY;
        return;
      }

      if (Math.abs(delta) < 8) return;

      if (delta < 0 && !isShown) {
        isShown = true;
        setShowNav(true);
      } else if (delta > 0 && isShown) {
        isShown = false;
        setShowNav(false);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <motion.nav
      initial={{ y: 0 }}
      animate={{
        y: showNav ? 0 : -100,
        opacity: showNav ? 1 : 0,
      }}
      transition={{
        duration: 0.22,
        ease: 'easeOut',
      }}
      className="fixed top-0 left-0 right-0 z-50 w-full bg-[#000000]/90 backdrop-blur-md border-b border-amber-500/20 shadow-[0_4px_30px_rgba(0,0,0,0.8)] will-change-transform"
    >
      <div className="flex items-center p-2 overflow-hidden justify-between w-full px-4 container mx-auto">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('#top');
          }}
          aria-label="Back to top"
          className="w-14 h-12 md:w-20 md:h-14 relative block cursor-pointer"
        >
          <Image
            loading="eager"
            src="/logo.webp"
            alt="logo"
            fill
            sizes="80px"
          />
        </a>
        <NavLinks onNavigate={handleNavigate} />
        {/* Mobile Menu */}
        <AnimatePresence>
          {open && <MobileMenue onNavigate={handleNavigate} />}
        </AnimatePresence>
        <MobileBtn open={open} setOpen={setOpen} />
      </div>
    </motion.nav>
  );
}

export default Navbar;
