/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { GALLERY_PHOTOS, PROFILE, SITE_URL } from './data/portfolioData';
import { PortfolioProvider } from './context/PortfolioContext';
import ErrorBoundary from './components/ErrorBoundary';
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
import type { StandaloneLightboxPhoto } from './components/LightboxModal';

const LightboxModal = lazy(() => import('./components/LightboxModal'));

function AppContent() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [standalonePhoto, setStandalonePhoto] = useState<StandaloneLightboxPhoto | null>(null);

  const handleOpenImage = useCallback((photo: StandaloneLightboxPhoto) => {
    if (photo.slotKey) {
      const idx = GALLERY_PHOTOS.findIndex((p) => p.slotKey === photo.slotKey);
      if (idx !== -1) {
        setStandalonePhoto(null);
        setLightboxIndex(idx);
        return;
      }
    }
    setLightboxIndex(null);
    setStandalonePhoto(photo);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
    setStandalonePhoto(null);
  }, []);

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
        <motion.main
          id="main-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <Hero onOpenImage={handleOpenImage} />
          <AboutSection onOpenImage={handleOpenImage} />
          <CareerStats />
          <EducationTimeline />
          <ResearchSection onOpenImage={handleOpenImage} />
          <PublicationsSection />
          <LeadershipSection onOpenImage={handleOpenImage} />
          <AwardsSection onOpenPhoto={(idx) => setLightboxIndex(idx)} />
          <ActivitiesSection onOpenImage={handleOpenImage} />
          <GallerySection onOpenPhoto={(idx) => setLightboxIndex(idx)} />
          <MediaSection />
          <ContactSection />
        </motion.main>
        <Footer />
      </div>
      <FloatingDock />
      <Suspense fallback={null}>
        <AnimatePresence>
          {(lightboxIndex !== null || standalonePhoto !== null) && (
            <LightboxModal
              lightboxIndex={lightboxIndex}
              standalonePhoto={standalonePhoto}
              onClose={handleCloseLightbox}
              setLightboxIndex={setLightboxIndex}
            />
          )}
        </AnimatePresence>
      </Suspense>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = SITE_URL;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = SITE_URL;
  }, []);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <PortfolioProvider initialContact={PROFILE.contact}>
          <AppContent />
        </PortfolioProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
