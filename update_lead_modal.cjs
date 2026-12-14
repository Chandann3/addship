const fs = require('fs');
let content = fs.readFileSync('src/components/LeadQualificationModal.tsx', 'utf8');

// Imports
content = content.replace("import { saveLeadToFirestore } from '../lib/firebase';", 
`import { saveLeadToFirestore } from '../lib/firebase';
import { z } from 'zod';`);

// Captcha & Honeypot state
const stateToAdd = `
  const [submittedLead, setSubmittedLead] = useState<LeadSubmission | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Security: Captcha & Honeypot
  const [botField, setBotField] = useState(''); // honeypot
  const [captchaNum1, setCaptchaNum1] = useState(0);
  const [captchaNum2, setCaptchaNum2] = useState(0);
  const [userCaptcha, setUserCaptcha] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  React.useEffect(() => {
    setCaptchaNum1(Math.floor(Math.random() * 10) + 1);
    setCaptchaNum2(Math.floor(Math.random() * 10) + 1);
  }, [isOpen]);
`;
content = content.replace(
  "  const [submittedLead, setSubmittedLead] = useState<LeadSubmission | null>(null);\n  const [isSubmitted, setIsSubmitted] = useState(false);", 
  stateToAdd
);

// handleFinalSubmission changes
const newHandleSubmit = `
  const handleFinalSubmission = () => {
    // 1. Honeypot check
    if (botField) {
      // Silently fail for bots
      setIsSubmitted(true);
      return;
    }

    // 2. Rate limiting check (e.g., 60 seconds)
    const lastSubmitTime = localStorage.getItem('last_lead_submit');
    if (lastSubmitTime && Date.now() - parseInt(lastSubmitTime) < 60000) {
      setErrorMsg('You are submitting too fast. Please wait a minute.');
      return;
    }

    // 3. Captcha check
    if (parseInt(userCaptcha) !== captchaNum1 + captchaNum2) {
      setErrorMsg('Incorrect math verification. Please try again.');
      return;
    }

    // 4. Zod Validation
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
      if (e instanceof z.ZodError) {
        setErrorMsg(e.errors[0].message);
        return;
      }
    }

    localStorage.setItem('last_lead_submit', Date.now().toString());
    const resolvedIndustry = industry === 'Others' ? (customIndustry.trim() ? \`Others (\${customIndustry.trim()})\` : 'Others') : industry;
`;
content = content.replace(
  "  const handleFinalSubmission = () => {\n    const resolvedIndustry = industry === 'Others' ? (customIndustry.trim() ? `Others (${customIndustry.trim()})` : 'Others') : industry;", 
  newHandleSubmit
);

// Add to step 2 render
const step2Fields = `
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Company / Website URL</label>
                <input
                  type="text"
                  placeholder="https://example.com"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
                />
              </div>
              
              {/* Security: Honeypot */}
              <div style={{ display: 'none' }}>
                <input type="text" name="bot_field" value={botField} onChange={e => setBotField(e.target.value)} />
              </div>

              {/* Security: Math Captcha */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Verification: What is {captchaNum1} + {captchaNum2}?</label>
                <input
                  type="number"
                  required
                  placeholder="Answer"
                  value={userCaptcha}
                  onChange={(e) => setUserCaptcha(e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
                />
              </div>

              {errorMsg && (
                <div className="text-[#FF002B] text-xs font-bold mt-2">
                  {errorMsg}
                </div>
              )}
`;

content = content.replace(
  `              <div className="space-y-1">
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Company / Website URL</label>
                <input
                  type="text"
                  placeholder="https://example.com"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
                />
              </div>`,
  step2Fields
);

fs.writeFileSync('src/components/LeadQualificationModal.tsx', content);
