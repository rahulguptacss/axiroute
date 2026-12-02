'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, type PanInfo } from 'framer-motion';
import {
  Ship,
  Plane,
  Warehouse,
  Truck,
  Train,
  Network,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { ServicesSectionData } from '../../types';
import { gsapScrollTo } from '../../ui/SmoothScroll';

function getServiceIcon(icon: string) {
  switch (icon.toLowerCase()) {
    case 'ship':
      return <Ship className="w-4 h-4" />;
    case 'plane':
      return <Plane className="w-4 h-4" />;
    case 'warehouse':
      return <Warehouse className="w-4 h-4" />;
    case 'truck':
      return <Truck className="w-4 h-4" />;
    case 'train':
      return <Train className="w-4 h-4" />;
    case 'chain':
    default:
      return <Network className="w-4 h-4" />;
  }
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: 'spring' as const, stiffness: 260, damping: 26 },
      opacity: { duration: 0.35, ease: 'easeOut' as const },
      scale: { duration: 0.35, ease: 'easeOut' as const },
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
    scale: 0.95,
    transition: {
      x: { type: 'spring' as const, stiffness: 260, damping: 26 },
      opacity: { duration: 0.25, ease: 'easeIn' as const },
      scale: { duration: 0.25, ease: 'easeIn' as const },
    },
  }),
};

export default function Services({ data }: { data: ServicesSectionData }) {
  const total = data.items.length;
  const intervalMs = data.slider?.interval_ms ?? 4000;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [isHovered, setIsHovered] = useState(false);

  const handleScroll = (href: string) => {
    gsapScrollTo(href, 76, 1.2);
  };

  useEffect(() => {
    const updateViewport = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToSlide = (targetIdx: number) => {
    if (targetIdx === currentIndex) return;
    setDirection(targetIdx > currentIndex ? 1 : -1);
    setCurrentIndex(targetIdx);
  };

  useEffect(() => {
    if (isHovered || total <= 1) return;
    const timer = window.setInterval(() => {
      nextSlide();
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isHovered, total, intervalMs, nextSlide]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      nextSlide();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      prevSlide();
    }
  };

  const visibleServices = Array.from({ length: Math.min(cardsPerView, total) }, (_, offset) => {
    const itemIndex = (currentIndex + offset) % total;
    return {
      service: data.items[itemIndex],
      offset,
    };
  });

  return (
    <section
      id={data.id}
      className="relative py-10 sm:py-14 lg:py-16 bg-[#f6f9f8] border-y border-[#094041]/10 overflow-hidden"
    >
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#094041_0.8px,transparent_0.8px)] [background-size:28px_28px] opacity-[0.06] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header + Arrow Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#fdf8f3] border border-[#e6d2bc] mb-3 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#a26c3c] animate-pulse" />
              <span className="text-xs font-bold text-[#8f5c30] uppercase tracking-wider">
                {data.eyebrow}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-[#062c2d] tracking-tight leading-[1.15] mb-2.5">
              {data.title}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a26c3c] via-[#b87f49] to-[#8f5c30]">
                {data.title_highlight}
              </span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {data.subtitle}
            </p>
          </div>

          {/* Prev / Next Arrows Only */}
          <div className="flex items-center gap-2.5 self-start lg:self-end shrink-0">
            <button
              type="button"
              onClick={prevSlide}
              aria-label={data.slider?.prev_aria}
              className="w-10 h-10 rounded-full bg-white border border-[#094041]/15 text-[#094041] hover:bg-[#094041] hover:text-white hover:border-[#094041] flex items-center justify-center shadow-sm transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label={data.slider?.next_aria}
              className="w-10 h-10 rounded-full bg-white border border-[#094041]/15 text-[#094041] hover:bg-[#094041] hover:text-white hover:border-[#094041] flex items-center justify-center shadow-sm transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Auto-Sliding Motion Track (Pauses on Hover, Supports Drag/Swipe) */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative"
        >
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={handleDragEnd}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 touch-pan-y cursor-grab active:cursor-grabbing"
          >
            <AnimatePresence initial={false} mode="popLayout" custom={direction}>
              {visibleServices.map(({ service }) => (
                <motion.article
                  key={service.id}
                  layout
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  whileHover={{ y: -5 }}
                  transition={{ layout: { type: 'spring', stiffness: 260, damping: 28 } }}
                  onClick={() => handleScroll(service.link_href)}
                  className="group relative bg-white rounded-2xl border border-[#094041]/12 shadow-sm hover:shadow-2xl hover:shadow-[#094041]/14 hover:border-[#bf9568]/70 transition-shadow duration-300 flex flex-col overflow-hidden cursor-pointer select-none"
                >
                  {/* Compact Top Image Container */}
                  <div className="relative h-40 sm:h-44 w-full overflow-hidden bg-[#052425]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      draggable={false}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-[center_58%] group-hover:scale-108 transition-transform duration-700"
                    />
                    {/* Deep Teal Vignette Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#052425]/80 via-[#052425]/15 to-transparent" />

                    {/* Top-Left: Number Pill */}
                    <span className="absolute top-3 left-3 z-10 inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#062c2d]/85 backdrop-blur-md border border-[#bf9568]/40 text-[11px] font-bold text-[#d4aa7d] tracking-wider">
                      {service.number}
                    </span>

                    {/* Top-Right: Service Category Tag */}
                    <span className="absolute top-3 right-3 z-10 inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#a26c3c]/95 backdrop-blur-md text-[11px] font-bold text-white shadow-sm">
                      {service.tag}
                    </span>

                    {/* Bottom-Left: Floating Service Icon */}
                    <motion.div
                      whileHover={{ rotate: 6, scale: 1.08 }}
                      className="absolute bottom-2.5 left-3.5 z-10 w-9 h-9 rounded-lg bg-[#094041] text-[#d4aa7d] border border-[#bf9568]/45 flex items-center justify-center shadow-lg group-hover:bg-[#a26c3c] group-hover:text-white group-hover:border-white/40 transition-colors duration-300"
                    >
                      {getServiceIcon(service.icon)}
                    </motion.div>
                  </div>

                  {/* Compact Card Body */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col">
                    <h3 className="text-base sm:text-[17px] font-bold text-[#062c2d] group-hover:text-[#a26c3c] transition-colors mb-1.5 leading-snug">
                      {service.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-3 line-clamp-2">
                      {service.description}
                    </p>

                    {/* Feature Highlights from data.json */}
                    <div className="flex flex-wrap gap-1.5 mb-3.5">
                      {service.highlights.map((hl, hIdx) => (
                        <span
                          key={hIdx}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#f6f9f8] border border-[#094041]/10 text-[11px] font-semibold text-[#062c2d]"
                        >
                          <CheckCircle2 className="w-3 h-3 text-[#a26c3c] shrink-0" />
                          <span>{hl}</span>
                        </span>
                      ))}
                    </div>

                    {/* Bottom Interactive Action Row */}
                    <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-[#094041] group-hover:text-[#a26c3c] uppercase tracking-wider transition-colors">
                        {service.link_text}
                      </span>
                      <div className="w-7 h-7 rounded-full bg-[#fdf8f3] border border-[#e6d2bc] text-[#a26c3c] flex items-center justify-center group-hover:bg-[#094041] group-hover:border-[#094041] group-hover:text-white transition-all duration-200">
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Animated Pagination Dots & Live Auto-Slide Progress Bar */}
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {data.items.map((item, dotIdx) => {
                const isActive = dotIdx === currentIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToSlide(dotIdx)}
                    aria-label={item.title}
                    className={`relative h-2.5 rounded-full transition-all duration-300 overflow-hidden cursor-pointer ${
                      isActive ? 'w-6 bg-[#094041]/25' : 'w-2.5 bg-[#094041]/20 hover:bg-[#bf9568]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        key={`${currentIndex}-${!isHovered}`}
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{
                          duration: !isHovered ? intervalMs / 1000 : 0.2,
                          ease: 'linear',
                        }}
                        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#094041] to-[#a26c3c]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Slide Counter */}
            <div className="flex items-center gap-2 text-xs font-bold text-[#094041]">
              <span className="text-[#a26c3c]">{data.items[currentIndex]?.number}</span>
              <span className="text-slate-400">/</span>
              <span>{String(total).padStart(2, '0')}</span>
              <span className="text-slate-500 font-medium ml-1">
                {data.items[currentIndex]?.title}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom CTA Strip - 100% from data.json */}
        <div className="mt-8 rounded-2xl bg-[#094041] p-5 sm:p-7 text-white shadow-xl border border-[#bf9568]/35 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              {data.cta_title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-200/85 mt-0.5">
              {data.cta_subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleScroll(data.button_href)}
            className="inline-flex items-center gap-2.5 px-6 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#a26c3c] to-[#b87f49] hover:from-[#8d5b30] hover:to-[#a26c3c] text-white font-bold text-sm shadow-lg shadow-[#052425]/40 transition-all duration-200 group cursor-pointer shrink-0"
          >
            <span>{data.button_text}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
