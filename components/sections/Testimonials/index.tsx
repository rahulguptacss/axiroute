'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import type { TestimonialsSectionData } from '../../types';

export default function Testimonials({ data }: { data: TestimonialsSectionData }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prevIdx) => (prevIdx === 0 ? data.items.length - 1 : prevIdx - 1));
  };

  const next = () => {
    setCurrentIndex((prevIdx) => (prevIdx === data.items.length - 1 ? 0 : prevIdx + 1));
  };

  return (
    <section id={data.id} className="relative py-10 sm:py-12 lg:py-14 bg-[#f6f9f8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fdf8f3] border border-[#e6d2bc] mb-3">
            <span className="w-2 h-2 rounded-full bg-[#a26c3c] animate-pulse" />
            <span className="text-xs font-semibold text-[#8f5c30] uppercase tracking-wider">
              {data.eyebrow}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#062c2d] tracking-tight">
            {data.title}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a26c3c] via-[#b87f49] to-[#8f5c30]">
              {data.title_highlight}
            </span>
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            {data.subtitle}
          </p>
        </div>

        {/* Carousel / Cards View */}
        <div className="relative">
          {/* Desktop Grid (3 cards) */}
          <div className="hidden lg:grid grid-cols-3 gap-6">
            {data.items.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-[#094041]/12 hover:border-[#bf9568]/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#fdf8f3] text-[#a26c3c] border border-[#e6d2bc]/60 flex items-center justify-center">
                      <Quote className="w-5 h-5 fill-[#a26c3c]/20" />
                    </div>
                    {/* Stars in Bronze Gold */}
                    <div className="flex items-center gap-1">
                      {Array.from({ length: item.rating }).map((_, sIdx) => (
                        <Star key={sIdx} className="w-4 h-4 fill-[#bf9568] text-[#a26c3c]" />
                      ))}
                    </div>
                  </div>

                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* Client Profile */}
                <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden bg-slate-100 border-2 border-[#bf9568]/50 shrink-0">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#062c2d]">{item.name}</h3>
                    <p className="text-xs text-slate-600 font-medium">{item.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile / Tablet Interactive Slider */}
          <div className="lg:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl p-6 border border-[#094041]/12 shadow-md flex flex-col justify-between min-h-[280px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#fdf8f3] text-[#a26c3c] border border-[#e6d2bc]/60 flex items-center justify-center">
                      <Quote className="w-5 h-5 fill-[#a26c3c]/20" />
                    </div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: data.items[currentIndex].rating }).map((_, sIdx) => (
                        <Star key={sIdx} className="w-4 h-4 fill-[#bf9568] text-[#a26c3c]" />
                      ))}
                    </div>
                  </div>

                  <p className="text-slate-700 text-sm leading-relaxed italic mb-6">
                    &ldquo;{data.items[currentIndex].quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden bg-slate-100 border-2 border-[#bf9568]/50 shrink-0">
                    <Image
                      src={data.items[currentIndex].avatar}
                      alt={data.items[currentIndex].name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#062c2d]">
                      {data.items[currentIndex].name}
                    </h3>
                    <p className="text-xs text-slate-600 font-medium">
                      {data.items[currentIndex].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Mobile Navigation Arrows & Dots */}
            <div className="flex items-center justify-between mt-5">
              <button
                onClick={prev}
                aria-label={data.prev_aria}
                className="p-2.5 rounded-full bg-white border border-[#094041]/15 text-[#094041] hover:text-[#a26c3c] hover:border-[#bf9568] transition-colors shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2">
                {data.items.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    onClick={() => setCurrentIndex(dotIdx)}
                    aria-label={data.items[dotIdx]?.name}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      dotIdx === currentIndex ? 'w-6 bg-[#a26c3c]' : 'w-2 bg-[#094041]/25'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                aria-label={data.next_aria}
                className="p-2.5 rounded-full bg-white border border-[#094041]/15 text-[#094041] hover:text-[#a26c3c] hover:border-[#bf9568] transition-colors shadow-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
