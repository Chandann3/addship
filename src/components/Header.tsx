import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './Logo';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenBooking: () => void;
  onOpenCrm?: () => void;
  onOpenSecurity: () => void;
  leadCount?: number;
}

const easeCurve = [0.16, 1, 0.3, 1];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenBooking,
  onOpenCrm,
  onOpenSecurity,
  leadCount = 0
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'case-studies', label: 'Case Studies' },
    { id: 'industries', label: 'Industries' },
    { id: 'process', label: 'How We Work' },
    { id: 'about', label: 'About' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);

    const sectionIds = ['home', 'hero', 'services', 'case-studies', 'industries', 'process', 'about', 'proofs', 'testimonials', 'faq'];

    const scrollToSection = (targetId: string) => {
      if (targetId === 'home' || targetId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const element = document.getElementById(targetId);
      if (element) {
        const yOffset = -85;
        const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    };

    if (sectionIds.includes(id)) {
      if (activeTab !== 'home') {
        setActiveTab('home');
        setTimeout(() => {
          scrollToSection(id);
        }, 120);
      } else {
        scrollToSection(id);
      }
    } else {
      setActiveTab(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <motion.header 
      className="sticky top-0 z-50 w-full transition-all duration-300"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: easeCurve }}
    >
      {/* Main Navbar */}
      <div className={`w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0D0D0D]/90 backdrop-blur-xl border-b border-neutral-800 py-3 shadow-xl shadow-black/60' 
          : 'bg-[#0D0D0D]/70 backdrop-blur-md py-4 border-b border-neutral-800/60'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <motion.button 
            onClick={() => handleNavClick('home')} 
            className="text-left cursor-pointer focus:outline-none"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Logo size="md" />
          </motion.button>

          {/* Desktop Navigation Links with Sliding Active Pill */}
          {/* Desktop nav visible >= 1024px (lg breakpoint), hamburger < 1024px */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-[#141414] border border-neutral-800 px-2.5 xl:px-3 py-1.5 rounded-full relative shrink-0">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap z-10 ${
                    isActive
                      ? 'text-white font-bold'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 bg-[#FF002B] rounded-full shadow-[0_0_12px_rgba(255,0,43,0.5)] -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {/* Book Strategy Call CTA */}
            <motion.button
              onClick={onOpenBooking}
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255,0,43,0.7)' }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-5 py-2.5 rounded-full bg-[#FF002B] hover:bg-[#B3001E] text-white text-xs font-bold uppercase tracking-wider transition-colors duration-300 shadow-[0_0_20px_rgba(255,0,43,0.4)] flex items-center gap-2 cursor-pointer"
            >
              <span>Book Strategy Call</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </motion.button>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white hover:text-[#FF002B] transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: easeCurve }}
            className="lg:hidden bg-[#0D0D0D] border-b border-neutral-800 p-6 space-y-4 shadow-2xl overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`p-3 rounded-xl text-xs font-bold text-left transition-colors cursor-pointer ${
                    activeTab === item.id
                      ? 'bg-[#FF002B] text-white'
                      : 'bg-[#141414] text-neutral-300 hover:bg-neutral-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-neutral-800 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3 rounded-xl bg-[#FF002B] text-white font-bold text-xs uppercase tracking-wider text-center shadow-lg shadow-red-950/50 cursor-pointer"
              >
                Book Strategy Call
              </button>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-1 text-[11px] text-neutral-400 pt-2">
                <span>Email: adshipdigitalagency@gmail.com</span>
                <a href="tel:+916204578382" className="text-white hover:text-[#FF002B] font-semibold transition-colors">Phone: +91 62045 78382</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

