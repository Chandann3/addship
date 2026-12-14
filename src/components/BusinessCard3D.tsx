import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Instagram, Phone, Mail, RotateCw, ExternalLink, Sparkles } from 'lucide-react';

export const BusinessCard3D: React.FC = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    // Respect prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (cardRef.current) observer.unobserve(cardRef.current);
        }
      },
      { threshold: 0.15 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Only apply 3D mouse tilt on devices with a mouse/fine pointer (laptops/desktops)
  // This prevents erratic tilt behaviors on iOS Safari and Android touchscreens
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Subtle 6-degree max tilt for elegant depth
    const maxTilt = 6;
    const rotateX = -((y - centerY) / centerY) * maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    animFrameRef.current = requestAnimationFrame(() => {
      setTilt({ rotateX, rotateY });
    });
  };

  const handleMouseEnter = () => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setIsHovered(false);
  };

  const handleToggleFlip = useCallback((e?: React.MouseEvent | React.KeyboardEvent) => {
    if (e) {
      e.stopPropagation();
    }
    setIsFlipped((prev) => !prev);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggleFlip();
    }
  };

  // Cross-browser calculation: keep perspective on the container, rotate on the flipper
  const flipperTransform = `rotateX(${tilt.rotateX}deg) rotateY(${isFlipped ? 180 + tilt.rotateY : tilt.rotateY}deg)`;

  return (
    <div
      ref={cardRef}
      className="w-full max-w-xl mx-auto my-6 sm:my-8 select-none"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
      }}
    >
      {/* Top Header Control Bar */}
      <div className="flex items-center justify-between mb-3 px-1 sm:px-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF002B] animate-pulse" />
          <span className="text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest font-bold text-neutral-300">
            Official Agency Card <span className="text-[#FF002B]">•</span>{' '}
            <span className="text-white font-mono">{isFlipped ? 'Side B (Offerings)' : 'Side A (Identity)'}</span>
          </span>
        </div>

        {/* Flip CTA Button */}
        <button
          type="button"
          onClick={handleToggleFlip}
          aria-label="Flip agency business card"
          className="text-xs text-[#FF002B] hover:text-white font-bold flex items-center gap-1.5 bg-[#171719] hover:bg-[#FF002B] border border-[#FF002B]/40 px-3.5 py-1.5 rounded-full cursor-pointer transition-all duration-200 active:scale-95 shadow-md shadow-red-950/30 group/btn"
        >
          <RotateCw className={`w-3.5 h-3.5 transition-transform duration-500 ${isFlipped ? 'rotate-180' : 'group-hover/btn:rotate-90'}`} />
          <span>Flip Card</span>
        </button>
      </div>

      {/* 3D Card Perspective Viewport */}
      {/* Contains native WebKit/Safari vendor prefixes and isolation */}
      <div
        role="button"
        tabIndex={0}
        aria-label={`ADSHIP Official Digital Agency Card. Currently showing ${isFlipped ? 'Side B: Services and QR Code' : 'Side A: Agency Identity'}. Click or tap to flip.`}
        onClick={handleToggleFlip}
        onKeyDown={handleKeyDown}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative w-full aspect-[1.72/1] min-h-[225px] sm:min-h-[250px] md:min-h-[270px] cursor-pointer group perspective-container rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FF002B]/60"
        style={{
          perspective: '1200px',
          WebkitPerspective: '1200px',
          WebkitTapHighlightColor: 'transparent',
          touchAction: 'manipulation',
        }}
      >
        {/* 3D Inner Flipper (Preserves 3D depth and handles Y-axis rotation) */}
        <div
          className="w-full h-full card-flipper-3d"
          style={{
            transformStyle: 'preserve-3d',
            WebkitTransformStyle: 'preserve-3d',
            transform: flipperTransform,
            WebkitTransform: flipperTransform,
            transition: isHovered ? 'none' : 'transform 0.75s cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        >
          {/* ======================================================== */}
          {/* SIDE A: FRONT FACE (Agency Identity & Contact Details)     */}
          {/* ======================================================== */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-[#0E0E10] via-[#141416] to-[#1C1C20] border border-neutral-800 p-5 sm:p-6 md:p-8 flex flex-col justify-between overflow-hidden shadow-2xl shadow-red-950/25 card-face-3d card-face-front"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(0deg) translateZ(1px)',
              WebkitTransform: 'rotateY(0deg) translateZ(1px)',
              zIndex: isFlipped ? 1 : 2,
              pointerEvents: isFlipped ? 'none' : 'auto',
            }}
          >
            {/* Top-Left Corner Metallic Bracket Accent */}
            <div className="absolute top-0 left-0 w-12 sm:w-16 h-12 sm:h-16 border-t-2 border-l-2 border-[#FF002B] rounded-tl-2xl pointer-events-none" />

            {/* Bottom-Right Equalizer Bar Pulse Effect */}
            <div className="absolute -bottom-1 -right-1 w-36 sm:w-48 h-28 sm:h-36 opacity-35 pointer-events-none overflow-hidden flex items-end justify-end gap-[3px] pr-4 sm:pr-5 pb-3">
              {[...Array(18)].map((_, i) => (
                <div
                  key={i}
                  className="w-[2.5px] bg-[#FF002B] rounded-full h-20 sm:h-24 animate-equalizer-bar"
                  style={{
                    animationDelay: `${(i * 0.11) % 1.9}s`,
                    height: `${25 + ((i * 7) % 65)}%`,
                  }}
                />
              ))}
              <div className="absolute inset-0 bg-radial from-[#FF002B]/35 to-transparent blur-xl pointer-events-none" />
            </div>

            {/* Subtle Watermark "A" Monogram */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 w-40 sm:w-48 h-40 sm:h-48 opacity-[0.04] pointer-events-none">
              <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                <path d="M 50 10 L 15 88 L 32 88 L 50 42 Z" fill="#FFFFFF" />
                <path d="M 50 10 L 85 88 L 68 88 L 50 42 Z" fill="#FFFFFF" />
                <path d="M 10 75 L 82 28 L 88 18 L 94 36 L 85 30 L 18 80 Z" fill="#FFFFFF" />
              </svg>
            </div>

            {/* Top Brand Identity Row */}
            <div className="relative z-10 flex items-start gap-3 sm:gap-4">
              {/* Logo Mark */}
              <div className="w-11 h-11 sm:w-13 sm:h-13 md:w-14 md:h-14 flex-shrink-0">
                <svg viewBox="0 0 100 100" fill="none" className="w-full h-full drop-shadow-[0_0_12px_rgba(255,0,43,0.8)]">
                  <path d="M 50 10 L 15 88 L 32 88 L 50 42 Z" fill="#FF002B" />
                  <path d="M 50 10 L 85 88 L 68 88 L 50 42 Z" fill="#B3001E" />
                  <path d="M 10 75 L 82 28 L 88 18 L 94 36 L 85 30 L 18 80 Z" fill="#FF002B" />
                </svg>
              </div>

              {/* Vertical Separator */}
              <div className="h-11 sm:h-13 md:h-14 w-[2px] bg-white/20" />

              <div>
                <div className="flex items-center gap-1 font-black text-xl sm:text-2xl md:text-3xl tracking-wider leading-none">
                  <span className="text-[#FF002B]">AD</span>
                  <span className="text-white">SHIP</span>
                </div>
                <div className="text-[9px] sm:text-[10px] md:text-[11px] font-semibold text-neutral-300 tracking-[0.28em] uppercase mt-1">
                  DIGITAL AGENCY
                </div>
                <p className="text-[11px] sm:text-xs text-neutral-300 mt-1.5 sm:mt-2 font-medium leading-snug">
                  We Build Brands. We Run Ads. We Deliver <span className="text-[#FF002B] font-bold">Results.</span>
                </p>
              </div>
            </div>

            {/* Bottom Contact Bar with Interactive Links */}
            <div className="relative z-10 pt-3 sm:pt-4 border-t border-neutral-800/90 flex flex-wrap items-center justify-between text-xs gap-2">
              {/* Email */}
              <a
                href="mailto:adshipdigitalagency@gmail.com"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 sm:gap-2 hover:text-[#FF002B] transition-colors group/item"
                title="Send email to ADSHIP"
              >
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border border-[#FF002B]/60 flex items-center justify-center text-[#FF002B] group-hover/item:border-[#FF002B] group-hover/item:bg-[#FF002B]/10">
                  <Mail className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                </div>
                <span className="text-neutral-200 text-[10px] sm:text-[11px] truncate max-w-[155px] sm:max-w-none">
                  adshipdigitalagency@gmail.com
                </span>
              </a>

              <div className="h-3.5 w-[1px] bg-neutral-800 hidden sm:block" />

              {/* Phone */}
              <a
                href="tel:+916204578382"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 sm:gap-2 hover:text-[#FF002B] transition-colors group/item"
                title="Call ADSHIP Direct"
              >
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border border-[#FF002B]/60 flex items-center justify-center text-[#FF002B] group-hover/item:border-[#FF002B] group-hover/item:bg-[#FF002B]/10">
                  <Phone className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                </div>
                <span className="text-white font-bold text-[10px] sm:text-[11px] whitespace-nowrap">
                  +91 62045 78382
                </span>
              </a>

              <div className="h-3.5 w-[1px] bg-neutral-800 hidden sm:block" />

              {/* Instagram */}
              <a
                href="https://www.instagram.com/adshipp_?stkn=YnF2M3l1OTRzOWU5"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 sm:gap-2 hover:text-[#FF002B] transition-colors group/item"
                title="View Instagram @adshipp_"
              >
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border border-[#FF002B]/60 flex items-center justify-center text-[#FF002B] group-hover/item:border-[#FF002B] group-hover/item:bg-[#FF002B]/10">
                  <Instagram className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                </div>
                <span className="text-neutral-200 text-[10px] sm:text-[11px]">
                  @adshipp_
                </span>
              </a>
            </div>
          </div>

          {/* ======================================================== */}
          {/* SIDE B: BACK FACE (Core Offerings & QR Code)              */}
          {/* ======================================================== */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-[#1C1C20] via-[#141416] to-[#0E0E10] border border-neutral-800 p-4 sm:p-5 md:p-6 flex items-center justify-between overflow-hidden shadow-2xl card-face-3d card-face-back"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg) translateZ(1px)',
              WebkitTransform: 'rotateY(180deg) translateZ(1px)',
              zIndex: isFlipped ? 2 : 1,
              pointerEvents: isFlipped ? 'auto' : 'none',
            }}
          >
            {/* Top-Right Corner Accent */}
            <div className="absolute top-0 right-0 w-12 sm:w-16 h-12 sm:h-16 border-t-2 border-r-2 border-[#FF002B] rounded-tr-2xl pointer-events-none" />

            {/* Left/Center Services Section */}
            <div className="flex-1 pr-3 sm:pr-4 flex flex-col justify-between h-full">
              <div>
                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-neutral-300 mb-2 sm:mb-2.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF002B] shadow-[0_0_6px_#FF002B]" />
                  Core Agency Offerings
                </div>

                <div className="grid grid-cols-2 gap-1.5 sm:gap-2 text-xs">
                  <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-lg bg-neutral-900/90 border border-neutral-800 hover:border-[#FF002B]/40 transition-colors">
                    <span className="text-[#FF002B] font-black text-sm sm:text-base">∞</span>
                    <span className="text-white font-bold text-[9px] sm:text-[10px] tracking-wider uppercase">META ADS</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-lg bg-neutral-900/90 border border-neutral-800 hover:border-[#FF002B]/40 transition-colors">
                    <span className="text-[#FF002B] font-black text-xs sm:text-sm">Δ</span>
                    <span className="text-white font-bold text-[9px] sm:text-[10px] tracking-wider uppercase">GOOGLE ADS</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-lg bg-neutral-900/90 border border-neutral-800 hover:border-[#FF002B]/40 transition-colors">
                    <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FF002B]" />
                    <span className="text-white font-bold text-[9px] sm:text-[10px] tracking-wider uppercase">SEO & GROWTH</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-lg bg-neutral-900/90 border border-neutral-800 hover:border-[#FF002B]/40 transition-colors">
                    <Instagram className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FF002B]" />
                    <span className="text-white font-bold text-[9px] sm:text-[10px] tracking-wider uppercase">SOCIAL MEDIA</span>
                  </div>
                </div>
              </div>

              {/* Sub-Tagline with Red Accent Glow Lines */}
              <div className="my-1 sm:my-2 pt-1.5 sm:pt-2 border-t border-b border-[#FF002B]/30 flex items-center justify-between text-[9px] sm:text-[11px] font-bold uppercase tracking-widest">
                <span className="text-neutral-300">WE GROW BUSINESSES</span>
                <span className="text-[#FF002B] drop-shadow-[0_0_8px_rgba(255,0,43,0.8)] font-black">ONLINE.</span>
              </div>
            </div>

            {/* Glowing Vertical Divider */}
            <div className="w-[1.5px] sm:w-[2px] h-full bg-gradient-to-b from-transparent via-[#FF002B] to-transparent shadow-[0_0_8px_#FF002B] my-auto" />

            {/* Right Side: QR Code & Direct Social Profile Connection */}
            <div className="pl-3 sm:pl-4 flex flex-col items-center justify-center text-center">
              <div className="font-script text-base sm:text-lg -rotate-3 text-[#FF002B] mb-1 font-bold">
                Let's Connect!
              </div>

              {/* Gold/White Container Housing Instagram QR Simulation */}
              <a
                href="https://www.instagram.com/adshipp_?stkn=YnF2M3l1OTRzOWU5"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="bg-white p-1.5 sm:p-2 rounded-xl shadow-lg border-2 border-amber-400/90 flex flex-col items-center hover:scale-105 transition-transform group/qr"
                title="Scan or tap to open @adshipp_ on Instagram"
              >
                <div className="w-13 h-13 sm:w-16 sm:h-16 bg-gradient-to-tr from-amber-500 via-orange-500 to-amber-400 rounded-lg p-1 sm:p-1.5 flex items-center justify-center shadow-inner">
                  <svg className="w-full h-full text-white drop-shadow-sm" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
                <div className="flex items-center gap-0.5 mt-1">
                  <span className="text-[9px] sm:text-[10px] font-black text-amber-600 tracking-wider">@adshipp_</span>
                  <ExternalLink className="w-2.5 h-2.5 text-amber-600 opacity-70" />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
