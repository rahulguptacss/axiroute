'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import type { FaqSectionData } from '../../types';

export default function Faq({ data }: { data: FaqSectionData }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id={data.id} className="relative py-12 sm:py-16 lg:py-20 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Eyebrow & Imposing Title */}
        <div className="text-center mb-10 sm:mb-12">
          {/* Eyebrow: — ❓ FAQS — with Axiroute Copper Bronze */}
          <div className="inline-flex items-center justify-center gap-3 text-[#a26c3c] mb-3 select-none">
            <span className="w-6 sm:w-8 h-[2px] bg-[#a26c3c] rounded-full" />
            <div className="w-5 h-5 rounded-full border-[1.5px] border-[#a26c3c] flex items-center justify-center text-[11px] font-bold leading-none">
              ?
            </div>
            <span className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
              {data.eyebrow}
            </span>
            <span className="w-6 sm:w-8 h-[2px] bg-[#a26c3c] rounded-full" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-[#062c2d] tracking-tight leading-tight">
            {data.title}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a26c3c] via-[#b87f49] to-[#8f5c30]">
              {data.title_highlight}
            </span>
          </h2>
        </div>

        {/* Centered Accordion Cards List */}
        <div className="space-y-3.5 sm:space-y-4">
          {data.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl transition-all duration-200 border overflow-hidden ${
                  isOpen
                    ? 'bg-white border-[#bf9568]/60 shadow-[0_4px_24px_rgba(9,64,65,0.08)]'
                    : 'bg-[#f6f9f8] hover:bg-[#edf3f2] border-[#094041]/10 shadow-[0_2px_12px_rgba(0,0,0,0.02)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full text-left px-5 sm:px-7 py-4 sm:py-5 flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span
                    className={`text-sm sm:text-base font-bold leading-snug transition-colors ${
                      isOpen ? 'text-[#a26c3c]' : 'text-[#062c2d]'
                    }`}
                  >
                    {item.question}
                  </span>
                  <div className="text-[#a26c3c] flex items-center justify-center shrink-0 w-6 h-6">
                    {isOpen ? (
                      <Minus className="w-4 h-4 stroke-[2.5]" />
                    ) : (
                      <Plus className="w-4 h-4 stroke-[2.5]" />
                    )}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-5 sm:px-7 pb-5 sm:pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl border-t border-slate-100/80 pt-2.5">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
