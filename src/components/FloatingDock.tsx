import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Camera, Check, Palette, Sliders } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function FloatingDock() {
  const { openImageEditor, setImageManagerOpen, activeTheme, themes, setThemeId } = usePortfolio();
  const [showTop, setShowTop] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!themeMenuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setThemeMenuOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [themeMenuOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Mobile Back-to-Top Floating Button */}
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className="md:hidden fixed bottom-4 right-4 z-40 w-11 h-11 min-h-[44px] min-w-[44px] rounded-xl bg-navy-950/95 backdrop-blur-md border border-gold-500/35 text-gold-300 hover:bg-gold-500 hover:text-navy-950 shadow-xl flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Desktop Utility Dock */}
      <div
        ref={dockRef}
        className="hidden md:flex flex-col items-end gap-2 fixed bottom-5 right-5 z-40"
      >
        {themeMenuOpen && (
          <div
            role="dialog"
            aria-label="Choose website color theme"
            className="w-64 rounded-xl bg-navy-950/95 backdrop-blur-xl border border-gold-500/30 shadow-2xl p-2.5 space-y-1"
          >
            <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-500">
              Color Theme
            </p>
            {themes.map((item) => {
              const isSelected = item.id === activeTheme.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setThemeId(item.id);
                    setThemeMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-navy-800 border border-gold-500/40 text-white'
                      : 'hover:bg-navy-800/60 border border-transparent text-ink-100'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-4 h-4 rounded-full border border-white/25 shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${item.swatchPrimary} 50%, ${item.swatchAccent} 50%)`,
                      }}
                    />
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold truncate">{item.name}</span>
                      <span className="block text-[10px] text-ink-100/70 truncate">
                        {item.subtitle}
                      </span>
                    </span>
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-gold-300 shrink-0" />}
                </button>
              );
            })}
          </div>
        )}

        <div className="flex items-center gap-1.5 p-1.5 rounded-xl bg-navy-950/90 backdrop-blur-md border border-gold-500/25 shadow-xl">
          <button
            type="button"
            onClick={() => setThemeMenuOpen((prev) => !prev)}
            aria-expanded={themeMenuOpen}
            title="Change website color theme"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-ink-100 hover:bg-navy-800 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <Palette className="w-3.5 h-3.5 text-gold-500" />
            <span>{activeTheme.name}</span>
          </button>

          <button
            type="button"
            onClick={() => openImageEditor('director-hero')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold-500 text-navy-950 text-xs font-semibold hover:bg-gold-300 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Image Editor</span>
          </button>

          <button
            type="button"
            onClick={() => setImageManagerOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-ink-100 hover:bg-navy-800 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <Camera className="w-3.5 h-3.5 text-gold-500" />
            <span>Photos</span>
          </button>

          {showTop && (
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="p-1.5 rounded-lg border border-gold-500/25 text-gold-300 hover:bg-gold-500 hover:text-navy-950 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </>
  );
}
