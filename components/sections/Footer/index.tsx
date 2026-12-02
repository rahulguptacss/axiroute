'use client';

import Image from 'next/image';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Plane,
  Ship,
  Truck,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import type { FooterData } from '../../types';
import { gsapScrollTo } from '../../ui/SmoothScroll';

function renderSocialIcon(name: string) {
  switch (name.toLowerCase()) {
    case 'linkedin':
      return (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.65 1.65 0 0 0-1.66 1.66 1.66 1.66 0 0 0 1.66 1.65 1.66 1.66 0 0 0 1.66-1.65 1.65 1.65 0 0 0-1.66-1.66Z" />
        </svg>
      );
    case 'twitter':
    case 'x':
      return (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    case 'instagram':
    default:
      return (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      );
  }
}

function getLogisticsIcon(icon: string) {
  switch (icon.toLowerCase()) {
    case 'plane':
      return <Plane className="w-4 h-4 text-[#d4aa7d]" />;
    case 'ship':
      return <Ship className="w-4 h-4 text-[#d4aa7d]" />;
    case 'truck':
      return <Truck className="w-4 h-4 text-[#d4aa7d]" />;
    case 'shield-check':
    default:
      return <ShieldCheck className="w-4 h-4 text-[#d4aa7d]" />;
  }
}

export default function Footer({ data }: { data: FooterData }) {
  const handleScroll = (href: string) => {
    gsapScrollTo(href, 76, 1.0);
    if (typeof window !== 'undefined' && href.startsWith('#')) {
      window.history.replaceState(null, '', href);
    }
  };

  return (
    <footer className="relative bg-[#041e1f] text-white pt-6 sm:pt-8 pb-5 overflow-hidden border-t border-[#104748]">
      {/* Subtle Background Logistics Ambient Accents matching Axiroute Teal + Copper */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#a26c3c]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#094041]/30 rounded-full blur-3xl pointer-events-none" />

      {/* Warm Copper Bottom-Right Accent Wave */}
      <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-gradient-to-tl from-[#a26c3c]/30 via-[#bf9568]/10 to-transparent rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 1. Compact Top Logistics Capability Strip */}
        {data.features_strip && data.features_strip.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pb-5 border-b border-[#0f4546]">
            {data.features_strip.map((feat, idx) => (
              <div
                key={idx}
                className="px-3.5 py-2.5 rounded-xl bg-[#072b2c]/80 border border-[#124e4f] hover:border-[#bf9568]/50 transition-all duration-300 flex items-center gap-3 group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#a26c3c]/15 border border-[#bf9568]/30 flex items-center justify-center shrink-0 group-hover:bg-[#a26c3c]/30 transition-colors">
                  {getLogisticsIcon(feat.icon)}
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-[13px] font-bold text-white group-hover:text-[#d4aa7d] transition-colors truncate">
                    {feat.title}
                  </h4>
                  <p className="text-[11px] text-slate-300/80 leading-snug line-clamp-1 mt-0.5">
                    {feat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 2. Main Logistics Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 py-6 sm:py-7 border-b border-[#0f4546]">
          {/* Column 1: Brand Authority & Dispatch Badge (4 cols) */}
          <div className="lg:col-span-4 space-y-3.5">
            <div className="inline-flex items-center bg-white/95 px-3.5 py-2 rounded-xl shadow-md">
              <div className="relative h-10 w-[120px] shrink-0">
                <Image
                  src={data.logo}
                  alt={data.logo_text}
                  fill
                  className="object-contain object-center pointer-events-none"
                />
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              {data.description}
            </p>

            {/* Live Telematics Indicator */}
            {data.telematics_badge && (
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-[#072b2c] border border-[#bf9568]/35 text-[#d4aa7d] text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#bf9568] animate-ping shrink-0" />
                <span>{data.telematics_badge}</span>
              </div>
            )}
          </div>

          {/* Column 2: Quick Links (2-column layout matching previous design, 5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            <h4 className="text-xs font-bold text-[#d4aa7d] uppercase tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#bf9568]" />
              <span>{data.quick_links_title}</span>
            </h4>
            <ul className="grid grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-2">
              {data.links.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScroll(link.href);
                    }}
                    className="text-xs sm:text-sm text-slate-300 hover:text-[#d4aa7d] transition-colors cursor-pointer text-left flex items-center gap-1.5 group"
                  >
                    <ChevronRight className="w-3 h-3 text-[#bf9568]/70 group-hover:text-[#d4aa7d] group-hover:translate-x-0.5 transition-all shrink-0" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: 24/7 Operations Hub & Direct Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-[#d4aa7d] uppercase tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#bf9568]" />
              <span>{data.contact_title}</span>
            </h4>
            <div className="space-y-2 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#bf9568] shrink-0 mt-0.5" />
                <span>{data.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#bf9568] shrink-0" />
                <a
                  href={data.phone_href}
                  className="hover:text-[#d4aa7d] transition-colors"
                >
                  {data.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#bf9568] shrink-0" />
                <a
                  href={data.email_href}
                  className="hover:text-[#d4aa7d] transition-colors"
                >
                  {data.email}
                </a>
              </div>
              {data.hours && (
                <div className="flex items-center gap-2.5 text-slate-300/80 pt-1 border-t border-[#0f4546]">
                  <Clock className="w-4 h-4 text-[#bf9568] shrink-0" />
                  <span>{data.hours}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3. Compact Certifications & Bottom Bar */}
        {data.certifications && data.certifications.length > 0 && (
          <div className="py-2.5 border-b border-[#0f4546] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
            {data.compliance_title && (
              <span className="font-semibold text-slate-200 uppercase tracking-wider text-[10px]">
                {data.compliance_title}
              </span>
            )}
            <div className="flex flex-wrap items-center gap-2">
              {data.certifications.map((cert, cIdx) => (
                <span
                  key={cIdx}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#072b2c] border border-[#124e4f] text-[10px] text-slate-200"
                >
                  <ShieldCheck className="w-3 h-3 text-[#bf9568]" />
                  <span>{cert}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* 4. Bottom Bar: Socials & Copyright */}
        <div className="pt-4 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400 text-center sm:text-left">
            {data.copyright}
            {data.powered_by && (
              <>
                {' '}
                <a
                  href={data.powered_by.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#d4aa7d] hover:text-white underline-offset-4 hover:underline font-medium transition-colors"
                >
                  {data.powered_by.name}
                </a>
              </>
            )}
          </p>

          <div className="flex items-center gap-2.5">
            {data.socials.map((soc, idx) => (
              <a
                key={idx}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.name}
                className="w-8 h-8 rounded-full bg-[#093536] hover:bg-[#a26c3c] text-slate-200 hover:text-white flex items-center justify-center transition-all duration-200 shadow-sm border border-[#124e4f]"
              >
                {renderSocialIcon(soc.icon || soc.name)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
