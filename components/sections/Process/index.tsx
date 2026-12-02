'use client';

import { motion } from 'framer-motion';
import { Laptop, Package, Truck, CheckCircle2, ShieldCheck } from 'lucide-react';
import type { ProcessSectionData } from '../../types';

function getProcessIcon(icon: string) {
  switch (icon.toLowerCase()) {
    case 'laptop':
      return <Laptop className="w-6 h-6" />;
    case 'package':
      return <Package className="w-6 h-6" />;
    case 'truck':
      return <Truck className="w-6 h-6" />;
    case 'check-circle':
    default:
      return <CheckCircle2 className="w-6 h-6" />;
  }
}

export default function Process({ data }: { data: ProcessSectionData }) {
  return (
    <section id={data.id} className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white via-[#f6f9f8]/70 to-white overflow-hidden">
      {/* Subtle Background Pattern in Warm Copper */}
      <div className="absolute inset-0 bg-[radial-gradient(#a26c3c_0.8px,transparent_0.8px)] [background-size:28px_28px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fdf8f3] border border-[#e6d2bc] mb-3 shadow-xs">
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

          <p className="mt-2.5 text-slate-600 text-sm sm:text-base leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        {/* 4 Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {data.steps.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative bg-white rounded-2xl p-6 sm:p-7 border border-[#094041]/12 shadow-[0_4px_20px_rgba(9,64,65,0.04)] hover:shadow-[0_20px_40px_rgba(9,64,65,0.12)] hover:border-[#bf9568]/50 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
            >
              {/* Top Accent Stripe on Hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#094041] via-[#a26c3c] to-[#bf9568] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              {/* Big Watermark Step Number in Background */}
              <span className="text-7xl sm:text-8xl font-black text-[#094041]/[0.06] group-hover:text-[#a26c3c]/15 transition-colors duration-300 absolute -top-3 right-3 select-none pointer-events-none">
                {item.step}
              </span>

              <div>
                {/* Hero Icon */}
                <div className="mb-5 relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#fdf8f3] to-[#f6eadc] text-[#a26c3c] border border-[#bf9568]/40 flex items-center justify-center group-hover:from-[#094041] group-hover:to-[#0d5455] group-hover:text-white group-hover:border-[#094041] group-hover:shadow-lg group-hover:shadow-[#094041]/25 transition-all duration-300">
                    {getProcessIcon(item.icon)}
                  </div>
                </div>

                {/* Step Title & Description */}
                <h3 className="text-base sm:text-lg font-bold text-[#062c2d] mb-2 group-hover:text-[#a26c3c] transition-colors relative z-10">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5 relative z-10">
                  {item.description}
                </p>
              </div>

              {/* Bottom Milestone Badge */}
              {item.tag && (
                <div className="pt-3 border-t border-slate-100 relative z-10">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#f6f9f8] border border-[#094041]/12 text-[11px] font-semibold text-[#062c2d] group-hover:border-[#bf9568]/60 group-hover:bg-[#fdf8f3] group-hover:text-[#8f5c30] transition-colors">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#a26c3c] shrink-0" />
                    <span>{item.tag}</span>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
