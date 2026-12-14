import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    // Check for prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsFinished(true);
      onCompleteRef.current();
      return;
    }

    // Disable page scroll during preloader
    document.body.style.overflow = 'hidden';

    // Fast, smooth counter timer (approx 1.1s total)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(() => {
              document.body.style.overflow = '';
              onCompleteRef.current();
            }, 600); // curtain slide duration
          }, 150);
          return 100;
        }
        return prev + Math.floor(Math.random() * 12) + 8;
      });
    }, 45);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[9999] bg-[#0A0A0A] flex flex-col items-center justify-center overflow-hidden"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1] }}
        >
        {/* Background Ambient Red Glow */}
        <motion.div
          className="absolute w-80 h-80 bg-[#FF002B]/20 rounded-full blur-[100px] pointer-events-none"
          animate={{
            scale: [0.8, 1.2, 0.8],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Perspective Container for 3D Logo Mark */}
        <div className="relative z-10 flex flex-col items-center [perspective:1000px]">
          
          {/* 3D Animated Logo Mark ("A" Icon) */}
          <motion.div
            className="w-20 h-20 sm:w-24 sm:h-24 mb-6 relative [transform-style:preserve-3d]"
            initial={{ rotateX: 45, rotateY: -30, scale: 0.7, opacity: 0 }}
            animate={{
              rotateX: [30, 0, -10, 0],
              rotateY: [-20, 0, 15, 0],
              scale: [0.8, 1.05, 1],
              opacity: 1,
            }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full drop-shadow-[0_0_20px_rgba(255,0,43,0.8)]">
              {/* Geometric A Sharp Blades */}
              <path d="M 50 10 L 15 88 L 32 88 L 50 42 Z" fill="#FFFFFF" />
              <path d="M 50 10 L 85 88 L 68 88 L 50 42 Z" fill="#FF002B" />
              <path d="M 10 75 L 82 28 L 88 18 L 94 36 L 85 30 L 18 80 Z" fill="#FFFFFF" />
            </svg>
          </motion.div>

          {/* Agency Name */}
          <motion.div 
            className="text-xs font-mono font-bold tracking-[0.3em] text-white uppercase mb-4 flex items-center gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span>ADSHIP</span>
            <span className="text-[#FF002B]">•</span>
            <span className="text-neutral-400">DIGITAL</span>
          </motion.div>

          {/* Thin Progress Bar Container */}
          <div className="w-48 sm:w-64 h-[2px] bg-neutral-800 rounded-full overflow-hidden relative mb-2">
            <motion.div
              className="h-full bg-gradient-to-r from-[#FF002B] via-red-500 to-[#FF002B] shadow-[0_0_10px_#FF002B]"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>

          {/* Percentage Counter */}
          <div className="text-[11px] font-mono font-bold text-neutral-500 tracking-widest">
            {Math.min(progress, 100)}%
          </div>

        </div>

        {/* Curtain Bottom Accent Line */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF002B]/40 shadow-[0_0_15px_#FF002B]" />
      </motion.div>
      )}
    </AnimatePresence>
  );
};
