import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Sparkles, ArrowRight, Image as ImageIcon } from 'lucide-react';
import eventShowcaseImage from '../assets/images/iit.jpeg';

interface EventShowcaseProps {
  onOpenBooking: () => void;
}

const easeCurve = [0.16, 1, 0.3, 1];

export const EventShowcaseSection: React.FC<EventShowcaseProps> = ({ onOpenBooking }) => {
  // 3D Tilt Setup
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  
  const springConfig = { damping: 25, stiffness: 150 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);
  
  const rotateX = useTransform(springY, [0, 1], [10, -10]);
  const rotateY = useTransform(springX, [0, 1], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  // Staggered variants for text lines
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      }
    }
  };
  
  const textLineVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: easeCurve }
    }
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: easeCurve }}
      className="py-20 sm:py-28 lg:py-32 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-neutral-900/40 via-black to-black border-y border-neutral-900/50 relative overflow-hidden text-white"
    >
      {/* Background FX - Ambient Red Glow from Corner */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#E10600]/10 blur-[100px] pointer-events-none rounded-full translate-x-1/3 -translate-y-1/3 mix-blend-screen" />
      <div className="absolute bottom-0 left-0 w-[800px] h-[500px] bg-[#E10600]/5 blur-[120px] pointer-events-none rounded-full -translate-x-1/2 translate-y-1/2 mix-blend-screen" />
      
      {/* Tech Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none" 
        style={{ 
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }} 
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Content Left */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-8"
          >
            {/* Pill Badge */}
            <motion.div variants={textLineVariants}>
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#111111]/80 border border-[#E10600]/40 text-xs font-bold text-[#E10600] uppercase tracking-widest backdrop-blur-xl shadow-[0_0_15px_rgba(225,6,0,0.3)] animate-pulse">
                <Sparkles className="w-4 h-4 text-[#E10600]" />
                <span>Featured Campaign</span>
              </div>
            </motion.div>
            
            {/* Headline with stagger */}
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[1.05]">
              <motion.div variants={textLineVariants} className="text-white drop-shadow-sm">
                IIT BOMBAY
              </motion.div>
              <motion.div variants={textLineVariants} className="bg-gradient-to-r from-[#E10600] to-[#ff4d4d] bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(225,6,0,0.4)] py-1">
                SPRING FEST
              </motion.div>
              <motion.div variants={textLineVariants} className="text-white drop-shadow-sm">
                AD CAMPAIGNS
              </motion.div>
            </h2>
            
            <motion.p variants={textLineVariants} className="text-lg sm:text-xl text-neutral-400 leading-relaxed max-w-lg font-medium">
              We partnered with one of India's largest college cultural festivals to architect and deploy highly-targeted performance ad campaigns, driving massive attendee registration, brand awareness, and digital engagement.
            </motion.p>
            
            <motion.div variants={textLineVariants} className="pt-4">
               <button
                onClick={onOpenBooking}
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-[#E10600] to-[#b30000] text-white font-bold uppercase tracking-widest overflow-hidden rounded-xl transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] shadow-[0_0_30px_rgba(225,6,0,0.3)] hover:shadow-[0_0_40px_rgba(225,6,0,0.5)]"
              >
                <span className="relative z-10 flex items-center gap-2 text-sm">
                  Launch Your Event Campaign
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column - 3D Showcase */}
          <div className="relative perspective-[1500px] mt-10 lg:mt-0">
            {/* Main Floating 3D Card */}
            <motion.div 
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              animate={{ 
                y: [0, -15, 0],
              }}
              transition={{
                y: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
              style={{
                rotateX: isHovered ? rotateX : 0,
                rotateY: isHovered ? rotateY : 0,
                transformStyle: "preserve-3d"
              }}
              className="relative aspect-[4/3] w-full rounded-[2rem] border border-white/10 bg-black/40 backdrop-blur-3xl shadow-2xl overflow-hidden group z-10 transition-transform duration-500 ease-out"
            >
              {/* Backlight / Rim Light */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#E10600]/20 via-transparent to-transparent opacity-50 mix-blend-screen pointer-events-none" />
              
              <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.02)_50%,transparent_75%,transparent_100%)] bg-[length:250px_250px] animate-shimmer-slow pointer-events-none" />
              
              {/* Main Image */}
              <img 
                src={eventShowcaseImage}
                alt="IIT Bombay Spring Fest Campaign Showcase"
                className="w-full h-full object-cover rounded-[2rem] scale-110 group-hover:scale-100 transition-transform duration-700 ease-out"
                style={{ transform: "translateZ(30px)" }}
              />

              <div className="absolute bottom-6 left-6 right-6 p-5 bg-black/70 backdrop-blur-xl rounded-2xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ transform: "translateZ(50px)" }}>
                <p className="text-xs text-neutral-300 text-center font-medium leading-relaxed">
                  Official IIT Bombay Spring Fest Performance Marketing Campaign Creative — Engineered by ADSHIP DIGITAL AGENCY.
                </p>
              </div>
            </motion.div>
            
            {/* Floating Metric Card (Micro-float, offset timing) */}
            <motion.div 
              animate={{ 
                y: [0, 10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.5 // Offset from main card
              }}
              className="absolute -bottom-6 -left-6 sm:-bottom-10 sm:-left-10 bg-[#0a0a0a]/90 border border-white/10 p-5 sm:p-6 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl z-20"
            >
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-[#E10600] shadow-[0_0_10px_#E10600] animate-pulse" />
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-white tracking-tighter">High</div>
                  <div className="text-[10px] sm:text-xs font-bold text-[#E10600] uppercase tracking-widest mt-1">Engagement</div>
                </div>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </motion.section>
  );
};
