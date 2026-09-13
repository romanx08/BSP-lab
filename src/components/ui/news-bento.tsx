/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageId } from '../../types';
import { ScrollReveal } from '../../lib/motion';
import { LatestNewsCard, NewsItem } from './card-11';

interface NewsBentoProps {
  onNavigate?: (page: PageId) => void;
}

// Media Coverage items (photos removed as requested)
const MEDIA_NEWS_ITEMS: NewsItem[] = [
  {
    id: 'sciencedaily-2015',
    title: 'Groundbreaking approach to evaluate sleep disorders developed',
    date: 'March 2015',
    source: 'ScienceDaily',
    href: 'http://www.sciencedaily.com/releases/2015/03/150316122506.htm',
  },
  {
    id: 'livescience-2015',
    title: 'This device records your snores to track your sleep architecture',
    date: 'March 2015',
    source: 'Live Science',
    href: 'http://www.livescience.com/50287-breath-recording-sleep-tracker.html',
  },
  {
    id: 'radio-darom-2016',
    title: 'Dr. Yaniv Zigel on sound-based sleep medicine innovation',
    date: '2016',
    source: 'Radio Darom (101.5 FM)',
    href: 'https://www.youtube.com/watch?v=Zq_J4E63TwA',
  },
];

// Research Breakthroughs items (photos removed as requested)
const RESEARCH_NEWS_ITEMS: NewsItem[] = [
  {
    id: 'tcss-2026',
    title: 'Identifying crying and screaming in audio of autistic children',
    date: '2026',
    source: 'IEEE TCSS',
    href: 'https://doi.org/10.1109/TCSS.2026.3678782',
  },
  {
    id: 'asdspeech-2025',
    title: 'Quantifying social symptoms in autism with ASDSpeech',
    date: '2025',
    source: 'Translational Psychiatry',
    href: 'https://doi.org/10.1038/s41398-024-03223-z',
  },
  {
    id: 'epilepsia-2025',
    title: 'Machine learning seizure detection in rodent EEG telemetry',
    date: '2025',
    source: 'Epilepsia Open',
    href: 'https://doi.org/10.1002/epi4.13110',
  },
];

export const NewsBento: React.FC<NewsBentoProps> = ({ onNavigate }) => {
  return (
    <section
      id="news-section"
      className="relative w-full px-6 sm:px-10 lg:px-16 py-20 md:py-28 border-b border-[var(--border-color)] bg-[var(--bg-card)]/40"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
          <div>
            <ScrollReveal delay={0.04}>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#6F9CAF] mb-2">
                Press &amp; Dispatches
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-light tracking-tight text-[var(--text-primary)]">
                Recent news &amp; <span className="font-semibold">media coverage</span>
              </h2>
            </ScrollReveal>
          </div>

          {onNavigate && (
            <ScrollReveal delay={0.12}>
              <button
                type="button"
                onClick={() => onNavigate('media')}
                className="group inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer pb-1"
              >
                <span>All media stories</span>
                <ArrowRight size={13} className="text-[#6F9CAF] group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </ScrollReveal>
          )}
        </div>

        {/* 2-Column Clean Borderless LatestNewsCard Grid */}
        <ScrollReveal delay={0.16}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start">
            <LatestNewsCard
              title="Media Coverage"
              viewAllText="View media archive"
              onViewAll={() => onNavigate?.('media')}
              newsItems={MEDIA_NEWS_ITEMS}
              borderless={true}
              className="max-w-full"
            />
            <LatestNewsCard
              title="Research Breakthroughs"
              viewAllText="View publications"
              onViewAll={() => onNavigate?.('publications')}
              newsItems={RESEARCH_NEWS_ITEMS}
              borderless={true}
              className="max-w-full"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default NewsBento;
