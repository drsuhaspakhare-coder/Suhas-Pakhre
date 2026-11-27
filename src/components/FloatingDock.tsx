import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function FloatingDock() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!showTop) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 w-11 h-11 min-h-[44px] min-w-[44px] rounded-xl bg-navy-950/95 backdrop-blur-md border border-gold-500/35 text-gold-300 hover:bg-gold-500 hover:text-navy-950 shadow-xl flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
