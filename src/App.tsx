import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { Preloader } from './components/Preloader';
import { ScrollProgress } from './components/ScrollProgress';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { EventShowcaseSection } from './components/EventShowcaseSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { IndustriesSection } from './components/IndustriesSection';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

// Modals & Floating Widgets
import { LeadQualificationModal } from './components/LeadQualificationModal';
import { AdminCrmModal } from './components/AdminCrmModal';
import { SecurityBadgeModal } from './components/SecurityBadgeModal';
import { WhatsAppButton } from './components/WhatsAppButton';

// Sub Pages
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

import { LeadSubmission } from './types';
import { subscribeToLeads } from './lib/firebase';

export default function App() {
  const [isPreloaded, setIsPreloaded] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isCrmOpen, setIsCrmOpen] = useState(false);
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    try {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
      });

      let rafId: number;
      function raf(time: number) {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      }

      rafId = requestAnimationFrame(raf);

      return () => {
        cancelAnimationFrame(rafId);
        lenis.destroy();
      };
    } catch (e) {
      console.warn('Lenis smooth scroll fallback', e);
    }
  }, []);

  // Leads state synced with Firebase
  const [leads, setLeads] = useState<LeadSubmission[]>([
    {
      id: 'LEAD-984210',
      timestamp: new Date().toISOString(),
      companyName: 'Velvet & Co. Fashion',
      industry: 'E-commerce',
      serviceNeeded: 'Performance Marketing (Meta & Google Ads)',
      monthlyBudget: '₹50,000 - ₹1,00,000',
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
    }
  ]);

  useEffect(() => {
    const unsub = subscribeToLeads((firestoreLeads) => {
      if (firestoreLeads && firestoreLeads.length > 0) {
        setLeads(firestoreLeads);
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  const handleLeadCaptured = (newLead: LeadSubmission) => {
    setLeads((prev) => {
      const exists = prev.find((l) => l.id === newLead.id);
      if (exists) {
        return prev.map((l) => (l.id === newLead.id ? newLead : l));
      }
      return [newLead, ...prev];
    });
  };

  const handleUpdateLeadStatus = (id: string, newStatus: LeadSubmission['status']) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: newStatus } : l))
    );
  };

  const [selectedBudget, setSelectedBudget] = useState<string | undefined>(undefined);

  const openBookingWithBudget = (budgetRange: string) => {
    setSelectedBudget(budgetRange);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white selection:bg-[#FF002B] selection:text-white flex flex-col font-sans relative overflow-x-clip">
      
      {/* 1. Cinematic Preloader on Page Load */}
      <Preloader onComplete={() => setIsPreloaded(true)} />

      {/* 2. Top Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Sticky Header Nav */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenCrm={() => setIsCrmOpen(true)}
        onOpenSecurity={() => setIsSecurityOpen(true)}
        leadCount={leads.length}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            <Hero
              onOpenBooking={() => setIsBookingOpen(true)}
              setActiveTab={setActiveTab}
              isPreloaded={isPreloaded}
            />
            <ServicesSection
              onOpenBooking={() => setIsBookingOpen(true)}
            />
            <EventShowcaseSection
              onOpenBooking={() => setIsBookingOpen(true)}
            />
            <CaseStudiesSection
              onOpenBooking={() => setIsBookingOpen(true)}
            />
            <IndustriesSection
              onOpenBooking={() => setIsBookingOpen(true)}
            />
            <ProcessSection
              onOpenBooking={() => setIsBookingOpen(true)}
            />
            <AboutSection
              onOpenBooking={() => setIsBookingOpen(true)}
            />
            <TestimonialsSection
              onOpenBooking={() => setIsBookingOpen(true)}
            />
            <FaqSection />
          </>
        )}

        {activeTab === 'services' && (
          <ServicesSection
            onOpenBooking={() => setIsBookingOpen(true)}
          />
        )}

        {activeTab === 'case-studies' && (
          <CaseStudiesSection
            onOpenBooking={() => setIsBookingOpen(true)}
          />
        )}

        {activeTab === 'industries' && (
          <IndustriesSection
            onOpenBooking={() => setIsBookingOpen(true)}
          />
        )}

        {activeTab === 'process' && (
          <ProcessSection
            onOpenBooking={() => setIsBookingOpen(true)}
          />
        )}

        {activeTab === 'about' && (
          <AboutPage
            onOpenBooking={() => setIsBookingOpen(true)}
          />
        )}

        {activeTab === 'blog' && (
          <BlogPage
            onOpenBooking={() => setIsBookingOpen(true)}
          />
        )}

        {activeTab === 'contact' && (
          <ContactPage
            onOpenBooking={() => setIsBookingOpen(true)}
          />
        )}

        {activeTab === 'privacy' && <LegalPage type="privacy" />}
        {activeTab === 'terms' && <LegalPage type="terms" />}
        {activeTab === 'cookies' && <LegalPage type="cookies" />}
      </main>

      {/* Agency Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenSecurity={() => setIsSecurityOpen(true)}
        onOpenCrm={() => setIsCrmOpen(true)}
      />

      {/* Floating WhatsApp Widget */}
      <WhatsAppButton />

      {/* Modals */}
      <LeadQualificationModal
        isOpen={isBookingOpen}
        onClose={() => {
          setIsBookingOpen(false);
          setSelectedBudget(undefined);
        }}
        onLeadCaptured={handleLeadCaptured}
        initialBudget={selectedBudget}
      />

      <AdminCrmModal
        isOpen={isCrmOpen}
        onClose={() => setIsCrmOpen(false)}
        leads={leads}
        onUpdateStatus={handleUpdateLeadStatus}
      />

      <SecurityBadgeModal
        isOpen={isSecurityOpen}
        onClose={() => setIsSecurityOpen(false)}
      />

    </div>
  );
}
