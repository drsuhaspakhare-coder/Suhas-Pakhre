import {
  BookOpen,
  ExternalLink,
  GraduationCap,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { isSafeHttpUrl } from '../utils/security';

interface SocialLinksProps {
  size?: 'sm' | 'md';
  showLabels?: boolean;
}

export function useVerifiedProfiles() {
  const { contactInfo } = usePortfolio();

  return [
    { icon: Instagram, label: 'Instagram', href: isSafeHttpUrl(contactInfo.instagram) },
    { icon: Linkedin, label: 'LinkedIn', href: isSafeHttpUrl(contactInfo.linkedin) },
    { icon: GraduationCap, label: 'Google Scholar', href: isSafeHttpUrl(contactInfo.googleScholar) },
    { icon: BookOpen, label: 'ORCID', href: isSafeHttpUrl(contactInfo.orcid) },
    { icon: ExternalLink, label: 'ResearchGate', href: isSafeHttpUrl(contactInfo.researchGate) },
    { icon: ExternalLink, label: 'Faculty Profile', href: isSafeHttpUrl(contactInfo.facultyProfile) },
    { icon: Youtube, label: 'YouTube', href: isSafeHttpUrl(contactInfo.youtube) },
    { icon: Twitter, label: 'X / Twitter', href: isSafeHttpUrl(contactInfo.twitter) },
  ].filter((item): item is { icon: typeof Instagram; label: string; href: string } =>
    Boolean(item.href)
  );
}

export default function SocialLinks({ size = 'md', showLabels = false }: SocialLinksProps) {
  const items = useVerifiedProfiles();

  if (items.length === 0) {
    return null;
  }

  const boxSize = size === 'sm' ? 'h-9 min-w-[36px]' : 'h-10 min-w-[40px]';

  return (
    <div className="flex flex-wrap items-center gap-2 shrink-0">
      {items.map(({ icon: Icon, label, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className={`${boxSize} ${
            showLabels ? 'px-3.5 gap-2' : 'w-10'
          } rounded-lg border border-gold-500/35 inline-flex items-center justify-center text-gold-300 hover:bg-gold-500 hover:text-navy-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300`}
        >
          <Icon className="w-4 h-4 shrink-0" />
          {showLabels && <span className="text-xs font-medium">{label}</span>}
        </a>
      ))}
    </div>
  );
}
