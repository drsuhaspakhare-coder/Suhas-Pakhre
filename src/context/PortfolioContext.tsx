import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { resolveAssetUrl } from '../utils/assetUrl';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/portfolioData';
import { sanitizeContactRecord, type SanitizedContact } from '../utils/security';

export type EditableContact = SanitizedContact;

const CONTACT_STORAGE_KEY = 'pakhare_portfolio_contact_v1';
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
  updateContactInfo: (next: EditableContact) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({
  initialContact,
  children,
}: {
  initialContact: EditableContact;
  children: ReactNode;
}) {
  const normalizedDefaults = sanitizeContactRecord(initialContact, initialContact);

  useEffect(() => {
    try {
      window.localStorage.removeItem(LEGACY_THEME_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    const rootStyle = document.documentElement.style;
    for (const varName of THEME_VAR_NAMES) {
      rootStyle.removeProperty(varName);
    }
  }, []);

  const [contactInfo, setContactInfo] = useState<EditableContact>(() => {
    if (typeof window === 'undefined') return normalizedDefaults;
    try {
      const saved = window.localStorage.getItem(CONTACT_STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        return sanitizeContactRecord(parsed, normalizedDefaults);
      }
    } catch {
      // ignore malformed storage entries and fall back to verified defaults
    }
    return normalizedDefaults;
  });

  const getResolvedSrc = (
    _slotKey: string | null | undefined,
    defaultSrc: string | null | undefined
  ): string | null => {
    return resolveAssetUrl(defaultSrc);
  };

  const updateContactInfo = (next: EditableContact) => {
    const sanitized = sanitizeContactRecord(next, normalizedDefaults);
    setContactInfo(sanitized);
    try {
      window.localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(sanitized));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        allGalleryPhotos: GALLERY_PHOTOS,
        getResolvedSrc,
        contactInfo,
        updateContactInfo,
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
