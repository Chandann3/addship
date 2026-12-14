import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import { LeadSubmission } from '../types';
import { saveLeadToFirestore } from '../lib/firebase';
import { z } from 'zod';

interface LeadQualificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLeadCaptured: (lead: LeadSubmission) => void;
  initialBudget?: string;
}

export const LeadQualificationModal: React.FC<LeadQualificationModalProps> = ({
  isOpen,
  onClose,
  onLeadCaptured,
  initialBudget
}) => {
  const [step, setStep] = useState<number>(1);

  // Form State
  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('E-commerce');
  const [customIndustry, setCustomIndustry] = useState('');
  
  const [serviceNeeded, setServiceNeeded] = useState('Performance Marketing (Meta & Google Ads)');
  const [customServiceNeeded, setCustomServiceNeeded] = useState('');
  
  const [secondaryServiceNeeded, setSecondaryServiceNeeded] = useState('None (Primary Service Only)');
  const [customSecondaryServiceNeeded, setCustomSecondaryServiceNeeded] = useState('');
  
  const [monthlyBudget, setMonthlyBudget] = useState('₹50,000 - ₹1,00,000');
  const [customMonthlyBudget, setCustomMonthlyBudget] = useState('');
  
  const [primaryGoal, setPrimaryGoal] = useState('Increase ROAS & Scale Revenue');
  const [customPrimaryGoal, setCustomPrimaryGoal] = useState('');
  
  // Contact Info
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');

  // Submitted Lead Result

  const [submittedLead, setSubmittedLead] = useState<LeadSubmission | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Security: Captcha & Honeypot
      const [errorMsg, setErrorMsg] = useState('');

  

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      if (initialBudget) {
        setMonthlyBudget(initialBudget);
      }
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, initialBudget]);

  if (!isOpen) return null;

  const totalSteps = 2;

  // Helper to generate and download client PDF proposal
  const generatePDFProposal = (lead: LeadSubmission) => {
    try {
      const doc = new jsPDF();

      // Dark Header Banner
      doc.setFillColor(18, 18, 18);
      doc.rect(0, 0, 210, 42, 'F');

      // Header Brand Text
      doc.setTextColor(255, 0, 43); // #FF002B
      doc.setFontSize(22);
      doc.setFont('helvetica', 'bold');
      doc.text('ADSHIP PERFORMANCE MARKETING', 15, 20);

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text('GROWTH STRATEGY & PERFORMANCE BRIEF', 15, 32);

      // Metadata Box
      doc.setDrawColor(220, 220, 220);
      doc.setFillColor(248, 248, 248);
      doc.roundedRect(15, 48, 180, 28, 3, 3, 'FD');

      doc.setTextColor(50, 50, 50);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.text(`Proposal Reference ID: ${lead.id}`, 20, 57);
      doc.text(`Generated On: ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`, 20, 64);
      doc.text(`Status: SUBMITTED FOR DIRECT STRATEGIST REVIEW`, 20, 71);

      // Client Profile Section
      doc.setFontSize(13);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(18, 18, 18);
      doc.text('1. BRAND & CONTACT PROFILE', 15, 90);

      doc.setLineWidth(0.6);
      doc.setDrawColor(255, 0, 43);
      doc.line(15, 93, 195, 93);

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(40, 40, 40);
      doc.text(`• Company / Brand Name: ${lead.companyName}`, 20, 102);
      doc.text(`• Primary Contact Name: ${lead.name}`, 20, 110);
      doc.text(`• Official Work Email: ${lead.email}`, 20, 118);
      doc.text(`• WhatsApp / Phone: ${lead.phone}`, 20, 126);
      doc.text(`• Industry Category: ${lead.industry}`, 20, 134);
      doc.text(`• Website / Handle: ${lead.websiteUrl || 'Not Provided'}`, 20, 142);

      // Requirements Section
      doc.setFontSize(13);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(18, 18, 18);
      doc.text('2. STRATEGY & BUDGET SPECIFICATIONS', 15, 158);

      doc.line(15, 161, 195, 161);

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(40, 40, 40);
      doc.text(`• Core Primary Service: ${lead.serviceNeeded}`, 20, 170);
      doc.text(`• Secondary Service: ${lead.secondaryServiceNeeded || 'None'}`, 20, 178);
      doc.text(`• Planned Monthly Budget: ${lead.monthlyBudget}`, 20, 186);
      doc.text(`• Primary Growth Goal: ${lead.primaryGoal}`, 20, 194);

      // Next Steps Banner
      doc.setFillColor(255, 240, 243);
      doc.setDrawColor(255, 0, 43);
      doc.roundedRect(15, 200, 180, 48, 3, 3, 'FD');

      doc.setTextColor(180, 0, 30);
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.text('WHAT HAPPENS NEXT?', 20, 210);

      doc.setTextColor(50, 50, 50);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.text('1. Your details have been dispatched to adshipdigitalagency@gmail.com and WhatsApp (+91 62045 78382).', 20, 220);
      doc.text('2. Our lead strategist will analyze your website & ad account metrics within 24 hours.', 20, 227);
      doc.text('3. You will receive an invitation for a 1-on-1 performance breakdown.', 20, 234);

      // Footer
      doc.setFontSize(8);
      doc.setTextColor(120, 120, 120);
      doc.text('ADSHIP Agency Systems © 2026 | Official Client Growth Proposal', 15, 280);

      const cleanName = lead.companyName.replace(/[^a-zA-Z0-9]/g, '_');
      doc.save(`ADSHIP_Strategy_Proposal_${cleanName}.pdf`);
    } catch (err) {
      console.error('PDF generation error:', err);
    }
  };

  const handleWhatsAppTrigger = (lead: LeadSubmission) => {
    const formattedDate = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const waText = encodeURIComponent(
      `🔴 *ADSHIP PERFORMANCE MARKETING*\n` +
      `⚡ *NEW INBOUND GROWTH STRATEGY BRIEF*\n` +
      `━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
      `📌 *CLIENT PROFILE*\n` +
      `• *Company / Brand:* ${lead.companyName}\n` +
      `• *Contact Name:* ${lead.name}\n` +
      `• *Work Email:* ${lead.email}\n` +
      `• *WhatsApp / Phone:* ${lead.phone}\n` +
      `• *Industry Sector:* ${lead.industry}\n` +
      `• *Website / URL:* ${lead.websiteUrl}\n\n` +
      `🎯 *REQUIREMENTS & SPECIFICATIONS*\n` +
      `• *Primary Service:* ${lead.serviceNeeded}\n` +
      `• *Secondary Service:* ${lead.secondaryServiceNeeded || 'None'}\n` +
      `• *Monthly Budget:* ${lead.monthlyBudget}\n` +
      `• *Primary Growth Goal:* ${lead.primaryGoal}\n\n` +
      `━━━━━━━━━━━━━━━━━━━━━━━\n` +
      `🆔 *Ref ID:* ${lead.id}\n` +
      `📅 *Date:* ${formattedDate}\n` +
      `⚡ *Priority:* ${lead.isPriority ? 'High-Priority Scaling Client' : 'Standard Inbound Lead'}\n\n` +
      `_Submitted via ADSHIP Official Strategy Portal_`
    );
    const waUrl = `https://wa.me/916204578382?text=${waText}`;
    const a = document.createElement('a');
    a.href = waUrl;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleEmailTrigger = (lead: LeadSubmission, useGmailWeb = false) => {
    const subject = encodeURIComponent(`[NEW STRATEGY REQUEST] ${lead.companyName} — ${lead.name}`);
    const rawBody = 
      `ADSHIP PERFORMANCE MARKETING — INBOUND STRATEGY BRIEF\n` +
      `=====================================================\n\n` +
      `Reference ID: ${lead.id}\n` +
      `Submission Time: ${new Date().toLocaleString()}\n\n` +
      `1. CLIENT PROFILE\n` +
      `-----------------------------------------------------\n` +
      `• Company / Brand Name: ${lead.companyName}\n` +
      `• Contact Name: ${lead.name}\n` +
      `• Work Email: ${lead.email}\n` +
      `• Phone / WhatsApp: ${lead.phone}\n` +
      `• Industry Category: ${lead.industry}\n` +
      `• Website / URL: ${lead.websiteUrl}\n\n` +
      `2. STRATEGY & BUDGET SPECIFICATIONS\n` +
      `-----------------------------------------------------\n` +
      `• Primary Service Needed: ${lead.serviceNeeded}\n` +
      `• Secondary Service Needed: ${lead.secondaryServiceNeeded || 'None'}\n` +
      `• Monthly Budget: ${lead.monthlyBudget}\n` +
      `• Primary Business Goal: ${lead.primaryGoal}\n` +
      `• Priority Tier: ${lead.isPriority ? 'HIGH PRIORITY' : 'STANDARD'}\n\n` +
      `ACTION ITEMS:\n` +
      `1. Review brand website & current ad account metrics.\n` +
      `2. Prepare custom growth audit & CAPI breakdown.\n` +
      `3. Connect with client via WhatsApp / Email.\n\n` +
      `--\n` +
      `ADSHIP Agency Systems`;

    const encodedBody = encodeURIComponent(rawBody);
    const targetEmail = 'adshipdigitalagency@gmail.com';

    if (useGmailWeb) {
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${targetEmail}&su=${subject}&body=${encodedBody}`;
      const a = document.createElement('a');
      a.href = gmailUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else {
      const mailtoUrl = `mailto:${targetEmail}?subject=${subject}&body=${encodedBody}`;
      // Try opening via link click or location href to bypass popup blockers
      const a = document.createElement('a');
      a.href = mailtoUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };


  const handleFinalSubmission = () => {


    // 2. Zod Validation
    const leadSchema = z.object({
      name: z.string().min(2, "Name must be at least 2 characters").max(100),
      email: z.string().email("Invalid email address"),
      companyName: z.string().min(2, "Company Name is required").max(150),
      phone: z.string().max(20).optional(),
      websiteUrl: z.string().max(200).optional()
    });

    try {
      leadSchema.parse({ name, email, companyName, phone, websiteUrl });
      setErrorMsg('');
    } catch (e) {
      if ((e as any).errors) {
        setErrorMsg((e as any).errors[0].message);
        return;
      }
    }

        const resolvedIndustry = industry === 'Others' ? (customIndustry.trim() ? `Others (${customIndustry.trim()})` : 'Others') : industry;

    const resolvedServiceNeeded = serviceNeeded === 'Others' ? (customServiceNeeded.trim() ? `Others (${customServiceNeeded.trim()})` : 'Others') : serviceNeeded;
    const resolvedSecondaryServiceNeeded = secondaryServiceNeeded === 'Others' ? (customSecondaryServiceNeeded.trim() ? `Others (${customSecondaryServiceNeeded.trim()})` : 'Others') : secondaryServiceNeeded;
    const resolvedMonthlyBudget = monthlyBudget === 'Others' ? (customMonthlyBudget.trim() ? `Others (${customMonthlyBudget.trim()})` : 'Others') : monthlyBudget;
    const resolvedPrimaryGoal = primaryGoal === 'Others' ? (customPrimaryGoal.trim() ? `Others (${customPrimaryGoal.trim()})` : 'Others') : primaryGoal;

    const isHighPriority =
      resolvedMonthlyBudget.includes('50,000') || resolvedMonthlyBudget.includes('1,00,000');

    const newLead: LeadSubmission = {
      id: 'LEAD-' + Math.floor(100000 + Math.random() * 900000),
      timestamp: new Date().toISOString(),
      companyName: companyName || 'Not specified',
      industry: resolvedIndustry,
      serviceNeeded: resolvedServiceNeeded,
      secondaryServiceNeeded: resolvedSecondaryServiceNeeded,
      monthlyBudget: resolvedMonthlyBudget,
      primaryGoal: resolvedPrimaryGoal,
      expectedTimeline: 'Immediate (Next 7 days)',
      name,
      email,
      phone: phone.trim() || 'Not Provided',
      websiteUrl: websiteUrl || 'N/A',
      isPriority: isHighPriority,
      status: 'STRATEGY_SCHEDULED'
    };

    setSubmittedLead(newLead);
    onLeadCaptured(newLead);
    setIsSubmitted(true);

    // Save lead to Firebase Firestore
    saveLeadToFirestore(newLead).catch((err) => console.warn('Firestore lead save warning:', err));

    // 1. Automatically generate and download PDF proposal
    generatePDFProposal(newLead);

    // 2. Automatically dispatch & redirect to WhatsApp with prefilled message
    handleWhatsAppTrigger(newLead);
  };

  const resetAndClose = () => {
    setStep(1);
    setIsSubmitted(false);
    setSubmittedLead(null);
    setCustomIndustry('');
    setCustomServiceNeeded('');
    setCustomSecondaryServiceNeeded('');
    setCustomMonthlyBudget('');
    setCustomPrimaryGoal('');
    onClose();
  };

  return (
    <div 
      data-lenis-prevent
      data-lenis-prevent-touch
      onClick={resetAndClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto overscroll-contain animate-in fade-in duration-200"
    >
      <div 
        data-lenis-prevent
        data-lenis-prevent-touch
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-[#121212] border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-red-950/30 my-auto max-h-[90vh] overflow-y-auto overscroll-contain"
      >
        
        {/* Close Button */}
        <button
          onClick={resetAndClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer z-20"
        >
          ✕
        </button>

        {/* Header & Step Indicator */}
        {!isSubmitted && (
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs text-neutral-400 mb-2">
              <span className="font-bold text-[#FF002B] uppercase tracking-wider">
                Step {step} of {totalSteps}
              </span>
              <span className="text-neutral-500 font-medium">⚡ Instant Strategy Dispatch & PDF Proposal</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#B3001E] to-[#FF002B] transition-all duration-300 shadow-[0_0_10px_#FF002B]"
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* STEP 1: BUSINESS & SERVICE NEED */}
        {step === 1 && !isSubmitted && (
          <div className="space-y-5 animate-in fade-in duration-300">
            <div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tight">
                Step 1: Brand & Service Need
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                Tell us about your company and what core growth service you require.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-neutral-300 mb-1.5 uppercase tracking-wider">
                    Company / Brand Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Velvet & Co."
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-300 mb-1.5 uppercase tracking-wider">
                    Website / Handle (Optional)
                  </label>
                  <input
                    type="url"
                    placeholder="https://yourbrand.com"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-300 mb-1.5 uppercase tracking-wider">
                  Industry Sector
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {['E-commerce', 'SaaS', 'Healthcare', 'Real Estate', 'Education', 'Finance', 'Hospitality', 'Startups', 'Others'].map((ind) => (
                    <button
                      key={ind}
                      type="button"
                      onClick={() => setIndustry(ind)}
                      className={`p-2.5 rounded-xl border text-xs font-semibold text-center transition-all cursor-pointer ${
                        industry === ind
                          ? 'bg-[#FF002B] border-[#FF002B] text-white shadow-md'
                          : 'bg-[#1A1A1A] border-neutral-800 text-neutral-300 hover:border-neutral-700'
                      }`}
                    >
                      {ind}
                    </button>
                  ))}
                </div>
                {industry === 'Others' && (
                  <div className="mt-2.5 animate-in fade-in duration-200">
                    <label className="block text-[11px] font-semibold text-neutral-400 mb-1">
                      Specify Custom Industry Sector *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Automotive, Fashion, Logistics, Beauty..."
                      value={customIndustry}
                      onChange={(e) => setCustomIndustry(e.target.value)}
                      className="w-full bg-[#1A1A1A] border border-[#FF002B]/60 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-neutral-300 mb-1.5 uppercase tracking-wider">
                    Primary Service Needed *
                  </label>
                  <select
                    value={serviceNeeded}
                    onChange={(e) => setServiceNeeded(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#FF002B]"
                  >
                    <option value="Performance Marketing (Meta & Google Ads)">Performance Marketing (Meta & Google Ads)</option>
                    <option value="Websites & High-Converting Funnels">Websites & High-Converting Funnels (Shopify/WP)</option>
                    <option value="Brand Strategy & Ad Creatives">Brand Strategy & Ad Creatives</option>
                    <option value="Social Media & Organic Content">Social Media & Organic Content Growth</option>
                    <option value="Email & WhatsApp Automation">Email & WhatsApp Drip Automation</option>
                    <option value="Full 1-Lakh Growth Stack (All-Inclusive)">Full 1-Lakh Growth Stack (All-Inclusive)</option>
                    <option value="Others">Others (Specify Custom Service)</option>
                  </select>
                  {serviceNeeded === 'Others' && (
                    <div className="mt-2 animate-in fade-in duration-200">
                      <label className="block text-[11px] font-semibold text-neutral-400 mb-1">
                        Specify Custom Primary Service *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. SEO, Influencer Marketing, App Growth..."
                        value={customServiceNeeded}
                        onChange={(e) => setCustomServiceNeeded(e.target.value)}
                        className="w-full bg-[#1A1A1A] border border-[#FF002B]/60 rounded-xl px-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-300 mb-1.5 uppercase tracking-wider">
                    Secondary Service (Optional)
                  </label>
                  <select
                    value={secondaryServiceNeeded}
                    onChange={(e) => setSecondaryServiceNeeded(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#FF002B]"
                  >
                    <option value="None (Primary Service Only)">None (Primary Service Only)</option>
                    <option value="Performance Marketing (Meta & Google Ads)">Performance Marketing (Meta & Google Ads)</option>
                    <option value="Websites & High-Converting Funnels">Websites & High-Converting Funnels (Shopify/WP)</option>
                    <option value="Brand Strategy & Ad Creatives">Brand Strategy & Ad Creatives</option>
                    <option value="Social Media & Organic Content">Social Media & Organic Content Growth</option>
                    <option value="Email & WhatsApp Automation">Email & WhatsApp Drip Automation</option>
                    <option value="Full 1-Lakh Growth Stack (All-Inclusive)">Full 1-Lakh Growth Stack (All-Inclusive)</option>
                    <option value="Others">Others (Specify Custom Service)</option>
                  </select>
                  {secondaryServiceNeeded === 'Others' && (
                    <div className="mt-2 animate-in fade-in duration-200">
                      <label className="block text-[11px] font-semibold text-neutral-400 mb-1">
                        Specify Custom Secondary Service
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Video Editing, UI/UX Redesign..."
                        value={customSecondaryServiceNeeded}
                        onChange={(e) => setCustomSecondaryServiceNeeded(e.target.value)}
                        className="w-full bg-[#1A1A1A] border border-[#FF002B]/60 rounded-xl px-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                disabled={!companyName.trim()}
                onClick={() => setStep(2)}
                className="px-6 py-3 rounded-full bg-[#FF002B] hover:bg-[#B3001E] disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shadow-md shadow-red-950/40"
              >
                <span>Continue to Step 2</span>
                <span>&rarr;</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: BUDGET & CONTACT INFORMATION */}
        {step === 2 && !isSubmitted && (
          <div className="space-y-5 animate-in fade-in duration-300">
            <div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tight">
                Step 2: Budget & Contact Details
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                Completing this step will automatically generate your PDF Proposal & dispatch lead details to WhatsApp and Email.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-neutral-300 mb-1.5 uppercase tracking-wider">
                    Monthly Marketing Budget
                  </label>
                  <select
                    value={monthlyBudget}
                    onChange={(e) => setMonthlyBudget(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#FF002B]"
                  >
                    <option value="Under ₹25,000">Under ₹25,000 / mo</option>
                    <option value="₹25,000 - ₹50,000">₹25,000 - ₹50,000 / mo</option>
                    <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000 / mo (Most Popular)</option>
                    <option value="₹1,00,000+ (1-Lakh System)">₹1,00,000+ / mo (Enterprise Stack)</option>
                    <option value="Others">Others / Custom Budget</option>
                  </select>
                  {monthlyBudget === 'Others' && (
                    <div className="mt-2 animate-in fade-in duration-200">
                      <label className="block text-[11px] font-semibold text-neutral-400 mb-1">
                        Specify Custom Monthly Budget
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. ₹15,000 / mo or Custom Performance Model"
                        value={customMonthlyBudget}
                        onChange={(e) => setCustomMonthlyBudget(e.target.value)}
                        className="w-full bg-[#1A1A1A] border border-[#FF002B]/60 rounded-xl px-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-300 mb-1.5 uppercase tracking-wider">
                    Primary Business Goal
                  </label>
                  <select
                    value={primaryGoal}
                    onChange={(e) => setPrimaryGoal(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#FF002B]"
                  >
                    <option value="Increase ROAS & Scale Revenue">Increase ROAS & Scale Revenue</option>
                    <option value="Lower Customer Acquisition Cost (CAC)">Lower Customer Acquisition Cost (CAC)</option>
                    <option value="Generate High-Intent Qualified Leads">Generate High-Intent Qualified Leads</option>
                    <option value="Launch New Brand / Product Line">Launch New Brand / Product Line</option>
                    <option value="Others">Others (Specify Custom Goal)</option>
                  </select>
                  {primaryGoal === 'Others' && (
                    <div className="mt-2 animate-in fade-in duration-200">
                      <label className="block text-[11px] font-semibold text-neutral-400 mb-1">
                        Specify Custom Business Goal
                      </label>
                      <input
                        type="text"
                        placeholder="Describe your target milestone or KPI..."
                        value={customPrimaryGoal}
                        onChange={(e) => setCustomPrimaryGoal(e.target.value)}
                        className="w-full bg-[#1A1A1A] border border-[#FF002B]/60 rounded-xl px-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-300 mb-1 uppercase tracking-wider">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-neutral-300 mb-1 uppercase tracking-wider">
                    Work Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="rahul@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-300 mb-1 uppercase tracking-wider">
                    WhatsApp / Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    placeholder="Enter phone number (Optional)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
                  />
                </div>
              </div>
            </div>

                        {errorMsg && (
              <div className="text-[#FF002B] text-xs font-bold mt-2">
                {errorMsg}
              </div>
            )}

            <div className="pt-2 flex justify-between items-center">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs text-neutral-400 hover:text-white"
              >
                &larr; Back
              </button>
              <button
                disabled={!name.trim() || !email.trim()}
                onClick={handleFinalSubmission}
                className="px-7 py-3.5 rounded-full bg-[#FF002B] hover:bg-[#B3001E] disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_20px_rgba(255,0,43,0.5)]"
              >
                Submit Strategy Request & Download PDF &rarr;
              </button>
            </div>
          </div>
        )}

        {/* FINAL SUCCESS SCREEN */}
        {isSubmitted && (
          <div className="space-y-6 text-center animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center text-3xl mx-auto shadow-lg shadow-emerald-950/50">
              ✓
            </div>

            <div>
              <h3 className="text-3xl font-black text-white uppercase tracking-tight">
                Strategy Request Dispatched!
              </h3>
              <p className="text-xs text-neutral-300 mt-2 max-w-md mx-auto leading-relaxed">
                Your proposal PDF has been generated and downloaded. Lead details have been prepared for <strong className="text-emerald-400">+91 62045 78382 (WhatsApp)</strong> and <strong className="text-white">adshipdigitalagency@gmail.com</strong>.
              </p>
            </div>

            <div className="bg-[#1A1A1A] p-5 rounded-2xl border border-neutral-800 text-left space-y-2 text-xs">
              <div className="text-neutral-400">📋 <strong>Company:</strong> {submittedLead?.companyName}</div>
              <div className="text-neutral-400">👤 <strong>Client Name:</strong> {submittedLead?.name}</div>
              <div className="text-neutral-400">📧 <strong>Work Email:</strong> {submittedLead?.email}</div>
              <div className="text-neutral-400">📱 <strong>WhatsApp Number:</strong> {submittedLead?.phone}</div>
              <div className="text-neutral-400">🎯 <strong>Primary Service:</strong> {submittedLead?.serviceNeeded}</div>
              <div className="text-neutral-400">⚡ <strong>Secondary Service:</strong> {submittedLead?.secondaryServiceNeeded || 'None'}</div>
              <div className="text-neutral-400">💰 <strong>Monthly Budget:</strong> {submittedLead?.monthlyBudget}</div>
            </div>

            {/* WhatsApp Auto-Redirect Banner Callout */}
            <div className="my-5 p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 shadow-lg text-left flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0 text-lg shadow-inner">
                💬
              </div>
              <div>
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                  <span>WhatsApp Auto-Redirect Active</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                </h4>
                <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                  WhatsApp has been opened with your pre-filled strategy brief ready to send directly to <strong>+91 62045 78382</strong>. If your browser blocked popups, click the button below to send immediately!
                </p>
              </div>
            </div>

            {/* Manual Dispatch Controls */}
            <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
              {submittedLead && (
                <>
                  <button
                    onClick={() => handleWhatsAppTrigger(submittedLead)}
                    className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_25px_rgba(16,185,129,0.5)] border border-emerald-400/40 hover:scale-105"
                  >
                    <span>💬 Open WhatsApp (+91 62045 78382)</span>
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  </button>

                  <button
                    onClick={() => handleEmailTrigger(submittedLead, false)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#FF002B] hover:bg-[#D60024] text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-red-950/50"
                  >
                    <span>Send via Default Email App</span>
                    <span>✉️</span>
                  </button>

                  <button
                    onClick={() => handleEmailTrigger(submittedLead, true)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-950/50"
                  >
                    <span>Open in Gmail Web</span>
                    <span>🌐</span>
                  </button>

                  <button
                    onClick={() => generatePDFProposal(submittedLead)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer border border-neutral-700"
                  >
                    <span>Download PDF Proposal</span>
                    <span>📄</span>
                  </button>
                </>
              )}
            </div>

            <div>
              <button
                onClick={resetAndClose}
                className="px-6 py-2.5 rounded-full bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-neutral-400 hover:text-white text-xs font-bold cursor-pointer"
              >
                Close & Return
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};


