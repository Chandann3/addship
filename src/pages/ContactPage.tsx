import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Instagram, MapPin, Send, Clock, CheckCircle2, ArrowRight, ExternalLink, Sparkles, Copy, Check } from 'lucide-react';
import { TiltCard3D } from '../components/TiltCard3D';
import { Logo } from '../components/Logo';

interface ContactPageProps {
  onOpenBooking: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onOpenBooking }) => {
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    // 1. Open WhatsApp with pre-filled inquiry message
    const waText = encodeURIComponent(
      `🔴 *ADSHIP AGENCY WEBSITE INQUIRY*\n` +
      `━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
      `👤 *Name:* ${formData.name}\n` +
      `📧 *Email:* ${formData.email}\n` +
      `📱 *Phone / WhatsApp:* ${formData.phone || 'Not provided'}\n\n` +
      `💬 *Message:* ${formData.message}\n\n` +
      `_Sent via ADSHIP Official Contact Portal_`
    );
    const waUrl = `https://wa.me/916204578382?text=${waText}`;
    const waLink = document.createElement('a');
    waLink.href = waUrl;
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    document.body.appendChild(waLink);
    waLink.click();
    document.body.removeChild(waLink);

    // 2. Open default mail client
    const subject = encodeURIComponent(`[INQUIRY] New Message from ${formData.name}`);
    const body = encodeURIComponent(
      `ADSHIP DIGITAL AGENCY — WEBSITE CONTACT INQUIRY\n` +
      `===============================================\n\n` +
      `From: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n\n` +
      `Message Details:\n` +
      `${formData.message}\n\n` +
      `--\n` +
      `Sent via adship.digital Contact Portal`
    );

    const mailtoUrl = `mailto:adshipdigitalagency@gmail.com?subject=${subject}&body=${body}`;
    const a = document.createElement('a');
    a.href = mailtoUrl;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 6000);
  };

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-white overflow-hidden py-12 sm:py-20 selection:bg-[#ff1f4a] selection:text-white">
      {/* 1. Deep Black Background with Radial Red Glow Gradient & Faint Tech Grid Texture */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(255,31,74,0.22),rgba(10,10,10,1))]"
      />
      
      {/* Faint Tech Grid Texture Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.07) 1px, transparent 1px)`,
          backgroundSize: '36px 36px'
        }}
      />

      {/* Floating Light Flare Circles */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-[#ff1f4a]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 -right-48 w-96 h-96 bg-[#ff1f4a]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        
        {/* Header Bar & Branding */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6"
        >
          {/* Top-Left Agency Logo */}
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-6 bg-[#ff1f4a] rounded-full shadow-[0_0_12px_#ff1f4a]" />
            <Logo size="md" />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#16161a] border border-[#ff1f4a]/40 text-[11px] font-bold text-[#ff1f4a] uppercase tracking-widest shadow-[0_0_15px_rgba(255,31,74,0.2)]">
            <span className="w-2 h-2 rounded-full bg-[#ff1f4a] animate-pulse" />
            <span>Direct Agency Contact Portal</span>
          </div>
        </motion.div>

        {/* Main Section Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-neutral-300">
            <Sparkles className="w-3.5 h-3.5 text-[#ff1f4a]" />
            <span>Growth Partnerships & Inquiries</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-tight">
            Let's Build Something <br className="hidden sm:inline" />
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-[#ff1f4a]">
              Great Together
              <span className="absolute left-0 bottom-0 w-full h-[4px] bg-gradient-to-r from-[#ff1f4a] via-[#ff1f4a]/80 to-transparent rounded-full shadow-[0_0_15px_#ff1f4a]" />
            </span>
          </h1>
          
          <p className="text-sm sm:text-base text-neutral-400 font-medium max-w-2xl mx-auto leading-relaxed">
            Have questions before booking? Contact our growth team directly or schedule a 1-on-1 strategy call with our lead digital strategists.
          </p>
        </motion.div>

        {/* 3D Glassmorphism Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (5 Cols) — 'Agency Contact Hub' */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 space-y-6"
          >
            <TiltCard3D maxTilt={6} glowOnHover={true}>
              <div className="relative bg-[#121215]/80 backdrop-blur-2xl border border-white/10 p-6 sm:p-8 rounded-3xl space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden group">
                {/* Glass Light Accent */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#ff1f4a]/15 rounded-full blur-3xl pointer-events-none group-hover:bg-[#ff1f4a]/25 transition-all duration-500" />
                
                {/* Header Title with Red Accent Bar */}
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-7 bg-[#ff1f4a] rounded-full shadow-[0_0_12px_#ff1f4a]" />
                  <div>
                    <h2 className="text-xl font-bold uppercase tracking-wide text-white">
                      Agency Contact Hub
                    </h2>
                    <p className="text-xs text-neutral-400">Direct response lines & executive contacts</p>
                  </div>
                </div>

                {/* 3 Contact Tiles */}
                <div className="space-y-4">
                  
                  {/* Email Tile */}
                  <div 
                    onClick={() => handleCopy('adshipdigitalagency@gmail.com', 'Email')}
                    className="group/tile p-4 rounded-2xl bg-[#17171c]/90 border border-white/10 hover:border-[#ff1f4a]/60 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-[0_0_25px_rgba(255,31,74,0.25)] flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      {/* Circular 3D Icon Badge */}
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ff1f4a] to-[#800015] flex items-center justify-center text-white shadow-[inset_0_2px_4px_rgba(255,255,255,0.4),0_8px_16px_rgba(255,31,74,0.4)] flex-shrink-0 group-hover/tile:scale-110 transition-transform duration-300">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Email Inquiry</div>
                        <div className="text-white font-bold text-xs sm:text-sm group-hover/tile:text-[#ff1f4a] transition-colors break-all">
                          adshipdigitalagency@gmail.com
                        </div>
                      </div>
                    </div>
                    
                    <button 
                      type="button"
                      className="p-2 rounded-lg bg-white/5 text-neutral-400 group-hover/tile:text-white group-hover/tile:bg-[#ff1f4a]/20 transition-all ml-2"
                      title="Copy Email"
                    >
                      {copiedField === 'Email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Phone & WhatsApp Tile */}
                  <div 
                    onClick={() => handleCopy('+91 62045 78382', 'Phone')}
                    className="group/tile p-4 rounded-2xl bg-[#17171c]/90 border border-white/10 hover:border-[#ff1f4a]/60 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-[0_0_25px_rgba(255,31,74,0.25)] flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      {/* Circular 3D Icon Badge */}
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ff1f4a] to-[#800015] flex items-center justify-center text-white shadow-[inset_0_2px_4px_rgba(255,255,255,0.4),0_8px_16px_rgba(255,31,74,0.4)] flex-shrink-0 group-hover/tile:scale-110 transition-transform duration-300">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Phone & WhatsApp</div>
                        <div className="text-white font-bold text-sm sm:text-base group-hover/tile:text-[#ff1f4a] transition-colors">
                          +91 62045 78382
                        </div>
                      </div>
                    </div>

                    <button 
                      type="button"
                      className="p-2 rounded-lg bg-white/5 text-neutral-400 group-hover/tile:text-white group-hover/tile:bg-[#ff1f4a]/20 transition-all ml-2"
                      title="Copy Phone"
                    >
                      {copiedField === 'Phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Instagram Tile */}
                  <a 
                    href="https://www.instagram.com/adshipp_?stkn=YnF2M3l1OTRzOWU5"
                    target="_blank"
                    rel="noreferrer"
                    className="group/tile p-4 rounded-2xl bg-[#17171c]/90 border border-white/10 hover:border-[#ff1f4a]/60 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-[0_0_25px_rgba(255,31,74,0.25)] flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      {/* Circular 3D Icon Badge */}
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ff1f4a] to-[#800015] flex items-center justify-center text-white shadow-[inset_0_2px_4px_rgba(255,255,255,0.4),0_8px_16px_rgba(255,31,74,0.4)] flex-shrink-0 group-hover/tile:scale-110 transition-transform duration-300">
                        <Instagram className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Instagram Handle</div>
                        <div className="text-white font-bold text-sm sm:text-base group-hover/tile:text-[#ff1f4a] transition-colors flex items-center gap-1">
                          @adshipp_
                          <ExternalLink className="w-3.5 h-3.5 text-neutral-400 group-hover/tile:text-[#ff1f4a]" />
                        </div>
                      </div>
                    </div>

                    <div className="px-2.5 py-1 rounded-md bg-white/5 text-[10px] font-bold text-neutral-300 uppercase tracking-wider group-hover/tile:bg-[#ff1f4a]/20 group-hover/tile:text-white transition-all">
                      Follow
                    </div>
                  </a>

                </div>

                {/* Headquarters Location Card */}
                <div className="pt-2 border-t border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
                      <MapPin className="w-4 h-4 text-[#ff1f4a]" />
                      <span>Headquarters Location</span>
                    </div>
                    <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      Primary HQ
                    </span>
                  </div>

                  {/* Dark Mode Location Card Visual */}
                  <div className="w-full bg-[#0d0d10] rounded-2xl overflow-hidden border border-white/10 relative group/map shadow-inner flex flex-col justify-between p-4.5 space-y-4">
                    {/* Subtle Tech Grid Texture */}
                    <div 
                      className="absolute inset-0 opacity-20 pointer-events-none"
                      style={{
                        backgroundImage: `radial-gradient(#ff1f4a 0.75px, transparent 0.75px), linear-gradient(to right, #ffffff10 1px, transparent 1px), linear-gradient(to bottom, #ffffff10 1px, transparent 1px)`,
                        backgroundSize: '16px 16px, 32px 32px, 32px 32px'
                      }}
                    />

                    {/* Location Badge & Pin Row */}
                    <div className="relative z-10 flex items-center gap-3">
                      <div className="relative flex-shrink-0">
                        <span className="absolute -inset-1 rounded-full bg-[#ff1f4a]/30 animate-pulse" />
                        <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff1f4a] to-[#990019] flex items-center justify-center text-white shadow-[0_0_15px_#ff1f4a] border border-white/30">
                          <MapPin className="w-5 h-5" />
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-[#ff1f4a]">Registered Address</div>
                        <div className="text-base font-extrabold text-white tracking-wide">
                          Mango, Jamshedpur, Jharkhand
                        </div>
                      </div>
                    </div>

                    {/* Address Banner Details */}
                    <div className="relative z-10 bg-[#16161a]/90 backdrop-blur-md border border-white/10 p-3 rounded-xl">
                      <div className="text-xs font-bold text-white flex items-center justify-between">
                        <span>Mango, Jamshedpur, Jharkhand — 831012</span>
                        <span className="text-[10px] text-[#ff1f4a] font-bold">India</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </TiltCard3D>
          </motion.div>

          {/* Right Column (7 Cols) — 'Send Us a Direct Message' Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-7"
          >
            <TiltCard3D maxTilt={4} glowOnHover={true}>
              <div className="relative bg-[#121215]/80 backdrop-blur-2xl border border-white/10 p-6 sm:p-10 rounded-3xl space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden">
                
                {/* Decorative Red Flare */}
                <div className="absolute -bottom-24 -left-24 w-56 h-56 bg-[#ff1f4a]/10 rounded-full blur-3xl pointer-events-none" />

                {/* Form Heading & Trust Microcopy */}
                <div className="space-y-1.5 border-b border-white/10 pb-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                      Send Us a Direct Message
                    </h2>
                    <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold">
                      <Clock className="w-3.5 h-3.5" />
                      <span>&lt; 2hr SLA</span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-400 font-medium flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#ff1f4a] sm:hidden" />
                    We respond to all business inquiries within 2 hours.
                  </p>
                </div>

                {submitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 bg-emerald-950/30 border border-emerald-500/50 rounded-2xl text-center space-y-4 my-8 shadow-[0_0_30px_rgba(16,185,129,0.15)]"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto text-2xl border border-emerald-500/40 shadow-inner">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-xl font-bold text-white uppercase tracking-wide">
                        Inquiry Received!
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto leading-relaxed">
                        Thank you for reaching out to <span className="text-emerald-400 font-bold">ADSHIP DIGITAL AGENCY</span>. An executive growth partner will review your campaign goals and contact you shortly.
                      </p>
                    </div>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={onOpenBooking}
                        className="px-6 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg"
                      >
                        Schedule 1-on-1 Strategy Call Directly &rarr;
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    
                    {/* Field 1: Name */}
                    <div className="space-y-1.5">
                      <label 
                        className={`block text-xs font-bold uppercase tracking-wider transition-colors ${
                          focusedField === 'name' ? 'text-[#ff1f4a]' : 'text-neutral-300'
                        }`}
                      >
                        Your Name *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rahul Sharma"
                          value={formData.name}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-[#0d0d10] border border-white/10 rounded-xl p-3.5 text-sm text-white placeholder-neutral-600 shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)] focus:outline-none focus:border-[#ff1f4a] focus:ring-2 focus:ring-[#ff1f4a]/40 focus:shadow-[0_0_20px_rgba(255,31,74,0.3)] transition-all duration-300"
                        />
                      </div>
                    </div>

                    {/* Field 2 & 3: Email & Phone Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label 
                          className={`block text-xs font-bold uppercase tracking-wider transition-colors ${
                            focusedField === 'email' ? 'text-[#ff1f4a]' : 'text-neutral-300'
                          }`}
                        >
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="rahul@brand.com"
                          value={formData.email}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-[#0d0d10] border border-white/10 rounded-xl p-3.5 text-sm text-white placeholder-neutral-600 shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)] focus:outline-none focus:border-[#ff1f4a] focus:ring-2 focus:ring-[#ff1f4a]/40 focus:shadow-[0_0_20px_rgba(255,31,74,0.3)] transition-all duration-300"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label 
                          className={`block text-xs font-bold uppercase tracking-wider transition-colors ${
                            focusedField === 'phone' ? 'text-[#ff1f4a]' : 'text-neutral-300'
                          }`}
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onFocus={() => setFocusedField('phone')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-[#0d0d10] border border-white/10 rounded-xl p-3.5 text-sm text-white placeholder-neutral-600 shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)] focus:outline-none focus:border-[#ff1f4a] focus:ring-2 focus:ring-[#ff1f4a]/40 focus:shadow-[0_0_20px_rgba(255,31,74,0.3)] transition-all duration-300"
                        />
                      </div>
                    </div>

                    {/* Field 4: Message */}
                    <div className="space-y-1.5">
                      <label 
                        className={`block text-xs font-bold uppercase tracking-wider transition-colors ${
                          focusedField === 'message' ? 'text-[#ff1f4a]' : 'text-neutral-300'
                        }`}
                      >
                        Project Details / Inquiry *
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Tell us about your product, current ad spend, monthly goals, or specific services needed..."
                        value={formData.message}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-[#0d0d10] border border-white/10 rounded-xl p-3.5 text-sm text-white placeholder-neutral-600 shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)] focus:outline-none focus:border-[#ff1f4a] focus:ring-2 focus:ring-[#ff1f4a]/40 focus:shadow-[0_0_20px_rgba(255,31,74,0.3)] transition-all duration-300 resize-none"
                      />
                    </div>

                    {/* Submit Button & Direct Strategy Booking Link */}
                    <div className="pt-2 space-y-4">
                      
                      {/* Large 3D Gradient Button with Soft Glow & Click Animation */}
                      <button
                        type="submit"
                        className="group relative w-full py-4 px-8 rounded-2xl bg-gradient-to-r from-[#ff1f4a] via-[#e0143d] to-[#b3001e] text-white font-black text-sm uppercase tracking-wider shadow-[0_0_30px_rgba(255,31,74,0.5)] hover:shadow-[0_0_40px_rgba(255,31,74,0.7)] hover:scale-[1.01] active:scale-95 transition-all duration-200 cursor-pointer flex items-center justify-center gap-3 overflow-hidden"
                      >
                        {/* Shimmer Light Bar */}
                        <div className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out pointer-events-none" />
                        
                        <span>Send Message</span>
                        <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>

                      {/* Secondary Quick Action */}
                      <div className="text-center">
                        <button
                          type="button"
                          onClick={onOpenBooking}
                          className="inline-flex items-center gap-1.5 text-xs text-neutral-300 hover:text-[#ff1f4a] transition-colors font-medium group/link"
                        >
                          <span>Prefer to book a 1-on-1 strategy call directly?</span>
                          <span className="font-bold underline text-[#ff1f4a] group-hover/link:text-white flex items-center">
                            Click here <ArrowRight className="w-3 h-3 ml-0.5" />
                          </span>
                        </button>
                      </div>

                    </div>
                  </form>
                )}

              </div>
            </TiltCard3D>
          </motion.div>

        </div>

      </div>
    </div>
  );
};
