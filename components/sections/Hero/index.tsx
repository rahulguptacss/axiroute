'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import type { HeroSectionData } from '../../types';
import { gsapScrollTo } from '../../ui/SmoothScroll';

export default function Hero({ data }: { data: HeroSectionData }) {
  const scrollTo = (href: string) => {
    gsapScrollTo(href, 88, 1.3);
  };

  return (
    <section
      id={data.id}
      className="relative min-h-[440px] sm:min-h-[490px] lg:min-h-[540px] xl:min-h-[560px] bg-[#052425] text-white flex items-center overflow-hidden py-10 sm:py-12 lg:py-14"
    >
      {/* Background Logistics Image (Truck, Ship, Airplane, Cranes) */}
      <div className="absolute inset-0 z-0">
        <Image
          src={data.image}
          alt={`${data.title_start} ${data.title_highlight}`}
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-[72%_center] lg:object-center"
        />

        {/* Seamless Deep Forest Teal Gradient Mask matching Axiroute brand */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#052425]/90 via-[#062f30]/55 via-40% to-transparent" />
        {/* Mobile top/bottom readability gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#052425]/85 via-transparent to-[#052425]/45 lg:hidden" />

        {/* Subtle World Map / Arc Graphic Watermark in warm bronze gold */}
        <div className="absolute bottom-0 left-0 w-80 sm:w-96 h-64 pointer-events-none opacity-25 z-0">
          <svg
            viewBox="0 0 400 300"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full text-[#bf9568]"
          >
            <circle cx="80" cy="220" r="140" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
            <circle cx="80" cy="220" r="90" stroke="currentColor" strokeWidth="0.8" />
            <circle cx="80" cy="220" r="40" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" />
            <path d="M 0 220 Q 150 140 300 220" stroke="currentColor" strokeWidth="0.7" strokeDasharray="4 4" />
            <path d="M 0 160 Q 180 80 360 160" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" />
          </svg>
        </div>
      </div>

      {/* Hero Content Container */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-start"
          >
            {/* Eyebrow with Warm Gold Accent Dash */}
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <span className="w-8 sm:w-10 h-[2.5px] bg-[#bf9568] rounded-full" />
              <span className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-slate-100 uppercase">
                {data.eyebrow}
              </span>
            </div>

            {/* Main Imposing Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.75rem] font-extrabold leading-[1.12] tracking-tight text-white mb-4 sm:mb-6">
              <span className="block">{data.title_start}</span>
              <span className="text-[#d4aa7d]">{data.title_highlight}</span>{' '}
              <span className="text-white">{data.title_end || ''}</span>
            </h1>

            {/* Description Subtitle */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-200/90 font-normal leading-relaxed max-w-xl mb-6 sm:mb-7">
              {data.description}
            </p>

            {/* Action Buttons Row */}
            <div className="flex flex-wrap items-center gap-5 sm:gap-7">
              {/* Primary CTA Button */}
              <button
                type="button"
                onClick={() => scrollTo(data.primary_button_href)}
                className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-lg bg-gradient-to-r from-[#a26c3c] to-[#b87f49] hover:from-[#8d5b30] hover:to-[#a26c3c] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#a26c3c]/30 hover:shadow-xl hover:shadow-[#a26c3c]/40 transition-all duration-200 active:scale-95 cursor-pointer group"
              >
                <span>{data.primary_button_text}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              {/* Call Us Now Phone CTA */}
              {data.hotline && (
                <a
                  href={data.secondary_button_href || `tel:${data.hotline}`}
                  className="inline-flex items-center gap-3.5 group cursor-pointer"
                >
                  <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#094041] border border-[#bf9568]/35 text-[#d4aa7d] group-hover:bg-[#a26c3c] group-hover:text-white group-hover:border-[#bf9568] transition-colors duration-200 shadow-md">
                    <Phone className="h-4 w-4 sm:h-5 sm:w-5 fill-current" />
                  </div>
                  <div className="text-left">
                    <span className="block text-xs text-slate-300 font-normal leading-tight">
                      {data.hotline_label}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-white tracking-wide leading-tight group-hover:text-[#d4aa7d] transition-colors">
                      {data.hotline}
                    </span>
                  </div>
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
