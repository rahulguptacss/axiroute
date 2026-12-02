'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  ShieldCheck,
  User,
  Navigation,
  Package,
  ChevronDown,
  Check,
} from 'lucide-react';
import type { ContactSectionData } from '../../types';

export default function Contact({ data }: { data: ContactSectionData }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    origin: '',
    destination: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setDropdownOpen(false);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        origin: '',
        destination: '',
        service: '',
        message: '',
      });
    }, 5000);
  };

  return (
    <section id={data.id} className="relative py-10 sm:py-12 lg:py-14 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Balanced Logistics Freight Quote Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 bg-[#072e2f] rounded-2xl p-6 sm:p-8 text-white shadow-2xl border border-[#135152] relative"
          >
            {/* Clipped Ambient Glow Layer */}
            <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
              <div className="absolute -top-12 -right-12 w-36 h-36 bg-[#bf9568]/15 rounded-full blur-2xl" />
            </div>

            {/* Header Bar */}
            <div className="relative z-10 mb-5 pb-4 border-b border-white/10">
              <div className="flex items-center justify-between gap-2 mb-2">
                {data.form.badge && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#052425] border border-[#bf9568]/35 text-[10px] font-bold text-[#d4aa7d] uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#bf9568] animate-pulse" />
                    {data.form.badge}
                  </span>
                )}
                {data.form.sla_badge && (
                  <span className="text-[11px] font-semibold text-[#d4aa7d]/90">
                    {data.form.sla_badge}
                  </span>
                )}
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                {data.form.title}
              </h3>
              {data.form.subtitle && (
                <p className="mt-1.5 text-xs sm:text-sm text-slate-300">
                  {data.form.subtitle}
                </p>
              )}
            </div>

            {submitted ? (
              <div className="p-6 rounded-xl bg-[#bf9568]/15 border border-[#bf9568]/40 text-center space-y-2 my-6">
                <div className="w-12 h-12 rounded-full bg-[#bf9568]/20 text-[#d4aa7d] mx-auto flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-white">
                  {data.form.success_title}
                </h4>
                <p className="text-xs sm:text-sm text-[#e8d5c0]">
                  {data.form.success_message}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative z-20 space-y-4">
                {/* Row 1: Full Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="relative">
                    <User className="w-4 h-4 text-[#bf9568]/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder={data.form.first_name_placeholder}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-[#041d1e]/85 border border-[#165556] text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#bf9568] transition-colors"
                    />
                  </div>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#bf9568]/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          phone: e.target.value.replace(/\D/g, ''),
                        })
                      }
                      placeholder={data.form.phone_placeholder}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-[#041d1e]/85 border border-[#165556] text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#bf9568] transition-colors"
                    />
                  </div>
                </div>

                {/* Row 2: Origin & Destination Route */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#bf9568]/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={formData.origin}
                      onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                      placeholder={data.form.origin_placeholder}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-[#041d1e]/85 border border-[#165556] text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#bf9568] transition-colors"
                    />
                  </div>
                  <div className="relative">
                    <Navigation className="w-4 h-4 text-[#bf9568]/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={formData.destination}
                      onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                      placeholder={data.form.destination_placeholder}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-[#041d1e]/85 border border-[#165556] text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#bf9568] transition-colors"
                    />
                  </div>
                </div>

                {/* Row 3: Email & Custom Styled Freight Service Dropdown */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#bf9568]/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={data.form.email_placeholder}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-[#041d1e]/85 border border-[#165556] text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#bf9568] transition-colors"
                    />
                  </div>

                  {/* Custom Bespoke Freight Service Dropdown */}
                  <div className="relative" ref={dropdownRef}>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((prev) => !prev)}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="listbox"
                      className={`w-full pl-10 pr-9 py-2.5 rounded-lg bg-[#041d1e]/85 border text-left text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-between ${
                        dropdownOpen
                          ? 'border-[#bf9568] ring-2 ring-[#bf9568]/20'
                          : 'border-[#165556] hover:border-[#bf9568]/60'
                      }`}
                    >
                      <Package className="w-4 h-4 text-[#bf9568]/85 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <span
                        className={`truncate ${
                          formData.service ? 'text-white font-medium' : 'text-slate-400'
                        }`}
                      >
                        {formData.service || data.form.service_placeholder}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#bf9568] absolute right-3 top-1/2 -translate-y-1/2 transition-transform duration-200 pointer-events-none ${
                          dropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          role="listbox"
                          className="absolute left-0 right-0 mt-1.5 z-50 rounded-xl bg-[#052324] border border-[#bf9568]/45 shadow-2xl shadow-black/50 p-1.5 backdrop-blur-md space-y-0.5"
                        >
                          {data.form.service_options.map((opt, oIdx) => {
                            const isSelected = formData.service === opt;
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => {
                                  setFormData({ ...formData, service: opt });
                                  setDropdownOpen(false);
                                }}
                                className={`w-full text-left px-3 py-2 rounded-lg text-xs sm:text-[13px] flex items-center justify-between gap-2 transition-all cursor-pointer ${
                                  isSelected
                                    ? 'bg-gradient-to-r from-[#a26c3c] to-[#b87f49] text-white font-semibold shadow-sm'
                                    : 'text-slate-200 hover:bg-[#094041] hover:text-[#d4aa7d]'
                                }`}
                              >
                                <span className="flex items-center gap-2 truncate">
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                      isSelected ? 'bg-white' : 'bg-[#bf9568]/60'
                                    }`}
                                  />
                                  <span className="truncate">{opt}</span>
                                </span>
                                {isSelected && <Check className="w-3.5 h-3.5 shrink-0 text-white" />}
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Row 4: Cargo Details */}
                <div>
                  <textarea
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={data.form.message_placeholder}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#041d1e]/85 border border-[#165556] text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#bf9568] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-[#a26c3c] to-[#b87f49] hover:from-[#8d5b30] hover:to-[#a26c3c] text-white font-bold text-xs sm:text-sm tracking-wider uppercase transition-all shadow-lg shadow-[#a26c3c]/30 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{data.form.submit_button}</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </motion.div>

          {/* Right Column: Direct Contact Info & Badges */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-5"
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

            {/* Direct Channel Cards */}
            <div className="space-y-3">
              <a
                href={data.info.phone_href}
                className="flex items-center gap-4 p-3.5 rounded-xl bg-[#f6f9f8] border border-[#094041]/12 hover:border-[#bf9568]/60 hover:bg-[#fdf8f3] transition-all duration-300 group shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-[#094041]/10 text-[#094041] flex items-center justify-center shrink-0 group-hover:bg-[#a26c3c] group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {data.info.phone_title}
                  </div>
                  <div className="text-base font-bold text-[#062c2d] group-hover:text-[#a26c3c] transition-colors">
                    {data.info.phone}
                  </div>
                </div>
              </a>

              <a
                href={data.info.email_href}
                className="flex items-center gap-4 p-3.5 rounded-xl bg-[#f6f9f8] border border-[#094041]/12 hover:border-[#bf9568]/60 hover:bg-[#fdf8f3] transition-all duration-300 group shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-[#094041]/10 text-[#094041] flex items-center justify-center shrink-0 group-hover:bg-[#a26c3c] group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {data.info.email_title}
                  </div>
                  <div className="text-base font-bold text-[#062c2d] group-hover:text-[#a26c3c] transition-colors">
                    {data.info.email}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-3.5 rounded-xl bg-[#f6f9f8] border border-[#094041]/12 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-[#094041]/10 text-[#094041] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {data.info.address_title}
                  </div>
                  <div className="text-base font-bold text-[#062c2d]">
                    {data.info.address}
                  </div>
                  {data.info.hours && (
                    <div className="text-xs text-slate-600 font-medium flex items-center gap-1.5 mt-0.5">
                      <Clock className="w-3.5 h-3.5 text-[#a26c3c] shrink-0" />
                      <span>{data.info.hours}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Badges */}
            {data.info.badges && (
              <div className="grid grid-cols-3 gap-3 pt-1">
                {data.info.badges.map((b, bIdx) => (
                  <div
                    key={bIdx}
                    className="p-3 rounded-xl bg-[#fdf8f3] border border-[#e6d2bc] text-center"
                  >
                    <div className="text-[11px] font-semibold text-[#8f5c30] uppercase tracking-wider">
                      {b.label}
                    </div>
                    <div className="text-xs font-bold text-[#062c2d] mt-0.5">
                      {b.text}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
