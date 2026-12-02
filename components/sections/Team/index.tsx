'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Award, Briefcase } from 'lucide-react';
import type { TeamSectionData } from '../../types';

export default function Team({ data }: { data: TeamSectionData }) {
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

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.members.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden border border-[#094041]/12 hover:border-[#bf9568]/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Photo */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#052425]/75 via-transparent to-transparent opacity-80" />

                {/* Experience Badge */}
                {member.experience && (
                  <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#062c2d]/85 backdrop-blur-md border border-[#bf9568]/50 text-[11px] font-semibold text-[#e0b88a]">
                    <Award className="w-3 h-3" />
                    <span>{member.experience}</span>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#062c2d] group-hover:text-[#a26c3c] transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium flex items-center gap-1.5 mt-1">
                    <Briefcase className="w-3.5 h-3.5 text-[#a26c3c] shrink-0" />
                    <span>{member.role}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
