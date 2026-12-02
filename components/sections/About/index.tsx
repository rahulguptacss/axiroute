'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Globe2 } from 'lucide-react';
import type { AboutSectionData } from '../../types';
import { gsapScrollTo } from '../../ui/SmoothScroll';

export default function About({ data }: { data: AboutSectionData }) {
  const handleScroll = (href: string) => {
    gsapScrollTo(href, 88, 1.2);
  };

  return (
    <section id={data.id} className="relative py-10 sm:py-12 lg:py-14 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Text & Features */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fdf8f3] border border-[#e6d2bc]">
              <span className="w-2 h-2 rounded-full bg-[#a26c3c] animate-pulse" />
              <span className="text-xs font-semibold text-[#8f5c30] uppercase tracking-wider">
                {data.eyebrow}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#062c2d] tracking-tight leading-tight">
              {data.title}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a26c3c] via-[#b87f49] to-[#8f5c30]">
                {data.title_highlight}
              </span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {data.description}
            </p>

            {/* Checklist */}
            <div className="space-y-3 pt-1">
              {data.checklist.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="p-1 rounded-full bg-[#a26c3c]/12 text-[#a26c3c] shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium text-[#062c2d]">{item}</span>
                </div>
              ))}
            </div>

            {/* Actions & Badge */}
            <div className="pt-3 flex flex-wrap items-center gap-4 sm:gap-6">
              <button
                onClick={() => handleScroll(data.action_button_href)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#a26c3c] to-[#b87f49] hover:from-[#094041] hover:to-[#0d5455] text-white font-semibold text-sm shadow-lg shadow-[#a26c3c]/25 hover:shadow-[#094041]/25 transition-all duration-300 group cursor-pointer"
              >
                <span>{data.action_button_text}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              {data.stat_badge && (
                <div className="flex items-center gap-3.5 px-4 py-2.5 rounded-xl bg-[#f6f9f8] border border-[#094041]/15 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-[#094041]/10 text-[#094041] flex items-center justify-center shrink-0">
                    <Globe2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-[#062c2d] leading-none">
                      {data.stat_badge.number}
                    </div>
                    <div className="text-xs text-slate-600 font-medium mt-0.5">
                      {data.stat_badge.label}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column: Visual Composition */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-2 gap-3 sm:gap-4 items-center">
              <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[3/4] border-2 border-[#094041]/15">
                <Image
                  src={data.image_primary}
                  alt={data.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 30vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#052425]/45 via-transparent to-transparent" />
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[3/4] border-2 border-[#bf9568]/45 -mt-6 sm:-mt-8">
                <Image
                  src={data.image_secondary}
                  alt={data.title_highlight}
                  fill
                  sizes="(max-width: 768px) 50vw, 30vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#052425]/45 via-transparent to-transparent" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
