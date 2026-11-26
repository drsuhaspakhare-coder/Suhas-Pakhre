/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PROFILE } from './data/portfolioData';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import Navbar from './components/Navbar';
import AmbientBokehCanvas from './components/AmbientBokehCanvas';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import CareerStats from './components/CareerStats';
import EducationTimeline from './components/EducationTimeline';
import ResearchSection from './components/ResearchSection';
import PublicationsSection from './components/PublicationsSection';
import LeadershipSection from './components/LeadershipSection';
import AwardsSection from './components/AwardsSection';
import GallerySection from './components/GallerySection';
import MediaSection from './components/MediaSection';
import ActivitiesSection from './components/ActivitiesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingDock from './components/FloatingDock';

const LightboxModal = lazy(() => import('./components/LightboxModal'));
const ImageManagerModal = lazy(() => import('./components/ImageManagerModal'));
const ImageEditor = lazy(() => import('./components/ImageEditor'));

function AppContent() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { isImageManagerOpen, isImageEditorOpen } = usePortfolio();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-navy-900 text-ink-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-gold-500 focus:text-navy-950 focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>
      <AmbientBokehCanvas />
      <div className="relative z-10">
        <Navbar />
        <main id="main-content">
          <Hero />
          <AboutSection />
          <CareerStats />
          <EducationTimeline />
          <ResearchSection />
          <PublicationsSection />
          <LeadershipSection />
          <AwardsSection onOpenPhoto={(idx) => setLightboxIndex(idx)} />
          <ActivitiesSection />
          <GallerySection onOpenPhoto={(idx) => setLightboxIndex(idx)} />
          <MediaSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
      <FloatingDock />
      <Suspense fallback={null}>
        {lightboxIndex !== null && (
          <LightboxModal lightboxIndex={lightboxIndex} setLightboxIndex={setLightboxIndex} />
        )}
        {isImageManagerOpen && <ImageManagerModal />}
        {isImageEditorOpen && <ImageEditor />}
      </Suspense>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <PortfolioProvider initialContact={PROFILE.contact}>
        <AppContent />
      </PortfolioProvider>
    </MotionConfig>
  );
}
