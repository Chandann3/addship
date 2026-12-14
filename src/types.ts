export interface Service {
  id: string;
  category: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  imageUrl?: string;
  problem: string;
  solution: string;
  processSteps: { title: string; desc: string }[];
  platforms: string[];
  metrics: { roas: string; lowerCpa: string; leadGrowth: string };
  caseStudyId?: string;
  faqs: { question: string; answer: string }[];
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  category: string;
  summary: string;
  challenge: string;
  strategy: string;
  execution: string;
  results: { label: string; value: string; highlight?: string }[];
  beforeAfter: { metric: string; before: string; after: string }[];
  testimonial: { quote: string; author: string; role: string; company: string };
  imageUrl?: string;
}

export interface IndustryPlaybook {
  id: string;
  name: string;
  iconName: string;
  title: string;
  heroDesc: string;
  commonChallenges: string[];
  servicesOffered: string[];
  sampleResult: string;
  faqs: { question: string; answer: string }[];
}

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  period: string;
  tagline: string;
  description: string;
  features: string[];
  popular?: boolean;
  recommendedBudget: string;
  ctaText: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
}

export interface LeadSubmission {
  id: string;
  timestamp: string;
  createdAt?: string;
  companyName: string;
  industry: string;
  serviceNeeded: string;
  secondaryServiceNeeded?: string;
  monthlyBudget: string;
  primaryGoal: string;
  expectedTimeline: string;
  name: string;
  email: string;
  phone: string;
  websiteUrl?: string;
  isPriority: boolean;
  status: 'NEW' | 'CONTACTED' | 'STRATEGY_SCHEDULED' | 'WON' | 'CLOSED';
  notes?: string;
  scheduledDate?: string;
  scheduledTime?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Pricing' | 'Ads' | 'Funnel' | 'Guarantee';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  metric: string;
  quote: string;
  rating: number;
  avatarUrl?: string;
}

export interface SiteImageItem {
  id: string;
  imageKey: string;
  title: string;
  url: string;
  category: 'Founder' | 'Case Studies' | 'Services' | 'Hero' | 'General' | 'Logos';
  updatedAt?: string;
}

export interface SiteTextContent {
  id?: string;
  sectionKey: string;
  title?: string;
  subtitle?: string;
  tagline?: string;
  description?: string;
  founderName?: string;
  founderRole?: string;
  founderBio?: string;
  phone?: string;
  email?: string;
  address?: string;
  instagramUrl?: string;
  updatedAt?: string;
  [key: string]: any;
}
