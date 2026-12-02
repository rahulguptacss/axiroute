'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, ShieldCheck, Headphones, Layers } from 'lucide-react';
import type { WhyChooseUsSectionData } from '../../types';

function getFeatureIcon(icon: string) {
  switch (icon.toLowerCase()) {
    case 'map-pin':
      return <MapPin className="w-5 h-5" />;
    case 'shield-check':
      return <ShieldCheck className="w-5 h-5" />;
    case 'headphones':
      return <Headphones className="w-5 h-5" />;
    case 'layers':
    default:
      return <Layers className="w-5 h-5" />;
  }
}

export default function WhyChooseUs({ data }: { data: WhyChooseUsSectionData }) {
  return (
    <section id={data.id} className="relative py-10 sm:py-12 lg:py-14 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Image with overlay card (Centered & Taller) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            <div className="relative w-full h-[360px] sm:h-[430px] lg:h-[480px] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#094041]/10">
              <Image
                src={data.image}
                alt={data.title}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#052425]/80 via-[#052425]/20 to-transparent" />

              {/* Overlay Badge Card in Deep Forest Teal */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 p-4 sm:p-5 rounded-xl bg-[#073132]/92 backdrop-blur-md border border-[#bf9568]/40 text-white shadow-xl">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#bf9568] animate-pulse" />
                  <span className="text-xs font-bold text-[#d4aa7d] uppercase tracking-wider">
                    {data.badge_title}
                  </span>
                </div>
                <h4 className="text-base sm:text-lg font-bold text-white mb-1">
                  {data.badge_highlight}
                </h4>
                <p className="text-xs sm:text-sm text-slate-200/90 line-clamp-2">
                  {data.badge_description}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Title & 4 Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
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
              <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
                {data.subtitle}
              </p>
            </div>

            {/* 2x2 Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {data.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#f6f9f8] border border-[#094041]/12 hover:border-[#bf9568]/60 hover:bg-[#fdf8f3]/50 transition-all duration-300 group shadow-sm hover:shadow-md"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#094041]/10 text-[#094041] flex items-center justify-center mb-3 group-hover:bg-[#a26c3c] group-hover:text-white transition-colors duration-300">
                    {getFeatureIcon(feature.icon)}
                  </div>
                  <h3 className="text-sm font-bold text-[#062c2d] mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
