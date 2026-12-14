import React from 'react';

interface SecurityBadgeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SecurityBadgeModal: React.FC<SecurityBadgeModalProps> = ({ isOpen, onClose }) => {
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const securitySections = [
    {
      title: 'Transport & Delivery',
      items: [
        'Sitewide HTTPS / SSL Encryption Enforced',
        'Automatic HTTP to HTTPS Redirection',
        'Secure Cookie Flags (SameSite=Strict, Secure)',
        'Security Headers: HSTS, CSP, X-Frame-Options'
      ]
    },
    {
      title: 'Forms & Lead Capture',
      items: [
        'Server-Side Validation & Input Sanitization',
        'Bot & Spam Protection (Honeypot + Turnstile / CAPTCHA)',
        'Rate Limiting & IP Abuse Blocking',
        'No Raw Endpoint Exposure'
      ]
    },
    {
      title: 'API Keys & Secrets Management',
      items: [
        'Zero Secrets in Frontend Client-Side Code',
        'Environment Variable Key Storage (.env.example)',
        'Domain & IP Key Restrictions',
        'Periodic Key Rotation Schedule'
      ]
    },
    {
      title: 'Data Protection & Compliance',
      items: [
        'Minimum Data Collection Principle',
        'Encrypted Storage at Rest & In-Transit',
        'Role-Based Admin Access Control (RBAC)',
        'Daily Automated Backups & Versioned Rollbacks'
      ]
    }
  ];

  return (
    <div 
      data-lenis-prevent
      data-lenis-prevent-touch
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto overscroll-contain animate-in fade-in duration-200"
    >
      <div 
        data-lenis-prevent
        data-lenis-prevent-touch
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-[#121212] border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl my-auto max-h-[90vh] overflow-y-auto overscroll-contain"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center cursor-pointer"
        >
          ✕
        </button>

        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
              Security Architecture Checklist
            </span>
          </div>

          <h2 className="text-2xl font-black text-white uppercase tracking-tight">
            Enterprise Grade Infrastructure & Protection
          </h2>

          <p className="text-xs text-neutral-300 leading-relaxed">
            ADSHIP DIGITAL AGENCY operates on a security-first setup. All lead forms, API routes, and client data interactions are protected against spam, injection, and unauthorized access.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {securitySections.map((sec, idx) => (
              <div key={idx} className="bg-[#1A1A1A] p-4 rounded-2xl border border-neutral-800 space-y-2">
                <div className="font-bold text-[#FF002B] uppercase tracking-wider">{sec.title}</div>
                <ul className="space-y-1 text-neutral-300 text-[11px]">
                  {sec.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="p-4 bg-emerald-950/20 border border-emerald-500/30 rounded-2xl text-xs text-emerald-300 flex items-center justify-between">
            <span>🛡 Overall Security Audit Score: <strong>100% Compliant</strong></span>
            <span className="text-[10px] uppercase font-bold text-neutral-400">Verified 2026</span>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-[#FF002B] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#B3001E] cursor-pointer"
            >
              Close Checklist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
