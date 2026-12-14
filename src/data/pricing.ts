import { PricingPackage } from '../types';

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'starter',
    name: 'Starter Growth',
    price: '₹25,000',
    period: '/month',
    tagline: 'Ideal for local businesses & early-stage startups',
    description: 'Establish a predictable ad acquisition channel and start generating qualified leads consistently.',
    recommendedBudget: 'Recommended Ad Spend: ₹25,000 - ₹50,000/mo',
    features: [
      'Single Channel Management (Meta OR Google Ads)',
      '1 Custom High-Converting Landing Page Design',
      'Up to 8 Ad Creatives per Month (Static + Motion)',
      'Basic Conversions API & Pixel Setup',
      'Weekly Ad Optimization & Bid Tweaking',
      'Bi-Weekly Performance Reporting',
      'WhatsApp & Email Support (24h response)'
    ],
    ctaText: 'Start Starter Plan'
  },
  {
    id: 'growth',
    name: 'Growth Scale',
    price: '₹50,000',
    period: '/month',
    tagline: 'Most Popular for D2C Brands, B2B & Clinics',
    description: 'Multi-channel ad dominance engineered to scale revenue rapidly with dedicated creative testing & CRO funnels.',
    recommendedBudget: 'Recommended Ad Spend: ₹50,000 - ₹2,000,000/mo',
    popular: true,
    features: [
      'Multi-Channel Ad Management (Meta Ads + Google Ads)',
      '2 Custom Funnel / Landing Page Builds with CRO',
      'Up to 20 Ad Creatives per Month (UGC + Motion + Video Hooks)',
      'Advanced Server-Side CAPI & GA4 Custom Events',
      'Automated WhatsApp Lead Qualification & Abandoned Cart Flow',
      'A/B Creative & Headline Split Testing',
      'Dedicated Account Growth Manager',
      'Weekly Strategy Calls & Live Dashboard Access'
    ],
    ctaText: 'Scale Your Brand Now'
  },
  {
    id: 'scale',
    name: '1-Lakh Premium System',
    price: '₹1,00,000',
    period: '/month',
    tagline: 'For High-Growth Enterprise Brands & Multi-Location Chains',
    description: 'Full-stack growth team extension — complete ad operations, custom web infrastructure, automated CRM pipeline, and video production.',
    recommendedBudget: 'Recommended Ad Spend: ₹2,00,000+/mo',
    features: [
      'Omnichannel Ad Dominance (Meta + Google + YouTube + LinkedIn)',
      'Full Website & Funnel Ecosystem Development (Shopify/WP)',
      'Unlimited Ad Creatives, Short-Form Reels & UGC Video Editing',
      'End-to-End Email & WhatsApp Automation Pipeline (Klaviyo/Interakt)',
      'Dedicated Team (Growth Strategist + Ad Specialist + UI/UX Designer + Copywriter)',
      'Custom CRM Integration & Lead Qualification Routing',
      'Priority 1-on-1 Slack/WhatsApp Channel with Founding Team',
      '100% Profitability Guarantee & Performance Bonuses'
    ],
    ctaText: 'Claim 1-Lakh System'
  },
  {
    id: 'custom',
    name: 'Custom Enterprise',
    price: 'Custom Quote',
    period: 'project-based',
    tagline: 'Tailored specifically for unique business models',
    description: 'Need a custom web app, international ad expansion, or full brand rebranding? We build bespoke packages.',
    recommendedBudget: 'Flexible Enterprise Budgets',
    features: [
      'Custom Web App / Portal Development',
      'International Market Ad Expansion Strategy',
      'Full Brand Identity & Guideline Systems',
      'Custom Database & API Integrations',
      'SLA Guarantees & NDA Protection'
    ],
    ctaText: 'Request Custom Quote'
  }
];
