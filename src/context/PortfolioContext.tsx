import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  deleteStoredPhoto,
  getAllStoredPhotos,
  readFileAsDataUrl,
  saveStoredPhoto,
  type StoredPhoto,
} from '../utils/photoStore';
import { resolveAssetUrl } from '../utils/assetUrl';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/portfolioData';
import {
  applyThemeCssVars,
  DEFAULT_THEME_ID,
  getPortfolioTheme,
  PORTFOLIO_THEMES,
  type PortfolioTheme,
  type ThemeId,
} from '../data/themes';

export interface EditableContact {
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  youtube: string;
  twitter: string;
}

const CONTACT_STORAGE_KEY = 'pakhare_portfolio_contact_v1';
const THEME_STORAGE_KEY = 'pakhare_portfolio_theme_v2';

interface PhotoContextValue {
  photosMap: Record<string, StoredPhoto>;
  allGalleryPhotos: GalleryPhoto[];
  isImageManagerOpen: boolean;
  setImageManagerOpen: (open: boolean) => void;
  isImageEditorOpen: boolean;
  editorInitialSlot: string;
  openImageEditor: (slotKey?: string) => void;
  closeImageEditor: () => void;
  uploadPhotoToSlot: (
    slotKey: string,
    file: File,
    meta?: { title?: string; category?: GalleryPhoto['category'] }
  ) => Promise<void>;
  saveDataUrlToSlot: (
    slotKey: string,
    dataUrl: string,
    meta?: { title?: string; category?: GalleryPhoto['category'] }
  ) => Promise<void>;
  removePhotoFromSlot: (slotKey: string) => Promise<void>;
  getResolvedSrc: (
    slotKey: string | null | undefined,
    defaultSrc: string | null | undefined
  ) => string | null;
  contactInfo: EditableContact;
  updateContactInfo: (next: EditableContact) => void;
  activeTheme: PortfolioTheme;
  themes: PortfolioTheme[];
  setThemeId: (id: ThemeId) => void;
}

const PhotoContext = createContext<PhotoContextValue | null>(null);

export function PortfolioProvider({
  initialContact,
  children,
}: {
  initialContact: EditableContact;
  children: ReactNode;
}) {
  const [photosMap, setPhotosMap] = useState<Record<string, StoredPhoto>>({});
  const [isImageManagerOpen, setImageManagerOpen] = useState(false);
  const [isImageEditorOpen, setImageEditorOpen] = useState(false);
  const [editorInitialSlot, setEditorInitialSlot] = useState<string>('director-hero');

  const [themeId, setThemeIdState] = useState<ThemeId>(() => {
    if (typeof window === 'undefined') return DEFAULT_THEME_ID;
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null;
      if (saved && PORTFOLIO_THEMES.some((t) => t.id === saved)) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_THEME_ID;
  });

  const activeTheme = getPortfolioTheme(themeId);

  useEffect(() => {
    applyThemeCssVars(activeTheme);
  }, [activeTheme]);

  const setThemeId = (nextId: ThemeId) => {
    setThemeIdState(nextId);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextId);
    } catch {
      // ignore storage errors
    }
  };

  const [contactInfo, setContactInfo] = useState<EditableContact>(() => {
    if (typeof window === 'undefined') return initialContact;
    try {
      const saved = window.localStorage.getItem(CONTACT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<EditableContact>;
        const upgradedEmail =
          !parsed.email || parsed.email.includes('Placeholder')
            ? initialContact.email
            : parsed.email;
        const upgradedPhone =
          !parsed.phone || parsed.phone.includes('00000') || parsed.phone.includes('Add verified')
            ? initialContact.phone
            : parsed.phone;
        return {
          ...initialContact,
          ...parsed,
          email: upgradedEmail,
          phone: upgradedPhone,
        };
      }
    } catch {
      // ignore storage errors
    }
    return initialContact;
  });

  useEffect(() => {
    void getAllStoredPhotos().then(setPhotosMap);
  }, []);

  const openImageEditor = (slotKey?: string) => {
    setEditorInitialSlot(slotKey || 'director-hero');
    setImageManagerOpen(false);
    setImageEditorOpen(true);
  };

  const closeImageEditor = () => {
    setImageEditorOpen(false);
  };

  const saveDataUrlToSlot = async (
    slotKey: string,
    dataUrl: string,
    meta?: { title?: string; category?: GalleryPhoto['category'] }
  ) => {
    const existing = photosMap[slotKey];
    const entry: StoredPhoto = {
      slotKey,
      dataUrl,
      title: meta?.title ?? existing?.title,
      category: meta?.category ?? existing?.category,
      updatedAt: Date.now(),
    };
    await saveStoredPhoto(entry);
    setPhotosMap((prev) => ({ ...prev, [slotKey]: entry }));
  };

  const uploadPhotoToSlot = async (
    slotKey: string,
    file: File,
    meta?: { title?: string; category?: GalleryPhoto['category'] }
  ) => {
    const dataUrl = await readFileAsDataUrl(file);
    await saveDataUrlToSlot(slotKey, dataUrl, meta);
  };

  const removePhotoFromSlot = async (slotKey: string) => {
    await deleteStoredPhoto(slotKey);
    setPhotosMap((prev) => {
      const next = { ...prev };
      delete next[slotKey];
      return next;
    });
  };

  const getResolvedSrc = (
    slotKey: string | null | undefined,
    defaultSrc: string | null | undefined
  ): string | null => {
    if (slotKey && photosMap[slotKey]?.dataUrl) {
      return photosMap[slotKey].dataUrl;
    }
    return resolveAssetUrl(defaultSrc);
  };

  const updateContactInfo = (next: EditableContact) => {
    setContactInfo(next);
    try {
      window.localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const knownSlotKeys = new Set(GALLERY_PHOTOS.map((p) => p.slotKey));
  const extraUploads: GalleryPhoto[] = Object.values(photosMap)
    .filter((item) => item.slotKey.startsWith('extra-') && !knownSlotKeys.has(item.slotKey))
    .sort((a, b) => a.updatedAt - b.updatedAt)
    .map((item, idx) => ({
      id: 1000 + idx,
      slotKey: item.slotKey,
      src: item.dataUrl,
      title: item.title || `Uploaded Photograph ${idx + 1}`,
      category: item.category || 'Academic Events',
    }));

  const allGalleryPhotos: GalleryPhoto[] = [
    ...GALLERY_PHOTOS.map((photo) => ({
      ...photo,
      src: photosMap[photo.slotKey]?.dataUrl || photo.src,
      title: photosMap[photo.slotKey]?.title || photo.title,
      category: photosMap[photo.slotKey]?.category || photo.category,
    })),
    ...extraUploads,
  ];

  return (
    <PhotoContext.Provider
      value={{
        photosMap,
        allGalleryPhotos,
        isImageManagerOpen,
        setImageManagerOpen,
        isImageEditorOpen,
        editorInitialSlot,
        openImageEditor,
        closeImageEditor,
        uploadPhotoToSlot,
        saveDataUrlToSlot,
        removePhotoFromSlot,
        getResolvedSrc,
        contactInfo,
        updateContactInfo,
        activeTheme,
        themes: PORTFOLIO_THEMES,
        setThemeId,
      }}
    >
      {children}
    </PhotoContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PhotoContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}
