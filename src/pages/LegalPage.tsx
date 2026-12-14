import React from 'react';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'cookies';
}

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const titles = {
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    cookies: 'Cookie Policy'
  };

  return (
    <div className="py-16 bg-[#0D0D0D] text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <h1 className="text-3xl font-black text-white uppercase tracking-tight border-l-4 border-[#FF002B] pl-4">
          {titles[type]}
        </h1>

        <div className="bg-[#141414] border border-neutral-800 p-8 rounded-3xl text-xs text-neutral-300 leading-relaxed space-y-4">
          <p><strong>Effective Date:</strong> July 25, 2026</p>

          {type === 'privacy' && (
            <>
              <p>
                ADSHIP DIGITAL AGENCY ("we," "our," or "us") respects your privacy and is committed to protecting the personal information you share with us through our website and lead qualification forms.
              </p>
              <h3 className="font-bold text-white text-sm pt-2 uppercase">1. Data We Collect</h3>
              <p>
                When you fill out our 6-step lead qualification form or contact us, we collect your name, email address, phone number, company name, monthly marketing budget range, and business goals.
              </p>
              <h3 className="font-bold text-white text-sm pt-2 uppercase">2. How We Use Your Data</h3>
              <p>
                We use collected information solely to assess your business eligibility for our growth packages, schedule strategy calls on Google Meet / Zoom, send automated reminders, and provide requested performance marketing services. We never sell or distribute your data to third parties.
              </p>
              <h3 className="font-bold text-white text-sm pt-2 uppercase">3. Data Security</h3>
              <p>
                All data transfers are encrypted using SSL/HTTPS. Lead submissions are stored in secured database environments with strict role-based admin access control.
              </p>
            </>
          )}

          {type === 'terms' && (
            <>
              <p>
                By accessing or using the ADSHIP DIGITAL AGENCY website, you agree to comply with and be bound by these Terms & Conditions.
              </p>
              <h3 className="font-bold text-white text-sm pt-2 uppercase">1. Agency Services</h3>
              <p>
                ADSHIP DIGITAL AGENCY provides performance marketing, paid ad management (Meta & Google), website development, funnel engineering, and automated retention services as outlined in individual client agreements.
              </p>
              <h3 className="font-bold text-white text-sm pt-2 uppercase">2. Performance Guarantees</h3>
              <p>
                Any performance or ROAS guarantees are subject to the specific terms, baseline requirements, and ad spend thresholds defined in signed service contracts.
              </p>
            </>
          )}

          {type === 'cookies' && (
            <>
              <p>
                Our website uses essential and analytics cookies to optimize user experience, track campaign attribution, and measure conversion funnel completion.
              </p>
              <h3 className="font-bold text-white text-sm pt-2 uppercase">1. Analytics Cookies</h3>
              <p>
                We utilize Google Analytics 4 and Meta Conversions API (CAPI) first-party cookies to track ad performance and site traffic anonymized data.
              </p>
              <h3 className="font-bold text-white text-sm pt-2 uppercase">2. Managing Cookie Preferences</h3>
              <p>
                You may disable non-essential cookies via your browser settings at any time without impacting core site functionality.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
