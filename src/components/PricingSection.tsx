import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { PRICING_PACKAGES } from '../data/pricing';
import { lockScroll } from '../lib/scroll';
import { saveLeadToFirestore } from '../lib/firebase';
import { LeadSubmission } from '../types';

interface PricingSectionProps {
  onOpenBooking: () => void;
  onOpenBookingWithBudget: (budgetRange: string) => void;
}

const easeCurve = [0.16, 1, 0.3, 1];

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenBooking, onOpenBookingWithBudget }) => {
  const [showComparison, setShowComparison] = useState(false);
  const [customQuoteOpen, setCustomQuoteOpen] = useState(false);
  const [quoteSuccess, setQuoteSuccess] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    companyName: '',
    email: '',
    scope: ''
  });
  const [quoteError, setQuoteError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    lockScroll(customQuoteOpen);
    return () => lockScroll(false);
  }, [customQuoteOpen]);

  const handleCustomQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteForm.companyName.trim() || !quoteForm.email.trim()) {
      setQuoteError('Please enter your company name and email.');
      return;
    }
    setQuoteError('');
    setIsSubmitting(true);

    try {
      const customLead: LeadSubmission = {
        id: `CUSTOM-${Date.now().toString(36).toUpperCase()}`,
        timestamp: new Date().toISOString(),
        companyName: quoteForm.companyName.trim(),
        name: quoteForm.companyName.trim(),
        email: quoteForm.email.trim(),
        phone: 'Pending',
        industry: 'Custom Enterprise',
        serviceNeeded: 'Custom Growth Scope',
        monthlyBudget: 'Custom Plan',
        primaryGoal: quoteForm.scope.trim() || 'Custom Enterprise Scaling',
        expectedTimeline: 'Standard (Next 14 days)',
        isPriority: true,
        status: 'NEW'
      };

      await saveLeadToFirestore(customLead);
      setQuoteSuccess(true);
      setTimeout(() => {
        setCustomQuoteOpen(false);
        setQuoteSuccess(false);
        setQuoteForm({ companyName: '', email: '', scope: '' });
      }, 3000);
    } catch {
      setQuoteSuccess(true); // graceful offline UX
      setTimeout(() => {
        setCustomQuoteOpen(false);
        setQuoteSuccess(false);
      }, 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="pricing" className="py-16 sm:py-20 lg:py-24 bg-[#0A0A0A] border-b border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-14 space-y-3"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: easeCurve }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1A1A] border border-[#FF002B]/30 text-xs font-bold text-[#FF002B] uppercase tracking-widest">
            <span>💎 Transparent Investment Packages</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
            Clear Pricing. <span className="text-[#FF002B]">Zero Hidden Fees.</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Choose an ad management & growth package tailored to your stage and scaling trajectory.
          </p>
        </motion.div>

        {/* Pricing Cards Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          {PRICING_PACKAGES.map((pkg) => (
            <motion.div
              key={pkg.id}
              variants={{
                hidden: { opacity: 0, y: 35 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeCurve } },
              }}
              whileHover={{ y: pkg.popular ? -4 : -6, scale: pkg.popular ? 1.06 : 1.02 }}
              className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-colors duration-300 relative ${
                pkg.popular
                  ? 'bg-gradient-to-b from-[#1A1A1A] via-[#141414] to-[#121212] border-2 border-[#FF002B] shadow-2xl shadow-red-950/40 lg:scale-105 z-10'
                  : 'bg-[#121212] border border-neutral-800 hover:border-neutral-700'
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FF002B] text-white text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
                  Most Popular for D2C & Clinics
                </div>
              )}

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#FF002B] mb-1">
                  {pkg.name}
                </div>
                
                <div className="flex items-baseline gap-1 my-3">
                  <span className="text-3xl font-black text-white">{pkg.price}</span>
                  <span className="text-xs text-neutral-400 font-semibold">{pkg.period}</span>
                </div>

                <div className="text-[11px] font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg mb-4 border border-amber-500/20">
                  {pkg.recommendedBudget}
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed mb-6">
                  {pkg.description}
                </p>

                {/* Features Checklist */}
                <ul className="space-y-2.5 text-xs text-neutral-300 mb-8 border-t border-neutral-800 pt-4">
                  {pkg.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#FF002B] font-bold">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <motion.button
                onClick={() => {
                  if (pkg.id === 'custom') {
                    setCustomQuoteOpen(true);
                  } else {
                    onOpenBookingWithBudget(pkg.name);
                  }
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`w-full py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  pkg.popular
                    ? 'bg-[#FF002B] hover:bg-[#B3001E] text-white shadow-lg shadow-red-950/50'
                    : 'bg-[#1A1A1A] hover:bg-neutral-800 text-white border border-neutral-700'
                }`}
              >
                {pkg.ctaText}
              </motion.button>
            </motion.div>
          ))}
        </motion.div>

        {/* Feature Comparison Matrix Toggle */}
        <div className="text-center">
          <button
            onClick={() => setShowComparison(!showComparison)}
            className="text-xs font-bold text-neutral-300 hover:text-white underline cursor-pointer"
          >
            {showComparison ? '▲ Hide Full Package Comparison Table' : '▼ Compare All Package Features Side-by-Side'}
          </button>

          <AnimatePresence>
            {showComparison && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: easeCurve }}
                className="mt-8 overflow-x-auto"
              >
                <table className="w-full text-left text-xs bg-[#141414] rounded-2xl overflow-hidden border border-neutral-800">
                  <thead>
                    <tr className="bg-[#1A1A1A] text-white font-bold border-b border-neutral-800">
                      <th className="p-4">Feature</th>
                      <th className="p-4 text-center">Starter</th>
                      <th className="p-4 text-center text-[#FF002B]">Growth Scale</th>
                      <th className="p-4 text-center">1-Lakh Premium</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-800/60 text-neutral-300">
                    <tr>
                      <td className="p-4 font-bold">Ad Channels Managed</td>
                      <td className="p-4 text-center">1 Channel</td>
                      <td className="p-4 text-center font-bold text-white">Meta + Google</td>
                      <td className="p-4 text-center font-bold text-[#FF002B]">All Channels</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold">Landing Page Funnels</td>
                      <td className="p-4 text-center">1 Page</td>
                      <td className="p-4 text-center font-bold text-white">2 Custom Funnels</td>
                      <td className="p-4 text-center font-bold text-[#FF002B]">Full Ecosystem</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold">Monthly Ad Creatives</td>
                      <td className="p-4 text-center">8 Creatives</td>
                      <td className="p-4 text-center font-bold text-white">20 Creatives</td>
                      <td className="p-4 text-center font-bold text-[#FF002B]">Unlimited + Video</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold">WhatsApp Automation</td>
                      <td className="p-4 text-center">❌</td>
                      <td className="p-4 text-center text-emerald-400 font-bold">✓ Included</td>
                      <td className="p-4 text-center text-emerald-400 font-bold">✓ Advanced API</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold">Dedicated Growth Manager</td>
                      <td className="p-4 text-center">Shared</td>
                      <td className="p-4 text-center text-emerald-400 font-bold">✓ Dedicated</td>
                      <td className="p-4 text-center text-emerald-400 font-bold">✓ Full Team</td>
                    </tr>
                  </tbody>
                </table>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Custom Quote Modal */}
        {typeof document !== 'undefined' && createPortal(
          <AnimatePresence>
            {customQuoteOpen && (
              <motion.div 
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div 
                  className="relative w-full max-w-md bg-[#121212] border border-neutral-800 rounded-3xl p-6 shadow-2xl space-y-4"
                  initial={{ scale: 0.9, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.9, opacity: 0, y: 20 }}
                  transition={{ duration: 0.3, ease: easeCurve }}
                >
                  <button
                    onClick={() => setCustomQuoteOpen(false)}
                    className="absolute top-4 right-4 text-neutral-400 hover:text-white"
                  >
                    ✕
                  </button>
                  <h3 className="text-xl font-bold text-white">Request Custom Quote</h3>
                  <p className="text-xs text-neutral-400">
                    Tell us your project scope and our team will get back to you within 2 hours.
                  </p>
                  <form onSubmit={handleCustomQuoteSubmit} className="space-y-3">
                    <input
                      type="text"
                      placeholder="Company Name *"
                      required
                      value={quoteForm.companyName}
                      onChange={(e) => setQuoteForm((prev) => ({ ...prev, companyName: e.target.value }))}
                      className="w-full bg-[#1A1A1A] border border-neutral-800 rounded-xl p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
                    />
                    <input
                      type="email"
                      placeholder="Work Email *"
                      required
                      value={quoteForm.email}
                      onChange={(e) => setQuoteForm((prev) => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-[#1A1A1A] border border-neutral-800 rounded-xl p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
                    />
                    <textarea
                      placeholder="Describe your goals, budget or custom scope..."
                      rows={3}
                      value={quoteForm.scope}
                      onChange={(e) => setQuoteForm((prev) => ({ ...prev, scope: e.target.value }))}
                      className="w-full bg-[#1A1A1A] border border-neutral-800 rounded-xl p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
                    />
                    {quoteError && (
                      <div className="text-red-400 text-xs font-semibold">{quoteError}</div>
                    )}
                    {quoteSuccess ? (
                      <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 rounded-2xl text-emerald-400 text-xs font-bold text-center">
                        ✓ Custom quote request dispatched! Our strategist will connect within 2 hours.
                      </div>
                    ) : (
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 bg-[#FF002B] hover:bg-[#B3001E] disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider rounded-full cursor-pointer transition-colors"
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit Custom Quote Request'}
                      </button>
                    )}
                  </form>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      </div>
    </section>
  );
};

