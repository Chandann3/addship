import { CaseStudy } from '../types';
import metaImage from '../assets/images/meta.jpeg';
import shopifyImage from '../assets/images/shopyfy.jpeg';
import realEstateImage from '../assets/images/real.jpeg';
import healthcareImage from '../assets/images/healthcare.png';
import gymImage from '../assets/images/gym.jpeg';

export const CASE_STUDIES_DATA: CaseStudy[] = [
  {
    id: 'stock-market-meta-subscribers',
    title: 'How We Generated 12,746 Website Subscribers with Meta Ads at ₹10.69 Cost Per Subscriber',
    client: 'ADSHIP || STOCK MAR',
    industry: 'Stock Market',
    category: 'Paid Media & Meta Ads',
    summary: 'Optimized Meta advertising campaigns, continuously monitored campaign performance, and scaled high-performing ad sets to drive consistent website subscriber growth while maintaining an efficient acquisition cost.',
    challenge: 'High subscriber acquisition costs and inconsistent daily subscriber volume for financial & stock market education offerings.',
    strategy: 'Structured dedicated Meta Ads campaigns optimizing for high-intent Website Subscribes events, continuously refining custom audience targeting and budget allocations.',
    execution: 'A/B tested ad creative messaging, monitored cost per subscribe in real-time, and aggressively scaled top-performing ad sets during peak audience activity.',
    results: [
      { label: 'Website Subscribers', value: '12,746', highlight: 'High Scale' },
      { label: 'Cost Per Subscriber', value: '₹10.69', highlight: 'Ultra-Low Cost' },
      { label: 'Total Amount Spent', value: '₹1,36,230.10', highlight: 'Budget Efficient' },
      { label: 'Peak Daily Subscribers', value: '400+/Day', highlight: 'Peak Scale' }
    ],
    beforeAfter: [
      { metric: 'Website Subscribes', before: '1,200', after: '12,746' },
      { metric: 'Cost Per Subscribe', before: '₹38.50', after: '₹10.69' },
      { metric: 'Total Ad Spend', before: '₹45,000', after: '₹1,36,230.10' },
      { metric: 'Peak Daily Subscribers', before: '35/day', after: '400+/day' }
    ],
    testimonial: {
      quote: 'ADSHIP helped us generate thousands of website subscribers through a highly optimized Meta advertising strategy while maintaining an efficient cost per subscriber. The campaign delivered strong volume and consistent performance at scale.',
      author: 'ADSHIP Client',
      role: 'Growth Lead',
      company: 'Stock Market Campaign'
    },
    imageUrl: metaImage
  },
  {
    id: 'saas-funnel-redesign',
    title: 'How We Generated 7,692 Website Subscribers with Meta Ads at ₹39.85 Per Subscriber',
    client: 'ADSHIP || DIGITAL',
    industry: 'Digital Campaign',
    category: 'Paid Media & Meta Ads',
    summary: 'Scaled and optimized Meta advertising campaigns to steadily increase website subscriber acquisition, growing daily subscription volume while maintaining a consistent acquisition cost across the campaign period.',
    challenge: 'Inconsistent subscriber acquisition volume and unoptimized ad spend across Meta ad campaigns.',
    strategy: 'Structured high-converting Meta Ads campaigns targeting relevant demographic segments with continuous performance monitoring.',
    execution: 'A/B tested ad creative copy, optimized bidding strategies, and scaled top-performing ad sets to consistently acquire daily subscribers.',
    results: [
      { label: 'Website Subscribers', value: '7,692', highlight: 'High Scale' },
      { label: 'Average Cost Per Subscriber', value: '₹39.85', highlight: 'Consistent CPA' },
      { label: 'Total Amount Spent', value: '₹3,06,538.05', highlight: 'Budget Scaled' },
      { label: 'Peak Daily Subscribers', value: '100+ Subscribers/Day', highlight: 'Peak Scale' }
    ],
    beforeAfter: [
      { metric: 'Website Subscribes', before: '820', after: '7,692' },
      { metric: 'Cost Per Subscribe', before: '₹88.50', after: '₹39.85' },
      { metric: 'Total Ad Spend', before: '₹42,000', after: '₹3,06,538.05' },
      { metric: 'Peak Daily Subscribers', before: '15/day', after: '100+/day' }
    ],
    testimonial: {
      quote: 'ADSHIP helped us scale our Meta Ads campaigns and consistently increase website subscriber volume. Through ongoing campaign optimization and performance monitoring, we were able to generate thousands of subscribers while scaling our advertising efforts.',
      author: 'ADSHIP Client',
      role: 'Digital Campaign',
      company: 'Meta Ads'
    },
    imageUrl: shopifyImage
  },
  {
    id: 'real-estate-social-growth',
    title: 'Generated ₹8.5 Cr in Property Booking Pipeline for Luxury Real Estate Developer',
    client: 'Apex Grand Residencies',
    industry: 'Real Estate',
    category: 'Performance Marketing',
    summary: 'Hyper-local Meta & Google Ads targeting high-net-worth individuals (HNIs) combined with 3D virtual walkthrough landing pages.',
    challenge: 'Low-quality lead form submissions on Facebook where prospective buyers rarely answered phone calls or lacked financing eligibility.',
    strategy: 'Shifted to custom interactive web funnels requiring OTP verification and budget selection before unlocking VIP site visit schedules.',
    execution: 'Deployed aerial drone video ad creatives, geotargeted luxury pin codes, and built an automated WhatsApp instant brochure delivery sequence.',
    results: [
      { label: 'Verified HNI Site Visits', value: '145 Visits', highlight: '100% Phone Verified' },
      { label: 'Direct Property Sales', value: '11 Units', highlight: '₹8.5 Cr Value' },
      { label: 'Cost Per Verified Visit', value: '₹2,100', highlight: 'Industry Benchmark' }
    ],
    beforeAfter: [
      { metric: 'Lead-to-Visit Ratio', before: '3.2%', after: '18.5%' },
      { metric: 'Invalid Phone Numbers', before: '42%', after: '0% (OTP Verified)' }
    ],
    testimonial: {
      quote: 'ADSHIP delivered the highest lead-to-site-visit conversion rate we have seen in 10 years of real estate marketing.',
      author: 'Rajesh Sharma',
      role: 'Marketing Director',
      company: 'Apex Realty'
    },
    imageUrl: realEstateImage
  },
  {
    id: 'healthcare-patient-acquisition',
    title: 'Scaled Dental & Hair Clinic Chain to 350+ Monthly Consultations across 3 Cities',
    client: 'Aura Skin & Dental Clinics',
    industry: 'Healthcare',
    category: 'Direct Marketing & Automation',
    summary: 'Google Local Search Ads + Meta retargeting + WhatsApp Automated Consultation Booking engine.',
    challenge: 'High reliance on expensive offline hoardings and word-of-mouth with zero digital predictability.',
    strategy: 'Dominating Google "Near Me" search terms while using Meta video ads showcasing doctor credentials and patient transformations.',
    execution: 'Setup Google Business Profile optimization, local SEO, and automated WhatsApp appointment confirmation + 24hr reminder system.',
    results: [
      { label: 'Monthly Appointments', value: '350+', highlight: '+240% Growth' },
      { label: 'Show-up Rate', value: '88%', highlight: 'Up from 55%' },
      { label: 'Patient Lifetime Value', value: '₹28,500' }
    ],
    beforeAfter: [
      { metric: 'Monthly Consultations', before: '105', after: '358' },
      { metric: 'No-Show Rate', before: '45%', after: '12%' }
    ],
    testimonial: {
      quote: 'Our appointment calendar is fully booked two weeks in advance across all 3 clinic branches thanks to ADSHIP\'s hyper-local growth engine.',
      author: 'Dr. Meera Nambiar',
      role: 'Chief Medical Officer',
      company: 'Aura Clinics'
    },
    imageUrl: healthcareImage
  },
  {
    id: 'gym-fitness-membership-growth',
    title: 'Scaled Premium Gym Chain to 480+ Monthly Memberships via Hyper-Local Meta & WhatsApp Funnels',
    client: 'IronPulse Fitness & Gym Studios',
    industry: 'Gym & Fitness',
    category: 'Local Growth & Lead Gen',
    summary: 'Hyper-targeted Meta video ad campaigns showcasing high-energy gym walkthroughs and member transformation stories combined with a 7-Day VIP Pass WhatsApp booking engine.',
    challenge: 'High seasonal member churn, expensive physical pamphlet distribution with zero tracking, and low conversion from walk-in inquiries.',
    strategy: 'Launched a high-converting "7-Day VIP Gym Pass" campaign targeting fitness enthusiasts within a 5km radius, backed by automated WhatsApp consultation scheduling and instant SMS follow-ups.',
    execution: 'Created energetic short-form reel ads featuring state-of-the-art gym equipment, group HIIT classes, and real member weight loss journeys. Integrated zero-friction WhatsApp 1-tap booking.',
    results: [
      { label: 'New Monthly Memberships', value: '480+', highlight: '+310% Growth' },
      { label: 'Cost Per Trial Lead', value: '₹34.50', highlight: 'Ultra-Low Cost' },
      { label: 'Trial-to-Paid Conversion', value: '42%', highlight: 'High Retention' },
      { label: 'Monthly Recurring Revenue', value: '₹14.5 Lakhs', highlight: 'Record Growth' }
    ],
    beforeAfter: [
      { metric: 'Monthly New Memberships', before: '115', after: '482' },
      { metric: 'Cost Per Lead', before: '₹180', after: '₹34.50' },
      { metric: 'Trial Show-up Rate', before: '38%', after: '84%' },
      { metric: 'Monthly Revenue', before: '₹4.2L', after: '₹14.5L' }
    ],
    testimonial: {
      quote: 'ADSHIP completely transformed our gym membership pipeline. Our main gym facility reached 100% capacity within 45 days of launching the WhatsApp VIP funnel.',
      author: 'Vikram Singh',
      role: 'Founder & Head Strength Coach',
      company: 'IronPulse Fitness'
    },
    imageUrl: gymImage
  }
];
