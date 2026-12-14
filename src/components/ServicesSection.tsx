import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Megaphone, Globe, Palette, Share2, MessageSquare, ArrowRight, Zap, Image as ImageIcon, TrendingUp, CheckCircle2, Sparkles, X } from 'lucide-react';
import { Service } from '../types';
import { SERVICES_DATA } from '../data/services';
import servicePaidMediaImage from '../assets/images/meta.jpeg';
import serviceWebDesignImage from '../assets/images/funul.png';
import serviceRetentionImage from '../assets/images/we.jpeg';
import serviceProductImage from '../assets/images/digital product marketing.jpeg';
import serviceWebsiteImage from '../assets/images/website.jpeg';
import serviceBrandingImage from '../assets/images/branding social media.jpeg';
import serviceContentImage from '../assets/images/social media.webp';

interface ServicesSectionProps {
  onOpenBooking: () => void;
  onSelectService?: (service: Service) => void;
}

const easeCurve = [0.16, 1, 0.3, 1];

const PRESET_IMAGES = [
  {
    category: 'Paid Media & Ads',
    title: 'Performance Data Analytics',
    url: servicePaidMediaImage
  },
  {
    category: 'Paid Media & Ads',
    title: 'Ad Growth Campaigns',
    url: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=800&q=80'
  },
  {
    category: 'Web & Funnel Design',
    title: 'Modern Web & UI Design',
    url: serviceWebDesignImage
  },
  {
    category: 'Web & Funnel Design',
    title: 'E-commerce & Funnel Code',
    url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80'
  },
  {
    category: 'Brand & Creatives',
    title: 'Creative Design Studio',
    url: serviceBrandingImage
  },
  {
    category: 'Brand & Creatives',
    title: 'Brand Identity & Assets',
    url: 'https://images.unsplash.com/photo-1542744094-3a3121699477?auto=format&fit=crop&w=800&q=80'
  },
  {
    category: 'Content & Social',
    title: 'Social Content & Reels',
    url: serviceContentImage
  },
  {
    category: 'Content & Social',
    title: 'Mobile Influencer Feeds',
    url: 'https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?auto=format&fit=crop&w=800&q=80'
  },
  {
    category: 'WhatsApp and Gmail Marketing',
    title: 'Digital Messaging & Email',
    url: serviceRetentionImage
  },
  {
    category: 'WhatsApp and Gmail Marketing',
    title: 'Automated Messaging Hub',
    url: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?auto=format&fit=crop&w=800&q=80'
  },
  {
    category: 'Product Marketing',
    title: 'Digital Product Marketing',
    url: serviceProductImage
  },
  {
    category: 'Website Development',
    title: 'Custom Website Development',
    url: serviceWebsiteImage
  }
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenBooking, onSelectService }) => {
  const [services, setServices] = useState<Service[]>(SERVICES_DATA);

  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [imageEditingService, setImageEditingService] = useState<Service | null>(null);

  useEffect(() => {
    setServices(SERVICES_DATA);
  }, [SERVICES_DATA]);

  const handleUpdateServiceImage = (serviceId: string, newImageUrl: string) => {
    setServices((prev) =>
      prev.map((s) => (s.id === serviceId ? { ...s, imageUrl: newImageUrl } : s))
    );
    if (selectedService && selectedService.id === serviceId) {
      setSelectedService((prev) => (prev ? { ...prev, imageUrl: newImageUrl } : null));
    }
  };

  const handleServiceClick = (service: Service) => {
    if (onSelectService) {
      onSelectService(service);
    } else {
      setSelectedService(service);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Paid Media & Ads':
        return <Megaphone className="w-5 h-5 text-[#FF1F3D]" />;
      case 'Web & Funnel Design':
        return <Globe className="w-5 h-5 text-[#FF1F3D]" />;
      case 'Brand & Creatives':
        return <Palette className="w-5 h-5 text-[#FF1F3D]" />;
      case 'Content & Social':
        return <Share2 className="w-5 h-5 text-[#FF1F3D]" />;
      case 'WhatsApp and Gmail Marketing':
        return <MessageSquare className="w-5 h-5 text-[#FF1F3D]" />;
      case 'Website Development':
        return <Globe className="w-5 h-5 text-[#FF1F3D]" />;
      case 'Product Marketing':
        return <Megaphone className="w-5 h-5 text-[#FF1F3D]" />;
      default:
        return <Zap className="w-5 h-5 text-[#FF1F3D]" />;
    }
  };

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-[#0a0a0a] border-b border-neutral-900 relative overflow-hidden text-white">
      {/* Cinematic Top-Center Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-radial from-[#FF1F3D]/18 via-[#FF1F3D]/3 to-transparent blur-3xl pointer-events-none rounded-full" />
      
      {/* Soft Vignette Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.85)_100%)] pointer-events-none" />

      {/* Subtle Scan-line Ambient Light Sweep (8-10s Loop) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <motion.div 
          className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#FF1F3D] to-transparent shadow-[0_0_20px_#FF1F3D]"
          animate={{ y: ['-10%', '110%'] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: easeCurve }}
        >
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#111111]/80 border border-[#FF1F3D]/50 text-xs font-bold text-[#FF1F3D] uppercase tracking-widest backdrop-blur-xl shadow-[0_0_20px_rgba(255,31,61,0.35)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF1F3D] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF1F3D]"></span>
            </span>
            <Zap className="w-3.5 h-3.5 text-[#FF1F3D] animate-pulse" />
            <span>CORE PERFORMANCE OFFERINGS</span>
          </div>

          {/* Headline */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-tight">
            SERVICES BUILT TO SCALE <br className="hidden sm:inline" />
            <span className="text-[#FF1F3D] drop-shadow-[0_0_30px_rgba(255,31,61,0.7)]">
              BOTTOM-LINE REVENUE
            </span>
          </h2>

          {/* Subheading */}
          <p className="text-sm text-[#a1a1aa] max-w-2xl mx-auto leading-relaxed">
            Explore our core service channels below. Click any card to view full specifications, execution frameworks, and performance benchmarks.
          </p>
        </motion.div>

        {/* 5 Glassmorphic Interactive Cards Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          {services.map((service, index) => (
            <ServiceCard 
              key={service.id}
              service={service}
              index={index}
              getCategoryIcon={getCategoryIcon}
              onClick={() => handleServiceClick(service)}
              onEditImage={(e) => {
                e.stopPropagation();
                setImageEditingService(service);
              }}
            />
          ))}
        </motion.div>

        {/* Detail Modal */}
        <AnimatePresence>
          {selectedService && (
            <ServiceDetailModal
              service={selectedService}
              onClose={() => setSelectedService(null)}
              onOpenBooking={onOpenBooking}
              onOpenImageEditor={(serv) => setImageEditingService(serv)}
            />
          )}
        </AnimatePresence>

        {/* Image Insert / Edit Modal */}
        <AnimatePresence>
          {imageEditingService && (
            <ImageInsertModal
              service={imageEditingService}
              onClose={() => setImageEditingService(null)}
              onSaveImage={(newUrl) => {
                handleUpdateServiceImage(imageEditingService.id, newUrl);
                setImageEditingService(null);
              }}
            />
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};


/* Single Service Card Component with 3D Tilt & Light Sweep */
interface ServiceCardProps {
  service: Service;
  index: number;
  getCategoryIcon: (category: string) => React.ReactNode;
  onClick: () => void;
  onEditImage: (e: React.MouseEvent) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  index,
  getCategoryIcon,
  onClick,
  onEditImage
}) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -6, y: x * 6 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 35, scale: 0.95 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: easeCurve } },
      }}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="group relative bg-[#111111]/80 backdrop-blur-xl border border-white/10 hover:border-[#FF1F3D]/70 rounded-3xl p-6 transition-all duration-300 flex flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_16px_45px_rgba(255,31,61,0.25)] hover:-translate-y-1.5 cursor-pointer overflow-hidden"
    >
      {/* Light Sweep Sheen Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none z-10" />

      <div>
        {/* Category Title */}
        <h3 className="text-xl font-black uppercase tracking-tight text-white group-hover:text-[#FF1F3D] transition-colors mb-3 leading-snug">
          {service.category}
        </h3>

        {/* Cinematic Image Spot */}
        <div className="relative h-40 sm:h-44 w-full rounded-2xl overflow-hidden my-3 border border-white/15 group-hover:border-[#FF1F3D]/60 transition-all duration-500 bg-neutral-950 shadow-2xl group-hover:shadow-[0_0_35px_rgba(255,31,61,0.35)]">
          {/* Category Icon Badge Overlay */}
          <div className="absolute top-2.5 left-2.5 flex items-center gap-2 px-2.5 py-1 rounded-xl bg-black/80 backdrop-blur-md border border-white/15 text-white shadow-lg group-hover:border-[#FF1F3D]/60 transition-colors z-20">
            {getCategoryIcon(service.category)}
            <span className="text-[10px] font-mono font-bold text-neutral-400">0{index + 1}</span>
          </div>

          {service.imageUrl ? (
            <img
              src={service.imageUrl}
              alt={service.category}
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80';
              }}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out opacity-90 group-hover:opacity-100"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-neutral-900 to-black flex items-center justify-center text-neutral-500 text-xs font-mono uppercase">
              No Image Set
            </div>
          )}

          {/* Vignette & Cinematic Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-black/40 opacity-80 group-hover:opacity-40 transition-opacity pointer-events-none" />
          
          {/* Subtle Ambient Lens Sweep line inside image box */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
        </div>

        {/* Description */}
        <p className="text-xs text-[#a1a1aa] my-3 leading-relaxed group-hover:text-neutral-200 transition-colors line-clamp-3">
          {service.shortDesc}
        </p>

        {/* Included Offerings Tags */}
        <div className="my-4">
          <div className="text-[10px] font-mono uppercase tracking-widest text-[#a1a1aa] mb-2 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF1F3D]" />
            <span>OFFERINGS</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {service.platforms.map((platform, pIdx) => (
              <span
                key={pIdx}
                className="px-2.5 py-1 rounded-lg text-[10px] font-medium bg-white/5 border border-white/10 text-neutral-300 group-hover:border-[#FF1F3D]/30 group-hover:bg-white/10 transition-all hover:scale-105 hover:text-white"
              >
                {platform}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Area: Glowing Benchmark Stat + Explore Arrow */}
      <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold">
        <div className="flex items-center gap-1.5 text-[#22E0A0] font-mono bg-[#22E0A0]/10 border border-[#22E0A0]/30 px-2.5 py-1 rounded-xl shadow-[0_0_12px_rgba(34,224,160,0.2)]">
          <TrendingUp className="w-3.5 h-3.5 text-[#22E0A0]" />
          <span>{service.metrics.roas}</span>
        </div>

        <div className="flex items-center gap-1 text-[#a1a1aa] group-hover:text-white transition-colors">
          <span className="text-[11px]">Explore</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#FF1F3D] group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
};


/* Service Detailed Modal */
interface ServiceDetailModalProps {
  service: Service;
  onClose: () => void;
  onOpenBooking: () => void;
  onOpenImageEditor: (service: Service) => void;
}

const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onOpenBooking,
  onOpenImageEditor,
}) => {
  useEffect(() => {
    const originalStyle = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalStyle || '';
    };
  }, []);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      data-lenis-prevent
      data-lenis-prevent-touch
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md overflow-hidden"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ duration: 0.35, ease: easeCurve }}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
        data-lenis-prevent-touch
        className="relative w-full max-w-xl sm:max-w-2xl max-h-[85vh] bg-[#111111] border border-neutral-800 rounded-3xl overflow-y-auto shadow-2xl text-white my-auto flex flex-col scrollbar-thin scrollbar-thumb-neutral-700"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-30 w-8 h-8 rounded-full bg-black/80 border border-white/20 text-neutral-300 hover:text-white flex items-center justify-center cursor-pointer backdrop-blur-md"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Banner Image */}
        <div className="relative h-36 sm:h-44 w-full overflow-hidden bg-neutral-900 shrink-0">
          {service.imageUrl ? (
            <img
              src={service.imageUrl}
              alt={service.category}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-neutral-900 to-black flex items-center justify-center text-neutral-600 text-xs">
              No Image
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent" />

          {/* Banner Title */}
          <div className="absolute bottom-3 left-5 right-5">
            <span className="text-[9px] font-bold uppercase tracking-widest text-[#FF1F3D] bg-black/80 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-[#FF1F3D]/30 inline-block mb-1">
              {service.category}
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
              {service.title}
            </h3>
          </div>
        </div>

        {/* Modal Content Body */}
        <div className="p-4 sm:p-5 space-y-4">
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
            {service.fullDesc}
          </p>

          {/* Benchmark Metrics Grid */}
          <div className="grid grid-cols-3 gap-2 bg-[#1A1A1A] p-3 rounded-2xl border border-neutral-800 text-center">
            <div>
              <div className="text-[9px] font-mono font-bold text-neutral-500 uppercase">ROAS Benchmark</div>
              <div className="text-base sm:text-lg font-black text-[#FF1F3D]">{service.metrics.roas}</div>
            </div>
            <div>
              <div className="text-[9px] font-mono font-bold text-neutral-500 uppercase">CAC Reduction</div>
              <div className="text-base sm:text-lg font-black text-white">{service.metrics.lowerCpa}</div>
            </div>
            <div>
              <div className="text-[9px] font-mono font-bold text-neutral-500 uppercase">Growth Lift</div>
              <div className="text-base sm:text-lg font-black text-[#22E0A0]">{service.metrics.leadGrowth}</div>
            </div>
          </div>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="bg-red-950/20 border border-red-500/20 p-3 rounded-2xl text-xs">
              <span className="font-bold text-red-400 block mb-0.5">Market Problem:</span>
              <span className="text-neutral-300 leading-snug block">{service.problem}</span>
            </div>
            <div className="bg-emerald-950/20 border border-emerald-500/20 p-3 rounded-2xl text-xs">
              <span className="font-bold text-[#22E0A0] block mb-0.5">Our Solution:</span>
              <span className="text-neutral-300 leading-snug block">{service.solution}</span>
            </div>
          </div>

          {/* Process Steps */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#FF1F3D]" />
              <span>Execution Process:</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {service.processSteps.map((step, idx) => (
                <div key={idx} className="bg-neutral-900/60 p-2.5 rounded-xl border border-neutral-800">
                  <div className="font-bold text-white mb-0.5">{step.title}</div>
                  <div className="text-neutral-400 text-[11px] leading-normal">{step.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Actions */}
          <div className="pt-3 border-t border-neutral-800 flex items-center justify-between gap-3">
            <button
              onClick={() => {
                onClose();
                onOpenBooking();
              }}
              className="px-5 py-2.5 rounded-2xl bg-[#FF1F3D] hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-[0_0_20px_rgba(255,31,61,0.5)] transition-all cursor-pointer flex items-center gap-2"
            >
              <span>Book Strategy Call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="text-xs text-neutral-400 hover:text-white cursor-pointer px-3 py-2"
            >
              Close Window
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
};


/* Image Upload / Preset Picker Modal */
interface ImageInsertModalProps {
  service: Service;
  onClose: () => void;
  onSaveImage: (newUrl: string) => void;
}

const ImageInsertModal: React.FC<ImageInsertModalProps> = ({ service, onClose, onSaveImage }) => {
  const [imageUrlInput, setImageUrlInput] = useState(service.imageUrl || '');
  const [activeTab, setActiveTab] = useState<'upload' | 'url' | 'presets'>('presets');
  const [previewUrl, setPreviewUrl] = useState(service.imageUrl || '');

  useEffect(() => {
    const originalStyle = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalStyle || '';
    };
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreviewUrl(result);
        setImageUrlInput(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleApplyUrl = () => {
    setPreviewUrl(imageUrlInput);
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      data-lenis-prevent
      data-lenis-prevent-touch
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-hidden"
      onClick={onClose}
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.3, ease: easeCurve }}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
        data-lenis-prevent-touch
        className="relative w-full max-w-xl max-h-[85vh] bg-[#111111] border border-neutral-800 rounded-3xl p-6 overflow-y-auto shadow-2xl my-auto text-white"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-5">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#FF1F3D]" />
            <h3 className="text-xl font-bold uppercase tracking-tight">
              Insert / Change Image for <span className="text-[#FF1F3D]">{service.category}</span>
            </h3>
          </div>
          <p className="text-xs text-neutral-400">
            Upload a photo from your computer, paste a custom image URL, or pick from our curated high-resolution agency presets.
          </p>

          {/* Live Preview Box */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider">Live Image Preview:</div>
            <div className="relative h-40 w-full rounded-2xl overflow-hidden bg-black border border-neutral-800 flex items-center justify-center">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-xs text-neutral-600">No image loaded</span>
              )}
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="flex gap-2 border-b border-neutral-800 pb-2">
            <button
              onClick={() => setActiveTab('presets')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'presets'
                  ? 'bg-[#FF1F3D] text-white'
                  : 'bg-neutral-900 text-neutral-400 hover:text-white'
              }`}
            >
              Agency Presets
            </button>
            <button
              onClick={() => setActiveTab('upload')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'upload'
                  ? 'bg-[#FF1F3D] text-white'
                  : 'bg-neutral-900 text-neutral-400 hover:text-white'
              }`}
            >
              Upload Local File
            </button>
            <button
              onClick={() => setActiveTab('url')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'url'
                  ? 'bg-[#FF1F3D] text-white'
                  : 'bg-neutral-900 text-neutral-400 hover:text-white'
              }`}
            >
              Image URL Link
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === 'presets' && (
            <div className="space-y-2">
              <div className="text-[10px] font-mono text-neutral-400 uppercase">Select a preset banner:</div>
              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                {PRESET_IMAGES.map((preset, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setPreviewUrl(preset.url);
                      setImageUrlInput(preset.url);
                    }}
                    className={`relative h-20 rounded-xl overflow-hidden border transition-all text-left group cursor-pointer ${
                      previewUrl === preset.url
                        ? 'border-[#FF1F3D] ring-2 ring-[#FF1F3D]/50'
                        : 'border-neutral-800 hover:border-neutral-600'
                    }`}
                  >
                    <img
                      src={preset.url}
                      alt={preset.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-2 flex flex-col justify-end">
                      <span className="text-[9px] text-[#FF1F3D] font-bold uppercase">{preset.category}</span>
                      <span className="text-[10px] font-bold text-white truncate">{preset.title}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'upload' && (
            <div className="space-y-2">
              <label className="block text-[10px] font-mono text-neutral-400 uppercase">Choose Image File:</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="w-full text-xs text-neutral-400 bg-neutral-900 border border-neutral-800 rounded-xl p-3 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#FF1F3D] file:text-white hover:file:bg-red-600 cursor-pointer"
              />
            </div>
          )}

          {activeTab === 'url' && (
            <div className="space-y-2">
              <label className="block text-[10px] font-mono text-neutral-400 uppercase">Paste Image URL:</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/..."
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  className="flex-1 bg-neutral-900 border border-neutral-800 text-white text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#FF1F3D]"
                />
                <button
                  onClick={handleApplyUrl}
                  className="px-4 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs cursor-pointer"
                >
                  Preview
                </button>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-4 border-t border-neutral-800 flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white text-xs font-bold cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={() => onSaveImage(previewUrl)}
              className="px-6 py-2.5 rounded-xl bg-[#FF1F3D] hover:bg-red-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg hover:shadow-[0_0_20px_rgba(255,31,61,0.5)] transition-all cursor-pointer"
            >
              Save New Image
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
};
