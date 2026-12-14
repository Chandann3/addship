import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import proofMetaImage from '../assets/images/10s.jpeg';
import proofGoogleImage from '../assets/images/shopyfy.jpeg';
import proofShopifyImage from '../assets/images/39.png';

interface ProofItem {
  id: string;
  title: string;
  client: string;
  platform: 'Meta Ads' | 'Google Ads' | 'Shopify Analytics' | 'WhatsApp Leads';
  roas: string;
  spend: string;
  revenue: string;
  imageUrl?: string;
  imageAlt: string;
  badgeText: string;
  dateRange: string;
}

const easeCurve = [0.16, 1, 0.3, 1];

const INITIAL_PROOF_ITEMS: ProofItem[] = [
  {
    id: 'proof-1',
    title: 'Meta Ads Manager — ADSHIP || STOCK MAR',
    client: 'Stock Market Masterclass',
    platform: 'Meta Ads',
    roas: '₹10.69 / Sub',
    spend: '₹1,36,230.10',
    revenue: '12,746 Subscribes',
    imageUrl: proofMetaImage,
    imageAlt: 'Meta Ads Manager Dashboard showing 12,746 Website Subscribes at ₹10.69 per subscribe and ₹136,230.10 spent',
    badgeText: 'VERIFIED META ADS PROOF',
    dateRange: 'Apr 2023 - May 2026'
  },
  {
    id: 'proof-2',
    title: 'Google Ads Search & Shopping Dashboard',
    client: 'PayPulse B2B SaaS',
    platform: 'Google Ads',
    roas: '5.14x Conv. Value',
    spend: '₹1,85,000',
    revenue: '₹9,50,900',
    imageUrl: proofGoogleImage,
    imageAlt: 'Google Ads Dashboard showing high intent conversion value and CPA reduction',
    badgeText: 'VERIFIED GOOGLE ADS PROOF',
    dateRange: 'Jul 10 - Jul 25, 2026'
  },
  {
    id: 'proof-3',
    title: 'Meta Ads Manager Dashboard',
    client: 'LuxDecor Home',
    platform: 'Meta Ads',
    roas: '₹39.85 / Sub',
    spend: '₹3,06,538.05',
    revenue: '7,692 Subscribes',
    imageUrl: proofShopifyImage,
    imageAlt: 'Meta Ads Manager Dashboard showing 7,692 Website Subscribes at ₹39.85 per subscribe and ₹306,538.05 spent',
    badgeText: 'VERIFIED META ADS PROOF',
    dateRange: 'Jun 22, 2023 - Jul 22, 2026'
  }
];

export const AdProofShowcase: React.FC = () => {
  const [proofItems, setProofItems] = useState<ProofItem[]>(INITIAL_PROOF_ITEMS);
  const [activeProof, setActiveProof] = useState<ProofItem | null>(null);

  useEffect(() => {
    setProofItems(INITIAL_PROOF_ITEMS);
  }, [INITIAL_PROOF_ITEMS]);

  const handleImageUpload = (id: string, file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setProofItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, imageUrl: dataUrl } : item))
      );
      if (activeProof && activeProof.id === id) {
        setActiveProof((prev) => (prev ? { ...prev, imageUrl: dataUrl } : null));
      }
    };
    reader.readAsDataURL(file);
  };

  React.useEffect(() => {
    if (activeProof) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProof]);

  return (
    <div id="proofs" className="mt-16 pt-12 border-t border-neutral-800/80">
      <motion.div 
        className="text-center max-w-2xl mx-auto mb-10 space-y-2"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: easeCurve }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1A1A] border border-[#FF002B]/40 text-xs font-bold text-[#FF002B] uppercase tracking-widest">
          <span>⚡ Live Campaign Proof & Screenshots</span>
        </div>
        <h3 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
          Real Ad Accounts. <span className="text-[#FF002B]">Unfiltered Proof.</span>
        </h3>
        <p className="text-xs text-neutral-400">
          Click on any verified client campaign screenshot below to expand full metrics and account proof.
        </p>
      </motion.div>

      {/* Proof Images Display Cards with Spacious Layout */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.12,
            },
          },
        }}
      >
        {proofItems.map((item) => (
          <motion.div
            key={item.id}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeCurve } },
            }}
            whileHover={{ y: -6, transition: { duration: 0.25, ease: easeCurve } }}
            className="group bg-[#121212] hover:bg-[#181818] border border-neutral-800 hover:border-[#FF002B]/60 rounded-3xl p-5 transition-colors duration-300 shadow-xl flex flex-col justify-between overflow-hidden relative"
          >
            {/* Visual Screenshot / Picture Container */}
            <div className="relative w-full h-52 bg-[#0A0A0A] rounded-2xl border border-neutral-800 overflow-hidden mb-5 group-hover:scale-[1.01] transition-transform flex flex-col">
              
              {/* Display Custom / Uploaded Screenshot Image */}
              {item.imageUrl ? (
                <div
                  onClick={() => setActiveProof(item)}
                  className="relative w-full flex-1 overflow-hidden cursor-pointer group/img"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover/img:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-xs">
                    <span className="px-3 py-1.5 rounded-full bg-[#FF002B] text-white font-bold text-xs uppercase tracking-wider shadow-md">
                      🔍 Expand Picture
                    </span>
                  </div>
                </div>
              ) : (
                /* Fallback Upload Placeholder Dropzone */
                <label className="w-full flex-1 flex flex-col items-center justify-center p-4 border-2 border-dashed border-neutral-800 hover:border-[#FF002B] rounded-xl cursor-pointer transition-colors bg-[#111111] hover:bg-[#161616]">
                  <span className="text-2xl mb-1">🖼️</span>
                  <span className="text-xs font-bold text-white">Click to Upload Campaign Screenshot</span>
                  <span className="text-[10px] text-neutral-500">PNG, JPG, WEBP up to 10MB</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        handleImageUpload(item.id, e.target.files[0]);
                      }
                    }}
                  />
                </label>
              )}
            </div>

            {/* Card Content & Metrics */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#FF002B] bg-[#FF002B]/10 px-2.5 py-1 rounded-full border border-[#FF002B]/30 uppercase tracking-wider">
                  {item.badgeText}
                </span>
                <span className="text-[11px] text-emerald-400 font-bold flex items-center gap-1">
                  ✓ Verified Account
                </span>
              </div>
              
              <h4
                onClick={() => setActiveProof(item)}
                className="text-sm font-bold text-white hover:text-[#FF002B] cursor-pointer transition-colors leading-snug"
              >
                {item.title}
              </h4>

              <div className="bg-[#181818] p-3 rounded-xl border border-neutral-800 flex items-center justify-between text-xs">
                <div>
                  <div className="text-[10px] text-neutral-500 font-bold uppercase">Ad Spend</div>
                  <div className="font-bold text-white">{item.spend}</div>
                </div>
                <div>
                  <div className="text-[10px] text-neutral-500 font-bold uppercase">ROAS</div>
                  <div className="font-bold text-[#FF002B]">{item.roas}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-neutral-500 font-bold uppercase">Revenue</div>
                  <div className="font-bold text-emerald-400">{item.revenue}</div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Expanded Proof Lightbox Modal - Portalled to document.body to prevent CSS perspective clipping */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {activeProof && (
            <motion.div 
              data-lenis-prevent
              data-lenis-prevent-touch
              onClick={() => setActiveProof(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto overscroll-contain"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <motion.div 
                data-lenis-prevent
                data-lenis-prevent-touch
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-2xl bg-[#121212] border border-neutral-800 rounded-3xl p-5 sm:p-7 shadow-2xl my-auto max-h-[92vh] overflow-y-auto overscroll-contain"
                initial={{ scale: 0.92, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.92, opacity: 0, y: 20 }}
                transition={{ duration: 0.3, ease: easeCurve }}
              >
                <button
                  onClick={() => setActiveProof(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center cursor-pointer z-20 transition-all hover:scale-105"
                >
                  ✕
                </button>

                <div className="space-y-5">
                  <div className="flex items-center justify-between pr-8">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#FF002B] bg-[#FF002B]/10 px-3 py-1 rounded-full border border-[#FF002B]/30 uppercase">
                        {activeProof.badgeText}
                      </span>
                      <span className="text-xs text-neutral-400">• {activeProof.client}</span>
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight pr-6">
                    {activeProof.title}
                  </h3>

                  {/* Full Picture View in Modal - Compact, Centered & Well-Aligned */}
                  {activeProof.imageUrl && (
                    <div className="w-full bg-[#080808] rounded-2xl border border-neutral-800/90 p-3 shadow-inner flex items-center justify-center">
                      <img
                        src={activeProof.imageUrl}
                        alt={activeProof.imageAlt}
                        referrerPolicy="no-referrer"
                        className="max-h-[250px] sm:max-h-[280px] w-auto max-w-full object-contain rounded-xl shadow-lg border border-neutral-800/50"
                      />
                    </div>
                  )}

                  {/* Detailed Metrics Breakdown */}
                  <div className="bg-[#0A0A0A] border border-neutral-800 rounded-2xl p-5 space-y-4">
                    <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                      <div>
                        <div className="text-[11px] text-neutral-400">Platform Account</div>
                        <div className="text-base font-bold text-white">{activeProof.platform} (Official API)</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[11px] text-neutral-400">Verified Period</div>
                        <div className="text-xs font-bold text-emerald-400">{activeProof.dateRange}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-[#141414] p-3 rounded-xl border border-neutral-800 text-center">
                        <div className="text-[10px] text-neutral-500 font-bold uppercase">Total Ad Spend</div>
                        <div className="text-lg sm:text-xl font-black text-white mt-0.5">{activeProof.spend}</div>
                      </div>

                      <div className="bg-[#141414] p-3 rounded-xl border border-neutral-800 text-center">
                        <div className="text-[10px] text-neutral-500 font-bold uppercase">Tracked ROAS</div>
                        <div className="text-lg sm:text-xl font-black text-[#FF002B] mt-0.5">{activeProof.roas}</div>
                      </div>

                      <div className="bg-[#141414] p-3 rounded-xl border border-neutral-800 text-center">
                        <div className="text-[10px] text-neutral-500 font-bold uppercase">Sales Delivered</div>
                        <div className="text-lg sm:text-xl font-black text-emerald-400 mt-0.5">{activeProof.revenue}</div>
                      </div>
                    </div>

                    <div className="bg-emerald-500/10 border border-emerald-500/30 p-2.5 rounded-xl text-xs text-emerald-300 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span>🔒 Verified by ADSHIP Meta & Google Ads Certified Managers</span>
                      <span className="font-bold">STATUS: ACTIVE & SCALING</span>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={() => setActiveProof(null)}
                      className="px-5 py-2 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs uppercase cursor-pointer transition-colors"
                    >
                      Close Proof Window
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
};

