/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BookOpen, ArrowRight, ExternalLink } from 'lucide-react';
import { PageId } from '../../types';
import { CategoryList, Category } from './category-list';
import { ScrollReveal } from '../../lib/motion';

interface PublicationsBentoProps {
  onNavigate?: (page: PageId) => void;
}

export const PublicationsBento: React.FC<PublicationsBentoProps> = ({ onNavigate }) => {
  const publicationCategories: Category[] = [
    {
      id: 'pub-jr-24',
      title: 'Sleep Staging using Nocturnal Sound Analysis',
      subtitle: 'E. Dafna, A. Tarasiuk, Y. Zigel • Nature: Scientific Reports (2018) • Journal #24',
      href: 'https://doi.org/10.1038/s41598-018-31748-0',
      onClick: () => window.open('https://doi.org/10.1038/s41598-018-31748-0', '_blank', 'noopener,noreferrer'),
      icon: <ExternalLink className="w-6 h-6" />,
      featured: false,
    },
    {
      id: 'pub-jr-26',
      title: 'Estimating Autism Severity in Young Children from Speech Signals Using Deep Neural Networks',
      subtitle: 'M. Eni, I. Dinstein, M. Ilan, I. Menashe, G. Meiri, Y. Zigel • IEEE Access (2020) • Journal #26',
      href: 'https://doi.org/10.1109/ACCESS.2020.3012532',
      onClick: () => window.open('https://doi.org/10.1109/ACCESS.2020.3012532', '_blank', 'noopener,noreferrer'),
      icon: <ExternalLink className="w-6 h-6" />,
      featured: false,
    },
    {
      id: 'pub-jr-31',
      title: 'Detection of breast cancer in digital breast tomosynthesis with vision transformers',
      subtitle: 'I. Kassis, D. Lederman, G. Ben-Arie et al. • Nature: Scientific Reports 14, 22149 (2024) • Journal #31',
      href: 'https://doi.org/10.1038/s41598-024-72707-2',
      onClick: () => window.open('https://doi.org/10.1038/s41598-024-72707-2', '_blank', 'noopener,noreferrer'),
      icon: <ExternalLink className="w-6 h-6" />,
      featured: false,
    },
    {
      id: 'pub-jr-34',
      title: 'Identifying Crying and Screaming in Audio Recordings of Autistic Children Using Transfer Learning',
      subtitle: 'M. Eni, I. Dinstein, Y. Zigel • IEEE Transactions on Computational Social Systems (2026) • Journal #34',
      href: 'https://doi.org/10.1109/TCSS.2026.3678782',
      onClick: () => window.open('https://doi.org/10.1109/TCSS.2026.3678782', '_blank', 'noopener,noreferrer'),
      icon: <ExternalLink className="w-6 h-6" />,
      featured: false,
    },
  ];

  return (
    <section
      id="publications-home-section"
      className="relative w-full px-6 sm:px-10 lg:px-16 py-20 md:py-28 border-b border-[var(--border-color)] bg-[var(--bg-primary)]"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header - Exactly in line with all other homepage section titles */}
        <div className="flex flex-col items-start mb-10 sm:mb-14">
          <ScrollReveal delay={0.05}>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#6F9CAF] mb-3">
              <BookOpen size={14} />
              <span>Peer-Reviewed Journals • Scholarly Impact</span>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[var(--text-primary)] mb-3">
              Featured research <span className="font-semibold">publications</span>
            </h2>
          </ScrollReveal>
        </div>

        {/* Publication Cards - Kept centered in the middle */}
        <div className="max-w-5xl mx-auto w-full">
          <ScrollReveal delay={0.15}>
            <CategoryList
              showHeader={false}
              categories={publicationCategories}
              className="p-0 bg-transparent"
              containerClassName="w-full"
            />
          </ScrollReveal>

          {/* Bottom Catalog Banner */}
          <div className="mt-6 sm:mt-8">
            <ScrollReveal delay={0.2}>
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
        </div>
      </div>
    </section>
  );
};

export default PublicationsBento;
