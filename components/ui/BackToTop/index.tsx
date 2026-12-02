'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import type { BackToTopData } from '../../types';
import { gsapScrollTo } from '../SmoothScroll';

export default function BackToTop({ data }: { data: BackToTopData }) {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 260);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    gsapScrollTo(0, 0, 1.0);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label={data.aria_label}
          initial={{ opacity: 0, scale: 0.5, y: 28, rotate: -15 }}
          animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 28, rotate: 15 }}
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          whileHover={{ scale: 1.1, y: -4 }}
          whileTap={{ scale: 0.92 }}
          className="fixed bottom-6 right-6 z-50 group flex h-13 w-13 items-center justify-center rounded-full bg-[#072e2f] text-white shadow-xl shadow-[#052425]/40 cursor-pointer"
        >
          {/* Ambient Copper Halo Glow */}
          <span className="absolute inset-0 rounded-full bg-[#bf9568]/20 blur-md opacity-60 group-hover:opacity-100 group-hover:bg-[#a26c3c]/35 transition-all duration-300 pointer-events-none" />

          {/* Circular Scroll Progress SVG Ring */}
          <svg
            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
            viewBox="0 0 52 52"
          >
            <circle
              cx="26"
              cy="26"
              r="23"
              fill="none"
              stroke="rgba(191, 149, 104, 0.22)"
              strokeWidth="3"
            />
            <motion.circle
              cx="26"
              cy="26"
              r="23"
              fill="none"
              stroke="url(#axiroute-scroll-grad)"
              strokeWidth="3"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
            />
            <defs>
              <linearGradient id="axiroute-scroll-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d4aa7d" />
                <stop offset="100%" stopColor="#a26c3c" />
              </linearGradient>
            </defs>
          </svg>

          {/* Animated Inner Arrow */}
          <motion.span
            animate={{ y: [0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="relative z-10 flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-[#094041] to-[#062c2d] group-hover:from-[#a26c3c] group-hover:to-[#b87f49] transition-colors duration-300 shadow-inner"
          >
            <ArrowUp className="h-4 w-4 stroke-[2.6] text-[#d4aa7d] group-hover:text-white transition-colors duration-300" />
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
