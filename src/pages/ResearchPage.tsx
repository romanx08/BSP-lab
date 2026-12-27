/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageId } from '../types';
import { RESEARCH_TOPICS, LAB_VISION, ResearchTopic } from '../data/researchData';
import { FeatureUIRow } from '@/components/ui/feature-ui-row';
import { ResearchDetailModal } from '../components/ResearchDetailModal';
import { ResearchSignalTrace } from '../components/ResearchSignalTrace';
import { HeroSequence, ScrollReveal, heroItemVariants, EDITORIAL_EASE } from '../lib/motion';

const TOPIC_IMAGES: Record<string, string> = {
  // Topic 01: Autism Speech Analysis (BSPLab ADOS severity & crying/screaming pipeline: Eni, Dinstein & Zigel, IEEE Access 2020 / IEEE TCSS 2026)
  'autism-speech': '/images/pub-autism-pipeline.jpg',
  // Topic 02: Sleep Research (Fig. 4, Dafna, Tarasiuk & Zigel, PLOS ONE, 2015)
  'sleep-research': '/images/pub-sleep-nocturnal-audio.png',
  // Topic 03: Breast Cancer Detection in DBT (Fig. 4, Kassis, Lederman, Zigel et al., Scientific Reports, 2024)
  'breast-cancer-dbt': '/images/pub-breast-cancer-dbt.jpg',
  // Topic 04: Heart Research / ECG Atrial Activity (Zigel, Mor, Katz, Etzion et al., Cardiovasc. Eng. Technol., 2011)
  'heart-ecg': '/images/pub-heart-ecg-atrial.jpg',
  // Topic 05: Respiratory & Cough Acoustic Diagnostics (Fig. 1, Eni, Mordoh & Zigel, PLOS ONE, 2022)
  'respiratory-cough': '/images/pub-respiratory-cough.png',
};

const TOPIC_EDITORIAL_COPY: Record<
  string,
  { title: string; summary: string; domain: string }
> = {
  'autism-speech': {
    title: 'Autism Speech Analysis',
    summary:
      'Automated vocal biomarkers and ADOS severity estimation extracted from toddler speech recordings during clinical behavioral assessments.',
    domain: 'Acoustics & Speech',
  },
  'sleep-research': {
    title: 'Non-Contact Sleep Diagnostics',
    summary:
      'Contactless obstructive sleep apnea screening and sleep-stage estimation derived solely from ambient nocturnal breathing and snore audio.',
    domain: 'Acoustics & Speech',
  },
  'breast-cancer-dbt': {
    title: 'Breast Cancer Detection in DBT',
    summary:
      '3D lesion detection across multi-slice digital breast tomosynthesis volumes using vision transformers and contextual slice aggregation.',
    domain: 'Medical Imaging',
  },
  'heart-ecg': {
    title: 'Cardiac Electrophysiology (ECG)',
    summary:
      'High-resolution atrial electrical activity extraction and arrhythmia classification from standard clinical electrocardiogram recordings.',
    domain: 'Electrophysiology',
  },
  'respiratory-cough': {
    title: 'Respiratory & Cough Acoustics',
    summary:
      'Real-time respiratory screening and acoustic event segmentation from non-contact nocturnal and mobile cough audio waveforms.',
    domain: 'Acoustics & Speech',
  },
};

const DOMAIN_FILTERS = ['All', 'Acoustics & Speech', 'Medical Imaging', 'Electrophysiology'] as const;

interface ResearchPageProps {
  onNavigate: (page: PageId) => void;
}

export const ResearchPage: React.FC<ResearchPageProps> = ({ onNavigate }) => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedDomain, setSelectedDomain] = useState<string>('All');
  const [observedTopic, setObservedTopic] = useState<ResearchTopic | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastOpenedTopicIdRef = useRef<string | null>(null);

  const visibleTopics = useMemo(() => {
    if (selectedDomain === 'All') return RESEARCH_TOPICS;
    return RESEARCH_TOPICS.filter(
      (topic) => (TOPIC_EDITORIAL_COPY[topic.id]?.domain || topic.category) === selectedDomain
    );
  }, [selectedDomain]);

  const [activeTopicId, setActiveTopicId] = useState<string>(RESEARCH_TOPICS[0].id);

  useEffect(() => {
    if (visibleTopics.length > 0 && !visibleTopics.some((t) => t.id === activeTopicId)) {
      setActiveTopicId(visibleTopics[0].id);
    }
  }, [visibleTopics, activeTopicId]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const elements = visibleTopics
      .map((t) => document.getElementById(`research-study-${t.id}`))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id.replace('research-study-', '');
          setActiveTopicId(id);
        }
      },
      {
        rootMargin: '-28% 0px -42% 0px',
        threshold: [0.15, 0.4, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [visibleTopics]);

  const openTopic = useCallback((topic: ResearchTopic) => {
    lastOpenedTopicIdRef.current = topic.id;
    setObservedTopic(topic);
  }, []);

  const closeObserver = useCallback(() => {
    const returnId = observedTopic?.id ?? lastOpenedTopicIdRef.current;
    setObservedTopic(null);
    if (returnId) {
      window.requestAnimationFrame(() => {
        triggerRefs.current[returnId]?.focus({ preventScroll: true });
      });
    }
  }, [observedTopic?.id]);

  const jumpToStudy = (topicId: string) => {
    setActiveTopicId(topicId);
    const el = document.getElementById(`research-study-${topicId}`);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  };

  return (
    <div className="page-wrapper subpage-wrapper">
      <div className="subpage-content" style={{ maxWidth: '1160px', margin: '0 auto', width: '100%' }}>
        {/* Editorial Page Header */}
        <HeroSequence>
          <motion.div variants={heroItemVariants} className="subpage-breadcrumb-row">
            <button className="breadcrumb-back-btn" onClick={() => onNavigate('home')}>
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Home</span>
            </button>
            <span className="breadcrumb-divider" aria-hidden="true">/</span>
            <span className="breadcrumb-current">Research</span>
          </motion.div>

          <motion.header variants={heroItemVariants} className="w-full pb-6">
            <div className="max-w-2xl space-y-3">
              <h1 className="subpage-title research-hero-title m-0">
                Research Directions
              </h1>
              <p className="text-[15.5px] sm:text-base text-[var(--text-secondary)] leading-[1.7] m-0">
                Signal processing, physiological acoustics, and medical imaging for automated clinical diagnostics.
              </p>
            </div>
          </motion.header>
        </HeroSequence>

        {/* Sticky Top Bar: Domain Filters + Live Modality Signal Trace & Study Index */}
        <div className="sticky top-[73px] md:top-[69px] z-30 -mx-2 px-2 py-3.5 bg-[#010a1a]/95 backdrop-blur-md border-y border-[var(--border-color)] flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <nav
            aria-label="Filter research directions"
            className="flex flex-wrap items-center gap-x-7 gap-y-2.5"
          >
            {DOMAIN_FILTERS.map((domain) => {
              const isSelected = selectedDomain === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedDomain(domain)}
                  className={`relative bg-transparent border-0 p-0 pb-1.5 text-[13.5px] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#010a1a] rounded-[2px] ${
                    isSelected
                      ? 'text-[var(--text-primary)] font-medium'
                      : 'text-[#94a3b8] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{domain}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="research-domain-underline"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.28, ease: EDITORIAL_EASE }
                      }
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#8EAFBF]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Live Physiological Signal Trace & Quick-Jump Instrument Ticks */}
          <div className="hidden lg:flex items-center gap-5">
            <ResearchSignalTrace activeTopicId={activeTopicId} />

            {visibleTopics.length > 1 && (
              <div
                className="flex items-center gap-1.5 pl-4 border-l border-[var(--border-color)]"
                role="navigation"
                aria-label="Jump to research study"
              >
                {visibleTopics.map((topic) => {
                  const isCurrent = activeTopicId === topic.id;
                  const title = TOPIC_EDITORIAL_COPY[topic.id]?.title || topic.title;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => jumpToStudy(topic.id)}
                      title={title}
                      aria-label={`Jump to ${title}`}
                      aria-current={isCurrent ? 'location' : undefined}
                      className="p-1.5 bg-transparent border-0 cursor-pointer flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] rounded-[2px]"
                    >
                      <span
                        className={`block h-[2px] transition-[width,background-color] duration-250 ${
                          isCurrent
                            ? 'w-5 bg-[#8EAFBF]'
                            : 'w-2.5 bg-[rgba(111,156,175,0.28)] hover:bg-[rgba(142,175,191,0.65)]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Vertical Editorial Research Sections (55/45 Alternating Image & Text, Smooth Category Filtering) */}
        <section aria-label="Research Projects" className="w-full">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selectedDomain}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.26, ease: EDITORIAL_EASE }
              }
            >
              {visibleTopics.map((topic, idx) => {
                const editorial = TOPIC_EDITORIAL_COPY[topic.id];
                const imageSrc = TOPIC_IMAGES[topic.id] || '/images/pub-sleep-nocturnal-audio.png';
                const isDarkFigure = topic.id === 'breast-cancer-dbt';

                return (
                  <div
                    key={topic.id}
                    className="py-11 md:py-16 border-b border-[var(--border-color)]"
                  >
                    <FeatureUIRow
                      id={`research-study-${topic.id}`}
                      reverse={idx % 2 === 1}
                      visualSurface={isDarkFigure ? 'dark' : 'light'}
                      eyebrow={topic.category}
                      title={editorial?.title || topic.title}
                      body={editorial?.summary || topic.shortSummary}
                      onActivate={() => setActiveTopicId(topic.id)}
                      cta={{
                        label: 'Explore research',
                        onClick: () => openTopic(topic),
                        ariaLabel: `Explore research: ${editorial?.title || topic.title}`,
                      }}
                      ctaRef={(el) => {
                        triggerRefs.current[topic.id] = el;
                      }}
                      onVisualClick={() => openTopic(topic)}
                      visualAriaLabel={`Inspect scientific figure and study details for ${editorial?.title || topic.title}`}
                      visual={
                        <img
                          src={imageSrc}
                          alt={topic.figureCaption}
                          loading={idx < 2 ? 'eager' : 'lazy'}
                          decoding="async"
                          className="h-full w-full object-contain object-center transition-transform duration-300 ease-out group-hover:scale-[1.012]"
                        />
                      }
                    />
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Research Detail Dossier Modal */}
        <ResearchDetailModal
          topic={observedTopic}
          onClose={closeObserver}
          onNavigateTopic={(topic) => {
            lastOpenedTopicIdRef.current = topic.id;
            setObservedTopic(topic);
          }}
          topicImages={TOPIC_IMAGES}
        />

        {/* Concise Lab Vision Note */}
        <ScrollReveal
          asSection
          id="research-vision-statement"
          className="mt-10 mb-8 max-w-3xl"
        >
          <p className="text-[14.5px] leading-[1.75] text-[var(--text-secondary)] m-0">
            {LAB_VISION.vision}
          </p>
        </ScrollReveal>

        {/* Subpage Footer Navigation */}
        <div className="subpage-footer-nav" style={{ paddingTop: '20px' }}>
          <button className="subpage-prev-btn" onClick={() => onNavigate('home')}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Return to Home</span>
          </button>
          <button className="subpage-next-btn" onClick={() => onNavigate('people')}>
            <span>Laboratory Members</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
