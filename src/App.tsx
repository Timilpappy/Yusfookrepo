/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PartnersSection } from './components/PartnersSection';
import { ServicesSection } from './components/ServicesSection';
import { WorkProcessSection } from './components/WorkProcessSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { AboutPage } from './components/AboutPage';
import { WhoWeServePage } from './components/WhoWeServePage';
import { InsightsPage } from './components/InsightsPage';
import { InsightDetailPage } from './components/InsightDetailPage';
import { SolutionsPage } from './components/SolutionsPage';
import { StructurePage } from './components/StructurePage';
import { CareersPage } from './components/CareersPage';
import { INSIGHT_TOPICS } from './data/insightsData';
import { ConsultationSection } from './components/ConsultationSection';
import { FooterSection } from './components/FooterSection';

type PageRoute =
  | 'home'
  | 'about'
  | 'who-we-serve'
  | 'insights'
  | 'insight-detail'
  | 'solution'
  | 'structure'
  | 'career';

function parseHash(): { page: PageRoute; topicId: string | null } {
  const hash = window.location.hash;
  if (hash === '#about') return { page: 'about', topicId: null };
  if (hash === '#who-we-serve') return { page: 'who-we-serve', topicId: null };
  if (hash === '#insights') return { page: 'insights', topicId: null };
  if (hash === '#solution') return { page: 'solution', topicId: null };
  if (hash === '#structure') return { page: 'structure', topicId: null };
  if (hash === '#career') return { page: 'career', topicId: null };
  if (hash.startsWith('#insights/')) {
    const id = hash.slice('#insights/'.length);
    if (INSIGHT_TOPICS.some((t) => t.id === id)) {
      return { page: 'insight-detail', topicId: id };
    }
    return { page: 'insights', topicId: null };
  }
  return { page: 'home', topicId: null };
}

function getActiveNavForRoute(route: PageRoute): string | null {
  if (route === 'about') return 'ABOUT US';
  if (route === 'who-we-serve') return 'WHO WE SERVE';
  if (route === 'insights' || route === 'insight-detail') return 'INSIGHTS';
  if (route === 'solution') return 'SOLUTION';
  if (route === 'structure') return 'YUSFOOK STRUCTURE';
  return null;
}

export default function App() {
  const initial = parseHash();
  const [page, setPage] = useState<PageRoute>(initial.page);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(initial.topicId);
  const [activeNav, setActiveNav] = useState<string | null>(() =>
    getActiveNavForRoute(initial.page)
  );
  const [preselectedService, setPreselectedService] = useState('');
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHash();
      setPage(next.page);
      setSelectedTopicId(next.topicId);
      setActiveNav(getActiveNavForRoute(next.page));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navigateToHome = (targetSectionId?: string) => {
    const wasElsewhere = page !== 'home';
    setPage('home');
    setSelectedTopicId(null);
    if (window.location.hash && window.location.hash !== '#home') {
      window.history.pushState(null, '', '#home');
    }
    if (targetSectionId) {
      window.setTimeout(
        () => scrollToSection(targetSectionId),
        wasElsewhere ? 60 : 0
      );
    } else {
      setActiveNav(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToPage = (
    targetPage: 'about' | 'who-we-serve' | 'insights' | 'solution' | 'structure' | 'career'
  ) => {
    const hashMap = {
      about: '#about',
      'who-we-serve': '#who-we-serve',
      insights: '#insights',
      solution: '#solution',
      structure: '#structure',
      career: '#career',
    } as const;
    const hash = hashMap[targetPage];
    setPage(targetPage);
    setSelectedTopicId(null);
    setActiveNav(getActiveNavForRoute(targetPage));
    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToInsightTopic = (topicId: string) => {
    const hash = `#insights/${topicId}`;
    setPage('insight-detail');
    setSelectedTopicId(topicId);
    setActiveNav('INSIGHTS');
    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConsultationScroll = () => {
    const hasInlineForm =
      page === 'home' ||
      page === 'about' ||
      page === 'who-we-serve' ||
      page === 'solution' ||
      page === 'structure' ||
      (page === 'insight-detail' && selectedTopicId === 'digital-ajo');

    if (!hasInlineForm) {
      navigateToHome('consultation');
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 500);
      return;
    }

    scrollToSection('consultation');
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const handleNavClick = (label: string) => {
    if (label === 'ABOUT US') {
      navigateToPage('about');
      return;
    }
    if (label === 'WHO WE SERVE') {
      navigateToPage('who-we-serve');
      return;
    }
    if (label === 'INSIGHTS') {
      navigateToPage('insights');
      return;
    }
    if (label === 'SOLUTION') {
      navigateToPage('solution');
      return;
    }
    if (label === 'YUSFOOK STRUCTURE') {
      navigateToPage('structure');
      return;
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    const hasInlineForm =
      page === 'home' ||
      page === 'about' ||
      page === 'who-we-serve' ||
      page === 'solution' ||
      page === 'structure' ||
      (page === 'insight-detail' && selectedTopicId === 'digital-ajo');

    if (!hasInlineForm) {
      navigateToHome('consultation');
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 500);
      return;
    }

    scrollToSection('consultation');
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const handleFooterQuickLink = (link: string) => {
    if (link === 'About Us') {
      navigateToPage('about');
      return;
    }
    if (link === 'Our Service') {
      navigateToPage('solution');
      return;
    }
    if (link === 'Case Study') {
      navigateToPage('insights');
      return;
    }
    if (link === 'Contact Us') {
      handleConsultationScroll();
      return;
    }
    if (link === 'Career') {
      navigateToPage('career');
      return;
    }
  };

  const activeTopic =
    INSIGHT_TOPICS.find((t) => t.id === selectedTopicId) ?? INSIGHT_TOPICS[0];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#020320]">
      <Navbar
        onNavClick={handleNavClick}
        onLogoClick={() => navigateToHome()}
        activeNav={activeNav}
      />

      <main className="flex-1">
        {page === 'about' ? (
          <>
            <AboutPage
              onConsultationClick={handleConsultationScroll}
              onNavigateToSolutions={() => navigateToPage('solution')}
              onNavigateToStructure={() => navigateToPage('structure')}
              onReadInsight={navigateToInsightTopic}
            />
            <ConsultationSection
              preselectedService={preselectedService}
              nameInputRef={nameInputRef}
            />
          </>
        ) : page === 'who-we-serve' ? (
          <>
            <WhoWeServePage onSelectService={handleSelectService} />
            <ConsultationSection
              preselectedService={preselectedService}
              nameInputRef={nameInputRef}
            />
          </>
        ) : page === 'insights' ? (
          <InsightsPage onSelectTopic={navigateToInsightTopic} />
        ) : page === 'insight-detail' ? (
          <InsightDetailPage
            topic={activeTopic}
            onBackToInsights={() => navigateToPage('insights')}
            onSelectTopic={navigateToInsightTopic}
            onRequestConsultation={handleSelectService}
            nameInputRef={nameInputRef}
          />
        ) : page === 'solution' ? (
          <>
            <SolutionsPage
              onSelectService={handleSelectService}
              onReadCaseStudy={navigateToInsightTopic}
            />
            <ConsultationSection
              preselectedService={preselectedService}
              nameInputRef={nameInputRef}
            />
          </>
        ) : page === 'structure' ? (
          <>
            <StructurePage onConsultationClick={handleConsultationScroll} />
            <ConsultationSection
              preselectedService={preselectedService}
              nameInputRef={nameInputRef}
            />
          </>
        ) : page === 'career' ? (
          <CareersPage onBackHome={() => navigateToHome()} />
        ) : (
          <>
            <HeroSection onPrimaryCta={handleConsultationScroll} />
            <PartnersSection />
            <ServicesSection onSelectService={handleSelectService} />
            <WorkProcessSection />
            <WhyChooseUsSection />
            <ConsultationSection
              preselectedService={preselectedService}
              nameInputRef={nameInputRef}
            />
          </>
        )}
      </main>

      <FooterSection
        onQuickLinkClick={handleFooterQuickLink}
        onLogoClick={() => navigateToHome()}
      />
    </div>
  );
}
