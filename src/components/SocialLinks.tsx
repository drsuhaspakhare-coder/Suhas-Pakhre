import { Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { isSafeHttpUrl } from '../utils/security';

interface SocialLinksProps {
  size?: 'sm' | 'md';
}

export default function SocialLinks({ size = 'md' }: SocialLinksProps) {
  const { contactInfo } = usePortfolio();

  const items = [
    { icon: Instagram, label: 'Instagram', href: isSafeHttpUrl(contactInfo.instagram) },
    { icon: Linkedin, label: 'LinkedIn', href: isSafeHttpUrl(contactInfo.linkedin) },
    { icon: Youtube, label: 'YouTube', href: isSafeHttpUrl(contactInfo.youtube) },
    { icon: Twitter, label: 'X / Twitter', href: isSafeHttpUrl(contactInfo.twitter) },
  ].filter((item): item is { icon: typeof Instagram; label: string; href: string } =>
    Boolean(item.href)
  );

  if (items.length === 0) {
    return null;
  }

  const boxSize = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10';

  return (
    <div className="flex items-center gap-2 shrink-0">
      {items.map(({ icon: Icon, label, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className={`${boxSize} rounded-lg border border-gold-500/35 flex items-center justify-center text-gold-300 hover:bg-gold-500 hover:text-navy-950 transition-colors`}
        >
          <Icon className="w-4 h-4" />
        </a>
      ))}
    </div>
  );
}
