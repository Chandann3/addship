import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-[999] pointer-events-none">
      <motion.div
        className="h-full bg-gradient-to-r from-[#FF002B] via-red-500 to-[#FF002B] shadow-[0_0_12px_#FF002B]"
        style={{ scaleX, transformOrigin: '0%' }}
      />
    </div>
  );
};
