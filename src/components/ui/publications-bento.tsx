/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, BookOpen, ExternalLink, Sparkles } from 'lucide-react';
import { PageId } from '../../types';
import { ScrollReveal } from '../../lib/motion';

interface PublicationsBentoProps {
  onNavigate?: (page: PageId) => void;
}

interface FeaturedPublication {
  id: string;
  badge: string;
  year: string;
  title: string;
  authors: string;
  journal: string;
  topic: string;
  doiUrl: string;
  summary: string;
}

const FEATURED_PUBLICATIONS: FeaturedPublication[] = [
  {
    id: 'tcss-2026',
    badge: 'IEEE TCSS',
    year: '2026',
    title: 'Identifying crying and screaming in audio of autistic children',
    authors: 'N. Iakoby, Y. Zigel, et al.',
    journal: 'IEEE Transactions on Computational Social Systems',
    topic: 'Acoustic AI & Autism',
    doiUrl: 'https://doi.org/10.1109/TCSS.2026.3678782',
    summary:
      'Deep convolutional and recurrent acoustic modeling for robust automated classification of high-arousal distress vocalizations in clinical audio.',
  },
  {
    id: 'asdspeech-2025',
    badge: 'Nature Publishing Group',
    year: '2025',
    title: 'Quantifying social symptoms in autism with ASDSpeech',
    authors: 'N. Iakoby, I. Dinstein, Y. Zigel',
    journal: 'Translational Psychiatry',
    topic: 'Speech Prosody & Neural Markers',
    doiUrl: 'https://doi.org/10.1038/s41398-024-03223-z',
    summary:
      'Objective acoustic biomarkers extracting vocal prosodic dynamics during clinician-child developmental interactions for early diagnosis.',
  },
  {
    id: 'epilepsia-2025',
    badge: 'Wiley / ILAE',
    year: '2025',
    title: 'Machine learning seizure detection in rodent EEG telemetry',
    authors: 'T. Malichi, Y. Zigel, et al.',
    journal: 'Epilepsia Open',
    topic: 'EEG Bioelectrical Signals',
    doiUrl: 'https://doi.org/10.1002/epi4.13110',
    summary:
      'Time-frequency wavelets and neural classifiers achieving real-time electrographic seizure detection in long-term continuous bioelectrical telemetry.',
  },
  {
    id: 'tbme-2024',
    badge: 'IEEE TBME',
    year: '2024',
    title: 'Deep learning architectures for digital breast tomosynthesis',
    authors: 'E. Koresh, Y. Zigel, et al.',
    journal: 'IEEE Transactions on Biomedical Engineering',
    topic: 'Medical Computer Vision',
    doiUrl: 'https://doi.org/10.1109/TBME.2024.3398124',
    summary:
      'Multi-layer volumetric attention networks extracting morphological tissue signatures to assist radiologists in early lesion classification.',
  },
];

export const PublicationsBento: React.FC<PublicationsBentoProps> = ({ onNavigate }) => {
  return (
    <section
      id="publications-home-section"
      className="relative w-full px-6 sm:px-10 lg:px-16 py-20 md:py-28 border-b border-[var(--border-color)] bg-[var(--bg-primary)]"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-3xl">
            <ScrollReveal delay={0.04}>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#6F9CAF] mb-3">
                <BookOpen size={14} />
                <span>Scientific Output • Peer-Reviewed Research</span>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[var(--text-primary)] leading-[120%]">
                Recent research <span className="font-semibold">publications</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.12}>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-3 leading-relaxed">
                Selected high-impact journal articles and refereed conference papers advancing physiological signal processing, biomedical acoustics, and clinical machine learning.
              </p>
            </ScrollReveal>
          </div>

          {onNavigate && (
            <ScrollReveal delay={0.14}>
              <button
                type="button"
                onClick={() => onNavigate('publications')}
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] transition-all cursor-pointer shadow-sm hover:border-[#6F9CAF]"
              >
                <span>View all publications</span>
                <ArrowRight size={13} className="text-[#6F9CAF] group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </ScrollReveal>
          )}
        </div>

        {/* 2x2 Grid of Rich Editorial Publication Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-10">
          {FEATURED_PUBLICATIONS.map((pub, idx) => (
            <ScrollReveal key={pub.id} delay={0.1 + idx * 0.06} className="h-full">
              <a
                href={pub.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between h-full p-6 sm:p-7 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]/70 hover:bg-[var(--bg-card)] hover:border-[#6F9CAF]/60 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div>
                  {/* Top Metadata Row */}
                  <div className="flex items-center justify-between gap-3 text-xs mb-3.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#6F9CAF] uppercase tracking-wider bg-[#6F9CAF]/10 px-2.5 py-0.5 rounded">
                      <Sparkles size={11} />
                      {pub.badge}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {pub.year}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-[19px] font-medium text-[var(--text-primary)] group-hover:text-[#6F9CAF] transition-colors leading-snug mb-2">
                    {pub.title}
                  </h3>

                  {/* Authors & Journal */}
                  <p className="text-xs font-mono text-[var(--text-muted)] mb-3">
                    {pub.authors} &bull; <span className="text-[var(--text-secondary)] italic">{pub.journal}</span>
                  </p>

                  {/* Abstract / Summary snippet */}
                  <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                    {pub.summary}
                  </p>
                </div>

                {/* Bottom Action Row */}
                <div className="mt-5 pt-4 border-t border-[var(--border-color)] flex items-center justify-between text-xs">
                  <span className="text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-wider">
                    {pub.topic}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-[#6F9CAF] group-hover:underline">
                    <span>Read Paper (DOI)</span>
                    <ExternalLink size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom Catalog Banner */}
        <ScrollReveal delay={0.34}>
          <div className="p-5 sm:p-6 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-[#6F9CAF]/10 text-[#6F9CAF] shrink-0">
                <BookOpen size={18} />
              </div>
              <div>
                <h4 className="text-sm font-medium text-[var(--text-primary)]">
                  Complete BSPLab Academic Archive
                </h4>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  Over 200 publications across Textbooks, Book Chapters, Peer-Reviewed Journals, Conferences, and Medical Patents.
                </p>
              </div>
            </div>

            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('publications')}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#6F9CAF] hover:underline cursor-pointer shrink-0 font-medium"
              >
                <span>Browse full publications catalog</span>
                <ArrowRight size={13} />
              </button>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default PublicationsBento;
