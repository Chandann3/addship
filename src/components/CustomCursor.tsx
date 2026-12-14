import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  // High performance springs running directly on compositor
  const springX = useSpring(mouseX, { damping: 28, stiffness: 350, mass: 0.1 });
  const springY = useSpring(mouseY, { damping: 28, stiffness: 350, mass: 0.1 });

  // Ambient glow follows with a slightly softer spring for that premium cinematic lag
  const glowX = useSpring(mouseX, { damping: 35, stiffness: 180, mass: 0.4 });
  const glowY = useSpring(mouseY, { damping: 35, stiffness: 180, mass: 0.4 });

  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on desktop mouse pointers
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.tagName === 'INPUT' ||
          target.tagName === 'SELECT' ||
          target.tagName === 'TEXTAREA' ||
          target.closest('button') ||
          target.closest('a') ||
          target.getAttribute('role') === 'button' ||
          target.classList.contains('cursor-pointer'))
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden select-none">
      {/* Ambient Red Cursor Follow Glow */}
      <motion.div
        className="fixed top-0 left-0 w-72 h-72 rounded-full pointer-events-none opacity-20 blur-3xl"
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, rgba(255, 0, 43, 0.45) 0%, transparent 70%)',
        }}
      />

      {/* Crisp Target Dot Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 rounded-full bg-[#FF002B] pointer-events-none shadow-[0_0_10px_#FF002B]"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovered ? 2.2 : 1,
          backgroundColor: isHovered ? '#FFFFFF' : '#FF002B',
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      />
    </div>
  );
};
