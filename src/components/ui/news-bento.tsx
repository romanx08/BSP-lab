/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, ExternalLink, Radio, Newspaper, Tv } from 'lucide-react';
import { PageId } from '../../types';
import { ScrollReveal } from '../../lib/motion';

interface NewsBentoProps {
  onNavigate?: (page: PageId) => void;
}

interface MediaNewsCardItem {
  id: string;
  outlet: string;
  badge: string;
  date: string;
  title: string;
  summary: string;
  href: string;
  icon: 'press' | 'feature' | 'broadcast';
}

const FEATURED_MEDIA_STORIES: MediaNewsCardItem[] = [
  {
    id: 'sciencedaily-2015',
    outlet: 'ScienceDaily',
    badge: 'International Science Press',
    date: 'March 2015',
    title: 'Groundbreaking approach to evaluate sleep disorders developed',
    summary:
      'Coverage of BSPLab’s non-contact acoustic analysis methodology that accurately evaluates obstructive sleep apnea and sleep architecture from ambient audio alone.',
    href: 'http://www.sciencedaily.com/releases/2015/03/150316122506.htm',
    icon: 'press',
  },
  {
    id: 'livescience-2015',
    outlet: 'Live Science',
    badge: 'Tech & Science Feature',
    date: 'March 2015',
    title: 'This device records your snores to track your sleep architecture',
    summary:
      'In-depth exploration of BSPLab’s breathing sound and snore detection apparatus distinguishing between benign snoring and airway collapse episodes.',
    href: 'http://www.livescience.com/50287-breath-recording-sleep-tracker.html',
    icon: 'feature',
  },
  {
    id: 'radio-darom-2016',
    outlet: 'Radio Darom (101.5 FM)',
    badge: 'Broadcast Interview',
    date: '2016',
    title: 'Dr. Yaniv Zigel on sound-based sleep medicine innovation',
    summary:
      'In-depth radio interview detailing the translational journey of BSPLab acoustic processing patents into clinical sleep medicine centers.',
    href: 'https://www.youtube.com/watch?v=Zq_J4E63TwA',
    icon: 'broadcast',
  },
];

export const NewsBento: React.FC<NewsBentoProps> = ({ onNavigate }) => {
  return (
    <section
      id="news-section"
      className="relative w-full px-6 sm:px-10 lg:px-16 py-20 md:py-28 border-b border-[var(--border-color)] bg-[var(--bg-card)]/40"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-3xl">
            <ScrollReveal delay={0.04}>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#6F9CAF] mb-3">
                <Radio size={14} />
                <span>Press &amp; Dispatches • Media Coverage</span>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[var(--text-primary)] leading-[120%]">
                Recent news &amp; <span className="font-semibold">media coverage</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.12}>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-3 leading-relaxed">
                International science reporting, national press features, and radio interviews covering BSPLab diagnostic inventions and hospital clinical trials.
              </p>
            </ScrollReveal>
          </div>

          {onNavigate && (
            <ScrollReveal delay={0.14}>
              <button
                type="button"
                onClick={() => onNavigate('media')}
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] transition-all cursor-pointer shadow-sm hover:border-[#6F9CAF]"
              >
                <span>All media stories</span>
                <ArrowRight size={13} className="text-[#6F9CAF] group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </ScrollReveal>
          )}
        </div>

        {/* 3-Column Responsive Editorial Media Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-10">
          {FEATURED_MEDIA_STORIES.map((story, idx) => (
            <ScrollReveal key={story.id} delay={0.1 + idx * 0.08} className="h-full">
              <a
                href={story.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between h-full p-6 sm:p-7 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[#6F9CAF]/60 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div>
                  {/* Top Metadata Row */}
                  <div className="flex items-center justify-between gap-3 text-xs mb-3.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#6F9CAF] uppercase tracking-wider bg-[#6F9CAF]/10 px-2.5 py-0.5 rounded">
                      {story.icon === 'broadcast' ? (
                        <Tv size={11} />
                      ) : story.icon === 'feature' ? (
                        <Radio size={11} />
                      ) : (
                        <Newspaper size={11} />
                      )}
                      {story.outlet}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {story.date}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-medium text-[var(--text-primary)] group-hover:text-[#6F9CAF] transition-colors leading-snug mb-2.5">
                    {story.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                    {story.summary}
                  </p>
                </div>

                {/* Bottom Action Row */}
                <div className="mt-5 pt-4 border-t border-[var(--border-color)] flex items-center justify-between text-xs">
                  <span className="text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-wider">
                    {story.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-[#6F9CAF] group-hover:underline">
                    <span>Read Article</span>
                    <ExternalLink size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom Archive Banner */}
        <ScrollReveal delay={0.32}>
          <div className="p-5 sm:p-6 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-[#6F9CAF]/10 text-[#6F9CAF] shrink-0">
                <Radio size={18} />
              </div>
              <div>
                <h4 className="text-sm font-medium text-[var(--text-primary)]">
                  Complete Media Coverage Archive
                </h4>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  Browse Israeli and international press features, print coverage, television interviews, and radio recordings.
                </p>
              </div>
            </div>

            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('media')}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#6F9CAF] hover:underline cursor-pointer shrink-0 font-medium"
              >
                <span>Browse media archive</span>
                <ArrowRight size={13} />
              </button>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default NewsBento;
