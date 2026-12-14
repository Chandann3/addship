import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IndustryPlaybook } from '../types';
import { INDUSTRIES_DATA } from '../data/industries';
import { 
  ShoppingBag, 
  Cpu, 
  Activity, 
  Building, 
  GraduationCap, 
  DollarSign, 
  Compass, 
  Rocket, 
  Sparkles, 
  AlertTriangle, 
  ArrowRight,
  Zap,
  Target,
  ShieldCheck,
  TrendingUp,
  BarChart3,
  Layers,
  ChevronRight,
  Dumbbell
} from 'lucide-react';

interface IndustriesSectionProps {
  onOpenBooking: () => void;
}

const easeCurve = [0.16, 1, 0.3, 1];

const getIndustryIcon = (iconName: string, className: string = "w-4 h-4") => {
  switch (iconName) {
    case 'ShoppingBag': return <ShoppingBag className={className} />;
    case 'Cpu': return <Cpu className={className} />;
    case 'Activity': return <Activity className={className} />;
    case 'Building': return <Building className={className} />;
    case 'GraduationCap': return <GraduationCap className={className} />;
    case 'DollarSign': return <DollarSign className={className} />;
    case 'Compass': return <Compass className={className} />;
    case 'Rocket': return <Rocket className={className} />;
    case 'Dumbbell': return <Dumbbell className={className} />;
    default: return <Zap className={className} />;
  }
};

// Generates static floating particles for futuristic ambient background
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  top: `${(i * 17) % 90 + 5}%`,
  left: `${(i * 23) % 95}%`,
  size: (i % 3) + 2,
  duration: 4 + (i % 5) * 2,
  delay: (i % 4) * 0.8,
}));

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({ onOpenBooking }) => {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryPlaybook>(INDUSTRIES_DATA[0]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Mouse tilt tracking state
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, normX: 0, normY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const normX = (x / rect.width - 0.5) * 2; // -1 to 1
    const normY = (y / rect.height - 0.5) * 2; // -1 to 1
    setMousePos({ x, y, normX, normY });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0, normX: 0, normY: 0 });
  };

  const transitionTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleTabSelect = (ind: IndustryPlaybook) => {
    if (ind.id === selectedIndustry.id) return;

    if (transitionTimeoutRef.current) {
      clearTimeout(transitionTimeoutRef.current);
    }

    setIsTransitioning(true);
    setOpenFaqIndex(0);

    transitionTimeoutRef.current = setTimeout(() => {
      setSelectedIndustry(ind);
      setIsTransitioning(false);
    }, 180);
  };

  // Extract separate metric chips from sampleResult string (e.g. "3.8x Average ROAS · 48% Lower CAC · +210% E-commerce Revenue")
  const resultMetrics = selectedIndustry.sampleResult
    ? selectedIndustry.sampleResult.split(' · ')
    : [];

  return (
    <section 
      id="industries" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="py-20 sm:py-28 lg:py-32 bg-[#050505] border-b border-neutral-800/80 relative overflow-hidden select-none transform-gpu will-change-transform"
    >
      
      {/* ---------------- BACKGROUND AMBIENCE ---------------- */}
      
      {/* 1. Mouse Follow Spotlight Layer */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500 opacity-60"
        style={{
          background: mousePos.x || mousePos.y 
            ? `radial-gradient(700px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 0, 43, 0.12), transparent 75%)`
            : 'none'
        }}
      />

      {/* 2. Breathing Deep Radial Orbs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.15, 1],
          opacity: [0.18, 0.28, 0.18],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 left-1/4 w-[750px] h-[500px] bg-radial from-[#FF002B]/35 via-[#80001A]/10 to-transparent blur-[120px] pointer-events-none rounded-full"
      />

      <motion.div 
        animate={{ 
          scale: [1.1, 1, 1.1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-40 right-1/4 w-[800px] h-[600px] bg-radial from-[#FF002B]/25 via-[#4A000F]/10 to-transparent blur-[140px] pointer-events-none rounded-full"
      />

      {/* 3. Cyber-Grid Texture & Ambient Noise */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.035] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `radial-gradient(#ffffff 1px, transparent 0)`,
          backgroundSize: '28px 28px'
        }}
      />

      {/* 4. Floating Glowing Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0.1, y: 0 }}
            animate={{ 
              opacity: [0.2, 0.7, 0.2],
              y: [-10, -35, -10],
              x: [-5, 5, -5]
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut'
            }}
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
            className="absolute rounded-full bg-[#FF002B] shadow-[0_0_8px_#FF002B]"
          />
        ))}
      </div>

      {/* 5. Parallax Beam Sweeps */}
      <motion.div 
        animate={{
          x: ['-100%', '200%'],
          opacity: [0, 0.5, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear', delay: 2 }}
        className="absolute top-1/3 left-0 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#FF002B]/60 to-transparent blur-[1px] pointer-events-none"
      />

      {/* ---------------- MAIN CONTAINER WITH SUBTLE 3D TILT ---------------- */}
      <div 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 transition-transform duration-300 ease-out"
        style={{
          transform: `perspective(1200px) rotateX(${mousePos.normY * -1.5}deg) rotateY(${mousePos.normX * 1.5}deg)`
        }}
      >
        
        {/* ---------------- SECTION TITLE & DESCRIPTION ---------------- */}
        <motion.div 
          className="text-center max-w-4xl mx-auto mb-14 space-y-4 relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: easeCurve }}
        >
          {/* Tactical Monospace Terminal Header Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0d0d0d] border border-[#FF002B]/40 text-[11px] font-mono font-bold text-[#FF002B] uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(255,0,43,0.18)] backdrop-blur-md relative overflow-hidden group">
            <span className="relative z-10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FF002B] animate-ping" />
              <span>[ SYSTEM.TARGETING // VERTICAL_SELECTOR_v4.0 ]</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FF002B]/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </div>

          {/* Section Heading */}
          <div className="relative inline-block">
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-100 to-neutral-400 uppercase tracking-tight leading-none drop-shadow-2xl">
              Industries We Scale
            </h2>

            {/* Red Light Shine Sweep across text */}
            <motion.div 
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 4, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
              className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-[#FF002B]/70 to-transparent blur-md mix-blend-color-dodge pointer-events-none"
            />
          </div>

          {/* Subtext */}
          <p className="text-sm sm:text-base lg:text-lg font-medium text-neutral-300 max-w-2xl mx-auto leading-relaxed pt-1">
            Custom strategies engineered for your industry — not templated playbooks.
          </p>
        </motion.div>

        {/* ---------------- TARGET DOSSIER GRID (TACTICAL TERMINAL) ---------------- */}
        <div className="relative mb-14">
          {/* Subtle Ambient Red Radial Glow behind Card Grid */}
          <div className="absolute inset-0 bg-radial from-[#FF002B]/10 via-transparent to-transparent blur-3xl pointer-events-none -z-10" />

          {/* Radar Scanline Signature Sweep Effect */}
          <motion.div 
            initial={{ top: '0%', opacity: 0 }}
            whileInView={{ top: ['0%', '100%'], opacity: [0, 0.9, 0.9, 0] }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
            className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF002B] to-transparent shadow-[0_0_20px_#FF002B] pointer-events-none z-30"
          />

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.05
                }
              }
            }}
          >
            {INDUSTRIES_DATA.map((ind) => {
              const isSelected = selectedIndustry.id === ind.id;
              const isHovered = hoveredTab === ind.id;
              
              const meta: { sysId: string; isCore?: boolean; benchmark: string; mechanic: string } = {
                ecommerce: { sysId: 'SYS.01 // CORE_VERTICAL', isCore: true, benchmark: '3.8x ROAS', mechanic: 'CAC Reduced 48%' },
                realestate: { sysId: 'SYS.02 // CORE_VERTICAL', isCore: true, benchmark: '₹8.5Cr Pipeline', mechanic: 'OTP Verified Leads' },
                healthcare: { sysId: 'SYS.03 // CORE_VERTICAL', isCore: true, benchmark: '350+ Consults/mo', mechanic: '88% Show-up Rate' },
                saas: { sysId: 'SYS.04 // B2B_ACQUISITION', benchmark: '480+ Demo Calls', mechanic: '₹1,250 / B2B Demo' },
                education: { sysId: 'SYS.05 // EDTECH_SCALE', benchmark: '62% Webinar Att.', mechanic: '4.1x Revenue ROAS' },
                finance: { sysId: 'SYS.06 // FINTECH_ACQ', benchmark: '4.5x Pipeline ROI', mechanic: '₹420 / Qual. Lead' },
                hospitality: { sysId: 'SYS.07 // DIRECT_BOOKING', benchmark: '+185% Direct', mechanic: '-22% OTA Expense' },
                startups: { sysId: 'SYS.08 // GTM_LAUNCH', benchmark: '5k Users / 30d', mechanic: 'Proven Unit Econ' },
                fitness: { sysId: 'SYS.09 // HYPER_LOCAL', benchmark: '480+ Members', mechanic: '+310% Gym Growth' }
              }[ind.id] || { sysId: 'SYS.00 // SECTOR', benchmark: 'High ROAS', mechanic: 'Proven Playbook' };

              return (
                <motion.button
                  key={ind.id}
                  onClick={() => handleTabSelect(ind)}
                  onMouseEnter={() => setHoveredTab(ind.id)}
                  onMouseLeave={() => setHoveredTab(null)}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: easeCurve } }
                  }}
                  whileHover={{ y: -4, scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  className={`group relative overflow-hidden rounded-xl p-5 sm:p-6 text-left transition-all duration-300 cursor-pointer flex flex-col justify-between border ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#1c0407] via-[#120708] to-[#0a0a0a] border-[#FF002B] text-white shadow-[0_0_30px_rgba(255,0,43,0.35)] z-20'
                      : meta.isCore
                      ? 'bg-gradient-to-b from-[#141414] via-[#0f0f0f] to-[#0a0a0a] border-neutral-700/60 text-neutral-200 hover:border-[#FF002B]/70 hover:shadow-[0_8px_25px_rgba(255,0,43,0.18)]'
                      : 'bg-gradient-to-b from-[#111111] via-[#0d0d0d] to-[#090909] border-neutral-800/80 text-neutral-300 hover:border-[#FF002B]/50 hover:text-white hover:shadow-[0_8px_20px_rgba(255,0,43,0.15)]'
                  }`}
                >
                  {/* Tactical Technical Corner Crosshairs */}
                  <div className={`absolute top-2 left-2 text-[10px] font-mono pointer-events-none transition-colors ${
                    isSelected ? 'text-[#FF002B]' : 'text-neutral-700 group-hover:text-[#FF002B]/60'
                  }`}>+</div>
                  <div className={`absolute top-2 right-2 text-[10px] font-mono pointer-events-none transition-colors ${
                    isSelected ? 'text-[#FF002B]' : 'text-neutral-700 group-hover:text-[#FF002B]/60'
                  }`}>+</div>
                  <div className={`absolute bottom-2 left-2 text-[10px] font-mono pointer-events-none transition-colors ${
                    isSelected ? 'text-[#FF002B]' : 'text-neutral-700 group-hover:text-[#FF002B]/60'
                  }`}>+</div>
                  <div className={`absolute bottom-2 right-2 text-[10px] font-mono pointer-events-none transition-colors ${
                    isSelected ? 'text-[#FF002B]' : 'text-neutral-700 group-hover:text-[#FF002B]/60'
                  }`}>+</div>

                  {/* Header Monospace Metadata & Core Badge */}
                  <div className="flex items-center justify-between mb-4 relative z-10 w-full">
                    <span className="font-mono text-[10px] font-bold tracking-wider text-neutral-400 group-hover:text-[#FF002B] transition-colors">
                      {meta.sysId}
                    </span>

                    {meta.isCore ? (
                      <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#FF002B] bg-[#FF002B]/15 px-2 py-0.5 rounded border border-[#FF002B]/40">
                        [ CORE FOCUS ]
                      </span>
                    ) : isSelected ? (
                      <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        [ TARGET LOCKED ]
                      </span>
                    ) : null}
                  </div>

                  {/* Card Main Info: Bracketed Icon & Title */}
                  <div className="flex items-start gap-3.5 mb-4 relative z-10">
                    {/* Bracketed Icon Box */}
                    <div className={`shrink-0 w-11 h-11 rounded-lg flex items-center justify-center font-mono transition-all duration-300 ${
                      isSelected
                        ? 'bg-[#FF002B]/20 border border-[#FF002B] text-[#FF3352] shadow-[0_0_15px_rgba(255,0,43,0.4)]'
                        : 'bg-black/60 border border-neutral-800 text-neutral-300 group-hover:border-[#FF002B]/50 group-hover:text-[#FF002B] group-hover:bg-[#FF002B]/10'
                    }`}>
                      <span className="text-neutral-600 group-hover:text-[#FF002B]/70 transition-colors text-xs mr-0.5">[</span>
                      {getIndustryIcon(ind.iconName, "w-4 h-4 transition-transform duration-300 group-hover:scale-110")}
                      <span className="text-neutral-600 group-hover:text-[#FF002B]/70 transition-colors text-xs ml-0.5">]</span>
                    </div>

                    <div>
                      <h3 className={`text-base font-bold tracking-[0.2px] leading-snug transition-colors ${
                        isSelected ? 'text-white font-black' : 'text-neutral-100 group-hover:text-white'
                      }`}>
                        {ind.name}
                      </h3>

                      {/* Monospace Benchmark Pill */}
                      <div className="mt-1 flex items-center gap-1.5">
                        <span className="text-[11px] font-mono font-semibold text-neutral-400 group-hover:text-neutral-300">
                          BENCHMARK:
                        </span>
                        <span className="text-[11px] font-mono font-bold text-[#FF002B]">
                          {meta.benchmark}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Faint Industry Specific Revenue Mechanic Data Readout on Hover/Active */}
                  <div className={`pt-3 border-t border-neutral-800/80 transition-all duration-300 flex items-center justify-between font-mono text-[10.5px] ${
                    isSelected
                      ? 'text-white border-[#FF002B]/40'
                      : 'text-neutral-400 group-hover:text-neutral-200 group-hover:border-neutral-700'
                  }`}>
                    <span className="truncate pr-2">
                      <span className="text-neutral-500 mr-1">// REVENUE MECHANIC:</span>
                      <strong className="text-neutral-200 group-hover:text-white font-semibold">{meta.mechanic}</strong>
                    </span>
                    <span className="shrink-0 text-[#FF002B] opacity-70 group-hover:opacity-100 transition-opacity">
                      &rarr;
                    </span>
                  </div>

                  {/* Active Card Bottom Glow Line */}
                  {isSelected && (
                    <motion.div 
                      layoutId="activeTargetBar"
                      className="absolute bottom-0 left-0 right-0 h-1 bg-[#FF002B] shadow-[0_0_12px_#FF002B]" 
                    />
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        </div>

        {/* ---------------- CONTENT CONTAINER (FLOATING GLASS PANEL) ---------------- */}
        <div className="relative">
          
          <AnimatePresence mode="wait">
            <motion.div 
              key={selectedIndustry.id}
              initial={{ opacity: 0, y: 28, filter: 'blur(10px)', scale: 0.98 }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
              exit={{ opacity: 0, y: -20, filter: 'blur(10px)', scale: 0.98 }}
              transition={{ duration: 0.4, ease: easeCurve }}
              className={`bg-neutral-950/80 backdrop-blur-2xl border transition-all duration-500 rounded-[32px] p-6 sm:p-10 lg:p-12 shadow-[0_20px_80px_rgba(0,0,0,0.9)] relative overflow-hidden ${
                isTransitioning 
                  ? 'border-[#FF002B] shadow-[0_0_50px_rgba(255,0,43,0.4)]' 
                  : 'border-white/10 hover:border-[#FF002B]/40 shadow-[inset_0_1px_2px_rgba(255,255,255,0.12)]'
              }`}
            >
              
              {/* Outer Ambient Glow Mesh inside card */}
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-radial from-[#FF002B]/20 via-transparent to-transparent pointer-events-none rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-radial from-[#FF002B]/10 via-transparent to-transparent pointer-events-none rounded-full blur-3xl" />

              {/* Glowing animated rim line along top edge */}
              <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-[#FF002B]/80 to-transparent" />

              {/* ---------------- MAIN GRID LAYOUT ---------------- */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 relative z-10">
                
                {/* LEFT CONTENT (7 COLS) */}
                <div className="lg:col-span-7 space-y-8">
                  
                  {/* Category Header */}
                  <div className="space-y-3">
                    <motion.div 
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05, duration: 0.35 }}
                      className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#FF002B] bg-[#FF002B]/10 px-3.5 py-1.5 rounded-full border border-[#FF002B]/30 shadow-md backdrop-blur-md"
                    >
                      <span className="p-1 rounded-full bg-[#FF002B]/20">
                        {getIndustryIcon(selectedIndustry.iconName, "w-3 h-3 text-[#FF002B]")}
                      </span>
                      <span>{selectedIndustry.name} Playbook</span>
                    </motion.div>

                    <motion.h3 
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1, duration: 0.35 }}
                      className="text-2xl sm:text-3xl lg:text-4xl font-black text-white uppercase tracking-tight leading-tight"
                    >
                      {selectedIndustry.title}
                    </motion.h3>

                    <motion.p 
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15, duration: 0.35 }}
                      className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-normal"
                    >
                      {selectedIndustry.heroDesc}
                    </motion.p>
                  </div>

                  {/* Bottlenecks vs Solutions Dual Panels */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    
                    {/* Common Sector Bottlenecks Card */}
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.35 }}
                      className="bg-neutral-900/80 backdrop-blur-xl p-5 sm:p-6 rounded-2xl border border-red-500/20 space-y-4 hover:border-red-500/50 transition-all shadow-lg group relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-full blur-xl" />
                      <h4 className="text-xs font-extrabold text-red-400 uppercase tracking-wider flex items-center gap-2">
                        <span className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400">
                          <AlertTriangle className="w-3.5 h-3.5 animate-pulse" />
                        </span>
                        <span>Common Bottlenecks</span>
                      </h4>

                      <ul className="space-y-2.5 text-xs text-neutral-300">
                        {selectedIndustry.commonChallenges.map((ch, i) => (
                          <motion.li 
                            key={i} 
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.22 + i * 0.05 }}
                            className="flex items-start gap-2.5 leading-relaxed"
                          >
                            <span className="text-red-500 font-bold shrink-0 mt-0.5 bg-red-500/10 w-4 h-4 rounded-full flex items-center justify-center text-[10px]">✕</span>
                            <span>{ch}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>

                    {/* ADSHIP Sector Solution Card */}
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25, duration: 0.35 }}
                      className="bg-neutral-900/80 backdrop-blur-xl p-5 sm:p-6 rounded-2xl border border-emerald-500/20 space-y-4 hover:border-emerald-500/50 transition-all shadow-lg group relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl" />
                      <h4 className="text-xs font-extrabold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                        <span className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                          <Target className="w-3.5 h-3.5" />
                        </span>
                        <span>ADSHIP Solution</span>
                      </h4>

                      <ul className="space-y-2.5 text-xs text-neutral-300">
                        {selectedIndustry.servicesOffered.map((srv, i) => (
                          <motion.li 
                            key={i} 
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.28 + i * 0.05 }}
                            className="flex items-start gap-2.5 leading-relaxed"
                          >
                            <span className="text-emerald-400 font-bold shrink-0 mt-0.5 bg-emerald-500/10 w-4 h-4 rounded-full flex items-center justify-center text-[10px]">✓</span>
                            <span>{srv}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>

                  </div>

                </div>

                {/* RIGHT FLOATING STATS PANEL & FAQS (5 COLS) */}
                <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
                  
                  {/* Floating Stats Panel with Trend Graph */}
                  <motion.div 
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="bg-gradient-to-b from-neutral-900/90 via-[#0E0E0E] to-neutral-950 p-6 rounded-3xl border border-neutral-800 shadow-[0_10px_40px_rgba(0,0,0,0.8)] space-y-5 relative overflow-hidden group hover:border-[#FF002B]/40 transition-all"
                  >
                    {/* Cyan / Red Ambient Glow Rim */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF002B]/10 rounded-full blur-2xl pointer-events-none" />

                    <div className="flex items-center justify-between border-b border-neutral-800/80 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                          <TrendingUp className="w-4 h-4" />
                        </span>
                        <span className="text-xs font-bold text-white uppercase tracking-wider">Proven Sector Result</span>
                      </div>
                      <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                        VERIFIED
                      </span>
                    </div>

                    {/* Metric Chips Stack */}
                    <div className="space-y-3">
                      {resultMetrics.map((metric, i) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 + i * 0.08 }}
                          className="bg-neutral-950/80 p-3.5 rounded-2xl border border-neutral-800/80 flex items-center justify-between gap-3 hover:border-[#FF002B]/30 transition-colors shadow-inner"
                        >
                          <div className="text-xs font-extrabold text-white tracking-tight flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF002B] animate-ping" />
                            <span>{metric}</span>
                          </div>
                          <BarChart3 className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                        </motion.div>
                      ))}
                    </div>

                    {/* Animated Trend Graph Visualizer */}
                    <div className="relative pt-2">
                      <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-1 flex items-center justify-between">
                        <span>Campaign Velocity Trend</span>
                        <span className="text-emerald-400 font-bold">+184% Growth</span>
                      </div>
                      <svg className="w-full h-16 opacity-80 text-[#FF002B]" viewBox="0 0 300 60" fill="none">
                        <defs>
                          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#FF002B" stopOpacity="0.45" />
                            <stop offset="100%" stopColor="#FF002B" stopOpacity="0.0" />
                          </linearGradient>
                          <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#FF002B" />
                            <stop offset="50%" stopColor="#FF3352" />
                            <stop offset="100%" stopColor="#10B981" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0 48 C 40 45, 80 20, 130 30 C 180 40, 220 10, 260 15 C 280 18, 290 8, 300 4"
                          fill="none"
                          stroke="url(#lineGrad)"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                        <path
                          d="M0 48 C 40 45, 80 20, 130 30 C 180 40, 220 10, 260 15 C 280 18, 290 8, 300 4 L 300 60 L 0 60 Z"
                          fill="url(#chartGradient)"
                        />
                        <circle cx="300" cy="4" r="4" fill="#10B981" className="animate-ping" />
                        <circle cx="300" cy="4" r="3" fill="#10B981" />
                      </svg>
                    </div>

                  </motion.div>

                  {/* Sector FAQs Accordion */}
                  {selectedIndustry.faqs && selectedIndustry.faqs.length > 0 && (
                    <div className="space-y-2.5">
                      <div className="text-xs font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5 px-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#FF002B]" />
                        <span>Frequently Asked Sector Questions</span>
                      </div>

                      {selectedIndustry.faqs.map((faq, i) => {
                        const isOpen = openFaqIndex === i;
                        return (
                          <div 
                            key={i} 
                            className="bg-neutral-900/60 rounded-2xl border border-neutral-800/80 overflow-hidden text-xs transition-colors hover:border-neutral-700"
                          >
                            <button
                              onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                              className="w-full p-3.5 text-left font-bold text-white flex items-center justify-between gap-2 cursor-pointer"
                            >
                              <span className="flex items-center gap-2">
                                <span className="text-[#FF002B] font-mono font-bold">Q.</span>
                                <span>{faq.question}</span>
                              </span>
                              <ChevronRight className={`w-3.5 h-3.5 text-neutral-400 transition-transform duration-300 ${isOpen ? 'rotate-90 text-[#FF002B]' : ''}`} />
                            </button>

                            <AnimatePresence>
                              {isOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.25 }}
                                  className="px-3.5 pb-3.5 pt-0 text-neutral-400 leading-relaxed pl-7"
                                >
                                  {faq.answer}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  )}

                </div>

              </div>

              {/* ---------------- CTA ACTION FOOTER ---------------- */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.35 }}
                className="mt-10 pt-6 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-5 relative z-10"
              >
                <div className="text-xs sm:text-sm text-neutral-300 text-center sm:text-left">
                  Ready to dominate your sector with <strong className="text-white font-bold">{selectedIndustry.name}</strong> growth playbooks?
                </div>
                
                <motion.button
                  onClick={onOpenBooking}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#FF002B] via-[#E60026] to-[#B3001E] text-white font-black text-xs uppercase tracking-widest transition-all cursor-pointer shadow-[0_0_30px_rgba(255,0,43,0.5)] hover:shadow-[0_0_45px_rgba(255,0,43,0.75)] flex items-center justify-center gap-3 relative overflow-hidden group"
                >
                  <span className="relative z-10">Book Strategy Call for {selectedIndustry.name}</span>
                  <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </motion.button>
              </motion.div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
