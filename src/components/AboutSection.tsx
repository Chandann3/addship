import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

interface AboutSectionProps {
  onOpenBooking: () => void;
}

const easeCurve = [0.16, 1, 0.3, 1];

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenBooking }) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Section Scroll Progress for Parallax & Indicator
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 20,
    restDelta: 0.001
  });

  // Parallax transform offsets
  const parallaxHeadlineY = useTransform(smoothProgress, [0, 1], [30, -30]);
  const parallaxSubtextY = useTransform(smoothProgress, [0, 1], [-15, 15]);
  const bgOrbY1 = useTransform(smoothProgress, [0, 1], [-80, 80]);
  const bgOrbY2 = useTransform(smoothProgress, [0, 1], [60, -60]);

  // Mouse tilt / magnetic card effect for Quote Card
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const quoteFrameRef = useRef<number | null>(null);

  const handleMouseMoveQuoteCard = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    if (quoteFrameRef.current) cancelAnimationFrame(quoteFrameRef.current);
    quoteFrameRef.current = requestAnimationFrame(() => {
      setTilt({
        x: (y / (rect.height / 2)) * -2, // max 2 deg tilt
        y: (x / (rect.width / 2)) * 2
      });
    });
  };

  const handleMouseLeaveQuoteCard = () => {
    if (quoteFrameRef.current) cancelAnimationFrame(quoteFrameRef.current);
    setTilt({ x: 0, y: 0 });
  };

  const pillars = [
    {
      num: '01',
      title: 'ROAS First',
      desc: 'Every rupee spent on ads must yield profitable, predictable return for your business.'
    },
    {
      num: '02',
      title: 'Full-Funnel CRO',
      desc: 'Ads hit high-speed custom web funnels meticulously engineered for maximum conversion.'
    },
    {
      num: '03',
      title: 'Server-Side Tracking',
      desc: '99.8% tracking precision with CAPI bypassing iOS ad-blockers and privacy limits.'
    },
    {
      num: '04',
      title: 'Dedicated Growth Team',
      desc: 'Direct access to founding senior partners with zero junior middle-men.'
    }
  ];

  return (
    <section 
      ref={sectionRef} 
      id="about" 
      className="py-16 sm:py-20 lg:py-24 bg-[#0B0B0B] text-white relative overflow-hidden border-b border-neutral-800/80"
    >
      {/* 6. Section Scroll Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-neutral-900 z-20 overflow-hidden">
        <motion.div 
          className="h-full bg-gradient-to-r from-[#FF002B] via-red-500 to-[#FF002B] shadow-[0_0_12px_#FF002B]"
          style={{ scaleX: smoothProgress, transformOrigin: '0%' }}
        />
      </div>

      {/* 2. Ambient Background Lighting & Parallax Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          style={{ y: bgOrbY1 }}
          className="absolute -top-32 left-1/4 w-96 h-96 bg-[#FF002B]/10 rounded-full blur-[120px] pointer-events-none"
        />
        <motion.div 
          style={{ y: bgOrbY2 }}
          className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#FF002B]/5 rounded-full blur-[150px] pointer-events-none"
        />

        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#FF002B 1px, transparent 1px)`,
            backgroundSize: '32px 32px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16 sm:space-y-20">
        
        {/* 1. HERO INTRO ANIMATION */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: easeCurve }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1A1A] border border-[#FF002B]/30 text-xs font-bold text-[#FF002B] uppercase tracking-widest shadow-md shadow-red-950/20"
          >
            <span>🚀 OUR STORY & PHILOSOPHY</span>
          </motion.div>

          {/* Masked Headline with Parallax */}
          <motion.div style={{ y: parallaxHeadlineY }}>
            <motion.h1 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-tight flex flex-wrap justify-center gap-x-4 gap-y-1"
            >
              <span className="overflow-hidden py-1 inline-block">
                <motion.span
                  variants={{
                    hidden: { y: '100%', opacity: 0 },
                    visible: { y: '0%', opacity: 1, transition: { duration: 0.7, delay: 0.1, ease: easeCurve } }
                  }}
                  className="inline-block text-white font-black drop-shadow-md"
                >
                  WE ARE
                </motion.span>
              </span>

              <span className="overflow-hidden py-1 inline-block">
                <motion.span
                  variants={{
                    hidden: { y: '100%', opacity: 0 },
                    visible: { y: '0%', opacity: 1, transition: { duration: 0.7, delay: 0.25, ease: easeCurve } }
                  }}
                  className="text-[#FF002B] inline-block font-black drop-shadow-[0_0_25px_rgba(255,0,43,0.6)]"
                >
                  ADSHIP DIGITAL AGENCY
                </motion.span>
              </span>
            </motion.h1>
          </motion.div>

          {/* Supporting Paragraph */}
          <motion.p 
            style={{ y: parallaxSubtextY }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.3, ease: easeCurve }}
            className="text-sm sm:text-base lg:text-lg text-neutral-300 max-w-2xl mx-auto leading-relaxed font-normal"
          >
            A performance-marketing growth engine built for ambitious B2B, D2C, and service brands that refuse to settle for vanity metrics.
          </motion.p>
        </div>

        {/* 3 & 4. STORY CARDS GRID (Why Founded + Core Quote Card) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* 3. WHY WE FOUNDED ADSHIP CARD */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: easeCurve }}
            whileHover={{ y: -6, scale: 1.01 }}
            className="bg-[#121212] border border-neutral-800 hover:border-[#FF002B]/60 p-8 sm:p-10 rounded-3xl space-y-5 shadow-2xl transition-all duration-300 relative group overflow-hidden flex flex-col justify-between"
          >
            {/* Ambient Border Glow Line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF002B]/60 to-transparent group-hover:via-[#FF002B] transition-colors duration-500" />
            
            <div className="space-y-4">
              <div className="inline-block text-[11px] font-bold text-[#FF002B] uppercase tracking-widest bg-[#1F1F1F] px-3 py-1 rounded-full border border-[#FF002B]/20">
                OUR ORIGIN
              </div>

              <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight group-hover:text-[#FF002B] transition-colors duration-300">
                Why We Founded ADSHIP
              </h2>

              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                Most digital marketing agencies operate as report generators. They show high impression counts, vanity clicks, and unhelpful PDF spreadsheets that don't translate into bottom-line cash flow.
              </p>

              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                We built ADSHIP to bridge the gap between media buying ad accounts and actual business revenue. We align ad budgets with custom conversion funnels, first-party server tracking, and automated retention systems.
              </p>
            </div>

            <div className="pt-4 flex items-center gap-2 text-xs font-bold text-[#FF002B] uppercase tracking-wider group-hover:translate-x-1.5 transition-transform duration-300">
              <span>Scientific Revenue Alignment</span>
              <span>&rarr;</span>
            </div>
          </motion.div>

          {/* 4. CORE VALUES QUOTE CARD (Focal Point with Tilt & Light Sweep) */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15, ease: easeCurve }}
            onMouseMove={handleMouseMoveQuoteCard}
            onMouseLeave={handleMouseLeaveQuoteCard}
            style={{
              rotateX: tilt.x,
              rotateY: tilt.y,
              transformStyle: 'preserve-3d'
            }}
            className="bg-gradient-to-br from-[#1A1A1A] via-[#141414] to-[#0D0D0D] border border-[#FF002B]/50 hover:border-[#FF002B] p-8 sm:p-10 rounded-3xl space-y-6 shadow-[0_0_35px_rgba(255,0,43,0.15)] hover:shadow-[0_0_50px_rgba(255,0,43,0.3)] transition-all duration-300 relative group overflow-hidden flex flex-col justify-between"
          >
            {/* Light Sweep Border */}
            <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-transparent via-[#FF002B]/20 to-transparent pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative z-10 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-4xl text-[#FF002B] font-serif select-none">“</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF002B] animate-pulse" />
              </div>

              {/* Quote text revealed line-by-line */}
              <motion.div 
                className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-snug tracking-tight drop-shadow-md"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3, ease: easeCurve }}
              >
                "We Build Brands.{' '}
                <span className="text-[#FF002B]">We Run Ads.</span>{' '}
                We Deliver Results."
              </motion.div>

              <motion.p 
                className="text-xs sm:text-sm text-neutral-300 leading-relaxed pt-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.45 }}
              >
                Our core values: 100% transparency, zero fluff, scientific creative testing, and complete accountability.
              </motion.p>
            </div>

            <div className="relative z-10 pt-4 border-t border-neutral-800/80 flex items-center justify-between text-xs text-neutral-400 font-mono">
              <span>FOUNDING PHILOSOPHY</span>
              <span className="text-[#FF002B] font-bold">ADSHIP DNA</span>
            </div>
          </motion.div>

        </div>

        {/* 5. FOUR CORE PRINCIPLE CARDS */}
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-1">
              OPERATING PILLARS
            </h3>
            <p className="text-lg font-black uppercase text-white">
              The Four Non-Negotiable Standards
            </p>
          </div>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.12
                }
              }
            }}
          >
            {pillars.map((pillar) => (
              <motion.div
                key={pillar.num}
                variants={{
                  hidden: { opacity: 0, y: 30, scale: 0.95 },
                  visible: { 
                    opacity: 1, 
                    y: 0, 
                    scale: 1,
                    transition: { duration: 0.6, ease: easeCurve }
                  }
                }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="p-6 bg-[#141414] hover:bg-[#1A1A1A] rounded-2xl border border-neutral-800 hover:border-[#FF002B]/80 transition-all duration-300 relative group shadow-xl flex flex-col justify-between overflow-hidden"
              >
                {/* Accent red indicator line on hover */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#FF002B] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-3xl font-mono font-black text-[#FF002B] drop-shadow-[0_0_12px_rgba(255,0,43,0.6)] group-hover:scale-108 transition-transform duration-300 inline-block">
                      {pillar.num}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF002B] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  <h4 className="text-base font-bold text-white mb-2 group-hover:text-[#FF002B] transition-colors duration-300">
                    {pillar.title}
                  </h4>

                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* 7. CTA ANIMATION */}
        <motion.div 
          className="text-center pt-6"
          initial={{ opacity: 0, y: 25, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: easeCurve }}
        >
          <motion.button
            onClick={onOpenBooking}
            whileHover={{ scale: 1.05, boxShadow: '0 0 35px rgba(255,0,43,0.6)' }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-9 py-4 rounded-full bg-[#FF002B] hover:bg-[#B3001E] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-xl shadow-red-950/50 cursor-pointer overflow-hidden inline-flex items-center gap-3"
          >
            {/* Shimmer sweep */}
            <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-in-out pointer-events-none" />

            <span>Partner with ADSHIP</span>
            <span className="text-base group-hover:translate-x-2 transition-transform duration-300">&rarr;</span>
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
};
