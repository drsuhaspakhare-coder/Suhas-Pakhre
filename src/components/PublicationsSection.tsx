import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Copy, ExternalLink, FileText, Search, X } from 'lucide-react';
import { RESEARCH_PUBLICATIONS } from '../data/portfolioData';
import { isSafeHttpUrl } from '../utils/security';
import ScrollReveal, { ACADEMIC_EASE, SectionReveal } from './ScrollReveal';

export default function PublicationsSection() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(RESEARCH_PUBLICATIONS.map((p) => p.category)))],
    []
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = RESEARCH_PUBLICATIONS.filter((p) => {
    const matchesQuery =
      !normalizedQuery ||
      p.title.toLowerCase().includes(normalizedQuery) ||
      p.category.toLowerCase().includes(normalizedQuery) ||
      p.author.toLowerCase().includes(normalizedQuery) ||
      (p.venue ? p.venue.toLowerCase().includes(normalizedQuery) : false) ||
      (p.year ? p.year.toLowerCase().includes(normalizedQuery) : false);
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesQuery && matchesCategory;
  });

  const handleCopyCitation = async (id: string, citation: string) => {
    try {
      await navigator.clipboard.writeText(citation);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <SectionReveal id="publications" className="py-12 sm:py-14 lg:py-16 border-t border-gold-500/12">
      <div className="portfolio-container">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-6 sm:mb-8">
          <div className="space-y-1.5">
            <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500">
              06 · Scholarly Index
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight text-balance">
              Research <span className="gold-text-gradient">Publications</span>
            </h2>
            <p className="text-sm text-ink-100 max-w-3xl">
              10 documented research titles from 25 papers across national and international
              academic forums, alongside 33 authored or edited books and 3 patents.
            </p>
          </div>

          <div className="relative w-full md:w-80 lg:w-96 shrink-0 group">
            <Search className="w-4 h-4 text-gold-500 group-focus-within:text-gold-300 group-focus-within:scale-110 transition-all absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title or research domain..."
              aria-label="Search research publications"
              className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-lg bg-navy-900 border border-gold-500/25 text-sm text-white placeholder-ink-100/60 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
            />
            <AnimatePresence>
              {query && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => setQuery('')}
                  aria-label="Clear publication search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-ink-100 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.05} className="space-y-3 mb-8">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter publications by research category"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 ${
                    active
                      ? 'text-navy-950 font-semibold'
                      : 'bg-navy-900/70 text-ink-100 border border-gold-500/20 hover:border-gold-500/45 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pubCategoryHighlight"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-gold-500 -z-0"
                    />
                  )}
                  <span className="relative z-10">
                    {cat === 'All' ? 'All Publications' : cat}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-ink-100/80 tabular-nums">
            Showing {filtered.length} of {RESEARCH_PUBLICATIONS.length} verified documented titles
          </p>
        </ScrollReveal>

        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-navy rounded-xl p-10 text-center"
          >
            <p className="text-sm text-ink-100">
              No research publications matched your current search or category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
              }}
              className="mt-3 min-h-[40px] px-4 py-2 text-xs font-semibold text-gold-300 hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </motion.div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((paper, idx) => {
                const safeUrl = isSafeHttpUrl(paper.url);
                const isExpanded = expandedId === paper.id;
                const citationParts = [
                  paper.author,
                  paper.year ? `(${paper.year}).` : null,
                  `${paper.title}.`,
                  paper.venue ? `${paper.venue}.` : `[${paper.category}].`,
                ].filter(Boolean);
                const citationText = citationParts.join(' ');

                return (
                  <motion.article
                    key={paper.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.32,
                      delay: Math.min(idx * 0.025, 0.2),
                      ease: ACADEMIC_EASE,
                    }}
                    className="group glass-navy rounded-xl p-5 flex items-start gap-4 h-full min-w-0 hover:-translate-y-0.5"
                  >
                    <span className="font-serif text-lg font-semibold text-gold-500 group-hover:text-gold-300 shrink-0 w-7 tabular-nums transition-colors">
                      {paper.id}
                    </span>
                    <div className="space-y-2 flex-1 min-w-0">
                      <h3 className="text-sm sm:text-base font-medium text-white leading-snug break-words">
                        {paper.title}
                      </h3>
                      <p className="text-xs text-gold-300/90 font-medium">{paper.author}</p>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-gold-500/12">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-100">
                          <span className="inline-flex items-center gap-1.5">
                            <FileText
                              className="w-3.5 h-3.5 text-gold-500 group-hover:scale-110 transition-transform shrink-0"
                              strokeWidth={1.6}
                            />
                            <span>{paper.category}</span>
                          </span>
                          {paper.year && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{paper.year}</span>
                            </>
                          )}
                          {paper.venue && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{paper.venue}</span>
                            </>
                          )}
                          {safeUrl && (
                            <>
                              <span aria-hidden="true">·</span>
                              <a
                                href={safeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-gold-300 hover:underline"
                              >
                                <span>Publisher / DOI</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </>
                          )}
                        </div>

                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() => setExpandedId(isExpanded ? null : paper.id)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-gold-300/90 hover:text-gold-300 cursor-pointer transition-colors"
                        >
                          <span>{isExpanded ? 'Hide Cite' : 'Cite'}</span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22, ease: ACADEMIC_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="mt-2 rounded-lg bg-navy-950/80 border border-gold-500/20 p-3 space-y-2">
                              <p className="text-xs text-ink-100 leading-relaxed select-all">
                                {citationText}
                              </p>
                              <button
                                type="button"
                                onClick={() => void handleCopyCitation(paper.id, citationText)}
                                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gold-300 hover:text-white transition-colors cursor-pointer"
                              >
                                {copiedId === paper.id ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                                    <span className="text-emerald-300">Citation Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>Copy Citation</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </SectionReveal>
  );
}
