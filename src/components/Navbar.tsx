import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';
import { resolveAssetUrl } from '../utils/assetUrl';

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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [activeSubHref, setActiveSubHref] = useState('#home');
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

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
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setMobileOpen(false);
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
  const logoSrc = resolveAssetUrl('/images/sp-monogram.webp') ?? '';

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy-950/98 border-b border-gold-500/25 shadow-lg'
          : 'bg-navy-900/95 border-b border-gold-500/12'
      }`}
    >
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 inset-x-0 h-[2px] origin-left bg-gradient-to-r from-gold-600 via-gold-300 to-gold-500 z-[60] pointer-events-none"
      />
      <div className="portfolio-container h-[68px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: SP Monogram Emblem + Scholar Wordmark */}
        <a
          href="#home"
          onClick={() => {
            setActiveSection('#home');
            setActiveSubHref('#home');
            setOpenDropdown(null);
            setMobileOpen(false);
          }}
          aria-label="Dr. Suhas Pakhare — Home"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group min-w-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
        >
          <span className="w-11 h-11 rounded-xl bg-black border border-gold-500/55 p-1 shadow-md flex items-center justify-center shrink-0 group-hover:border-gold-300 transition-colors">
            <img
              src={logoSrc}
              alt="SP Academic Monogram"
              width={512}
              height={439}
              decoding="async"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="font-serif text-base sm:text-lg font-semibold tracking-tight text-white group-hover:text-gold-300 transition-colors truncate">
            Dr. Suhas Pakhare
          </span>
        </a>

        {/* Zone 2: Clean Unboxed Typography Navigation with Accessible Dropdowns */}
        <nav
          className="hidden lg:flex items-center gap-5 xl:gap-8"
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
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        aria-hidden="true"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 rounded-full"
                      />
                    )}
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

                <AnimatePresence>
                  {item.dropdown && isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-0 top-full pt-2 w-60 z-50"
                    >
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
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="#contact"
            onClick={() => {
              setActiveSection('#contact');
              setActiveSubHref('#contact');
              setOpenDropdown(null);
              setMobileOpen(false);
            }}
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
            className="lg:hidden p-2 rounded-lg border border-gold-500/30 text-gold-300 hover:bg-navy-800 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer (Covers all 13 Sections) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-navy-950/98 backdrop-blur-lg border-t border-gold-500/20 px-4 py-4 space-y-4 max-h-[82vh] overflow-y-auto"
          >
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
                    className="flex items-center min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold text-gold-300 bg-navy-800/70 border border-gold-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
                  >
                    {group.label} &amp; Institutional Office
                  </a>
                )}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
