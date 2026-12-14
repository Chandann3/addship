import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { CaseStudy } from '../types';
import { CASE_STUDIES_DATA } from '../data/caseStudies';
import { lockScroll } from '../lib/scroll';

interface CaseStudiesSectionProps {
  onOpenBooking: () => void;
}

const easeCurve = [0.16, 1, 0.3, 1];

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({ onOpenBooking }) => {
  const [studiesData, setStudiesData] = useState<CaseStudy[]>(CASE_STUDIES_DATA);
  const [filter, setFilter] = useState<string>('All');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  useEffect(() => {
    setStudiesData(CASE_STUDIES_DATA);
  }, [CASE_STUDIES_DATA]);

  const categories = ['All', 'Gym & Fitness', 'E-commerce', 'SaaS', 'Real Estate', 'Healthcare'];

  const filteredStudies = filter === 'All'
    ? studiesData
    : studiesData.filter((c) => c.industry === filter || c.category === filter);

  const handleImageUpload = (id: string, file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setStudiesData((prev) =>
        prev.map((item) => (item.id === id ? { ...item, imageUrl: dataUrl } : item))
      );
      if (selectedCaseStudy && selectedCaseStudy.id === id) {
        setSelectedCaseStudy((prev) => (prev ? { ...prev, imageUrl: dataUrl } : null));
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section id="case-studies" className="py-16 sm:py-20 lg:py-24 bg-[#0A0A0A] border-b border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-10 space-y-3 [perspective:1000px]"
          initial={{ opacity: 0, y: 30, rotateX: 18 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: easeCurve }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1A1A] border border-[#FF002B]/30 text-xs font-bold text-[#FF002B] uppercase tracking-widest shadow-md">
            <span>📈 Verified Case Studies</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
            We Don't Claim Results. <span className="text-[#FF002B] drop-shadow-[0_0_20px_rgba(255,0,43,0.5)]">We Prove Them.</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Real performance metrics and proof from scaling brands across Gym & Fitness, E-commerce, B2B SaaS, Real Estate, and Healthcare.
          </p>
        </motion.div>

        {/* Filter Bar */}
        <motion.div 
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: easeCurve }}
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setFilter(cat)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                filter === cat
                  ? 'bg-[#FF002B] text-white shadow-lg shadow-red-950/50'
                  : 'bg-[#141414] border border-neutral-800 text-neutral-400 hover:text-white'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Case Studies Cards Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
        >
          <AnimatePresence mode="popLayout">
            {filteredStudies.map((study) => (
              <motion.div
                key={study.id}
                layout
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeCurve } },
                }}
                initial="hidden"
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -6, transition: { duration: 0.25, ease: easeCurve } }}
                className="group bg-[#121212] hover:bg-[#181818] border border-neutral-800 hover:border-[#FF002B]/60 p-5 sm:p-6 rounded-2xl transition-colors duration-300 flex flex-col justify-between shadow-xl relative overflow-hidden"
              >
                <div>
                  {/* Header Category & Verified Tag */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF002B] bg-[#FF002B]/10 px-2.5 py-0.5 rounded-full border border-[#FF002B]/30 truncate max-w-[70%]">
                      {study.industry} • {study.client}
                    </span>
                    
                    <span className="text-[10px] text-neutral-500 font-bold tracking-wider shrink-0">
                      VERIFIED
                    </span>
                  </div>

                  {/* Picture / Image Area Container */}
                  <div className="relative w-full h-40 sm:h-44 bg-[#0A0A0A] rounded-xl border border-neutral-800 overflow-hidden mb-4 group-hover:scale-[1.01] transition-transform">
                    {study.imageUrl ? (
                      <div
                        onClick={() => setSelectedCaseStudy(study)}
                        className="relative w-full h-full cursor-pointer group/img"
                      >
                        <img
                          src={study.imageUrl}
                          alt={study.title}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80';
                          }}
                          className="w-full h-full object-cover object-center group-hover/img:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-xs">
                          <span className="px-3 py-1 rounded-full bg-[#FF002B] text-white font-bold text-[11px] uppercase tracking-wider shadow-md">
                            🔍 View Case Study
                          </span>
                        </div>
                      </div>
                    ) : (
                      <label className="w-full h-full flex flex-col items-center justify-center p-3 border-2 border-dashed border-neutral-800 hover:border-[#FF002B] rounded-xl cursor-pointer transition-colors bg-[#111111] hover:bg-[#161616]">
                        <span className="text-2xl mb-1">🖼️</span>
                        <span className="text-xs font-bold text-white">Click to Upload Picture</span>
                        <span className="text-[10px] text-neutral-500">PNG, JPG, WEBP up to 10MB</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              handleImageUpload(study.id, e.target.files[0]);
                            }
                          }}
                        />
                      </label>
                    )}
                  </div>

                  <h3
                    onClick={() => setSelectedCaseStudy(study)}
                    className="text-base sm:text-lg font-black text-white group-hover:text-[#FF002B] transition-colors mb-2 leading-snug cursor-pointer line-clamp-2"
                  >
                    {study.title}
                  </h3>

                  <p className="text-xs text-neutral-400 leading-relaxed mb-4 line-clamp-2">
                    {study.summary}
                  </p>

                  {/* Hard Metrics Badge Row */}
                  <div className="grid grid-cols-2 gap-2 mb-4 bg-[#1A1A1A] p-3 rounded-xl border border-neutral-800">
                    {study.results.map((res, i) => (
                      <div key={i} className="text-left">
                        <div className="text-[9px] font-bold text-neutral-500 uppercase truncate">{res.label}</div>
                        <div className="text-sm font-black text-white mt-0.5">{res.value}</div>
                        {res.highlight && (
                          <div className="text-[9px] font-bold text-emerald-400 truncate">{res.highlight}</div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Testimonial Quote */}
                  <blockquote className="text-xs italic text-neutral-300 pl-2.5 border-l-2 border-[#FF002B] mb-4 line-clamp-3">
                    "{study.testimonial.quote}"
                    <footer className="text-[10px] text-neutral-500 not-italic font-bold mt-1 truncate">
                      — {study.testimonial.author}, {study.testimonial.role}
                    </footer>
                  </blockquote>
                </div>

                <div
                  onClick={() => setSelectedCaseStudy(study)}
                  className="pt-3 border-t border-neutral-800 flex items-center justify-between text-xs font-bold text-white group-hover:text-[#FF002B] transition-colors cursor-pointer"
                >
                  <span>View Full Strategy & Proof</span>
                  <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal View */}
        <AnimatePresence>
          {selectedCaseStudy && (
            <CaseStudyDetailModal
              study={selectedCaseStudy}
              onClose={() => setSelectedCaseStudy(null)}
              onOpenBooking={onOpenBooking}
              onImageUpload={handleImageUpload}
            />
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

interface CaseStudyDetailModalProps {
  study: CaseStudy;
  onClose: () => void;
  onOpenBooking: () => void;
  onImageUpload: (id: string, file: File) => void;
}

export const CaseStudyDetailModal: React.FC<CaseStudyDetailModalProps> = ({ study, onClose, onOpenBooking, onImageUpload }) => {
  React.useEffect(() => {
    lockScroll(true);
    return () => {
      lockScroll(false);
    };
  }, []);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <motion.div 
      data-lenis-prevent
      data-lenis-prevent-touch
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto overscroll-contain"
    >
      <motion.div 
        data-lenis-prevent
        data-lenis-prevent-touch
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.3, ease: easeCurve }}
        className="relative w-full max-w-4xl bg-[#121212] border border-neutral-800 rounded-3xl p-6 sm:p-10 shadow-2xl my-auto max-h-[90vh] overflow-y-auto overscroll-contain"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center cursor-pointer z-20"
        >
          ✕
        </button>

        <div className="space-y-6">
          <div className="flex items-center justify-between pr-8">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF002B] bg-[#FF002B]/10 px-3 py-1 rounded-full border border-[#FF002B]/30">
                {study.industry} Case Study
              </span>
              <span className="text-xs text-neutral-400 font-bold">• Client: {study.client}</span>
            </div>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight leading-tight">
            {study.title}
          </h2>

          {/* Full Case Study Picture Container - Compact, Centered & Attractive */}
          {study.imageUrl && (
            <div className="w-full bg-[#080808] rounded-2xl border border-neutral-800/90 p-3 shadow-inner flex items-center justify-center">
              <img
                src={study.imageUrl}
                alt={study.title}
                referrerPolicy="no-referrer"
                className="max-h-[250px] sm:max-h-[280px] w-auto max-w-full object-contain rounded-xl shadow-lg border border-neutral-800/50"
              />
            </div>
          )}

          {/* Results Metric Banner */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#1A1A1A] p-5 rounded-2xl border border-neutral-800">
            {study.results.map((r, idx) => (
              <div key={idx}>
                <div className="text-[10px] font-bold text-neutral-500 uppercase">{r.label}</div>
                <div className="text-xl font-black text-[#FF002B] mt-0.5">{r.value}</div>
                {r.highlight && <div className="text-xs text-emerald-400 font-bold">{r.highlight}</div>}
              </div>
            ))}
          </div>

          {/* Before vs After Table Comparison */}
          {study.beforeAfter && (
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                Before & After ADSHIP Execution:
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs bg-[#1A1A1A] rounded-xl overflow-hidden border border-neutral-800">
                  <thead>
                    <tr className="border-b border-neutral-800 text-neutral-400">
                      <th className="p-3">Metric</th>
                      <th className="p-3 text-red-400">Before ADSHIP</th>
                      <th className="p-3 text-emerald-400">After ADSHIP</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-800 text-white font-semibold">
                    {study.beforeAfter.map((ba, i) => (
                      <tr key={i}>
                        <td className="p-3 text-neutral-300">{ba.metric}</td>
                        <td className="p-3 text-red-400 font-bold">{ba.before}</td>
                        <td className="p-3 text-emerald-400 font-bold">{ba.after}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Challenge, Strategy, Execution */}
          <div className="space-y-4 text-xs">
            <div className="bg-[#181818] p-4 rounded-2xl border border-neutral-800">
              <h5 className="font-bold text-red-400 uppercase tracking-wider mb-1">01. Challenge</h5>
              <p className="text-neutral-300 leading-relaxed">{study.challenge}</p>
            </div>

            <div className="bg-[#181818] p-4 rounded-2xl border border-neutral-800">
              <h5 className="font-bold text-amber-400 uppercase tracking-wider mb-1">02. Strategy</h5>
              <p className="text-neutral-300 leading-relaxed">{study.strategy}</p>
            </div>

            <div className="bg-[#181818] p-4 rounded-2xl border border-neutral-800">
              <h5 className="font-bold text-emerald-400 uppercase tracking-wider mb-1">03. Execution</h5>
              <p className="text-neutral-300 leading-relaxed">{study.execution}</p>
            </div>
          </div>

          {/* Testimonial Quote */}
          <div className="p-5 bg-gradient-to-r from-[#1A1A1A] to-[#121212] rounded-2xl border-l-4 border-[#FF002B]">
            <p className="text-xs text-neutral-200 italic font-medium">"{study.testimonial.quote}"</p>
            <div className="text-xs text-white font-bold mt-2">
              — {study.testimonial.author}, {study.testimonial.role} at {study.testimonial.company}
            </div>
          </div>

          {/* CTAs */}
          <div className="pt-4 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={() => {
                onClose();
                onOpenBooking();
              }}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#FF002B] hover:bg-[#B3001E] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-red-950/50 cursor-pointer"
            >
              Want Similar Results? Book Strategy Call &rarr;
            </button>
            <button onClick={onClose} className="text-xs text-neutral-400 hover:text-white">
              Close Window
            </button>
          </div>

        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
};
