import { Service } from '../types';

import servicePaidMediaImage from '../assets/images/meta.jpeg';
import serviceWebDesignImage from '../assets/images/funul.png';
import serviceRetentionImage from '../assets/images/we.jpeg';
import serviceProductImage from '../assets/images/digital product marketing.jpeg';
import serviceWebsiteImage from '../assets/images/website.jpeg';
import serviceBrandingImage from '../assets/images/branding social media.jpeg';

import serviceContentImage from '../assets/images/social media.webp';

export const SERVICES_DATA: Service[] = [
  {
    id: 'performance-marketing',
    category: 'Paid Media & Ads',
    title: 'Paid Media & Performance Ads',
    shortDesc: 'Hyper-targeted ad campaigns engineered for immediate ROAS, lower CAC, and predictable revenue scaling.',
    fullDesc: 'We don\'t run ads for vanity clicks. Our Performance Marketing system combines high-converting creative testing, scientific audience mapping, and automated bid strategies on Meta and Google Ads to deliver profitable growth.',
    iconName: 'TrendingUp',
    imageUrl: servicePaidMediaImage,
    problem: 'Businesses struggle with soaring Customer Acquisition Costs (CAC), ad fatigue, burned marketing budgets, and unmeasurable ad agency reports that don\'t translate into bottom-line revenue.',
    solution: 'ADSHIP implements a multi-channel growth engine. We pair high-converting dynamic creatives with deep pixel/conversion API tracking, custom landing page funnels, and aggressive scaling framework.',
    processSteps: [
      { title: '1. Audit & Benchmarking', desc: 'Deep-dive into historical ad data, account architecture, and pixel accuracy.' },
      { title: '2. Strategy & Funnel Mapping', desc: 'Architect custom multi-stage ad funnels (TOFU/MOFU/BOFU).' },
      { title: '3. Creative Production', desc: 'Design high-converting hook-heavy video and static ad assets.' },
      { title: '4. Campaign Launch', desc: 'Deploy laser-targeted campaigns with proper conversion tracking.' },
      { title: '5. Dynamic Optimization', desc: 'Daily bid tweaking, ad-set pruning, and budget reallocation.' },
      { title: '6. Transparent Reporting', desc: 'Live metrics dashboard and bi-weekly strategic calls.' }
    ],
    platforms: ['Facebook Ads', 'Instagram Ads', 'Meta Ads', 'Google Ads', 'YouTube Ads', 'LinkedIn Ads'],
    metrics: { roas: '3.8x Avg ROAS', lowerCpa: '48% Lower CPA', leadGrowth: '2.4x Lead Surge' },
    caseStudyId: 'ecommerce-fashion-scaling',
    faqs: [
      { question: 'What is the minimum ad spend required?', answer: 'We recommend a minimum monthly ad budget of ₹25,000 - ₹50,000 for meaningful testing and rapid statistical significance.' },
      { question: 'How quickly will we see results?', answer: 'Initial campaign setup takes 3-5 days. Optimization and baseline ROAS stabilization typically occur within the first 14 days of launch.' }
    ]
  },
  {
    id: 'web-funnel-design',
    category: 'Web & Funnel Design',
    title: 'Websites & High-Converting Funnels',
    shortDesc: 'Custom Shopify, WordPress, and high-converting landing pages built for speed, mobile supremacy, and maximum sales conversion.',
    fullDesc: 'Your ad campaign is only as good as the landing page it hits. We design high-speed, pixel-perfect websites and sales funnels engineered to convert cold ad traffic into paying customers.',
    iconName: 'Layout',
    imageUrl: serviceWebDesignImage,
    problem: 'Slow loading times, cluttered layouts, confusing navigation, and lack of clear conversion psychological triggers kill 90% of paid ad traffic before checkout.',
    solution: 'We build lightweight, conversion-rate-optimized (CRO) websites on Shopify, WordPress, and custom stacks with sub-second load speeds, sticky CTAs, social proof triggers, and friction-free checkout flows.',
    processSteps: [
      { title: '1. Conversion Architecture', desc: 'Wireframing user flows and copy mapping for maximum trust.' },
      { title: '2. UI/UX Design', desc: 'Dark-mode luxury aesthetic with high-contrast call-to-actions.' },
      { title: '3. High-Speed Development', desc: 'Clean mobile-first code with speed optimization.' },
      { title: '4. Tracking Integration', desc: 'Meta Pixel, Google Analytics 4, Hotjar/Clarity installation.' },
      { title: '5. A/B Testing & Launch', desc: 'Split testing headline variations and CTA placements.' },
      { title: '6. Handoff & Maintenance', desc: 'Full CMS training and 24/7 technical monitoring.' }
    ],
    platforms: ['Website Development', 'Landing Page Design', 'Funnel Building', 'Shopify Store Development', 'WordPress Website'],
    metrics: { roas: '4.8% Funnel Conv. Rate', lowerCpa: '3.5x Higher Conv. Rate', leadGrowth: '+180% Qualified Leads' },
    caseStudyId: 'saas-funnel-redesign',
    faqs: [
      { question: 'Do you build on Shopify and WordPress?', answer: 'Yes! We build custom Shopify e-commerce stores, flexible WordPress corporate sites, and standalone landing page funnels.' },
      { question: 'Is the website mobile-optimized?', answer: 'Over 80% of web traffic comes from smartphones. Every site we build is mobile-first, lighting-fast, and thumb-friendly.' }
    ]
  },
  {
    id: 'brand-creatives',
    category: 'Brand & Creatives',
    title: 'Brand Identity & Visual Creatives',
    shortDesc: 'Cinematic brand identities, high-converting ad graphics, and visual guidelines that demand market attention.',
    fullDesc: 'In a noisy digital world, design is your competitive moat. We craft iconic brand identities, logos, and high-impact ad creatives that stop the scroll and build instant brand authority.',
    iconName: 'Palette',
    imageUrl: serviceBrandingImage,
    problem: 'Boring, generic stock visuals that fail to capture customer attention on social feeds, leading to low click-through rates (CTR) and weak brand recall.',
    solution: 'We produce custom high-definition ad banners, video creatives, motion graphics, and cohesive brand design systems designed specifically for performance marketing.',
    processSteps: [
      { title: '1. Brand Discovery', desc: 'Analyzing brand positioning, competitor visuals, and audience psychology.' },
      { title: '2. Logo & Identity Design', desc: 'Creating bold logos, color schemes, and typography guidelines.' },
      { title: '3. Ad Creative Production', desc: 'Designing 10-15 ad variations for testing (Hook/Problem/Solution).' },
      { title: '4. Asset Delivery', desc: 'Exporting raw files, vector assets, and multi-format social banners.' }
    ],
    platforms: ['Branding', 'Graphic Design', 'Video & Motion Creatives', 'Visual Identity'],
    metrics: { roas: '2.8% Ad CTR', lowerCpa: '38% Lower Ad Fatigue', leadGrowth: '5x Ad Variations' },
    caseStudyId: 'brand-identity-overhaul',
    faqs: [
      { question: 'Do you provide raw source files?', answer: 'Yes, full ownership of vector source files (Figma, AI, PSD) is transferred upon project completion.' }
    ]
  },
  {
    id: 'content-social',
    category: 'Content & Social',
    title: 'Content Marketing & Social Strategy',
    shortDesc: 'Organic growth strategies, viral short-form reel concepts, and authority-building content schedules.',
    fullDesc: 'Turn followers into brand advocates. We manage end-to-end social channels with strategic content calendars, high-engagement graphics, and short-form video scripting that positions your brand as an industry leader.',
    iconName: 'Share2',
    imageUrl: serviceContentImage,
    problem: 'Inconsistent posting schedules, low organic engagement, and lack of content strategy that fails to generate real business leads.',
    solution: 'Data-driven content pillars, viral video hooks, high-value carousels, and community management that turns passive viewers into brand buyers.',
    processSteps: [
      { title: '1. Content Audit', desc: 'Analyzing current profile aesthetics and engagement rate.' },
      { title: '2. Content Pillars', desc: 'Establishing 4 core content themes tailored to customer pain points.' },
      { title: '3. Scripting & Design', desc: 'Creating monthly post graphics, reels, and stories.' },
      { title: '4. Publishing & Growth', desc: 'Scheduling posts at peak times with active community outreach.' }
    ],
    platforms: ['Social Media Management', 'Content Marketing', 'Reel Ads', 'Influencer Strategy'],
    metrics: { roas: '+320% Organic Reach', lowerCpa: '+140% Profile Visits', leadGrowth: '4.5k Followers/mo' },
    caseStudyId: 'real-estate-social-growth',
    faqs: [
      { question: 'How often will you post?', answer: 'Standard growth packages include 15-20 feed posts/reels per month plus daily interactive Instagram stories.' }
    ]
  },
  {
    id: 'retention-messaging',
    category: 'WhatsApp and Gmail Marketing',
    title: 'WhatsApp and Gmail Marketing',
    shortDesc: 'Automated revenue pipelines that convert cold prospects and boost repeat customer Lifetime Value (LTV).',
    fullDesc: 'Unused subscriber lists are lost revenue. We build automated WhatsApp broadcast sequences and Klaviyo/Mailchimp email flows that drive automated sales on autopilot.',
    iconName: 'MessageSquare',
    imageUrl: serviceRetentionImage,
    problem: 'High customer churn, abandoned carts, and missed follow-up sales due to manual messaging and lack of automated drip campaigns.',
    solution: 'Omnichannel automation flows: Abandoned Cart Recovery, Welcome Discount Series, Post-Purchase Upsells, and VIP Broadcasts via official WhatsApp Business API and Email.',
    processSteps: [
      { title: '1. Pipeline Setup', desc: 'Connecting CRM, Shopify/WooCommerce, and Messaging API.' },
      { title: '2. Flow Scripting', desc: 'Drafting high-converting copywriting tailored to urgency.' },
      { title: '3. Automation Build', desc: 'Setting up triggers, delays, and conditional logic splits.' },
      { title: '4. Revenue Tracking', desc: 'Monitoring open rates (85%+ on WhatsApp) and revenue generated.' }
    ],
    platforms: ['Email Marketing', 'WhatsApp Marketing', 'SMS Flow Automation', 'CRM Retention'],
    metrics: { roas: '92% Open Rate', lowerCpa: '28% Recovered Carts', leadGrowth: '+45% Repeat Sales' },
    caseStudyId: 'whatsapp-automation-scale',
    faqs: [
      { question: 'Is WhatsApp automation compliant?', answer: 'Yes! We use official Meta WhatsApp Business API partners ensuring 100% compliance without risk of account blocks.' }
    ]
  },
  {
    id: 'website-development',
    category: 'Website Development',
    title: 'Website Development',
    shortDesc: 'Custom, scalable, and responsive website development with end-to-end domain, hosting, and ongoing maintenance.',
    fullDesc: 'We handle everything from domain setup and premium hosting to developing high-performance, robust, and scalable websites. Our comprehensive maintenance plans ensure your site stays secure, updated, and optimized for business growth.',
    iconName: 'Globe',
    imageUrl: serviceWebsiteImage,
    problem: 'Outdated websites with slow load times, poor mobile experience, and the hassle of managing separate domain, hosting, and maintenance providers.',
    solution: 'Our expert developers create modern, mobile-responsive, and fast-loading websites using the latest web technologies, while handling all your domain, hosting, and ongoing maintenance needs.',
    processSteps: [
      { title: '1. Requirement Analysis', desc: 'Understanding your business goals and technical requirements.' },
      { title: '2. Architecture & Design', desc: 'Planning the site structure and designing the user interface.' },
      { title: '3. Development', desc: 'Writing clean, scalable code and integrating necessary APIs.' },
      { title: '4. Domain & Hosting Setup', desc: 'Configuring custom domains and deploying to premium, high-speed hosting.' },
      { title: '5. Testing & Maintenance', desc: 'Rigorous QA testing before launch, followed by ongoing security and performance maintenance.' }
    ],
    platforms: ['Domain Setup', 'Premium Hosting', 'Site Maintenance', 'React', 'WordPress'],
    metrics: { roas: '99.9% Uptime', lowerCpa: 'Sub-second Load', leadGrowth: 'Fully Managed' },
    caseStudyId: 'saas-funnel-redesign',
    faqs: [
      { question: 'What technologies do you use?', answer: 'We specialize in modern stacks like React, Next.js, Node.js, and popular CMS platforms like WordPress and Shopify.' },
      { question: 'Do you provide domain and hosting services?', answer: 'Yes! We offer complete, end-to-end solutions including domain registration, premium high-speed hosting, and ongoing monthly maintenance.' }
    ]
  },
  {
    id: 'end-to-end-product-marketing',
    category: 'Product Marketing',
    title: 'End to End Product Marketing',
    shortDesc: 'Comprehensive product marketing strategies from launch to widespread adoption.',
    fullDesc: 'We handle everything from market research and positioning to Go-To-Market strategy, product launches, and continuous growth campaigns.',
    iconName: 'Megaphone',
    imageUrl: serviceProductImage,
    problem: 'Great products failing to gain traction due to poor positioning, lack of clear messaging, or uncoordinated launch strategies.',
    solution: 'A cohesive, end-to-end marketing plan that aligns product features with target audience needs, ensuring a successful launch and sustained growth.',
    processSteps: [
      { title: '1. Market Research', desc: 'Identifying target demographics and competitive landscape.' },
      { title: '2. Positioning & Messaging', desc: 'Crafting a compelling value proposition and core messaging.' },
      { title: '3. GTM Strategy', desc: 'Developing a comprehensive Go-To-Market plan for launch.' },
      { title: '4. Execution & Growth', desc: 'Deploying multi-channel campaigns to drive adoption and retention.' }
    ],
    platforms: ['Go-To-Market', 'Product Positioning', 'Launch Campaigns', 'User Adoption'],
    metrics: { roas: 'Successful Launch', lowerCpa: 'High Market Penetration', leadGrowth: 'Rapid Adoption' },
    caseStudyId: 'stock-market-meta-subscribers',
    faqs: [
      { question: 'Do you help with product launches?', answer: 'Yes, we specialize in creating and executing comprehensive Go-To-Market strategies for new product launches.' }
    ]
  }
];

