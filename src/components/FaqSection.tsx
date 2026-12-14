import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS_DATA } from '../data/faqs';

const easeCurve = [0.16, 1, 0.3, 1];

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('1');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('All');

  const categories = ['All', 'General', 'Pricing', 'Ads', 'Funnel', 'Guarantee'];

  const filteredFaqs = FAQS_DATA.filter((f) => {
    const matchesCat = category === 'All' || f.category === category;
    const matchesSearch =
      f.question.toLowerCase().includes(search.toLowerCase()) ||
      f.answer.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-24 bg-[#0D0D0D] border-b border-neutral-800/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          className="text-center mb-10 space-y-3 [perspective:1000px]"
          initial={{ opacity: 0, y: 30, rotateX: 18 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: easeCurve }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1A1A] border border-[#FF002B]/30 text-xs font-bold text-[#FF002B] uppercase tracking-widest shadow-md">
            <span>❓ Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
            Got Questions? <span className="text-[#FF002B] drop-shadow-[0_0_20px_rgba(255,0,43,0.5)]">We Have Answers.</span>
          </h2>
          <p className="text-xs text-neutral-400">
            Search or select a category below to learn more about our ad management and funnel operations.
          </p>
        </motion.div>

        {/* Search & Category Filter */}
        <motion.div 
          className="space-y-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: easeCurve }}
        >
          <input
            type="text"
            placeholder="Search FAQs (e.g. ROAS, pricing, guarantees...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#141414] border border-neutral-800 rounded-2xl px-4 py-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
          />

          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  category === c
                    ? 'bg-[#FF002B] text-white'
                    : 'bg-[#1A1A1A] text-neutral-400 hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: easeCurve }}
                className="bg-[#141414] border border-neutral-800 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-white hover:text-[#FF002B] cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <span className="text-[#FF002B] text-base">{isOpen ? '−' : '+'}</span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: easeCurve }}
                      className="px-4 sm:px-5 pb-5 text-xs text-neutral-300 leading-relaxed border-t border-neutral-800/60 pt-3"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Fallback Contact Touchpoint */}
        <div className="mt-10 text-center text-xs text-neutral-400">
          Still have an unanswered question? Email us directly at{' '}
          <a href="mailto:adshipdigitalagency@gmail.com" className="text-[#FF002B] font-bold underline">
            adshipdigitalagency@gmail.com
          </a>{' '}
          or call <a href="tel:+916204578382" className="text-white font-bold hover:text-[#FF1F3D] underline transition-colors">+91 62045 78382</a>.
        </div>

      </div>
    </section>
  );
};

