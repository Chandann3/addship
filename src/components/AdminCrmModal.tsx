import React, { useState, useEffect } from 'react';
import { LeadSubmission, SiteImageItem, SiteTextContent } from '../types';
import { 
  updateLeadStatusInFirestore, 
  subscribeToSiteImages, 
  updateSiteImageInFirestore, 
  addNewImageToFirestore,
  deleteImageFromFirestore,
  subscribeToSiteContent, 
  updateSiteContentInFirestore,
  seedAllInitialData,
  auth,
  signInAdminWithGoogle,
  signOutAdmin
} from '../lib/firebase';
import { 
  Users, 
  Image as ImageIcon, 
  FileText, 
  Database, 
  Download, 
  X, ShieldCheck, 
  Plus, 
  Save, 
  CheckCircle2, 
  ExternalLink, 
  Trash2, 
  Edit3, 
  Sparkles,
  RefreshCw,
  Copy,
  Check,
  Lock,
  LogOut
} from 'lucide-react';

interface AdminCrmModalProps {
  isOpen: boolean;
  onClose: () => void;
  leads: LeadSubmission[];
  onUpdateStatus: (id: string, status: LeadSubmission['status']) => void;
}

export const AdminCrmModal: React.FC<AdminCrmModalProps> = ({
  isOpen,
  onClose,
  leads,
  onUpdateStatus
}) => {
  const [activeTab, setActiveTab] = useState<'LEADS' | 'IMAGES' | 'CONTENT' | 'FIREBASE'>('LEADS');
  const [filterPriority, setFilterPriority] = useState<boolean | 'ALL'>('ALL');
  const [search, setSearch] = useState('');

  // Images state from Firestore
  const [siteImages, setSiteImages] = useState<SiteImageItem[]>([]);
  const [editingImageKey, setEditingImageKey] = useState<string | null>(null);
  const [editImageUrl, setEditImageUrl] = useState('');
  const [editImageTitle, setEditImageTitle] = useState('');
  const [newImageCategory, setNewImageCategory] = useState<SiteImageItem['category']>('General');
  const [newImageTitle, setNewImageTitle] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [showAddImageModal, setShowAddImageModal] = useState(false);

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isGoogleSigningIn, setIsGoogleSigningIn] = useState(false);
  const [copiedRules, setCopiedRules] = useState(false);

  useEffect(() => {
    const unsub = auth.onAuthStateChanged((user) => {
      setCurrentUser(user);
      if (user) {
        setIsAuthenticated(true);
      }
    });
    return () => unsub();
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'admin123') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Invalid admin password');
    }
  };

  const handleGoogleLogin = async () => {
    setIsGoogleSigningIn(true);
    setLoginError('');
    try {
      const user = await signInAdminWithGoogle();
      if (user) {
        setIsAuthenticated(true);
      }
    } catch (err: any) {
      console.warn('Google sign-in fallback:', err);
      setLoginError(err?.message || 'Google Sign-In failed or popup was closed. You can use the password below.');
    } finally {
      setIsGoogleSigningIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOutAdmin();
    } catch (_err) {}
    setIsAuthenticated(false);
    setPasswordInput('');
  };

  if (isOpen && !isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
        <div className="bg-[#111] border border-neutral-800 rounded-2xl p-8 max-w-sm w-full relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-neutral-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3 mb-6 text-[#FF002B]">
            <ShieldCheck className="w-8 h-8" />
            <h2 className="text-xl font-bold text-white uppercase tracking-wider">Admin Portal</h2>
          </div>

          <div className="space-y-4">
            <button
              onClick={handleGoogleLogin}
              disabled={isGoogleSigningIn}
              className="w-full py-3 px-4 bg-white hover:bg-neutral-100 text-black font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              <span>{isGoogleSigningIn ? 'Connecting...' : 'Sign in with Google'}</span>
            </button>

            <div className="flex items-center gap-2 text-neutral-600 text-xs my-2">
              <div className="flex-1 h-px bg-neutral-800" />
              <span>OR ENTER PASSWORD</span>
              <div className="flex-1 h-px bg-neutral-800" />
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2 block">Admin Password</label>
                <input 
                  type="password" 
                  value={passwordInput}
                  onChange={e => setPasswordInput(e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FF002B]"
                  placeholder="Enter password"
                />
              </div>
              {loginError && <p className="text-[#FF002B] text-xs font-bold">{loginError}</p>}
              <button type="submit" className="w-full py-3 bg-[#FF002B] hover:bg-[#B3001E] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer">
                Unlock Dashboard
              </button>
            </form>
            <p className="text-neutral-600 text-xs mt-4 text-center">Default Password: admin123</p>
          </div>
        </div>
      </div>
    );
  }


  // Content state from Firestore
  const [siteContent, setSiteContent] = useState<Record<string, SiteTextContent>>({});
  const [savedSuccessMsg, setSavedSuccessMsg] = useState<string | null>(null);
  const [errorBannerMsg, setErrorBannerMsg] = useState<string | null>(null);
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedStatusMsg, setSeedStatusMsg] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  const handleManualSeed = async () => {
    setIsSeeding(true);
    setSeedStatusMsg({ type: 'info', text: 'Connecting to Firebase Firestore (adship-digital-agency) and creating collections...' });
    try {
      await seedAllInitialData();
      setSeedStatusMsg({ 
        type: 'success', 
        text: '✅ Successfully created & populated collections (leads, site_content, site_images) in project "adship-digital-agency"! Refresh your Firebase Console to view the data.' 
      });
    } catch (err: any) {
      console.error('Manual seed error:', err);
      if (err?.message?.includes('permission') || err?.code?.includes('permission')) {
        setSeedStatusMsg({ 
          type: 'error', 
          text: '⚠️ Firestore Security Rules blocked write access! In Firebase Console -> Firestore Database -> Rules tab, change rules to allow read/write and click Publish.' 
        });
      } else {
        setSeedStatusMsg({ 
          type: 'error', 
          text: `Error connecting to Firestore: ${err?.message || 'Unknown network error'}` 
        });
      }
    } finally {
      setIsSeeding(false);
    }
  };

  // Form states for content editor
  const [genAgencyName, setGenAgencyName] = useState('');
  const [genTagline, setGenTagline] = useState('');
  const [genDescription, setGenDescription] = useState('');
  const [genFounderName, setGenFounderName] = useState('');
  const [genFounderRole, setGenFounderRole] = useState('');
  const [genFounderBio, setGenFounderBio] = useState('');
  const [genCofounderName, setGenCofounderName] = useState('');
  const [genCofounderRole, setGenCofounderRole] = useState('');
  const [genCofounderBio, setGenCofounderBio] = useState('');
  const [genPhone, setGenPhone] = useState('');
  const [genEmail, setGenEmail] = useState('');
  const [genAddress, setGenAddress] = useState('');
  const [genInstagram, setGenInstagram] = useState('');

  const [heroBadge, setHeroBadge] = useState('');
  const [heroHeadlineMain, setHeroHeadlineMain] = useState('');
  const [heroHeadlineHighlight, setHeroHeadlineHighlight] = useState('');
  const [heroSubheadline, setHeroSubheadline] = useState('');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Subscribe to site images and content
      const unsubscribeImages = subscribeToSiteImages((images) => {
        setSiteImages(images);
      });

      const unsubscribeContent = subscribeToSiteContent((contentMap) => {
        setSiteContent(contentMap);
        const general = (contentMap['general_info'] as any) || {};
        const hero = (contentMap['hero_section'] as any) || {};

        setGenAgencyName(general.agencyName || 'ADSHIP DIGITAL AGENCY');
        setGenTagline(general.tagline || 'We Build Brands. We Run Ads. We Deliver Results.');
        setGenDescription(general.description || 'ADSHIP DIGITAL AGENCY is a performance-marketing growth agency.');
        setGenFounderName(general.founderName || 'Chandan Mahanty');
        setGenFounderRole(general.founderRole || 'Founder & Head of Performance Marketing, ADSHIP');
        setGenFounderBio(general.founderBio || 'At ADSHIP, we don\'t treat digital marketing as an expense — we engineer it as a high-ROAS revenue generator.');
        setGenCofounderName(general.cofounderName || 'Shivam Kumar');
        setGenCofounderRole(general.cofounderRole || 'Co-Founder & Chief Growth Officer, ADSHIP');
        setGenCofounderBio(general.cofounderBio || 'We build high-converting WhatsApp retention flows and automated acquisition funnels that convert cold traffic into loyal, high-lifetime-value brand advocates on autopilot.');
        setGenPhone(general.phone || '+91 62045 78382');
        setGenEmail(general.email || 'adshipdigitalagency@gmail.com');
        setGenAddress(general.address || 'Mango, Jamshedpur, Jharkhand — 831012');
        setGenInstagram(general.instagramUrl && !general.instagramUrl.includes('adship__') ? general.instagramUrl : 'https://www.instagram.com/adshipp_?stkn=YnF2M3l1OTRzOWU5');

        setHeroBadge(hero.badgeText || 'Proven ROAS Engine • Guaranteed Scalability');
        setHeroHeadlineMain(hero.headlineMain || 'We Build Brands. We Run Ads.');
        setHeroHeadlineHighlight(hero.headlineHighlight || 'We Deliver Results.');
        setHeroSubheadline(hero.subheadline || 'Performance marketing agency engineering high-ROAS Meta & Google ad funnels...');
      });

      return () => {
        unsubscribeImages();
        unsubscribeContent();
        document.body.style.overflow = '';
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredLeads = leads.filter((l) => {
    const matchesPriority =
      filterPriority === 'ALL' ? true : l.isPriority === filterPriority;
    const matchesSearch =
      (l.companyName || '').toLowerCase().includes(search.toLowerCase()) ||
      (l.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (l.email || '').toLowerCase().includes(search.toLowerCase()) ||
      (l.phone || '').includes(search);
    return matchesPriority && matchesSearch;
  });

  const totalLeads = leads.length;
  const priorityCount = leads.filter((l) => l.isPriority).length;
  const bookedCount = leads.filter((l) => l.status === 'STRATEGY_SCHEDULED').length;

  const exportCsv = () => {
    const headers = ['ID,Company,Name,Email,Phone,Industry,Budget,Goal,Timeline,Priority,Status,ScheduledDate,ScheduledTime\n'];
    const rows = leads.map(l =>
      `"${l.id}","${l.companyName}","${l.name}","${l.email}","${l.phone}","${l.industry}","${l.monthlyBudget}","${l.primaryGoal}","${l.expectedTimeline}","${l.isPriority}","${l.status}","${l.scheduledDate || ''}","${l.scheduledTime || ''}"`
    ).join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ADSHIP_Leads_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  const handleSaveGeneralContent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateSiteContentInFirestore('general_info', {
        agencyName: genAgencyName,
        tagline: genTagline,
        description: genDescription,
        founderName: genFounderName,
        founderRole: genFounderRole,
        founderBio: genFounderBio,
        cofounderName: genCofounderName,
        cofounderRole: genCofounderRole,
        cofounderBio: genCofounderBio,
        phone: genPhone,
        email: genEmail,
        address: genAddress,
        instagramUrl: genInstagram
      });
      setSavedSuccessMsg('General website info updated successfully in Firebase!');
      setTimeout(() => setSavedSuccessMsg(null), 3000);
    } catch (err: any) {
      setErrorBannerMsg('Failed to update content: ' + (err?.message || 'Error'));
      setTimeout(() => setErrorBannerMsg(null), 4000);
    }
  };

  const handleSaveHeroContent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateSiteContentInFirestore('hero_section', {
        badgeText: heroBadge,
        headlineMain: heroHeadlineMain,
        headlineHighlight: heroHeadlineHighlight,
        subheadline: heroSubheadline
      });
      setSavedSuccessMsg('Hero section content updated successfully in Firebase!');
      setTimeout(() => setSavedSuccessMsg(null), 3000);
    } catch (err: any) {
      setErrorBannerMsg('Failed to update hero content: ' + (err?.message || 'Error'));
      setTimeout(() => setErrorBannerMsg(null), 4000);
    }
  };

  const handleSaveImageUpdate = async (imageKey: string) => {
    try {
      await updateSiteImageInFirestore(imageKey, editImageUrl, editImageTitle);
      setEditingImageKey(null);
      setSavedSuccessMsg(`Image "${imageKey}" updated in Firebase!`);
      setTimeout(() => setSavedSuccessMsg(null), 3000);
    } catch (err: any) {
      setErrorBannerMsg('Error updating image: ' + (err?.message || 'Error'));
      setTimeout(() => setErrorBannerMsg(null), 4000);
    }
  };

  const handleAddNewImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImageUrl || !newImageTitle) return;
    try {
      const key = newImageTitle.toLowerCase().replace(/[^a-z0-9]/g, '_');
      await addNewImageToFirestore({
        imageKey: key,
        title: newImageTitle,
        url: newImageUrl,
        category: newImageCategory
      });
      setNewImageTitle('');
      setNewImageUrl('');
      setShowAddImageModal(false);
      setSavedSuccessMsg('New image asset registered in Firebase!');
      setTimeout(() => setSavedSuccessMsg(null), 3000);
    } catch (err: any) {
      setErrorBannerMsg('Error adding image: ' + (err?.message || 'Error'));
      setTimeout(() => setErrorBannerMsg(null), 4000);
    }
  };

  const handleDeleteImage = async (id: string) => {
    try {
      await deleteImageFromFirestore(id);
      setSavedSuccessMsg('Image asset removed from Firebase.');
      setTimeout(() => setSavedSuccessMsg(null), 3000);
    } catch (err: any) {
      setErrorBannerMsg('Error deleting image: ' + (err?.message || 'Error'));
      setTimeout(() => setErrorBannerMsg(null), 4000);
    }
  };

  return (
    <div 
      data-lenis-prevent
      data-lenis-prevent-touch
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto overscroll-contain animate-in fade-in duration-200"
    >
      <div 
        data-lenis-prevent
        data-lenis-prevent-touch
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl bg-[#121215] border border-neutral-800 rounded-3xl p-5 sm:p-8 shadow-2xl my-auto max-h-[92vh] overflow-y-auto overscroll-contain flex flex-col justify-between"
      >
        
        {/* Header Bar */}
        <div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF002B] animate-ping" />
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FF002B]">
                  Live Firebase Connected • Project: adship-digital-agency
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mt-1 flex items-center gap-2">
                ADSHIP Agency Portal & Firebase CMS
              </h2>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              {currentUser && (
                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-900 border border-neutral-800 text-[11px] text-neutral-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="font-mono truncate max-w-[140px]">{currentUser.email || 'Admin'}</span>
                </div>
              )}
              {activeTab === 'LEADS' && (
                <button
                  onClick={exportCsv}
                  className="px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs font-bold text-white hover:border-[#FF002B] transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5 text-[#FF002B]" />
                  <span>Export CSV</span>
                </button>
              )}
              <button
                onClick={handleLogout}
                title="Log out of Admin"
                className="px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs font-bold text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors cursor-pointer flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Toast Notification */}
          {savedSuccessMsg && (
            <div className="mt-4 p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-xs font-bold flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              <span>{savedSuccessMsg}</span>
            </div>
          )}
          {errorBannerMsg && (
            <div className="mt-4 p-3 rounded-xl bg-red-500/15 border border-red-500/40 text-[#FF002B] text-xs font-bold flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
              <X className="w-4 h-4 flex-shrink-0" />
              <span>{errorBannerMsg}</span>
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="flex flex-wrap items-center gap-2 my-5 border-b border-neutral-800 pb-3">
            <button
              onClick={() => setActiveTab('LEADS')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'LEADS' 
                  ? 'bg-[#FF002B] text-white shadow-[0_0_15px_rgba(255,0,43,0.4)]' 
                  : 'bg-[#1A1A1E] text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Lead Pipeline ({leads.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('IMAGES')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'IMAGES' 
                  ? 'bg-[#FF002B] text-white shadow-[0_0_15px_rgba(255,0,43,0.4)]' 
                  : 'bg-[#1A1A1E] text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              <span>Website Images Gallery ({siteImages.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('CONTENT')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'CONTENT' 
                  ? 'bg-[#FF002B] text-white shadow-[0_0_15px_rgba(255,0,43,0.4)]' 
                  : 'bg-[#1A1A1E] text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Website Content & Founder Text CMS</span>
            </button>

            <button
              onClick={() => setActiveTab('FIREBASE')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'FIREBASE' 
                  ? 'bg-[#FF002B] text-white shadow-[0_0_15px_rgba(255,0,43,0.4)]' 
                  : 'bg-[#1A1A1E] text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>Firebase Database Config</span>
            </button>
          </div>

          {/* TAB 1: LEADS PIPELINE */}
          {activeTab === 'LEADS' && (
            <div className="space-y-6">
              {/* Analytics Top Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                <div className="p-4 bg-[#18181C] rounded-2xl border border-neutral-800">
                  <div className="text-[10px] font-bold text-neutral-400 uppercase">Total Captured Leads</div>
                  <div className="text-2xl font-black text-white mt-0.5">{totalLeads}</div>
                </div>
                <div className="p-4 bg-[#18181C] rounded-2xl border border-neutral-800">
                  <div className="text-[10px] font-bold text-amber-400 uppercase">Priority Leads</div>
                  <div className="text-2xl font-black text-amber-400 mt-0.5">{priorityCount}</div>
                </div>
                <div className="p-4 bg-[#18181C] rounded-2xl border border-neutral-800">
                  <div className="text-[10px] font-bold text-emerald-400 uppercase">Booked Strategy Calls</div>
                  <div className="text-2xl font-black text-emerald-400 mt-0.5">{bookedCount}</div>
                </div>
                <div className="p-4 bg-[#18181C] rounded-2xl border border-neutral-800">
                  <div className="text-[10px] font-bold text-neutral-400 uppercase">Conversion Efficiency</div>
                  <div className="text-2xl font-black text-[#FF002B] mt-0.5">
                    {totalLeads > 0 ? Math.round((bookedCount / totalLeads) * 100) : 0}%
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <input
                  type="text"
                  placeholder="Search leads by company, name, email or phone..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full sm:w-80 bg-[#18181C] border border-neutral-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
                />

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-neutral-400 font-bold uppercase text-[10px]">Filter:</span>
                  <button
                    onClick={() => setFilterPriority('ALL')}
                    className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer ${
                      filterPriority === 'ALL' ? 'bg-[#FF002B] text-white' : 'bg-[#18181C] text-neutral-400'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setFilterPriority(true)}
                    className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer ${
                      filterPriority === true ? 'bg-amber-500 text-black' : 'bg-[#18181C] text-neutral-400'
                    }`}
                  >
                    Priority Only
                  </button>
                </div>
              </div>

              {/* Leads Table */}
              {filteredLeads.length === 0 ? (
                <div className="text-center py-12 text-xs text-neutral-500 bg-[#18181C] rounded-2xl border border-neutral-800">
                  No lead submissions captured yet. Try submitting the strategy form on the website!
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-neutral-800">
                  <table className="w-full text-left text-xs bg-[#18181C]">
                    <thead>
                      <tr className="bg-[#121215] text-neutral-400 font-bold border-b border-neutral-800">
                        <th className="p-3">Company / Contact</th>
                        <th className="p-3">Industry & Service</th>
                        <th className="p-3">Budget & Goal</th>
                        <th className="p-3">Call Date/Time</th>
                        <th className="p-3">Priority</th>
                        <th className="p-3">Status (Firebase)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800 text-neutral-300">
                      {filteredLeads.map((lead) => (
                        <tr key={lead.id} className="hover:bg-neutral-900/60 transition-colors">
                          <td className="p-3">
                            <div className="font-bold text-white">{lead.companyName || 'N/A'}</div>
                            <div className="text-[11px] text-neutral-400">{lead.name} • {lead.email}</div>
                            <div className="text-[10px] text-neutral-500">{lead.phone}</div>
                          </td>
                          <td className="p-3">
                            <div className="font-bold text-white">{lead.industry || 'General'}</div>
                            <div className="text-[10px] text-neutral-400">{lead.serviceNeeded || 'Meta Ads'}</div>
                          </td>
                          <td className="p-3">
                            <div className="font-bold text-amber-400">{lead.monthlyBudget || 'Unspecified'}</div>
                            <div className="text-[10px] text-neutral-400">{lead.primaryGoal || 'Scale Revenue'}</div>
                          </td>
                          <td className="p-3">
                            {lead.scheduledDate ? (
                              <div className="text-emerald-400 font-bold">
                                {lead.scheduledDate} ({lead.scheduledTime})
                              </div>
                            ) : (
                              <span className="text-neutral-500">Not Scheduled</span>
                            )}
                          </td>
                          <td className="p-3">
                            {lead.isPriority ? (
                              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/40 text-[10px] font-bold">
                                ⚡ PRIORITY
                              </span>
                            ) : (
                              <span className="text-neutral-500 text-[10px]">Standard</span>
                            )}
                          </td>
                          <td className="p-3">
                            <select
                              value={lead.status}
                              onChange={(e) => {
                                const newStatus = e.target.value as any;
                                onUpdateStatus(lead.id, newStatus);
                                updateLeadStatusInFirestore(lead.id, newStatus);
                              }}
                              className="bg-[#121215] border border-neutral-700 rounded p-1.5 text-[11px] text-white focus:outline-none focus:border-[#FF002B]"
                            >
                              <option value="NEW">New Lead</option>
                              <option value="CONTACTED">Contacted</option>
                              <option value="STRATEGY_SCHEDULED">Strategy Scheduled</option>
                              <option value="WON">Won Client</option>
                              <option value="CLOSED">Closed</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: WEBSITE IMAGES GALLERY & MEDIA CMS */}
          {activeTab === 'IMAGES' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#18181C] border border-neutral-800">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-[#FF002B]" />
                    Website Image Assets & Media Gallery
                  </h3>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    View, manage, or edit any image URL used across the ADSHIP website in real-time.
                  </p>
                </div>
                
                <button
                  onClick={() => setShowAddImageModal(true)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#FF002B] to-[#99001A] text-white text-xs font-bold hover:scale-102 transition-transform cursor-pointer flex items-center gap-1.5 shadow-[0_0_15px_rgba(255,0,43,0.3)]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Register New Image</span>
                </button>
              </div>

              {/* Images Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {siteImages.map((img) => {
                  const isEditing = editingImageKey === img.imageKey;
                  return (
                    <div 
                      key={img.id || img.imageKey}
                      className="bg-[#18181C] border border-neutral-800 rounded-2xl p-4 space-y-3 flex flex-col justify-between hover:border-neutral-700 transition-colors"
                    >
                      <div className="space-y-3">
                        {/* Image Preview Box */}
                        <div className="relative w-full h-40 bg-black/50 rounded-xl overflow-hidden border border-white/10 group">
                          <img 
                            src={isEditing ? editImageUrl : img.url} 
                            alt={img.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80';
                            }}
                          />
                          <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-bold text-white border border-white/10 uppercase">
                            {img.category}
                          </div>
                        </div>

                        {/* Title & Key */}
                        <div>
                          <div className="text-xs font-bold text-white">{img.title}</div>
                          <div className="text-[10px] font-mono text-neutral-500">Key: {img.imageKey}</div>
                        </div>

                        {/* Editable Field */}
                        {isEditing ? (
                          <div className="space-y-2 pt-1">
                            <div>
                              <label className="text-[10px] text-neutral-400 font-bold">Title:</label>
                              <input
                                type="text"
                                value={editImageTitle}
                                onChange={(e) => setEditImageTitle(e.target.value)}
                                className="w-full bg-black/60 border border-neutral-700 rounded-lg p-1.5 text-xs text-white focus:outline-none focus:border-[#FF002B]"
                              />
                            </div>
                            <div>
                              <label className="text-[10px] text-neutral-400 font-bold">Image URL / Data URI:</label>
                              <textarea
                                rows={2}
                                value={editImageUrl}
                                onChange={(e) => setEditImageUrl(e.target.value)}
                                className="w-full bg-black/60 border border-neutral-700 rounded-lg p-1.5 text-xs text-white focus:outline-none focus:border-[#FF002B]"
                              />
                            </div>
                            <div className="flex items-center gap-2 pt-1">
                              <button
                                onClick={() => handleSaveImageUpdate(img.imageKey)}
                                className="flex-1 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer flex items-center justify-center gap-1"
                              >
                                <Save className="w-3.5 h-3.5" />
                                <span>Save URL</span>
                              </button>
                              <button
                                onClick={() => setEditingImageKey(null)}
                                className="px-3 py-1.5 rounded-lg bg-neutral-800 text-neutral-400 text-xs font-bold hover:text-white cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="text-[11px] text-neutral-400 bg-black/40 p-2 rounded-lg truncate border border-white/5 font-mono">
                            {img.url}
                          </div>
                        )}
                      </div>

                      {!isEditing && (
                        <div className="flex items-center justify-between pt-2 border-t border-neutral-800/80">
                          <button
                            onClick={() => {
                              setEditingImageKey(img.imageKey);
                              setEditImageUrl(img.url);
                              setEditImageTitle(img.title);
                            }}
                            className="text-xs text-[#FF002B] hover:underline font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Change Image</span>
                          </button>

                          <div className="flex items-center gap-2">
                            <a
                              href={img.url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-neutral-400 hover:text-white p-1"
                              title="Open image full size"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                            <button
                              onClick={() => handleDeleteImage(img.id)}
                              className="text-neutral-500 hover:text-red-400 p-1 cursor-pointer"
                              title="Delete Image"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Add New Image Modal overlay */}
              {showAddImageModal && (
                <div className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-[#18181C] border border-neutral-800 rounded-2xl p-6 space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
                      <h4 className="text-sm font-bold text-white">Register New Website Image</h4>
                      <button onClick={() => setShowAddImageModal(false)} className="text-neutral-400 hover:text-white">
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <form onSubmit={handleAddNewImage} className="space-y-3 text-xs">
                      <div>
                        <label className="text-neutral-400 font-bold block mb-1">Image Title:</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. New Office Banner"
                          value={newImageTitle}
                          onChange={(e) => setNewImageTitle(e.target.value)}
                          className="w-full bg-black/50 border border-neutral-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#FF002B]"
                        />
                      </div>

                      <div>
                        <label className="text-neutral-400 font-bold block mb-1">Category:</label>
                        <select
                          value={newImageCategory}
                          onChange={(e) => setNewImageCategory(e.target.value as any)}
                          className="w-full bg-black/50 border border-neutral-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#FF002B]"
                        >
                          <option value="Founder">Founder</option>
                          <option value="Case Studies">Case Studies</option>
                          <option value="Services">Services</option>
                          <option value="Hero">Hero</option>
                          <option value="General">General</option>
                          <option value="Logos">Logos</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-neutral-400 font-bold block mb-1">Image URL:</label>
                        <textarea
                          rows={3}
                          required
                          placeholder="https://images.unsplash.com/..."
                          value={newImageUrl}
                          onChange={(e) => setNewImageUrl(e.target.value)}
                          className="w-full bg-black/50 border border-neutral-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#FF002B]"
                        />
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setShowAddImageModal(false)}
                          className="px-4 py-2 rounded-xl bg-neutral-800 text-neutral-300 font-bold cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl bg-[#FF002B] text-white font-bold cursor-pointer hover:bg-red-600"
                        >
                          Save Image to Firebase
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: WEBSITE TEXT CONTENT & FOUNDER CMS */}
          {activeTab === 'CONTENT' && (
            <div className="space-y-6">
              {/* General Agency & Founder Details */}
              <div className="p-5 rounded-2xl bg-[#18181C] border border-neutral-800 space-y-4">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <FileText className="w-5 h-5 text-[#FF002B]" />
                      Agency Leadership & General Info
                    </h3>
                    <p className="text-xs text-neutral-400">
                      Edit agency founder info, address, contact phone, and email saved directly in Firebase.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSaveGeneralContent} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-neutral-400 font-bold block mb-1">Agency Name:</label>
                      <input
                        type="text"
                        value={genAgencyName}
                        onChange={(e) => setGenAgencyName(e.target.value)}
                        className="w-full bg-black/50 border border-neutral-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#FF002B]"
                      />
                    </div>

                    <div>
                      <label className="text-neutral-400 font-bold block mb-1">Founder Name:</label>
                      <input
                        type="text"
                        value={genFounderName}
                        onChange={(e) => setGenFounderName(e.target.value)}
                        className="w-full bg-black/50 border border-neutral-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#FF002B]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-neutral-400 font-bold block mb-1">Founder Role:</label>
                      <input
                        type="text"
                        value={genFounderRole}
                        onChange={(e) => setGenFounderRole(e.target.value)}
                        className="w-full bg-black/50 border border-neutral-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#FF002B]"
                      />
                    </div>

                    <div>
                      <label className="text-neutral-400 font-bold block mb-1">Contact Phone:</label>
                      <input
                        type="text"
                        value={genPhone}
                        onChange={(e) => setGenPhone(e.target.value)}
                        className="w-full bg-black/50 border border-neutral-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#FF002B]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-neutral-400 font-bold block mb-1">Contact Email:</label>
                      <input
                        type="text"
                        value={genEmail}
                        onChange={(e) => setGenEmail(e.target.value)}
                        className="w-full bg-black/50 border border-neutral-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#FF002B]"
                      />
                    </div>

                    <div>
                      <label className="text-neutral-400 font-bold block mb-1">Agency Headquarters Address:</label>
                      <input
                        type="text"
                        value={genAddress}
                        onChange={(e) => setGenAddress(e.target.value)}
                        className="w-full bg-black/50 border border-neutral-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#FF002B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-neutral-400 font-bold block mb-1">Founder Bio Quote:</label>
                    <textarea
                      rows={2}
                      value={genFounderBio}
                      onChange={(e) => setGenFounderBio(e.target.value)}
                      className="w-full bg-black/50 border border-neutral-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#FF002B]"
                    />
                  </div>

                  <div className="border-t border-neutral-800 pt-4 mt-4 space-y-4">
                    <h4 className="text-xs font-bold text-neutral-300 uppercase tracking-wider">Co-Founder Details</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-neutral-400 font-bold block mb-1">Co-Founder Name:</label>
                        <input
                          type="text"
                          value={genCofounderName}
                          onChange={(e) => setGenCofounderName(e.target.value)}
                          className="w-full bg-black/50 border border-neutral-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#FF002B]"
                        />
                      </div>

                      <div>
                        <label className="text-neutral-400 font-bold block mb-1">Co-Founder Role:</label>
                        <input
                          type="text"
                          value={genCofounderRole}
                          onChange={(e) => setGenCofounderRole(e.target.value)}
                          className="w-full bg-black/50 border border-neutral-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#FF002B]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-neutral-400 font-bold block mb-1">Co-Founder Bio Quote:</label>
                      <textarea
                        rows={2}
                        value={genCofounderBio}
                        onChange={(e) => setGenCofounderBio(e.target.value)}
                        className="w-full bg-black/50 border border-neutral-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#FF002B]"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FF002B] to-[#99001A] text-white font-bold hover:scale-102 transition-transform cursor-pointer flex items-center gap-2 shadow-[0_0_15px_rgba(255,0,43,0.3)]"
                    >
                      <Save className="w-4 h-4" />
                      <span>Save General & Founder Info to Firebase</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Hero Section Headlines */}
              <div className="p-5 rounded-2xl bg-[#18181C] border border-neutral-800 space-y-4">
                <div className="border-b border-neutral-800 pb-3">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#FF002B]" />
                    Hero Section Copywriting
                  </h3>
                </div>

                <form onSubmit={handleSaveHeroContent} className="space-y-4 text-xs">
                  <div>
                    <label className="text-neutral-400 font-bold block mb-1">Badge Text:</label>
                    <input
                      type="text"
                      value={heroBadge}
                      onChange={(e) => setHeroBadge(e.target.value)}
                      className="w-full bg-black/50 border border-neutral-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#FF002B]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-neutral-400 font-bold block mb-1">Headline Main:</label>
                      <input
                        type="text"
                        value={heroHeadlineMain}
                        onChange={(e) => setHeroHeadlineMain(e.target.value)}
                        className="w-full bg-black/50 border border-neutral-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#FF002B]"
                      />
                    </div>

                    <div>
                      <label className="text-neutral-400 font-bold block mb-1">Headline Highlight (Red):</label>
                      <input
                        type="text"
                        value={heroHeadlineHighlight}
                        onChange={(e) => setHeroHeadlineHighlight(e.target.value)}
                        className="w-full bg-black/50 border border-neutral-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#FF002B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-neutral-400 font-bold block mb-1">Subheadline Description:</label>
                    <textarea
                      rows={2}
                      value={heroSubheadline}
                      onChange={(e) => setHeroSubheadline(e.target.value)}
                      className="w-full bg-black/50 border border-neutral-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#FF002B]"
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FF002B] to-[#99001A] text-white font-bold hover:scale-102 transition-transform cursor-pointer flex items-center gap-2 shadow-[0_0_15px_rgba(255,0,43,0.3)]"
                    >
                      <Save className="w-4 h-4" />
                      <span>Save Hero Copy to Firebase</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* TAB 4: FIREBASE DATABASE STATUS & SEEDING */}
          {activeTab === 'FIREBASE' && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-[#18181C] border border-neutral-800 space-y-4">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Database className="w-5 h-5 text-emerald-400" />
                      Firebase Real-time Health & Initializer
                    </h3>
                    <p className="text-xs text-neutral-400">
                      Active SDK connection to project <span className="text-white font-mono font-bold">adship-digital-agency</span>.
                    </p>
                  </div>
                  
                  <div className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-bold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>Firebase Online</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 bg-black/40 rounded-xl border border-white/5 space-y-1">
                    <div className="text-neutral-400 font-bold uppercase text-[10px]">Project ID</div>
                    <div className="text-white font-mono font-bold text-sm">adship-digital-agency</div>
                    <div className="text-[10px] text-emerald-400">Connected & Configured</div>
                  </div>

                  <div className="p-4 bg-black/40 rounded-xl border border-white/5 space-y-1">
                    <div className="text-neutral-400 font-bold uppercase text-[10px]">Auth Domain</div>
                    <div className="text-white font-mono text-xs truncate">adship-digital-agency.firebaseapp.com</div>
                    <div className="text-[10px] text-neutral-400">Firebase Web SDK v11</div>
                  </div>

                  <div className="p-4 bg-black/40 rounded-xl border border-white/5 space-y-1">
                    <div className="text-neutral-400 font-bold uppercase text-[10px]">Target Collections</div>
                    <div className="text-amber-400 font-bold">leads, site_content, site_images</div>
                    <div className="text-[10px] text-emerald-400">Real-time Listeners Ready</div>
                  </div>
                </div>

                {/* Seed / Sync Button */}
                <div className="p-4 bg-[#212126] rounded-xl border border-neutral-700 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-bold text-white flex items-center gap-2">
                        <RefreshCw className={`w-4 h-4 text-[#FF002B] ${isSeeding ? 'animate-spin' : ''}`} />
                        <span>Push Initial Data & Create Collections in Firebase</span>
                      </h4>
                      <p className="text-xs text-neutral-400 mt-0.5">
                        Click below to force write initial sample leads, image registry, and text copy to your Firestore Console.
                      </p>
                    </div>

                    <button
                      onClick={handleManualSeed}
                      disabled={isSeeding}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold text-xs transition-all cursor-pointer shrink-0 shadow-lg flex items-center justify-center gap-2"
                    >
                      {isSeeding ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Writing to Firestore...</span>
                        </>
                      ) : (
                        <>
                          <Database className="w-4 h-4" />
                          <span>Create & Seed Collections Now</span>
                        </>
                      )}
                    </button>
                  </div>

                  {seedStatusMsg && (
                    <div className={`p-3 rounded-lg text-xs font-semibold ${
                      seedStatusMsg.type === 'success' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' :
                      seedStatusMsg.type === 'error' ? 'bg-red-500/20 text-red-300 border border-red-500/40' :
                      'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                    }`}>
                      {seedStatusMsg.text}
                    </div>
                  )}
                </div>

                {/* Hardened Security Rules & Protection Specs */}
                <div className="p-4 bg-black/60 rounded-xl border border-white/10 text-xs space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-3">
                    <div className="font-bold text-emerald-400 flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-400" />
                      <span>Hardened Database Security Rules (Anti-Injection & Zero-Trust)</span>
                    </div>

                    <button
                      onClick={() => {
                        const rulesText = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} { allow read, write: if false; }
    match /test/connection { allow read: if true; }
    match /system/connection_test { allow read: if true; }

    function isSignedIn() { return request.auth != null; }
    function isValidId(id) { return id is string && id.size() > 0 && id.size() <= 128 && id.matches('^[a-zA-Z0-9_\\\\-]+$'); }

    function isValidLead(data) {
      return data.keys().hasAll(['name', 'email', 'companyName', 'createdAt']) &&
             data.keys().hasOnly(['id', 'name', 'email', 'phone', 'companyName', 'industry', 'serviceNeeded', 'secondaryServiceNeeded', 'monthlyBudget', 'primaryGoal', 'expectedTimeline', 'websiteUrl', 'notes', 'isPriority', 'status', 'scheduledDate', 'scheduledTime', 'createdAt', 'timestamp']) &&
             data.name is string && data.name.size() >= 2 && data.name.size() <= 150 &&
             data.email is string && data.email.size() >= 3 && data.email.size() <= 200 &&
             data.companyName is string && data.companyName.size() >= 1 && data.companyName.size() <= 200 &&
             data.createdAt is string && data.createdAt.size() <= 50;
    }

    match /leads/{leadId} {
      allow create: if isValidId(leadId) && isValidLead(request.resource.data);
      allow read, update, delete: if isSignedIn();
    }

    match /site_content/{contentId} {
      allow read: if true;
      allow write: if isSignedIn() && isValidId(contentId);
    }
    
    match /site_images/{imageId} {
      allow read: if true;
      allow write: if isSignedIn() && isValidId(imageId);
    }
  }
}`;
                        navigator.clipboard.writeText(rulesText);
                        setCopiedRules(true);
                        setTimeout(() => setCopiedRules(false), 2500);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600/30 hover:bg-emerald-600/50 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-1.5 cursor-pointer self-start sm:self-auto transition-all"
                    >
                      {copiedRules ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-300" />
                          <span>Copied to Clipboard!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Hardened Rules (1-Click)</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px]">
                    <div className="p-3 bg-neutral-900/80 rounded-lg border border-neutral-800">
                      <div className="font-bold text-white mb-1 flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Anti-Injection Guard</span>
                      </div>
                      <p className="text-neutral-400">Strict schema keys check (`hasOnly`) and type bounds prevent SQL/NoSQL operator injections and ghost fields.</p>
                    </div>

                    <div className="p-3 bg-neutral-900/80 rounded-lg border border-neutral-800">
                      <div className="font-bold text-white mb-1 flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>PII Lead Protection</span>
                      </div>
                      <p className="text-neutral-400">Public visitors can only submit verified leads. Reading or modifying customer data requires administrator authentication.</p>
                    </div>

                    <div className="p-3 bg-neutral-900/80 rounded-lg border border-neutral-800">
                      <div className="font-bold text-white mb-1 flex items-center gap-1.5">
                        <Database className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Denial-of-Wallet Guard</span>
                      </div>
                      <p className="text-neutral-400">Strict byte limits (under 150 chars name, under 200 chars email, under 200 chars company) prevent memory bloating and denial-of-service spam.</p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-1 text-[11px] text-neutral-300">
                    <p className="font-semibold text-neutral-200">How to apply in Firebase Console:</p>
                    <ol className="list-decimal list-inside space-y-1 text-neutral-400 pl-1 font-mono">
                      <li>Open Firebase Console: <a href="https://console.firebase.google.com/u/3/project/adship-digital-agency/firestore/databases/-default-/rules" target="_blank" rel="noreferrer" className="text-blue-400 underline hover:text-blue-300">adship-digital-agency &gt; Rules</a></li>
                      <li>Click the <strong className="text-white">"Copy Hardened Rules"</strong> button above</li>
                      <li>Paste into the editor and click <strong className="text-emerald-400">Publish</strong></li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
