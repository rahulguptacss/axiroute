'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
import type { HeaderData } from '../../types';
import { gsapScrollTo } from '../../ui/SmoothScroll';

export default function Header({ data }: { data: HeaderData }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(data.links[0]?.href ?? '#home');
  const [scrolled, setScrolled] = useState(false);
  const isClickScrolling = useRef(false);

  const scrollTo = (href: string) => {
    setActive(href);
    isClickScrolling.current = true;
    setOpen(false);

    gsapScrollTo(href, 76, 1.0);
    if (typeof window !== 'undefined' && href.startsWith('#')) {
      window.history.replaceState(null, '', href);
    }

    window.setTimeout(() => {
      isClickScrolling.current = false;
    }, 1100);
  };

  useEffect(() => {
    let rafId: number | null = null;

    const onScroll = () => {
      if (rafId !== null) return;

      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const scrollY = window.scrollY;
        setScrolled(scrollY > 20);

        if (isClickScrolling.current) return;

        const windowHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;

        if (scrollY + windowHeight >= docHeight - 80) {
          const lastLink = data.links[data.links.length - 1];
          if (lastLink) {
            setActive(lastLink.href);
            return;
          }
        }

        const headerOffset = 90;
        let current = data.links[0]?.href ?? '#home';
        for (const link of data.links) {
          const section = document.getElementById(link.href.replace('#', ''));
          if (section) {
            const rect = section.getBoundingClientRect();
            if (rect.top <= headerOffset) {
              current = link.href;
            }
          }
        }
        setActive(current);
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [data.links]);

  return (
    <>
      {/* 1. Top Utility Information Bar (Deep Forest Teal matching Axiroute logo) */}
      {data.top_bar && (
        <div className="relative z-40 bg-[#062b2c] text-slate-200 text-xs py-2 sm:py-2.5 px-4 sm:px-6 lg:px-8 border-b border-[#bf9568]/20">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            {/* Left: Contact Info */}
            <div className="flex items-center gap-4 sm:gap-6">
              {data.top_bar.phone && (
                <a
                  href={data.top_bar.phone_href || `tel:${data.top_bar.phone}`}
                  className="flex items-center gap-2 hover:text-[#d4aa7d] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#bf9568] shrink-0" />
                  <span className="font-medium text-white/95">{data.top_bar.phone}</span>
                </a>
              )}
              {data.top_bar.email && (
                <a
                  href={data.top_bar.email_href || `mailto:${data.top_bar.email}`}
                  className="hidden sm:flex items-center gap-2 hover:text-[#d4aa7d] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[#bf9568] shrink-0" />
                  <span>{data.top_bar.email}</span>
                </a>
              )}
            </div>

            {/* Right: Address & Hours */}
            <div className="flex items-center gap-4 sm:gap-6">
              {data.top_bar.address && (
                <div className="hidden md:flex items-center gap-2 text-slate-200">
                  <MapPin className="h-3.5 w-3.5 text-[#bf9568] shrink-0" />
                  <span>{data.top_bar.address}</span>
                </div>
              )}
              {data.top_bar.hours && (
                <div className="hidden lg:flex items-center gap-2 text-slate-300">
                  <Clock className="h-3.5 w-3.5 text-[#bf9568] shrink-0" />
                  <span>{data.top_bar.hours}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. Main Navbar: Sticky at top-0 with zero jitter */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-200 h-16 sm:h-[72px] flex items-center bg-white ${
          scrolled
            ? 'shadow-lg shadow-[#094041]/10 border-b border-[#094041]/10'
            : 'border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between w-full h-full">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#home');
            }}
            className="flex items-center select-none py-1"
            aria-label={data.logo_text}
          >
            <div className="relative h-12 w-44 sm:h-[54px] sm:w-56 lg:h-[58px] lg:w-60">
              <Image
                src={data.logo}
                alt={data.logo_text}
                fill
                priority
                className="object-contain object-left pointer-events-none"
              />
            </div>
          </a>

          {/* Desktop Navigation Links */}
          {data.links && data.links.length > 0 && (
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {data.links.map((link) => {
                const isActive = active === link.href;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className={`relative px-3 py-1.5 text-xs xl:text-sm font-semibold transition-all duration-200 select-none ${
                      isActive
                        ? 'text-[#a26c3c]'
                        : 'text-[#062c2d] hover:text-[#a26c3c]'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <motion.div
                        layoutId="header-active-line"
                        className="absolute bottom-0 inset-x-3 h-0.5 bg-[#a26c3c] rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          )}

          {/* Right Action: CTA Button & Mobile Hamburger */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            <a
              href={data.button_href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(data.button_href);
              }}
              className="group relative inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-[#a26c3c] to-[#b87f49] hover:from-[#094041] hover:to-[#0d5455] px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-bold text-white shadow-md shadow-[#a26c3c]/25 hover:shadow-lg hover:shadow-[#094041]/30 transition-all duration-300 active:scale-95 whitespace-nowrap"
            >
              <span>{data.button_text}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label={data.menu_toggle_aria}
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#f6f9f8] text-[#094041] hover:text-[#a26c3c] hover:border-[#a26c3c] transition lg:hidden active:scale-95 shrink-0"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-[#052425]/60 backdrop-blur-xs lg:hidden"
            />
            <motion.div
              initial={{ y: '-100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '-100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="fixed top-0 inset-x-0 z-50 max-h-[90vh] overflow-y-auto bg-white border-b border-slate-200 shadow-2xl p-5 sm:p-6 lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="relative h-10 w-40">
                  <Image
                    src={data.logo}
                    alt={data.logo_text}
                    fill
                    className="object-contain object-left pointer-events-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f6f9f8] text-[#094041] hover:bg-[#e8f0ef]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Mobile Links */}
              <div className="flex flex-col gap-1 py-4">
                {data.links.map((link) => {
                  const isActive = active === link.href;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.href);
                      }}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${
                        isActive
                          ? 'bg-[#094041] text-white shadow-sm'
                          : 'text-[#062c2d] hover:bg-[#f6f9f8]'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ArrowRight className={`h-4 w-4 ${isActive ? 'text-[#d4aa7d]' : 'text-slate-400'}`} />
                    </a>
                  );
                })}
              </div>

              {/* Mobile Contact Shortcuts */}
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5 text-xs text-slate-600">
                {data.phone && (
                  <a
                    href={data.phone_href}
                    className="flex items-center gap-2 py-2 px-3 rounded-lg bg-[#f6f9f8]"
                  >
                    <Phone className="h-4 w-4 text-[#a26c3c]" />
                    <span className="font-semibold text-[#062c2d]">{data.phone}</span>
                  </a>
                )}
                {data.top_bar?.email && (
                  <a
                    href={data.top_bar.email_href}
                    className="flex items-center gap-2 py-2 px-3 rounded-lg bg-[#f6f9f8]"
                  >
                    <Mail className="h-4 w-4 text-[#a26c3c]" />
                    <span>{data.top_bar.email}</span>
                  </a>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
