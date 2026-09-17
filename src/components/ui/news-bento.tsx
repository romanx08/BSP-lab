/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, Radio } from 'lucide-react';
import { PageId } from '../../types';
import { ScrollReveal } from '../../lib/motion';
import { Casestudy5, CasestudyItem } from './casestudy-5';

export interface NewsBentoProps {
  onNavigate?: (page: PageId) => void;
}

const scienceDailyLogo = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="%236F9CAF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.31L4.69 18.1A2 2 0 0 0 6.4 21h11.2a2 2 0 0 0 1.71-2.9L14 9.31V2"/><line x1="8.5" y1="2" x2="15.5" y2="2"/><line x1="14" y1="9.3" x2="10" y2="9.3"/></svg>`;
const liveScienceLogo = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="%236F9CAF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>`;
const radioDaromLogo = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="%236F9CAF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>`;

const FEATURED_CASESTUDY_NEWS: CasestudyItem = {
  logo: scienceDailyLogo,
  company: "ScienceDaily",
  tags: "INTERNATIONAL SCIENCE PRESS / CLINICAL SLEEP DIAGNOSTICS",
  title: "Groundbreaking approach to evaluate sleep disorders developed.",
  subtitle: "Non-contact acoustic analysis methodology evaluating obstructive sleep apnea and sleep architecture from ambient audio alone.",
  image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1200&auto=format&fit=crop",
  link: "http://www.sciencedaily.com/releases/2015/03/150316122506.htm",
};

const SECONDARY_CASESTUDY_NEWS: CasestudyItem[] = [
  {
    logo: liveScienceLogo,
    company: "Live Science",
    tags: "TECH & SCIENCE FEATURE / BREATHING SOUNDS",
    title: "This device records snores to track sleep architecture.",
    subtitle: "In-depth exploration of snore sound analysis distinguishing benign snoring from obstructive airway collapse episodes.",
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=1200&auto=format&fit=crop",
    link: "http://www.livescience.com/50287-breath-recording-sleep-tracker.html",
  },
  {
    logo: radioDaromLogo,
    company: "Radio Darom (101.5 FM)",
    tags: "BROADCAST INTERVIEW / TRANSLATIONAL MEDICINE",
    title: "Dr. Yaniv Zigel on sound-based sleep medicine innovation.",
    subtitle: "Translational journey of BSPLab acoustic processing patents into clinical sleep centers.",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=1200&auto=format&fit=crop",
    link: "https://www.youtube.com/watch?v=Zq_J4E63TwA",
  },
];

export const NewsBento: React.FC<NewsBentoProps> = ({ onNavigate }) => {
  return (
    <section
      id="news-section"
      className="relative w-full px-6 sm:px-10 lg:px-16 py-16 md:py-20 border-b border-[var(--border-color)] bg-[var(--bg-primary)]"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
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
              <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2.5 leading-relaxed">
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

        {/* 21st.dev Casestudy5 News Layout */}
        <div className="max-w-6xl mx-auto w-full mb-6 sm:mb-8">
          <ScrollReveal delay={0.16}>
            <Casestudy5
              featuredCasestudy={FEATURED_CASESTUDY_NEWS}
              casestudies={SECONDARY_CASESTUDY_NEWS}
              className="py-0"
            />
          </ScrollReveal>
        </div>

        {/* Bottom Archive Banner */}
        <div className="max-w-6xl mx-auto w-full">
          <ScrollReveal delay={0.24}>
            <div className="p-5 sm:p-6 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
      </div>
    </section>
  );
};

export default NewsBento;
