import { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, ChevronDown, Menu, Sliders, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';

const TRACKED_SECTIONS: Array<{ id: string; navHref: string; subHref: string }> = [
  { id: 'home', navHref: '#home', subHref: '#home' },
  { id: 'about', navHref: '#about', subHref: '#about' },
  { id: 'highlights', navHref: '#about', subHref: '#highlights' },
  { id: 'qualifications', navHref: '#about', subHref: '#qualifications' },
  { id: 'research', navHref: '#research', subHref: '#research' },
  { id: 'international-exposure', navHref: '#research', subHref: '#international-exposure' },
  { id: 'publications', navHref: '#research', subHref: '#publications' },
  { id: 'leadership', navHref: '#leadership', subHref: '#leadership' },
  { id: 'teaching', navHref: '#leadership', subHref: '#teaching' },
  { id: 'achievements', navHref: '#leadership', subHref: '#achievements' },
  { id: 'activities', navHref: '#gallery', subHref: '#activities' },
  { id: 'gallery', navHref: '#gallery', subHref: '#gallery' },
  { id: 'media', navHref: '#gallery', subHref: '#media' },
  { id: 'contact', navHref: '#contact', subHref: '#contact' },
];

function ScholarCrest() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="w-7 h-7 text-gold-500 shrink-0"
    >
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="8"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="rgba(var(--theme-accent-500-rgb), 0.08)"
      />
      <text
        x="18"
        y="23"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="Playfair Display, Georgia, serif"
        fontWeight="600"
        fontSize="13"
        letterSpacing="1"
      >
        SP
      </text>
    </svg>
  );
}

export default function Navbar() {
  const { setImageManagerOpen, openImageEditor, activeTheme, themes, setThemeId } = usePortfolio();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [activeSubHref, setActiveSubHref] = useState('#home');
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const syncFromScroll = useCallback(() => {
    const scrollY = window.scrollY;
    setScrolled(scrollY > 20);

    const docHeight = document.documentElement.scrollHeight;
    if (scrollY + window.innerHeight >= docHeight - 64) {
      setActiveSection('#contact');
      setActiveSubHref('#contact');
      return;
    }

    const headerOffset = 128;
    const probeY = scrollY + headerOffset;
    let matchedNav = '#home';
    let matchedSub = '#home';

    for (const item of TRACKED_SECTIONS) {
      const el = document.getElementById(item.id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top + scrollY;
      if (probeY >= top) {
        matchedNav = item.navHref;
        matchedSub = item.subHref;
      }
    }

    setActiveSection(matchedNav);
    setActiveSubHref(matchedSub);
  }, []);

  useEffect(() => {
    syncFromScroll();
    window.addEventListener('scroll', syncFromScroll, { passive: true });
    window.addEventListener('resize', syncFromScroll, { passive: true });
    window.addEventListener('hashchange', syncFromScroll);
    return () => {
      window.removeEventListener('scroll', syncFromScroll);
      window.removeEventListener('resize', syncFromScroll);
      window.removeEventListener('hashchange', syncFromScroll);
    };
  }, [syncFromScroll]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const dropdownItems = NAV_LINKS.filter((item) => item.href !== '#contact');

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-navy-950/95 backdrop-blur-md border-b border-gold-500/20'
          : 'bg-navy-900/80 backdrop-blur-sm border-b border-gold-500/12'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Scholar Wordmark */}
        <a
          href="#home"
          onClick={() => {
            setActiveSection('#home');
            setActiveSubHref('#home');
            setOpenDropdown(null);
            setMobileOpen(false);
          }}
          className="inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 group min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 rounded-md"
        >
          <ScholarCrest />
          <span className="font-serif text-base sm:text-lg font-semibold tracking-tight text-white group-hover:text-gold-300 transition-colors truncate">
            Dr. Suhas Pakhare
          </span>
        </a>

        {/* Zone 2: Clean Unboxed Typography Navigation with Accessible Dropdowns */}
        <nav
          ref={navRef}
          className="hidden lg:flex items-center gap-7"
          aria-label="Primary Navigation"
        >
          {dropdownItems.map((item) => {
            const isActive = activeSection === item.href;
            const isOpen = openDropdown === item.label;
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="inline-flex items-center gap-1">
                  <a
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => {
                      setActiveSection(item.href);
                      setActiveSubHref(item.href);
                      setOpenDropdown(null);
                    }}
                    className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 rounded-sm ${
                      isActive ? 'text-white' : 'text-ink-100 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-gold-500 transition-opacity duration-200 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </a>
                  {item.dropdown && (
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={isOpen}
                      onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                      className="p-1 text-ink-100 hover:text-gold-300 transition-colors cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-gold-300' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>

                {item.dropdown && isOpen && (
                  <div className="absolute left-0 top-full pt-2 w-60 z-50">
                    <div className="rounded-xl bg-navy-950/98 backdrop-blur-lg border border-gold-500/25 shadow-2xl py-2">
                      {item.dropdown.map((sub) => {
                        const isSubActive = activeSubHref === sub.href;
                        return (
                          <a
                            key={sub.label}
                            href={sub.href}
                            aria-current={isSubActive ? 'location' : undefined}
                            onClick={() => {
                              setOpenDropdown(null);
                              setActiveSection(item.href);
                              setActiveSubHref(sub.href);
                            }}
                            className={`block px-4 py-2.5 text-sm transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:bg-navy-800 focus-visible:text-gold-300 ${
                              isSubActive
                                ? 'bg-navy-800/80 text-gold-300 font-medium'
                                : 'text-ink-100 hover:bg-navy-800 hover:text-gold-300'
                            }`}
                          >
                            {sub.label}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="#contact"
            aria-current={activeSection === '#contact' ? 'page' : undefined}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 ${
              activeSection === '#contact'
                ? 'bg-gold-300 text-navy-950'
                : 'bg-gold-500 text-navy-950 hover:bg-gold-300'
            }`}
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg border border-gold-500/30 text-gold-300 hover:bg-navy-800 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer (Covers all 13 Sections) */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy-950/98 backdrop-blur-lg border-t border-gold-500/20 px-4 py-4 space-y-4 max-h-[82vh] overflow-y-auto">
          {NAV_LINKS.map((group) => (
            <div key={group.label} className="space-y-1">
              {group.dropdown ? (
                <>
                  <p className="px-3 pt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-500">
                    {group.label}
                  </p>
                  {group.dropdown.map((sub) => {
                    const isSubActive = activeSubHref === sub.href;
                    return (
                      <a
                        key={sub.label}
                        href={sub.href}
                        aria-current={isSubActive ? 'location' : undefined}
                        onClick={() => {
                          setActiveSection(group.href);
                          setActiveSubHref(sub.href);
                          setMobileOpen(false);
                        }}
                        className={`flex items-center min-h-[44px] px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isSubActive
                            ? 'bg-navy-800 text-gold-300'
                            : 'text-ink-100 hover:bg-navy-800 hover:text-white'
                        }`}
                      >
                        {sub.label}
                      </a>
                    );
                  })}
                </>
              ) : (
                <a
                  href={group.href}
                  aria-current={activeSection === group.href ? 'location' : undefined}
                  onClick={() => {
                    setActiveSection(group.href);
                    setActiveSubHref(group.href);
                    setMobileOpen(false);
                  }}
                  className="flex items-center min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold text-gold-300 bg-navy-800/70 border border-gold-500/25"
                >
                  {group.label} &amp; Institutional Office
                </a>
              )}
            </div>
          ))}

          <div className="pt-3 border-t border-gold-500/15 space-y-2.5">
            <p className="text-[11px] uppercase tracking-wider text-gold-500 font-semibold px-1">
              Color Theme
            </p>
            <div className="flex flex-wrap gap-2">
              {themes.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThemeId(t.id)}
                  className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                    t.id === activeTheme.id
                      ? 'border-gold-500 bg-navy-800 text-white font-semibold'
                      : 'border-gold-500/20 text-ink-100'
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full border border-white/25 shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${t.swatchPrimary} 50%, ${t.swatchAccent} 50%)`,
                    }}
                  />
                  <span>{t.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 flex flex-col min-[360px]:flex-row gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setImageManagerOpen(true);
              }}
              className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-gold-500/35 text-xs font-medium text-gold-300 cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Manage Photos</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openImageEditor('director-hero');
              }}
              className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-gold-500 text-xs font-semibold text-navy-950 cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Image Editor</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
