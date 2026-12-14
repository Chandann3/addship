import { IndustryPlaybook } from '../types';

export const INDUSTRIES_DATA: IndustryPlaybook[] = [
  {
    id: 'ecommerce',
    name: 'E-commerce & D2C',
    iconName: 'ShoppingBag',
    title: 'Performance Marketing for E-commerce Brands',
    heroDesc: 'Scale your D2C brand profitably with high-ROAS Meta Ads, Google Shopping campaigns, Shopify CRO, and automated WhatsApp retention flows.',
    commonChallenges: [
      'High Customer Acquisition Costs (CAC) eating up product margins',
      'High cart abandonment rate (75%+) on mobile checkout',
      'Ad creative fatigue requiring constant fresh video hooks',
      'Inaccurate pixel tracking due to iOS privacy updates'
    ],
    servicesOffered: [
      'Meta Advantage+ Shopping Campaigns',
      'Google Performance Max & Shopping Ads',
      'Shopify Store Speed & CRO Optimization',
      'Klaviyo Email & WhatsApp Abandoned Cart Flows'
    ],
    sampleResult: '3.8x Average ROAS · 48% Lower CAC · +210% E-commerce Revenue',
    faqs: [
      { question: 'What e-commerce platforms do you support?', answer: 'We specialize in Shopify, Shopify Plus, WooCommerce, and custom headless e-commerce builds.' },
      { question: 'How do you handle tracking after iOS privacy changes?', answer: 'We implement Meta Conversions API (CAPI) server-side tracking paired with First-Party UTM parameters for 99.8% tracking accuracy.' }
    ]
  },
  {
    id: 'saas',
    name: 'SaaS & Tech Startups',
    iconName: 'Cpu',
    title: 'Digital Marketing for SaaS Companies',
    heroDesc: 'Accelerate Monthly Recurring Revenue (MRR), generate high-intent B2B demo calls, and lower Payback Period with precision growth marketing.',
    commonChallenges: [
      'Low landing page conversion rate from cold Google ad traffic',
      'Unqualified free trial users who never convert to paid subscribers',
      'High churn rates and long B2B sales cycles'
    ],
    servicesOffered: [
      'High-Intent Google Search Ads (Competitor Bidding)',
      'B2B Demo Request Funnel & Interactive Calculator Builds',
      'LinkedIn Thought Leadership & Lead Gen Forms',
      'Retargeting & Automated Onboarding Email Sequences'
    ],
    sampleResult: '480+ B2B Demo Calls · ₹1,250 Cost Per Demo · 4.8% Funnel Conv. Rate',
    faqs: [
      { question: 'Can you target specific B2B job titles?', answer: 'Yes! We run targeted LinkedIn Ads and Google Search campaigns targeting decision-makers (CTOs, CMOs, CEOs, Founders).' }
    ]
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Clinics',
    iconName: 'Activity',
    title: 'SEO & Performance Marketing for Healthcare Businesses',
    heroDesc: 'Fill clinic appointment calendars, attract high-value treatment patients, and build local medical authority with compliant, high-trust campaigns.',
    commonChallenges: [
      'High appointment no-show rates (up to 40-50%)',
      'Strict medical ad policy compliance on Meta & Google',
      'High competition for local "doctor near me" search queries'
    ],
    servicesOffered: [
      'Google Local Search Ads & Map Pack SEO',
      'Compliant Before/After Patient Transformation Ads',
      'WhatsApp Automated Appointment Confirmation & Reminders',
      'High-Trust Clinic Landing Pages with Doctor Credentials'
    ],
    sampleResult: '350+ Monthly Consultations · 88% Show-up Rate · 3 Branch Expansion',
    faqs: [
      { question: 'Are your ads compliant with medical advertising regulations?', answer: '100% compliant. We strictly follow Meta and Google Healthcare & Medicines policies to prevent ad rejections.' }
    ]
  },
  {
    id: 'realestate',
    name: 'Real Estate & Property',
    iconName: 'Building',
    title: 'Digital Marketing for Real Estate Companies',
    heroDesc: 'Capture verified HNI buyers, drive high-converting property site visits, and build an exclusive luxury property booking pipeline.',
    commonChallenges: [
      'Junk lead submissions on social media with fake or unreachable phone numbers',
      'Unqualified buyers who lack budget or financing approval',
      'High ad spend wasted on generic geographical targeting'
    ],
    servicesOffered: [
      'OTP-Verified Lead Qualification Funnels',
      'Hyper-Local Micro-Targeting (Pin code level HNI targeting)',
      'Aerial Video Ads & 3D Walkthrough Landing Pages',
      'Automated WhatsApp Brochure Delivery Engine'
    ],
    sampleResult: '₹8.5 Cr Sales Pipeline · 145 HNI Site Visits · 0% Invalid Numbers',
    faqs: [
      { question: 'How do you stop fake lead form submissions?', answer: 'We replace basic instant lead forms with custom web funnels that require OTP SMS verification before booking a site visit.' }
    ]
  },
  {
    id: 'education',
    name: 'Education & EdTech',
    iconName: 'GraduationCap',
    title: 'Growth Marketing for Education & Institutes',
    heroDesc: 'Drive student enrollments, webinar registrations, and course sales with high-volume lead funnels and retargeting automation.',
    commonChallenges: [
      'High cost per student enrollment',
      'Low webinar attendance rates from registered leads',
      'Seasonal enrollment spikes requiring rapid ad scaling'
    ],
    servicesOffered: [
      'High-Converting Webinar & Counseling Landing Pages',
      'WhatsApp Live Webinar Broadcast Reminders',
      'Meta & YouTube Video Ads featuring Alumni Stories',
      'Retargeting Funnels for Free Trial / Demo Class Bookings'
    ],
    sampleResult: '1,200+ Student Enrollments · 62% Webinar Attendance Rate · 4.1x ROAS',
    faqs: [
      { question: 'Do you help with lead nurture campaigns?', answer: 'Yes! We build automated WhatsApp and email nurture sequences that follow up with leads until enrollment.' }
    ]
  },
  {
    id: 'finance',
    name: 'Finance & Fintech',
    iconName: 'DollarSign',
    title: 'Performance Marketing for Financial Services',
    heroDesc: 'Scale loan applications, wealth advisory clients, and investment sign-ups with secure, high-trust acquisition systems.',
    commonChallenges: [
      'Building consumer trust in digital financial products',
      'High CAC in competitive keyword auctions',
      'Strict regulatory compliance and KYC lead routing'
    ],
    servicesOffered: [
      'High-Trust Financial Landing Pages',
      'Google Search Intent Domination',
      'Lead Qualification & Credit-Score Filter Funnels',
      'Automated Lead Distribution to Sales Advisors'
    ],
    sampleResult: '4.5x Pipeline ROI · ₹420 Cost Per Qualified Application',
    faqs: [
      { question: 'Can you integrate leads into our custom CRM?', answer: 'Yes, we integrate seamlessly with Salesforce, HubSpot, Zoho, and custom webhooks.' }
    ]
  },
  {
    id: 'hospitality',
    name: 'Hospitality & Travel',
    iconName: 'Compass',
    title: 'Digital Growth for Hotels, Resorts & Fine Dining',
    heroDesc: 'Drive direct commission-free room bookings, venue event inquiries, and luxury dining reservations.',
    commonChallenges: [
      'High commission fees paid to third-party OTA platforms (20%+)',
      'Low seasonal booking occupancy during off-peak months',
      'Weak visual branding on social media'
    ],
    servicesOffered: [
      'Direct Booking Engine Landing Page Optimization',
      'Cinematic Meta & Instagram Reel Ads',
      'Seasonal Promotional Campaigns & Influencer Strategy',
      'Google Hotel Ads & Local SEO'
    ],
    sampleResult: '+185% Direct Bookings · -22% OTA Commission Expense',
    faqs: [
      { question: 'How do you increase direct bookings over OTAs?', answer: 'We offer exclusive direct-booking perks (e.g. free breakfast/late checkout) highlighted through targeted retargeting ads.' }
    ]
  },
  {
    id: 'startups',
    name: 'Early-Stage Startups',
    iconName: 'Rocket',
    title: 'Growth Marketing for Ambitious Startups',
    heroDesc: 'Go from 0 to 1 rapidly. Validate product-market fit, execute quick-turnaround GTM campaigns, and acquire early adopters fast.',
    commonChallenges: [
      'Limited budget requiring maximum capital efficiency',
      'Need for fast data validation before investor seed rounds',
      'Unrefined value proposition and positioning'
    ],
    servicesOffered: [
      'Go-To-Market (GTM) Launch System',
      'Rapid Creative & Headline A/B Testing',
      'Lean High-Speed Landing Page Builds',
      'Investor-Ready Growth Metrics Dashboard'
    ],
    sampleResult: '0 to 5,000 Users in 30 Days · Proven Unit Economics',
    faqs: [
      { question: 'Do you offer flexible startup growth packages?', answer: 'Yes! Our Starter and Growth packages are designed specifically for agile, venture-backed or bootstrapped startups.' }
    ]
  },
  {
    id: 'fitness',
    name: 'Gym & Fitness',
    iconName: 'Dumbbell',
    title: 'Growth Marketing for Fitness Centers',
    heroDesc: 'Pack your classes and increase gym memberships with hyper-local targeted advertising and proven lead generation funnels.',
    commonChallenges: [
      'High member churn rates and seasonal drops',
      'Intense local competition driving up acquisition costs',
      'Low conversion from free trials to paid memberships'
    ],
    servicesOffered: [
      'Hyper-Local Meta & Google Lead Gen Ads',
      'Automated SMS & Email Follow-up Sequences',
      'High-Converting Free Trial Landing Pages',
      'Member Retention & Referral Campaigns'
    ],
    sampleResult: '480+ New Memberships · 310% Growth · 7-Day VIP Funnel',
    faqs: [
      { question: 'How do you target potential gym members?', answer: 'We use radius targeting and behavioral data on Meta and Google to reach fitness enthusiasts actively looking for a gym in your area.' }
    ]
  }
];
