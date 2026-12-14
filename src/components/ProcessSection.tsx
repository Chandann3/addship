import React from 'react';
import { motion } from 'motion/react';

interface ProcessSectionProps {
  onOpenBooking: () => void;
}

const easeCurve = [0.16, 1, 0.3, 1];

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onOpenBooking }) => {
  const steps = [
    {
      num: '01',
      title: 'Audit & Benchmarking',
      desc: 'We perform a deep 360° audit of your historical ad accounts, pixel setup, CAC trends, and landing page conversion bottlenecks.'
    },
    {
      num: '02',
      title: 'Strategy & Funnel Architecture',
      desc: 'Architecting custom multi-stage ad funnels (TOFU/MOFU/BOFU), defining offer hooks, and mapping out high-converting landing pages.'
    },
    {
      num: '03',
      title: 'Creative Production & Web Build',
      desc: 'Producing scroll-stopping UGC video ads, static banners, and lightweight mobile-first Shopify/WP funnels.'
    },
    {
      num: '04',
      title: 'Campaign Launch & Server Tracking',
      desc: 'Launching targeted campaigns on Meta & Google Ads with server-side CAPI tracking for 99%+ conversion accuracy.'
    },
    {
      num: '05',
      title: 'Dynamic Daily Optimization',
      desc: 'Aggressive daily bid adjustments, ad-set pruning, audience expansion, and automated WhatsApp abandoned cart recovery.'
    },
    {
      num: '06',
      title: 'Transparent Scaling & Reporting',
      desc: 'Live 24/7 metrics dashboard access, bi-weekly strategic calls, and scaling budgets profitably without ROAS decay.'
    }
  ];

  return (
    <section id="process" className="py-16 sm:py-20 lg:py-24 bg-[#0D0D0D] border-b border-neutral-800/80 relative overflow-hidden">
      
      {/* Background Circuit & Engine Backdrop Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-15 overflow-hidden flex items-center justify-center">
        {/* Rotating Central Tech Gear Graphic */}
        <motion.div 
          className="absolute w-[600px] h-[600px] rounded-full border border-dashed border-[#FF002B]/40"
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div 
          className="absolute w-[450px] h-[450px] rounded-full border border-[#FF002B]/20"
          animate={{ rotate: -360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        />
        
        {/* Circuit SVG Background Lines */}
        <svg className="w-full h-full stroke-[#FF002B]/30" fill="none" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
          <path d="M 100 200 L 400 200 L 600 400 L 1100 400" strokeWidth="1" strokeDasharray="6 6" />
          <path d="M 200 600 L 500 600 L 700 300 L 1000 300" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="400" cy="200" r="4" fill="#FF002B" />
          <circle cx="600" cy="400" r="4" fill="#FF002B" />
          <circle cx="700" cy="300" r="4" fill="#FF002B" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header with Line-by-Line Masked Slide-Up Reveal */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: easeCurve }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1A1A] border border-[#FF002B]/30 text-xs font-bold text-[#FF002B] uppercase tracking-widest"
          >
            <span>⚙ Scientific Execution Roadmap</span>
          </motion.div>

          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-none text-center flex flex-wrap justify-center gap-x-3 gap-y-1"
          >
            <span className="overflow-hidden py-1 inline-block">
              <motion.span
                variants={{
                  hidden: { y: '100%', opacity: 0 },
                  visible: { y: '0%', opacity: 1, transition: { duration: 0.6, delay: 0.05, ease: easeCurve } }
                }}
                className="inline-block font-black text-white drop-shadow-lg"
              >
                HOW WE WORK:
              </motion.span>
            </span>
            
            <span className="overflow-hidden py-1 inline-block">
              <motion.span
                variants={{
                  hidden: { y: '100%', opacity: 0 },
                  visible: { y: '0%', opacity: 1, transition: { duration: 0.6, delay: 0.2, ease: easeCurve } }
                }}
                className="text-[#FF002B] inline-block font-black drop-shadow-[0_0_20px_rgba(255,0,43,0.4)]"
              >
                THE 6-STEP GROWTH ENGINE
              </motion.span>
            </span>
          </motion.h2>

          <motion.p 
            className="text-xs sm:text-sm text-neutral-400"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.35, ease: easeCurve }}
          >
            A battle-tested 6-stage process engineered to take brands from unpredictable ad spend to profitable revenue scaling.
          </motion.p>
        </div>

        {/* Animated Process Engine Canvas */}
        <div className="relative mb-14">
          
          {/* Connecting Animated Circuit Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-0.5 pointer-events-none -translate-y-12 z-0 overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-[#FF002B]/10 via-[#FF002B] to-[#FF002B]/10 shadow-[0_0_12px_#FF002B]"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.4, ease: easeCurve }}
              style={{ originX: 0 }}
            />
          </div>

          {/* 6 Steps Grid */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10"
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
            {steps.map((step) => (
              <motion.div
                key={step.num}
                variants={{
                  hidden: { opacity: 0, y: 40, scale: 0.96 },
                  visible: { 
                    opacity: 1, 
                    y: 0, 
                    scale: 1,
                    transition: { duration: 0.6, ease: easeCurve } 
                  },
                }}
                whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.25, ease: easeCurve } }}
                className="bg-[#141414] border border-neutral-800 hover:border-[#FF002B]/80 p-7 rounded-3xl transition-colors duration-300 relative group shadow-xl flex flex-col justify-between overflow-hidden"
              >
                {/* Subtle Looping Border Shimmer Highlight Effect */}
                <motion.div 
                  className="absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-transparent via-[#FF002B]/20 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  animate={{
                    backgroundPosition: ['0% 0%', '200% 0%']
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: 'linear'
                  }}
                  style={{ backgroundSize: '200% 100%' }}
                />

                <div className="relative z-10">
                  {/* Step Number with Tech/Mono Glow Styling */}
                  <div className="flex items-center justify-between mb-4">
                    <motion.div 
                      className="text-3xl font-mono font-black text-[#FF002B] tracking-wider drop-shadow-[0_0_12px_rgba(255,0,43,0.6)] group-hover:scale-105 group-hover:drop-shadow-[0_0_18px_rgba(255,0,43,0.9)] transition-all duration-300"
                      initial={{ opacity: 0, scale: 0.7 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, ease: easeCurve }}
                    >
                      {step.num}
                    </motion.div>
                    
                    {/* Tiny Process Indicator Pulse Dot */}
                    <span className="w-2 h-2 rounded-full bg-[#FF002B] group-hover:animate-ping opacity-60" />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-[#FF002B] transition-colors duration-300">
                    {step.title}
                  </h3>

                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA Banner with Pulsing Breathing Glow & Shiny Interactive Button */}
        <motion.div 
          className="bg-gradient-to-r from-[#1A1A1A] via-[#141414] to-[#1A1A1A] border border-[#FF002B]/40 p-8 sm:p-10 rounded-3xl text-center max-w-3xl mx-auto space-y-4 relative overflow-hidden shadow-[0_0_25px_rgba(255,0,43,0.2)] hover:shadow-[0_0_40px_rgba(255,0,43,0.35)] transition-shadow duration-300"
          initial={{ opacity: 0, y: 35, scale: 0.96 }}
          whileInView={{ 
            opacity: 1, 
            y: 0, 
            scale: 1,
          }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ 
            duration: 0.7, 
            ease: easeCurve,
          }}
        >
          <motion.h3 
            className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: easeCurve }}
          >
            Ready to Put This 6-Step Engine to Work for Your Brand?
          </motion.h3>

          <motion.p 
            className="text-xs sm:text-sm text-neutral-300 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: easeCurve }}
          >
            Book a 30-minute strategy call with our founding team to audit your current ad accounts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3, ease: easeCurve }}
            className="pt-2"
          >
            <motion.button
              onClick={onOpenBooking}
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255,0,43,0.7)' }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-3.5 rounded-full bg-[#FF002B] hover:bg-[#B3001E] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-lg shadow-red-950/50 overflow-hidden inline-flex items-center gap-2"
            >
              {/* Light-Sweep / Shine Streak on Hover */}
              <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-in-out pointer-events-none" />

              <span>Start Your Growth Audit</span>
              <span className="text-base group-hover:translate-x-1.5 transition-transform duration-300">&rarr;</span>
            </motion.button>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};


