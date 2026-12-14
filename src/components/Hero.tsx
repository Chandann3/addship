import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BusinessCard3D } from './BusinessCard3D';
import { AdProofShowcase } from './AdProofShowcase';
import { subscribeToSiteContent } from '../lib/firebase';

interface HeroProps {
  onOpenBooking: () => void;
  setActiveTab: (tab: string) => void;
  isPreloaded?: boolean;
}

const easeCurve = [0.16, 1, 0.3, 1];

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, setActiveTab, isPreloaded = true }) => {
  const [heroCopy, setHeroCopy] = useState({
    badgeText: 'Proven ROAS Engine • Guaranteed Scalability',
    headlineMain: 'We Build Brands. We Run Ads.',
    headlineHighlight: 'We Deliver Results.',
    subheadline: 'We turn cold ad traffic into predictable revenue. Scaled Meta & Google ad management, lightning-fast Shopify/WP funnels, and automated WhatsApp retention engines.'
  });

  useEffect(() => {
    const unsubscribe = subscribeToSiteContent((contentMap) => {
      const hero = contentMap['hero_section'];
      if (hero) {
        setHeroCopy({
          badgeText: hero.badgeText || 'Proven ROAS Engine • Guaranteed Scalability',
          headlineMain: hero.headlineMain || 'We Build Brands. We Run Ads.',
          headlineHighlight: hero.headlineHighlight || 'We Deliver Results.',
          subheadline: hero.subheadline || 'We turn cold ad traffic into predictable revenue. Scaled Meta & Google ad management, lightning-fast Shopify/WP funnels, and automated WhatsApp retention engines.'
        });
      }
    });
    return () => unsubscribe();
  }, []);
  return (
    <section 
      id="hero" 
      className="relative bg-gradient-to-b from-[#0D0D0D] via-[#121212] to-[#0D0D0D] py-12 sm:py-20 lg:py-24 overflow-hidden border-b border-neutral-800/80 [perspective:1200px]"
    >
      
      {/* Background Watermark ADSHIP "A" Logo Graphic with Z-Depth */}
      <motion.div 
        className="absolute right-0 top-10 w-[600px] h-[600px] opacity-[0.04] pointer-events-none -mr-20 [transform-style:preserve-3d]"
        initial={{ opacity: 0, scale: 0.85, rotateY: -20, z: -50 }}
        animate={{ opacity: 0.04, scale: 1, rotateY: 0, z: 0 }}
        transition={{ duration: 1.4, ease: easeCurve }}
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <path d="M 50 10 L 15 88 L 32 88 L 50 42 Z" fill="#FFFFFF" />
          <path d="M 50 10 L 85 88 L 68 88 L 50 42 Z" fill="#FFFFFF" />
          <path d="M 10 75 L 82 28 L 88 18 L 94 36 L 85 30 L 18 80 Z" fill="#FFFFFF" />
        </svg>
      </motion.div>

      {/* Red Light-Leak Glow in Top Center */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-radial from-[#FF002B]/20 via-[#FF002B]/5 to-transparent blur-3xl pointer-events-none rounded-full opacity-70" />

      {/* Decorative Red Geometric Angle Line in Top Left */}
      <div className="absolute top-6 left-6 w-24 h-24 border-t-2 border-l-2 border-[#FF002B]/60 hidden sm:block pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & Call To Action */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left [transform-style:preserve-3d]">
            
            {/* Tagline Badges */}
            <motion.div 
              className="inline-flex flex-col sm:flex-row items-center gap-2 bg-[#1A1A1A] border border-neutral-800 p-1.5 px-3 rounded-full text-xs shadow-md"
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={isPreloaded ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, ease: easeCurve, delay: 0.1 }}
            >
              <span className="flex items-center gap-1.5 text-white font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#FF002B] animate-ping" />
                ADSHIP DIGITAL AGENCY
              </span>
              <span className="hidden sm:inline text-neutral-600">•</span>
              <span className="text-[#FF002B] font-black uppercase tracking-wider text-[11px]">
                {heroCopy.badgeText}
              </span>
            </motion.div>

            {/* Main Tagline & Headline with 3D Perspective Flip Sequence */}
            <div className="overflow-hidden space-y-1 [perspective:1000px]">
              <motion.h1 
                className="text-3xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight leading-[1.1]"
                initial="hidden"
                animate={isPreloaded ? 'visible' : 'hidden'}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.14,
                      delayChildren: 0.15
                    },
                  },
                }}
              >
                <motion.div 
                  variants={{
                    hidden: { opacity: 0, y: 35, rotateX: 40 },
                    visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.7, ease: easeCurve } },
                  }}
                  className="origin-bottom"
                >
                  {heroCopy.headlineMain.split('. ').map((part, i, arr) => (
                    <span key={i} className="block">
                      {part}{i < arr.length - 1 ? '.' : ''}
                    </span>
                  ))}
                </motion.div>

                <motion.div 
                  variants={{
                    hidden: { opacity: 0, y: 35, rotateX: 40 },
                    visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.7, ease: easeCurve } },
                  }}
                  className="flex items-center justify-center lg:justify-start gap-3 origin-bottom"
                >
                  <motion.span 
                    className="text-[#FF002B] inline-block font-black drop-shadow-[0_0_25px_rgba(255,0,43,0.7)]"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isPreloaded ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.7,
                      delay: 0.3,
                      ease: easeCurve,
                    }}
                  >
                    {heroCopy.headlineHighlight}
                  </motion.span>
                </motion.div>
              </motion.h1>
            </div>

            {/* Sub-headline */}
            <motion.p 
              className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed font-normal"
              initial={{ opacity: 0, y: 20 }}
              animate={isPreloaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.45, ease: easeCurve }}
            >
              {heroCopy.subheadline}
            </motion.p>

            {/* Action Buttons with 3D Tilt Settle */}
            <motion.div 
              className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              initial={{ opacity: 0, y: 25, rotateX: 15 }}
              animate={isPreloaded ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.55, ease: easeCurve }}
            >
              <div className="flex flex-col items-center sm:items-start gap-1 w-full sm:w-auto">
                {/* Handwritten script accent above CTA */}
                <motion.span 
                  className="text-[#FF002B] font-script text-lg font-bold -rotate-2 ml-2 block"
                  animate={{ rotate: [-2, -4, -2] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  Let's Scale Your Business!
                </motion.span>

                <motion.button
                  onClick={onOpenBooking}
                  whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(255,0,43,0.8)' }}
                  whileTap={{ scale: 0.96 }}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#FF002B] hover:bg-[#B3001E] text-white font-bold text-sm uppercase tracking-wider transition-colors duration-300 shadow-[0_0_30px_rgba(255,0,43,0.5)] flex items-center justify-center gap-3 cursor-pointer group relative overflow-hidden"
                >
                  <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-in-out pointer-events-none" />
                  <span>Book Strategy Call</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </motion.button>
              </div>

              <motion.button
                onClick={() => setActiveTab('case-studies')}
                whileHover={{ scale: 1.03, borderColor: '#FF002B' }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-[#1A1A1A] hover:bg-neutral-800 text-white border border-neutral-700 font-bold text-sm tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 mt-auto"
              >
                <span>View Our Work</span>
                <svg className="w-4 h-4 text-[#FF002B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </motion.button>
            </motion.div>

            {/* Micro-Trust note */}
            <motion.div 
              className="flex items-center justify-center lg:justify-start gap-4 text-xs text-neutral-400 pt-2"
              initial={{ opacity: 0 }}
              animate={isPreloaded ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                ✓ 100% Transparency
              </span>
              <span>•</span>
              <span>✓ No Long Lock-in Contracts</span>
              <span>•</span>
              <span>✓ Meta & Google Certified</span>
            </motion.div>
          </div>

          {/* Right Column: 3D Interactive Business Card */}
          <motion.div 
            className="lg:col-span-5 flex flex-col items-center justify-center w-full"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={isPreloaded ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.35, ease: easeCurve }}
          >
            <BusinessCard3D />
            <p className="text-[11px] text-neutral-400 text-center -mt-1 font-medium flex items-center justify-center gap-1.5">
              <span>💡</span>
              <span>Tap or click card to flip between Front ID & Core Offerings</span>
            </p>
          </motion.div>
        </div>

        {/* Live Hard Metrics Bar */}
        <motion.div 
          className="mt-16 pt-8 border-t border-neutral-800/80 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 25, rotateX: 15 },
              visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6, ease: easeCurve } },
            }}
            whileHover={{ y: -5, scale: 1.02, transition: { duration: 0.2 } }}
            className="p-4 rounded-2xl bg-[#141414] border border-neutral-800/80 hover:border-[#FF002B]/40 transition-colors shadow-lg"
          >
            <div className="text-3xl sm:text-4xl font-black text-[#FF002B] drop-shadow-[0_0_12px_rgba(255,0,43,0.5)]">
              4.8x
            </div>
            <div className="text-xs font-bold text-white uppercase tracking-wider mt-1">Average ROAS</div>
            <div className="text-[11px] text-neutral-500 mt-0.5">Meta & Google Ads</div>
          </motion.div>

          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 25, rotateX: 15 },
              visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6, ease: easeCurve } },
            }}
            whileHover={{ y: -5, scale: 1.02, transition: { duration: 0.2 } }}
            className="p-4 rounded-2xl bg-[#141414] border border-neutral-800/80 hover:border-[#FF002B]/40 transition-colors shadow-lg"
          >
            <div className="text-3xl sm:text-4xl font-black text-white">
              ₹15Cr+
            </div>
            <div className="text-xs font-bold text-white uppercase tracking-wider mt-1">Ad Spend Managed</div>
            <div className="text-[11px] text-neutral-500 mt-0.5">Profitable Growth</div>
          </motion.div>

          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 25, rotateX: 15 },
              visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6, ease: easeCurve } },
            }}
            whileHover={{ y: -5, scale: 1.02, transition: { duration: 0.2 } }}
            className="p-4 rounded-2xl bg-[#141414] border border-neutral-800/80 hover:border-[#FF002B]/40 transition-colors shadow-lg"
          >
            <div className="text-3xl sm:text-4xl font-black text-[#FF002B]">
              120+
            </div>
            <div className="text-xs font-bold text-white uppercase tracking-wider mt-1">Campaigns Scaled</div>
            <div className="text-[11px] text-neutral-500 mt-0.5">D2C, SaaS, Clinics & B2B</div>
          </motion.div>

          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 25, rotateX: 15 },
              visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6, ease: easeCurve } },
            }}
            whileHover={{ y: -5, scale: 1.02, transition: { duration: 0.2 } }}
            className="p-4 rounded-2xl bg-[#141414] border border-neutral-800/80 hover:border-[#FF002B]/40 transition-colors shadow-lg"
          >
            <div className="text-3xl sm:text-4xl font-black text-white">
              98%
            </div>
            <div className="text-xs font-bold text-white uppercase tracking-wider mt-1">Client Retention</div>
            <div className="text-[11px] text-neutral-500 mt-0.5">Long-term Partnerships</div>
          </motion.div>
        </motion.div>

        {/* Verified Ad Account Screenshot Proof Gallery */}
        <AdProofShowcase />

      </div>
    </section>
  );
};
