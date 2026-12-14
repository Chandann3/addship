import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface RoiCalculatorProps {
  onOpenBookingWithBudget: (budgetRange: string) => void;
}

const easeCurve = [0.16, 1, 0.3, 1];

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({ onOpenBookingWithBudget }) => {
  const [adBudget, setAdBudget] = useState<number>(50000);
  const [avgOrderValue, setAvgOrderValue] = useState<number>(2500);
  const [targetRoas, setTargetRoas] = useState<number>(4.2);
  const [cpcEstimate, setCpcEstimate] = useState<number>(12); // Cost Per Click in INR

  // Calculations
  const estimatedClicks = Math.round(adBudget / cpcEstimate);
  const estimatedRevenue = Math.round(adBudget * targetRoas);
  const estimatedOrders = Math.round(estimatedRevenue / avgOrderValue);
  const estimatedProfit = Math.round(estimatedRevenue - adBudget - (estimatedRevenue * 0.4)); // assuming 40% COGS/Opex

  // Recommend package based on budget
  const getPackageRecommendation = () => {
    if (adBudget < 30000) return { name: 'Starter Growth', range: 'Under ₹25,000', fee: '₹25,000/mo' };
    if (adBudget <= 100000) return { name: 'Growth Scale Plan', range: '₹50,000 - ₹1,00,000', fee: '₹50,000/mo' };
    return { name: '1-Lakh Premium Growth System', range: '₹1,00,000+ (1-Lakh System)', fee: '₹1,00,000/mo' };
  };

  const recPackage = getPackageRecommendation();

  return (
    <motion.div 
      id="calculator" 
      className="bg-[#121212] border border-neutral-800 rounded-3xl p-6 sm:p-10 my-12 relative overflow-hidden shadow-2xl"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: easeCurve }}
    >
      {/* Background Accent Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF002B]/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1A1A] border border-[#FF002B]/30 text-[11px] font-bold text-[#FF002B] uppercase tracking-widest">
          <span>📊 Interactive Calculator</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
          Marketing ROI & Budget Estimator
        </h2>
        <p className="text-xs sm:text-sm text-neutral-400">
          Simulate your ad spend, target ROAS, and projected profit margin before launching campaigns.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Inputs */}
        <div className="lg:col-span-6 space-y-6 bg-[#1A1A1A] p-6 rounded-2xl border border-neutral-800">
          
          {/* Slider 1: Monthly Ad Budget */}
          <div>
            <div className="flex justify-between items-center mb-2 text-xs font-bold uppercase tracking-wider">
              <span className="text-neutral-300">Monthly Ad Budget (₹)</span>
              <span className="text-[#FF002B] text-base font-black">₹{adBudget.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min={15000}
              max={500000}
              step={5000}
              value={adBudget}
              onChange={(e) => setAdBudget(Number(e.target.value))}
              className="w-full accent-[#FF002B] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-neutral-500 mt-1">
              <span>₹15,000</span>
              <span>₹1,00,000</span>
              <span>₹5,00,000+</span>
            </div>
          </div>

          {/* Slider 2: Average Product Price / Customer LTV */}
          <div>
            <div className="flex justify-between items-center mb-2 text-xs font-bold uppercase tracking-wider">
              <span className="text-neutral-300">Average Sale Value / LTV (₹)</span>
              <span className="text-white text-base font-black">₹{avgOrderValue.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min={500}
              max={50000}
              step={500}
              value={avgOrderValue}
              onChange={(e) => setAvgOrderValue(Number(e.target.value))}
              className="w-full accent-[#FF002B] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-neutral-500 mt-1">
              <span>₹500 (D2C)</span>
              <span>₹10,000 (Services)</span>
              <span>₹50,000+ (High Ticket)</span>
            </div>
          </div>

          {/* Target ROAS Slider */}
          <div>
            <div className="flex justify-between items-center mb-2 text-xs font-bold uppercase tracking-wider">
              <span className="text-neutral-300">Target ROAS Multiple</span>
              <span className="text-amber-400 text-base font-black">{targetRoas}x ROAS</span>
            </div>
            <input
              type="range"
              min={1.5}
              max={8.0}
              step={0.1}
              value={targetRoas}
              onChange={(e) => setTargetRoas(Number(e.target.value))}
              className="w-full accent-[#FF002B] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-neutral-500 mt-1">
              <span>1.5x Baseline</span>
              <span>4.2x ADSHIP Avg</span>
              <span>8.0x Scale</span>
            </div>
          </div>

        </div>

        {/* Right Output Dashboard */}
        <div className="lg:col-span-6 bg-gradient-to-br from-[#141414] via-[#1A1A1A] to-[#0D0D0D] p-6 sm:p-8 rounded-2xl border border-[#FF002B]/40 space-y-6 shadow-xl relative">
          
          <div className="border-b border-neutral-800 pb-4">
            <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
              Projected Monthly Revenue
            </div>
            <motion.div 
              key={estimatedRevenue}
              initial={{ scale: 0.95, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="text-4xl font-black text-[#FF002B] drop-shadow-[0_0_15px_rgba(255,0,43,0.5)] mt-1"
            >
              ₹{estimatedRevenue.toLocaleString('en-IN')}
            </motion.div>
            <div className="text-xs text-neutral-400 mt-1">
              Based on {targetRoas}x Return On Ad Spend benchmark
            </div>
          </div>

          {/* Metric Grid */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800">
              <div className="text-neutral-400 font-semibold">Estimated Traffic</div>
              <div className="text-lg font-bold text-white mt-0.5">{estimatedClicks.toLocaleString('en-IN')} Clicks</div>
            </div>
            <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800">
              <div className="text-neutral-400 font-semibold">Projected Orders / Leads</div>
              <div className="text-lg font-bold text-emerald-400 mt-0.5">{estimatedOrders.toLocaleString('en-IN')} Units</div>
            </div>
            <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800">
              <div className="text-neutral-400 font-semibold">Estimated Net Profit</div>
              <div className="text-lg font-bold text-amber-400 mt-0.5">₹{estimatedProfit.toLocaleString('en-IN')}</div>
            </div>
            <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800">
              <div className="text-neutral-400 font-semibold">ADSHIP Service Fee</div>
              <div className="text-lg font-bold text-white mt-0.5">{recPackage.fee}</div>
            </div>
          </div>

          {/* Package Recommendation Banner */}
          <div className="p-4 rounded-xl bg-[#FF002B]/10 border border-[#FF002B]/50 flex items-center justify-between">
            <div>
              <div className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">
                Recommended ADSHIP Package
              </div>
              <div className="text-sm font-black text-white mt-0.5">{recPackage.name}</div>
            </div>
            <motion.button
              onClick={() => onOpenBookingWithBudget(recPackage.range)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2.5 rounded-full bg-[#FF002B] hover:bg-[#B3001E] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-lg shadow-red-950/50"
            >
              Claim Strategy &rarr;
            </motion.button>
          </div>

        </div>

      </div>
    </motion.div>
  );
};

