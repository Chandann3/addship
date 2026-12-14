import DOMPurify from 'dompurify';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { 
  getFirestore,
  collection, 
  doc, 
  getDoc,
  getDocFromServer,
  setDoc, 
  onSnapshot, 
  updateDoc, 
  addDoc, 
  deleteDoc
} from 'firebase/firestore';
import { 
  getAuth, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  onAuthStateChanged,
  User 
} from 'firebase/auth';
import { LeadSubmission, SiteImageItem, SiteTextContent } from '../types';
import firebaseConfig from '../../firebase-applet-config.json';

import defaultFounderImg from '../assets/images/mypfp.09.03 AM.jpeg';
import defaultGymImg from '../assets/images/gym.jpeg';
import defaultShopifyImg from '../assets/images/shopyfy.jpeg';
import defaultRealEstateImg from '../assets/images/real.jpeg';
import defaultHealthcareImg from '../assets/images/healthcare.png';
import defaultMetaImg from '../assets/images/meta.jpeg';
import defaultCofounderImg from '../assets/images/sivam2.jpeg';

export { firebaseConfig };

// Initialize Firebase App
export const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Initialize Firestore targeting the specified database
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId || '(default)');

// Initialize Auth
export const auth = getAuth(app);

// Skill Constraint: Validate connection to Firestore on boot
async function testConnection() {
  if (typeof window === 'undefined') return;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn("Please check your Firebase configuration or network status.");
    }
  }
}
testConnection();

// Initialize Analytics safely in browser
export let analytics: any = null;
if (typeof window !== 'undefined') {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  }).catch(() => {});
}

/* --- ERROR HANDLING UTILITY --- */
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid || null,
      email: auth.currentUser?.email || null,
      emailVerified: auth.currentUser?.emailVerified || null,
      isAnonymous: auth.currentUser?.isAnonymous || null,
      tenantId: auth.currentUser?.tenantId || null,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  
  // Non-intrusive logging
  if (errInfo.error.includes('permission-denied')) {
    console.info(`[Database Policy] Operation ${operationType} on ${path || 'resource'} requires administrator privileges.`);
  } else {
    console.warn('Database note:', errInfo.error);
  }
}

// Collection References
export const LEADS_COLLECTION = 'leads';
export const CONTENT_COLLECTION = 'site_content';
export const IMAGES_COLLECTION = 'site_images';

// Initial default leads
export const INITIAL_LEADS: LeadSubmission[] = [
  {
    id: 'LEAD-984210',
    timestamp: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    companyName: 'Velvet & Co. Fashion',
    industry: 'E-commerce',
    serviceNeeded: 'Performance Marketing (Meta & Google Ads)',
    monthlyBudget: '₹50,00,000+',
    primaryGoal: 'Increase ROAS & Scale Revenue',
    expectedTimeline: 'Immediate / Urgent (Next 7 days)',
    name: 'Vikram Malhotra',
    email: 'vikram@velvetandco.com',
    phone: '+91 62045 78382',
    websiteUrl: 'https://velvetandco.com',
    isPriority: true,
    status: 'STRATEGY_SCHEDULED',
    scheduledDate: '2026-07-28',
    scheduledTime: '11:30 AM'
  },
  {
    id: 'LEAD-731102',
    timestamp: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    companyName: 'PayPulse SaaS',
    industry: 'SaaS',
    serviceNeeded: 'Websites & High-Converting Funnels',
    monthlyBudget: '₹1,00,000+ (1-Lakh System)',
    primaryGoal: 'Generate High-Intent Qualified Leads',
    expectedTimeline: 'Within 2 weeks',
    name: 'Ananya Roy',
    email: 'ananya@paypulse.io',
    phone: '+91 62045 78382',
    websiteUrl: 'https://paypulse.io',
    isPriority: true,
    status: 'NEW'
  }
];

// Initial default image registry
export const DEFAULT_SITE_IMAGES: SiteImageItem[] = [
  {
    id: 'founder_portrait',
    imageKey: 'founder_portrait',
    title: 'Founder & Head of Agency (Chandan Mahanty)',
    url: defaultFounderImg,
    category: 'Founder'
  },
  {
    id: 'cofounder_portrait',
    imageKey: 'cofounder_portrait',
    title: 'Co-Founder & Chief Growth Officer (Shivam Kumar)',
    url: defaultCofounderImg,
    category: 'Founder'
  },
  {
    id: 'case_study_gym',
    imageKey: 'case_study_gym',
    title: 'Gym & Fitness Membership Growth Case Study',
    url: defaultGymImg,
    category: 'Case Studies'
  },
  {
    id: 'case_study_ecommerce',
    imageKey: 'case_study_ecommerce',
    title: 'D2C Apparel Brand Scaling Case Study',
    url: defaultShopifyImg,
    category: 'Case Studies'
  },
  {
    id: 'case_study_saas',
    imageKey: 'case_study_saas',
    title: 'B2B SaaS Lead Generation Case Study',
    url: defaultShopifyImg,
    category: 'Case Studies'
  },
  {
    id: 'case_study_realestate',
    imageKey: 'case_study_realestate',
    title: 'Luxury Villas Booking Case Study',
    url: defaultRealEstateImg,
    category: 'Case Studies'
  },
  {
    id: 'case_study_healthcare',
    imageKey: 'case_study_healthcare',
    title: 'High-Ticket Dental Clinics Expansion Case Study',
    url: defaultHealthcareImg,
    category: 'Case Studies'
  },
  {
    id: 'agency_hero_banner',
    imageKey: 'agency_hero_banner',
    title: 'Main Agency Hero Dashboard Visual',
    url: defaultMetaImg,
    category: 'Hero'
  }
];

// Initial default text content
export const DEFAULT_SITE_CONTENT: Record<string, SiteTextContent> = {
  general_info: {
    sectionKey: 'general_info',
    agencyName: 'ADSHIP DIGITAL AGENCY',
    tagline: 'We Build Brands. We Run Ads. We Deliver Results.',
    description: 'ADSHIP DIGITAL AGENCY is a performance-marketing growth agency. We build conversion-first digital infrastructure, run high-ROAS Meta and Google ad campaigns, and deliver measurable business scaling.',
    founderName: 'Chandan Mahanty',
    founderRole: 'Founder & Head of Performance Marketing, ADSHIP',
    founderBio: "Your marketing budget shouldn't feel like a cost—it should be a growth engine. That's why every campaign we create is built to generate real results, more customers, and long-term revenue for your business.",
    cofounderName: 'Shivam Kumar',
    cofounderRole: 'Co-Founder & Chief Growth Officer, ADSHIP',
    cofounderBio: 'We build high-converting WhatsApp retention flows and automated acquisition funnels that convert cold traffic into loyal, high-lifetime-value brand advocates on autopilot.',
    phone: '+91 62045 78382',
    email: 'adshipdigitalagency@gmail.com',
    address: 'Mango, Jamshedpur, Jharkhand — 831012',
    instagramUrl: 'https://www.instagram.com/adshipp_?stkn=YnF2M3l1OTRzOWU5'
  },
  hero_section: {
    sectionKey: 'hero_section',
    badgeText: 'Proven ROAS Engine • Guaranteed Scalability',
    headlineMain: 'We Build Brands. We Run Ads.',
    headlineHighlight: 'We Deliver Results.',
    subheadline: 'Performance marketing agency engineering high-ROAS Meta & Google ad funnels, high-converting web experiences, and scalable lead pipelines for scaling brands.'
  }
};

/* --- SECURITY & ANTI-INJECTION SANITIZATION --- */
export function sanitizeInput(val: unknown, maxLen = 500): string {
  if (val === null || val === undefined) return '';
  if (typeof val !== 'string') {
    val = String(val);
  }
  // Complete HTML and script stripping using DOMPurify
  let cleanStr = DOMPurify.sanitize(val as string, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] });
  // Strip control characters, null bytes, and non-printable characters
  cleanStr = cleanStr.replace(/[\u0000-\u0008\u000B-\u000C\u000E-\u001F\u007F-\u009F]/g, '');
  // Neutralize common SQL / NoSQL Injection comment and operator tokens
  cleanStr = cleanStr.replace(/(?:--|\/\*|\*\/|;|xp_)/g, '');
  return cleanStr.trim().slice(0, maxLen);
}

/* --- LEADS REALTIME API --- */
export async function saveLeadToFirestore(lead: Omit<LeadSubmission, 'id'> | LeadSubmission): Promise<string> {
  const leadId = ('id' in lead && lead.id) ? sanitizeInput(lead.id, 50) : `LEAD-${Math.floor(100000 + Math.random() * 900000)}`;
  
  const nowIso = new Date().toISOString();
  const sanitizedLead: Record<string, any> = {
    id: leadId,
    name: sanitizeInput(lead.name, 150),
    email: sanitizeInput(lead.email, 200),
    phone: sanitizeInput(lead.phone, 50),
    companyName: sanitizeInput(lead.companyName, 200),
    industry: sanitizeInput(lead.industry, 100),
    serviceNeeded: sanitizeInput(lead.serviceNeeded, 200),
    monthlyBudget: sanitizeInput(lead.monthlyBudget, 100),
    primaryGoal: sanitizeInput(lead.primaryGoal, 300),
    expectedTimeline: sanitizeInput(lead.expectedTimeline, 100),
    websiteUrl: sanitizeInput(lead.websiteUrl, 250),
    notes: sanitizeInput(lead.notes, 500),
    timestamp: lead.timestamp || nowIso,
    status: lead.status || 'NEW',
    isPriority: Boolean(lead.isPriority),
    createdAt: nowIso
  };

  if ('secondaryServiceNeeded' in lead && lead.secondaryServiceNeeded) {
    sanitizedLead.secondaryServiceNeeded = sanitizeInput(lead.secondaryServiceNeeded, 200);
  }
  if ('scheduledDate' in lead && lead.scheduledDate) {
    sanitizedLead.scheduledDate = sanitizeInput(lead.scheduledDate, 50);
  }
  if ('scheduledTime' in lead && lead.scheduledTime) {
    sanitizedLead.scheduledTime = sanitizeInput(lead.scheduledTime, 50);
  }

  const docRef = doc(db, LEADS_COLLECTION, leadId);
  try {
    await setDoc(docRef, sanitizedLead);
    return leadId;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `${LEADS_COLLECTION}/${leadId}`);
    return leadId;
  }
}

export function subscribeToLeads(callback: (leads: LeadSubmission[]) => void) {
  // If no authenticated user, provide cached initial leads without triggering unauthorized listener
  if (!auth.currentUser) {
    callback(INITIAL_LEADS);
    // Listen for auth state change to subscribe once logged in
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        attachLeadsListener(callback);
      }
    });
    return unsubAuth;
  }

  return attachLeadsListener(callback);
}

function attachLeadsListener(callback: (leads: LeadSubmission[]) => void) {
  try {
    const leadsRef = collection(db, LEADS_COLLECTION);
    return onSnapshot(leadsRef, (snapshot) => {
      if (snapshot.empty) {
        callback(INITIAL_LEADS);
        return;
      }
      const leadsList: LeadSubmission[] = [];
      snapshot.forEach((docSnap) => {
        leadsList.push({ id: docSnap.id, ...docSnap.data() } as LeadSubmission);
      });
      leadsList.sort((a, b) => new Date(b.timestamp || b.createdAt || 0).getTime() - new Date(a.timestamp || a.createdAt || 0).getTime());
      callback(leadsList.length > 0 ? leadsList : INITIAL_LEADS);
    }, (err) => {
      handleFirestoreError(err, OperationType.LIST, LEADS_COLLECTION);
      callback(INITIAL_LEADS);
    });
  } catch (err) {
    callback(INITIAL_LEADS);
    return () => {};
  }
}

export async function updateLeadStatusInFirestore(id: string, status: LeadSubmission['status'], notes?: string): Promise<void> {
  const cleanId = sanitizeInput(id, 64);
  const docRef = doc(db, LEADS_COLLECTION, cleanId);
  try {
    const updatePayload: Record<string, any> = { status };
    if (notes) updatePayload.notes = sanitizeInput(notes, 500);
    await updateDoc(docRef, updatePayload);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `${LEADS_COLLECTION}/${cleanId}`);
  }
}

/* --- IMAGES CMS REALTIME API --- */
export function subscribeToSiteImages(callback: (images: SiteImageItem[]) => void) {
  try {
    const imagesRef = collection(db, IMAGES_COLLECTION);
    return onSnapshot(imagesRef, (snapshot) => {
      if (snapshot.empty) {
        callback(DEFAULT_SITE_IMAGES);
        return;
      }
      const list: SiteImageItem[] = [];
      snapshot.forEach((docSnap) => {
        list.push({ id: docSnap.id, ...docSnap.data() } as SiteImageItem);
      });
      callback(list.length > 0 ? list : DEFAULT_SITE_IMAGES);
    }, (err) => {
      handleFirestoreError(err, OperationType.LIST, IMAGES_COLLECTION);
      callback(DEFAULT_SITE_IMAGES);
    });
  } catch (_err) {
    callback(DEFAULT_SITE_IMAGES);
    return () => {};
  }
}

export async function updateSiteImageInFirestore(imageKey: string, newUrl: string, title?: string, category?: any): Promise<void> {
  const cleanKey = sanitizeInput(imageKey, 64);
  const docRef = doc(db, IMAGES_COLLECTION, cleanKey);
  const updatePayload: Partial<SiteImageItem> = {
    imageKey: cleanKey,
    url: sanitizeInput(newUrl, 2000),
    updatedAt: new Date().toISOString()
  };
  if (title) updatePayload.title = sanitizeInput(title, 200);
  if (category) updatePayload.category = sanitizeInput(category, 50) as any;

  try {
    await setDoc(docRef, updatePayload, { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `${IMAGES_COLLECTION}/${cleanKey}`);
  }
}

export async function addNewImageToFirestore(image: Omit<SiteImageItem, 'id'>): Promise<string> {
  try {
    const imagesRef = collection(db, IMAGES_COLLECTION);
    const docRef = await addDoc(imagesRef, {
      ...image,
      title: sanitizeInput(image.title, 200),
      url: sanitizeInput(image.url, 2000),
      category: sanitizeInput(image.category, 50),
      updatedAt: new Date().toISOString()
    });
    return docRef.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, IMAGES_COLLECTION);
    return `IMG-${Date.now()}`;
  }
}

export async function deleteImageFromFirestore(id: string): Promise<void> {
  const cleanId = sanitizeInput(id, 64);
  try {
    const docRef = doc(db, IMAGES_COLLECTION, cleanId);
    await deleteDoc(docRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `${IMAGES_COLLECTION}/${cleanId}`);
  }
}

/* --- CONTENT CMS REALTIME API --- */
export function subscribeToSiteContent(callback: (content: Record<string, SiteTextContent>) => void) {
  try {
    const contentRef = collection(db, CONTENT_COLLECTION);
    return onSnapshot(contentRef, (snapshot) => {
      if (snapshot.empty) {
        callback(DEFAULT_SITE_CONTENT);
        return;
      }
      const contentMap: Record<string, SiteTextContent> = { ...DEFAULT_SITE_CONTENT };
      snapshot.forEach((docSnap) => {
        contentMap[docSnap.id] = { id: docSnap.id, ...docSnap.data() } as SiteTextContent;
      });
      callback(contentMap);
    }, (err) => {
      handleFirestoreError(err, OperationType.LIST, CONTENT_COLLECTION);
      callback(DEFAULT_SITE_CONTENT);
    });
  } catch (_err) {
    callback(DEFAULT_SITE_CONTENT);
    return () => {};
  }
}

export async function updateSiteContentInFirestore(sectionKey: string, payload: Partial<SiteTextContent>): Promise<void> {
  const cleanKey = sanitizeInput(sectionKey, 64);
  try {
    const docRef = doc(db, CONTENT_COLLECTION, cleanKey);
    const sanitizedPayload: Record<string, any> = {
      sectionKey: cleanKey,
      updatedAt: new Date().toISOString()
    };
    for (const [k, v] of Object.entries(payload)) {
      if (typeof v === 'string') {
        sanitizedPayload[k] = sanitizeInput(v, 2000);
      } else {
        sanitizedPayload[k] = v;
      }
    }
    await setDoc(docRef, sanitizedPayload, { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `${CONTENT_COLLECTION}/${cleanKey}`);
  }
}

/* --- MANUAL DATA SEEDING (ADMIN ONLY) --- */
export async function seedAllInitialData() {
  // Seed Content
  for (const [key, val] of Object.entries(DEFAULT_SITE_CONTENT)) {
    const docRef = doc(db, CONTENT_COLLECTION, key);
    await setDoc(docRef, { ...val, updatedAt: new Date().toISOString() }, { merge: true });
  }

  // Seed Images
  for (const img of DEFAULT_SITE_IMAGES) {
    const docRef = doc(db, IMAGES_COLLECTION, img.imageKey);
    await setDoc(docRef, { ...img, updatedAt: new Date().toISOString() }, { merge: true });
  }

  // Seed Leads
  for (const lead of INITIAL_LEADS) {
    const docRef = doc(db, LEADS_COLLECTION, lead.id);
    await setDoc(docRef, lead, { merge: true });
  }
}

/* --- AUTHENTICATION HELPERS --- */
export async function signInAdminWithGoogle(): Promise<User | null> {
  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const result = await signInWithPopup(auth, provider);
    return result.user;
  } catch (error) {
    console.warn('Google sign-in notice:', error);
    throw error;
  }
}

export async function signOutAdmin(): Promise<void> {
  await signOut(auth);
}
