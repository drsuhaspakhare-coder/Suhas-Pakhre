import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { resolveAssetUrl } from '../utils/assetUrl';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/portfolioData';
import { sanitizeContactRecord, type SanitizedContact } from '../utils/security';

export type EditableContact = SanitizedContact;

const LEGACY_CONTACT_STORAGE_KEY = 'pakhare_portfolio_contact_v1';
const LEGACY_THEME_STORAGE_KEY = 'pakhare_portfolio_theme_v2';

const THEME_VAR_NAMES = [
  '--theme-bg-950',
  '--theme-bg-900',
  '--theme-bg-850',
  '--theme-bg-800',
  '--theme-bg-700',
  '--theme-accent-600',
  '--theme-accent-500',
  '--theme-accent-300',
  '--theme-accent-100',
  '--theme-ink-100',
  '--theme-bg-950-rgb',
  '--theme-bg-800-rgb',
  '--theme-accent-500-rgb',
  '--theme-accent-300-rgb',
  '--theme-accent-100-rgb',
];

interface PortfolioContextValue {
  allGalleryPhotos: GalleryPhoto[];
  getResolvedSrc: (
    slotKey: string | null | undefined,
    defaultSrc: string | null | undefined
  ) => string | null;
  contactInfo: EditableContact;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({
  initialContact,
  children,
}: {
  initialContact: EditableContact;
  children: ReactNode;
}) {
  const contactInfo = sanitizeContactRecord(initialContact, initialContact);

  useEffect(() => {
    try {
      window.localStorage.removeItem(LEGACY_THEME_STORAGE_KEY);
      window.localStorage.removeItem(LEGACY_CONTACT_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    const rootStyle = document.documentElement.style;
    for (const varName of THEME_VAR_NAMES) {
      rootStyle.removeProperty(varName);
    }
  }, []);

  const getResolvedSrc = (
    _slotKey: string | null | undefined,
    defaultSrc: string | null | undefined
  ): string | null => {
    return resolveAssetUrl(defaultSrc);
  };

  return (
    <PortfolioContext.Provider
      value={{
        allGalleryPhotos: GALLERY_PHOTOS,
        getResolvedSrc,
        contactInfo,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}
