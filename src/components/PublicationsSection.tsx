import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FileText, Search, X } from 'lucide-react';
import { RESEARCH_PUBLICATIONS } from '../data/portfolioData';
import { isSafeHttpUrl } from '../utils/security';
import ScrollReveal, { ACADEMIC_EASE, SectionReveal, VIEWPORT_CONFIG } from './ScrollReveal';

export default function PublicationsSection() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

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

  return (
    <SectionReveal id="publications" className="py-12 sm:py-14 lg:py-16 border-t border-gold-500/12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-6 sm:mb-8">
          <div className="space-y-1.5">
            <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500">
              06 · Scholarly Index
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight text-balance">
              Research <span className="gold-text-gradient">Publications</span>
            </h2>
            <p className="text-sm text-ink-100 max-w-2xl">
              10 documented research titles from 25 papers across national and international
              academic forums, alongside 33 authored or edited books and 3 patents.
            </p>
          </div>

          <div className="relative w-full md:w-80 shrink-0">
            <Search className="w-4 h-4 text-gold-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title or research domain..."
              aria-label="Search research publications"
              className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-lg bg-navy-900 border border-gold-500/25 text-sm text-white placeholder-ink-100/60 focus:outline-none focus:border-gold-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear publication search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-ink-100 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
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
                  className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 ${
                    active
                      ? 'bg-gold-500 text-navy-950 font-semibold'
                      : 'bg-navy-900/70 text-ink-100 border border-gold-500/20 hover:border-gold-500/45 hover:text-white'
                  }`}
                >
                  {cat === 'All' ? 'All Publications' : cat}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-ink-100/80 tabular-nums">
            Showing {filtered.length} of {RESEARCH_PUBLICATIONS.length} verified documented titles
          </p>
        </ScrollReveal>

        {filtered.length === 0 ? (
          <div className="glass-navy rounded-xl p-10 text-center">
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
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((paper, idx) => {
              const safeUrl = isSafeHttpUrl(paper.url);
              return (
                <motion.article
                  key={paper.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.45, delay: idx * 0.03, ease: ACADEMIC_EASE }}
                  className="glass-navy rounded-xl p-5 flex items-start gap-4 h-full min-w-0"
                >
                  <span className="font-serif text-lg font-semibold text-gold-500 shrink-0 w-7 tabular-nums">
                    {paper.id}
                  </span>
                  <div className="space-y-2 flex-1 min-w-0">
                    <h3 className="text-sm sm:text-base font-medium text-white leading-snug break-words">
                      {paper.title}
                    </h3>
                    <p className="text-xs text-gold-300/90 font-medium">{paper.author}</p>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-100 pt-1 border-t border-gold-500/12">
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-gold-500 shrink-0" strokeWidth={1.6} />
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
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </SectionReveal>
  );
}
