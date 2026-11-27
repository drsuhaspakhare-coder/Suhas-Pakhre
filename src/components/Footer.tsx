import { Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import { resolveAssetUrl } from '../utils/assetUrl';
import SocialLinks, { useVerifiedProfiles } from './SocialLinks';
import ScrollReveal from './ScrollReveal';

const FOOTER_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About Me', href: '#about' },
  { label: 'Career Highlights', href: '#highlights' },
  { label: 'Qualifications', href: '#qualifications' },
  { label: 'Research Interests', href: '#research' },
  { label: 'Intl. Exposure', href: '#international-exposure' },
  { label: 'Publications', href: '#publications' },
  { label: 'Academic Leadership', href: '#leadership' },
  { label: 'Teaching Experience', href: '#teaching' },
  { label: 'Awards & Honours', href: '#achievements' },
  { label: 'Activities', href: '#activities' },
  { label: 'Photo Gallery', href: '#gallery' },
  { label: 'Media & Articles', href: '#media' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const { contactInfo } = usePortfolio();
  const verifiedProfiles = useVerifiedProfiles();
  const cleanPhone = contactInfo.phone.trim();
  const telHref = cleanPhone.replace(/[^+\d]/g, '');

  return (
    <footer className="bg-navy-950 border-t border-gold-500/15 pt-12 pb-8">
      <ScrollReveal y={14} className="portfolio-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-gold-500/12">
          {/* Column 1: Academic Identity */}
          <div className="sm:col-span-2 lg:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-xl bg-black border border-gold-500/55 p-1 shadow-md flex items-center justify-center shrink-0">
                <img
                  src={resolveAssetUrl('/images/sp-monogram.webp') ?? ''}
                  alt="SP Academic Monogram"
                  width={512}
                  height={439}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </span>
              <h2 className="font-serif text-xl font-semibold text-white">{PROFILE.name}</h2>
            </div>
            <p className="text-xs font-medium text-gold-300">{PROFILE.designationLine}</p>
            <p className="text-sm text-ink-100 leading-relaxed max-w-md">
              {PROFILE.institution}
            </p>
            <p className="font-serif italic text-xs text-ink-100/80 pt-1">
              “{PROFILE.quote}”
            </p>
          </div>

          {/* Column 2: Complete 13-Section Portfolio Navigation */}
          <div className="lg:col-span-4 space-y-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gold-500">
              Portfolio Directory
            </h2>
            <nav
              aria-label="Footer Navigation"
              className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm text-ink-100"
            >
              {FOOTER_NAV.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="py-0.5 hover:text-gold-300 hover:translate-x-0.5 transition-all truncate"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Institutional Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gold-500">
              Institutional Office
            </h2>
            <div className="space-y-2.5 text-xs sm:text-sm text-ink-100">
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-2 hover:text-gold-300 transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                <span>{contactInfo.email}</span>
              </a>
              {cleanPhone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                  {telHref.length >= 6 ? (
                    <a
                      href={`tel:${telHref}`}
                      className="hover:text-gold-300 transition-colors tabular-nums truncate"
                    >
                      {cleanPhone}
                    </a>
                  ) : (
                    <span className="tabular-nums truncate">{cleanPhone}</span>
                  )}
                </div>
              )}
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-gold-500 shrink-0 mt-0.5" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
            {verifiedProfiles.length > 0 && (
              <div className="pt-2">
                <SocialLinks size="sm" />
              </div>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-100/75 tabular-nums text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
          <p>{PROFILE.institutionShort} · Pune, India</p>
        </div>
      </ScrollReveal>
    </footer>
  );
}
