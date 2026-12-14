import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Instagram, ShieldCheck, Calendar, ArrowRight, Quote } from 'lucide-react';
import { Logo } from './Logo';
import defaultFounderImg from '../assets/images/mypfp.09.03 AM.jpeg';
import defaultCofounderImg from '../assets/images/sivam2.jpeg';
import { subscribeToSiteContent, subscribeToSiteImages } from '../lib/firebase';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  onOpenBooking: () => void;
  onOpenSecurity: () => void;
  onOpenCrm?: () => void;
}

const easeCurve = [0.16, 1, 0.3, 1];

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenBooking, onOpenSecurity, onOpenCrm }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Dynamic Firebase state
  const [founderImg, setFounderImg] = useState<string>(defaultFounderImg);
  const [cofounderImg, setCofounderImg] = useState<string>(defaultCofounderImg);
  const [generalContent, setGeneralContent] = useState({
    agencyName: 'ADSHIP DIGITAL AGENCY',
    description: 'ADSHIP DIGITAL AGENCY is a performance-marketing growth agency. We build conversion-first digital infrastructure, run high-ROAS Meta and Google ad campaigns, and deliver measurable business scaling.',
    founderName: 'Chandan Mahanty',
    founderRole: 'Founder & Head of Performance Marketing, ADSHIP',
    founderBio: 'At ADSHIP, we don\'t treat digital marketing as an expense — we engineer it as a high-ROAS revenue generator. Every campaign, creative, and funnel is built with single-minded focus on scaling your business.',
    cofounderName: 'Shivam Kumar',
    cofounderRole: 'Co-Founder & Chief Growth Officer, ADSHIP',
    cofounderBio: 'We build high-converting WhatsApp retention flows and automated acquisition funnels that convert cold traffic into loyal, high-lifetime-value brand advocates on autopilot.',
    phone: '+91 62045 78382',
    email: 'adshipdigitalagency@gmail.com',
    address: 'Mango, Jamshedpur, Jharkhand — 831012',
    instagramUrl: 'https://www.instagram.com/adshipp_?stkn=YnF2M3l1OTRzOWU5'
  });

  useEffect(() => {
    const unsubContent = subscribeToSiteContent((contentMap) => {
      if (contentMap['general_info']) {
        setGeneralContent((prev) => ({
          ...prev,
          ...contentMap['general_info']
        }));
      }
    });

    const unsubImages = subscribeToSiteImages((images) => {
      const found = images.find(img => img.imageKey === 'founder_portrait');
      if (found && found.url && !found.url.includes('unsplash.com') && (found.url.startsWith('http://') || found.url.startsWith('https://') || found.url.startsWith('data:image/'))) {
        setFounderImg(found.url);
      }
      
      const cofound = images.find(img => img.imageKey === 'cofounder_portrait');
      if (cofound && cofound.url && !cofound.url.includes('unsplash.com') && (cofound.url.startsWith('http://') || cofound.url.startsWith('https://') || cofound.url.startsWith('data:image/'))) {
        setCofounderImg(cofound.url);
      }
    });

    return () => {
      unsubContent();
      unsubImages();
    };
  }, []);

  const handleNavClick = (id: string) => {
    const sectionIds = ['home', 'hero', 'services', 'case-studies', 'industries', 'process', 'proofs', 'testimonials', 'faq'];

    if (sectionIds.includes(id)) {
      setActiveTab('home');
      setTimeout(() => {
        if (id === 'home' || id === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const element = document.getElementById(id);
          if (element) {
            const yOffset = -80;
            const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        }
      }, 100);
    } else {
      setActiveTab(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#0A0A0A] border-t border-neutral-800/80 pt-16 pb-8 text-neutral-400 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#FF002B]/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">

        {/* 🌟 Premium Founder's Spotlight & Leadership Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: easeCurve }}
          className="relative rounded-3xl bg-gradient-to-r from-[#121215]/90 via-[#16161c]/90 to-[#121215]/90 backdrop-blur-2xl border border-white/10 p-6 sm:p-8 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] group"
        >
          {/* Ambient Red Glow Filter */}
          <div className="absolute -top-24 -right-24 w-60 h-60 bg-[#FF002B]/15 rounded-full blur-3xl pointer-events-none group-hover:bg-[#FF002B]/25 transition-all duration-500" />
          <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-[#FF002B]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            
            {/* 1. FOUNDER CARD - Chandan Mahanty */}
            <div className="flex flex-col sm:flex-row items-start gap-5 p-5 rounded-2xl bg-black/40 backdrop-blur-md border border-white/5 relative group/card">
              <div className="relative self-center sm:self-start flex-shrink-0">
                {/* Glowing Outer Ring */}
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-[#FF002B] via-[#FF002B]/40 to-transparent blur-sm group-hover/card:blur-md transition-all duration-300 opacity-80" />
                
                {/* Founder Photo */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-neutral-900">
                  <img 
                    src={founderImg} 
                    alt="Founder of ADSHIP Digital Agency" 
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = defaultFounderImg;
                    }}
                    className="w-full h-full object-cover object-center group-hover/card:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Verified Badge Icon */}
                <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-[#FF002B] to-[#99001A] text-white p-1.5 rounded-full border-2 border-[#0A0A0A] shadow-[0_0_12px_#FF002B]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              </div>

              {/* Founder Meta Info & Quote */}
              <div className="flex-1 space-y-2">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FF002B]/10 border border-[#FF002B]/30 text-[10px] font-extrabold text-[#FF002B] uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF002B] animate-pulse" />
                    <span>Founder & Leadership</span>
                  </div>
                  
                  <h3 className="text-xl font-black text-white tracking-tight uppercase">
                    {generalContent.founderName}
                  </h3>
                  
                  <p className="text-xs font-semibold text-neutral-400">
                    {generalContent.founderRole}
                  </p>
                </div>

                <div className="relative bg-[#121215]/60 border border-white/5 rounded-xl p-3 text-xs text-neutral-300 italic leading-relaxed">
                  <Quote className="absolute top-1.5 right-2 w-5 h-5 text-[#FF002B]/10 pointer-events-none" />
                  "{generalContent.founderBio}"
                </div>

                <div className="flex items-center gap-3 pt-1 text-[10px] text-neutral-400">
                  <span className="flex items-center gap-1 text-emerald-400 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Accepting Brands
                  </span>
                  <span>•</span>
                  <span>Direct Growth Lead</span>
                </div>
              </div>
            </div>

            {/* 2. CO-FOUNDER CARD - Shivam Kumar */}
            <div className="flex flex-col sm:flex-row items-start gap-5 p-5 rounded-2xl bg-black/40 backdrop-blur-md border border-white/5 relative group/card">
              <div className="relative self-center sm:self-start flex-shrink-0">
                {/* Glowing Outer Ring */}
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-[#FF002B] via-[#FF002B]/40 to-transparent blur-sm group-hover/card:blur-md transition-all duration-300 opacity-80" />
                
                {/* Co-Founder Photo */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-neutral-900">
                  <img 
                    src={cofounderImg} 
                    alt="Co-Founder of ADSHIP Digital Agency" 
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = defaultCofounderImg;
                    }}
                    className="w-full h-full object-cover object-center group-hover/card:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Verified Badge Icon */}
                <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-[#FF002B] to-[#99001A] text-white p-1.5 rounded-full border-2 border-[#0A0A0A] shadow-[0_0_12px_#FF002B]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              </div>

              {/* Co-Founder Meta Info & Quote */}
              <div className="flex-1 space-y-2">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FF002B]/10 border border-[#FF002B]/30 text-[10px] font-extrabold text-[#FF002B] uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF002B] animate-pulse" />
                    <span>Co-Founder & Technology</span>
                  </div>
                  
                  <h3 className="text-xl font-black text-white tracking-tight uppercase">
                    {generalContent.cofounderName}
                  </h3>
                  
                  <p className="text-xs font-semibold text-neutral-400">
                    {generalContent.cofounderRole}
                  </p>
                </div>

                <div className="relative bg-[#121215]/60 border border-white/5 rounded-xl p-3 text-xs text-neutral-300 italic leading-relaxed">
                  <Quote className="absolute top-1.5 right-2 w-5 h-5 text-[#FF002B]/10 pointer-events-none" />
                  "{generalContent.cofounderBio}"
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Systems Active
                  </span>
                  
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="px-3 py-1 rounded-lg bg-gradient-to-r from-[#FF002B] to-[#99001A] hover:from-[#E0143D] hover:to-[#800015] text-white text-[10px] font-bold uppercase tracking-wider transition-all duration-200 shadow-[0_0_12px_rgba(255,0,43,0.3)] flex items-center gap-1.5 whitespace-nowrap cursor-pointer hover:scale-102 active:scale-98"
                  >
                    <Calendar className="w-3 h-3" />
                    <span>Book Call</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

        {/* Standard Footer Columns */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08,
              },
            },
          }}
        >
          
          {/* Col 1 & 2: Agency Branding & Contact */}
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeCurve } }
            }}
            className="lg:col-span-2 space-y-4"
          >
            <Logo size="lg" showTagline />
            <p className="text-xs text-neutral-400 max-w-sm leading-relaxed mt-3">
              {generalContent.description}
            </p>

            {/* Direct Touchpoints */}
            <div className="pt-2 space-y-2.5 text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#FF002B] to-[#99001A] text-white flex items-center justify-center shadow-[0_0_10px_rgba(255,0,43,0.3)] flex-shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <a href={`mailto:${generalContent.email}`} className="hover:text-white transition-colors font-medium">
                  {generalContent.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#FF002B] to-[#99001A] text-white flex items-center justify-center shadow-[0_0_10px_rgba(255,0,43,0.3)] flex-shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <a href={`tel:${generalContent.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-white transition-colors font-semibold text-white">
                  {generalContent.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#FF002B] to-[#99001A] text-white flex items-center justify-center shadow-[0_0_10px_rgba(255,0,43,0.3)] flex-shrink-0">
                  <Instagram className="w-3.5 h-3.5" />
                </div>
                <a 
                  href={generalContent.instagramUrl && !generalContent.instagramUrl.includes('adship__') ? generalContent.instagramUrl : 'https://www.instagram.com/adshipp_?stkn=YnF2M3l1OTRzOWU5'} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:text-[#FF002B] transition-colors"
                >
                  Instagram @adshipp_
                </a>
              </div>
            </div>
          </motion.div>

          {/* Col 3: Core Services */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeCurve } }
            }}
          >
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4 border-l-2 border-[#FF002B] pl-2">
              Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleNavClick('services')} className="hover:text-[#FF002B] transition-colors cursor-pointer">
                  Meta Ads (Facebook & Instagram)
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('services')} className="hover:text-[#FF002B] transition-colors cursor-pointer">
                  Google Search & Shopping Ads
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('services')} className="hover:text-[#FF002B] transition-colors cursor-pointer">
                  Shopify & WordPress Websites
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('services')} className="hover:text-[#FF002B] transition-colors cursor-pointer">
                  Conversion Landing Pages
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('services')} className="hover:text-[#FF002B] transition-colors cursor-pointer">
                  WhatsApp & Email Automation
                </button>
              </li>
            </ul>
          </motion.div>

          {/* Col 4: Quick Navigation */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeCurve } }
            }}
          >
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4 border-l-2 border-[#FF002B] pl-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleNavClick('case-studies')} className="hover:text-[#FF002B] transition-colors cursor-pointer">
                  Case Studies / Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('industries')} className="hover:text-[#FF002B] transition-colors cursor-pointer">
                  Industries We Serve
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('process')} className="hover:text-[#FF002B] transition-colors cursor-pointer">
                  How We Work (Process)
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('about')} className="hover:text-[#FF002B] transition-colors cursor-pointer">
                  About ADSHIP Agency
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('blog')} className="hover:text-[#FF002B] transition-colors cursor-pointer">
                  Marketing Blog & Insights
                </button>
              </li>
            </ul>
          </motion.div>

          {/* Col 5: Newsletter & Security Status */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeCurve } }
            }}
          >
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4 border-l-2 border-[#FF002B] pl-2">
              Growth Newsletter
            </h4>
            <p className="text-xs text-neutral-400 mb-3">
              Get monthly ROAS blueprints & growth strategies directly in your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                required
                placeholder="Enter your work email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#141414] border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-2 bg-[#FF002B] hover:bg-[#B3001E] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                Subscribe
              </motion.button>
            </form>
            {subscribed && (
              <p className="text-[11px] text-emerald-400 mt-2">✓ Subscribed successfully!</p>
            )}

            {/* Security Audit Badge */}
            <button
              onClick={onOpenSecurity}
              className="mt-4 w-full p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-[10px] text-neutral-300 hover:text-white hover:border-neutral-700 flex items-center justify-between transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="font-semibold uppercase tracking-wider">Security Verified</span>
              </div>
              <span className="text-[#FF002B] underline">View Checklist</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <p>© {new Date().getFullYear()} ADSHIP DIGITAL AGENCY. All Rights Reserved.</p>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <button onClick={() => setActiveTab('privacy')} className="hover:text-neutral-300 transition-colors">
              Privacy Policy
            </button>
            <span>•</span>
            <button onClick={() => setActiveTab('terms')} className="hover:text-neutral-300 transition-colors">
              Terms & Conditions
            </button>
            <span>•</span>
            <button onClick={() => setActiveTab('cookies')} className="hover:text-neutral-300 transition-colors">
              Cookie Policy
            </button>
            {onOpenCrm && (
              <>
                <span>•</span>
                <button onClick={onOpenCrm} className="hover:text-[#FF002B] text-neutral-400 font-semibold transition-colors flex items-center gap-1 cursor-pointer">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FF002B]" />
                  <span>Agency Portal</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};


