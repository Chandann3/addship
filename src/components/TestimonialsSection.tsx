import React from 'react';
import { motion } from 'motion/react';
import { TESTIMONIALS_DATA } from '../data/testimonials';

interface TestimonialsSectionProps {
  onOpenBooking: () => void;
}

const easeCurve = [0.16, 1, 0.3, 1];

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="testimonials" className="py-16 sm:py-20 lg:py-24 bg-[#0A0A0A] border-b border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-14 space-y-3 [perspective:1000px]"
          initial={{ opacity: 0, y: 30, rotateX: 18 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: easeCurve }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1A1A] border border-[#FF002B]/30 text-xs font-bold text-[#FF002B] uppercase tracking-widest shadow-md">
            <span>⭐ Client Success & Social Proof</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
            What Founders & Growth Leaders <span className="text-[#FF002B] drop-shadow-[0_0_20px_rgba(255,0,43,0.5)]">Say About ADSHIP</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Real feedback from business owners who scaled their ad channels, funnels, and sales pipelines with us.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 [perspective:1200px]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
        >
          {TESTIMONIALS_DATA.map((t, idx) => (
            <motion.div
              key={t.id}
              variants={{
                hidden: { opacity: 0, y: 35, rotateY: idx % 2 === 0 ? -12 : 12, scale: 0.95 },
                visible: { opacity: 1, y: 0, rotateY: 0, scale: 1, transition: { duration: 0.65, ease: easeCurve } },
              }}
              whileHover={{ y: -6, rotateX: -2, rotateY: 2, scale: 1.01, transition: { duration: 0.25, ease: easeCurve } }}
              className="bg-[#121212] border border-neutral-800 p-6 sm:p-8 rounded-3xl flex flex-col justify-between hover:border-[#FF002B]/40 transition-colors shadow-xl [transform-style:preserve-3d]"
            >
              <div>
                {/* Rating Stars & Metric Tag */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400 text-sm">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <span className="text-[10px] font-black uppercase text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    {t.metric}
                  </span>
                </div>

                <blockquote className="text-xs sm:text-sm text-neutral-300 leading-relaxed italic mb-6">
                  "{t.quote}"
                </blockquote>
              </div>

              <div className="pt-4 border-t border-neutral-800/80 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">{t.name}</div>
                  <div className="text-[11px] text-neutral-400">{t.role}, <span className="text-neutral-300 font-semibold">{t.company}</span></div>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#FF002B]/20 border border-[#FF002B] flex items-center justify-center text-[#FF002B] font-bold text-xs">
                  ✓
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

