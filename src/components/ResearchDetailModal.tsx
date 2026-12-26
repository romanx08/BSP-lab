'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X, Copy, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { ResearchTopic, RESEARCH_TOPICS } from '../data/researchData';

export interface ResearchDetailModalProps {
  topic: ResearchTopic | null;
  onClose: () => void;
  onNavigateTopic?: (topic: ResearchTopic, direction: 'next' | 'prev') => void;
  topicImages?: Record<string, string>;
}

const easeTransition = [0.16, 1, 0.3, 1] as const;

const MORPH_TRANSITION = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 35,
  mass: 0.85,
};

export const ResearchDetailModal: React.FC<ResearchDetailModalProps> = ({
  topic,
  onClose,
  onNavigateTopic,
  topicImages = {},
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [copiedCitation, setCopiedCitation] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const currentIndex = topic ? RESEARCH_TOPICS.findIndex((t) => t.id === topic.id) : -1;
  const prevTopic = currentIndex > 0 ? RESEARCH_TOPICS[currentIndex - 1] : null;
  const nextTopic =
    currentIndex >= 0 && currentIndex < RESEARCH_TOPICS.length - 1
      ? RESEARCH_TOPICS[currentIndex + 1]
      : null;

  useEffect(() => {
    setCopiedCitation(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [topic?.id]);

  // Move focus into the dialog when opened and handle Escape + Arrow keys + body scroll lock
  useEffect(() => {
    if (!topic) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' && nextTopic && onNavigateTopic) {
        e.preventDefault();
        onNavigateTopic(nextTopic, 'next');
      } else if (e.key === 'ArrowLeft' && prevTopic && onNavigateTopic) {
        e.preventDefault();
        onNavigateTopic(prevTopic, 'prev');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [topic, prevTopic, nextTopic, onClose, onNavigateTopic]);

  const handleCopyCitation = () => {
    if (topic?.citation) {
      navigator.clipboard.writeText(topic.citation);
      setCopiedCitation(true);
      setTimeout(() => setCopiedCitation(false), 2200);
    }
  };

  if (typeof document === 'undefined') return null;

  const coverImage = topic
    ? topicImages[topic.id] || '/images/pub-sleep-nocturnal-audio.png'
    : '';

  const contentTransition = prefersReducedMotion
    ? { duration: 0.1 }
    : { delay: 0.08, duration: 0.22, ease: easeTransition };

  return createPortal(
    <AnimatePresence>
      {topic && (
        <div
          key="research-morph-portal"
          className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 md:p-8"
        >
          {/* Solid-tinted Backdrop (avoids expensive real-time backdrop-filter blur during FLIP animation) */}
          <motion.div
            key="research-morph-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.18, ease: 'easeOut' }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-[#010712]/88"
          />

          {/* Centered, Scrollable Morphing Dossier Container */}
          <motion.div
            key={topic.id}
            layoutId={prefersReducedMotion ? undefined : `research-card-shell-${topic.id}`}
            transition={prefersReducedMotion ? { duration: 0.12 } : MORPH_TRANSITION}
            style={{ willChange: 'transform' }}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`research-dossier-title-${topic.id}`}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden rounded-xl border border-[rgba(111,156,175,0.28)] bg-[#040d1d] text-white shadow-2xl"
          >
            {/* Sticky Editorial Top Bar */}
            <header className="shrink-0 bg-[#040d1d] border-b border-[rgba(111,156,175,0.16)] px-5 sm:px-8 py-3.5 flex items-center justify-between text-xs select-none">
              <div className="flex items-center gap-2.5 text-[#94a3b8] min-w-0">
                <span className="text-[#e2e8f0] font-medium tracking-tight hidden sm:inline">
                  Biomedical Signal Processing Lab
                </span>
                <span className="text-[#64748b] hidden sm:inline" aria-hidden="true">/</span>
                <span className="text-[#8EAFBF] font-medium truncate">
                  {topic.category}
                </span>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="hidden sm:flex items-center gap-4 text-[#94a3b8]">
                  {prevTopic && (
                    <button
                      type="button"
                      onClick={() => onNavigateTopic?.(prevTopic, 'prev')}
                      className="group hover:text-[#f8fafc] transition-colors cursor-pointer flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] rounded"
                      title="Previous topic (Left arrow)"
                    >
                      <ArrowLeft size={13} aria-hidden="true" className="group-hover:-translate-x-0.5 transition-transform duration-200" />
                      <span>Previous</span>
                    </button>
                  )}
                  {nextTopic && (
                    <button
                      type="button"
                      onClick={() => onNavigateTopic?.(nextTopic, 'next')}
                      className="group hover:text-[#f8fafc] transition-colors cursor-pointer flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] rounded"
                      title="Next topic (Right arrow)"
                    >
                      <span>Next</span>
                      <ArrowRight size={13} aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform duration-200" />
                    </button>
                  )}
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  className="group inline-flex items-center gap-1.5 text-[#cbd5e1] hover:text-[#f8fafc] transition-colors cursor-pointer py-1 px-2 -mr-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF]"
                  title="Return to research overview (Esc)"
                  aria-label="Close research dossier"
                >
                  <span className="text-xs">Close</span>
                  <X size={15} aria-hidden="true" className="group-hover:rotate-90 transition-transform duration-200" />
                </button>
              </div>
            </header>

            {/* Scrollable Dossier Content */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto overscroll-contain"
            >
              {/* Shared-Element Uncropped Publication Figure */}
              <motion.div
                layoutId={prefersReducedMotion ? undefined : `research-card-figure-${topic.id}`}
                transition={prefersReducedMotion ? { duration: 0.12 } : MORPH_TRANSITION}
                style={{ willChange: 'transform' }}
                className={`w-full border-b border-[rgba(111,156,175,0.16)] p-4 sm:p-6 flex items-center justify-center ${
                  topic.id === 'breast-cancer-dbt' ? 'bg-black' : 'bg-white'
                }`}
              >
                <img
                  src={coverImage}
                  alt={topic.figureCaption}
                  loading="eager"
                  decoding="async"
                  className="w-full max-h-[420px] object-contain object-center"
                />
              </motion.div>

              <main className="px-6 sm:px-10 md:px-12 pt-8 pb-14 space-y-12">
                {/* 1. TITLE + SUMMARY (fades cleanly without font-size FLIP reflow jitter) */}
                <section className="space-y-4">
                  <motion.h1
                    id={`research-dossier-title-${topic.id}`}
                    initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0.1 : 0.2, ease: easeTransition }}
                    className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-white leading-[1.2] max-w-3xl"
                  >
                    {topic.title}
                  </motion.h1>

                  <motion.div
                    initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={contentTransition}
                    className="space-y-3 max-w-3xl"
                  >
                    <p className="text-base sm:text-lg text-white/80 leading-relaxed font-light m-0">
                      {topic.shortSummary}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/45 pt-1">
                      <span className="text-white/70">Biomedical Signal Processing Research Lab</span>
                      <span>•</span>
                      <span>Department of Biomedical Engineering, BGU</span>
                      <span>•</span>
                      <span className="text-white/70">In collaboration with {topic.collaborators}</span>
                    </div>
                  </motion.div>
                </section>

                {/* Additional Dossier Body (fades in after expansion starts) */}
                <motion.div
                  initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={contentTransition}
                  className="space-y-12"
                >
                  {/* 2. PUBLICATION FIGURE CAPTION & SOURCE */}
                  <section className="pt-5 border-t border-white/[0.08]">
                    <div className="space-y-1.5 text-xs text-[#94a3b8] max-w-3xl">
                      <p className="font-serif italic text-[#e2e8f0] leading-relaxed m-0">
                        {topic.figureCaption}
                      </p>
                      <span className="text-xs text-[#94a3b8] block">
                        Source: {topic.figureSource}
                      </span>
                    </div>
                  </section>

                  {/* 3. CLINICAL BACKGROUND & STUDY PROTOCOL */}
                  <section className="pt-6 border-t border-white/[0.08]">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
                      <div className="md:col-span-7 space-y-3">
                        <h2 className="text-xl sm:text-2xl font-normal text-white tracking-tight">
                          Clinical Background &amp; Problem Statement
                        </h2>
                        <p className="text-[15px] text-white/80 leading-[1.8] font-light m-0">
                          {topic.challenge}
                        </p>
                      </div>

                      <div className="md:col-span-5 space-y-3 md:pl-6 md:border-l border-[rgba(111,156,175,0.16)] text-xs">
                        <div className="text-xs font-semibold text-[#8EAFBF]">
                          Study Cohort &amp; Protocol
                        </div>
                        <div className="space-y-3 text-[#cbd5e1] leading-relaxed">
                          <div>
                            <span className="text-[#94a3b8] font-medium block text-[11.5px] mb-0.5">Study cohort / dataset</span>
                            {topic.protocol.cohort}
                          </div>
                          <div>
                            <span className="text-[#94a3b8] font-medium block text-[11.5px] mb-0.5">Reference standard</span>
                            {topic.protocol.referenceStandard}
                          </div>
                          <div>
                            <span className="text-[#94a3b8] font-medium block text-[11.5px] mb-0.5">Signal acquisition</span>
                            {topic.protocol.acquisition}
                          </div>
                          <div>
                            <span className="text-[#94a3b8] font-medium block text-[11.5px] mb-0.5">Clinical collaboration</span>
                            {topic.protocol.clinicalPartner}
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* 4. SIGNAL PROCESSING & MODELING METHODOLOGY */}
                  <section className="pt-6 border-t border-white/[0.08] space-y-4">
                    <h2 className="text-xl sm:text-2xl font-normal text-white tracking-tight">
                      Signal Processing &amp; Modeling Methodology
                    </h2>
                    <p className="text-[15px] text-white/80 leading-[1.8] font-light max-w-3xl m-0">
                      {topic.approach}
                    </p>
                  </section>

                  {/* 5. SCIENTIFIC METHODOLOGY & CLINICAL TRANSLATION */}
                  <section className="pt-6 border-t border-white/[0.08] space-y-5">
                    <h2 className="text-xl sm:text-2xl font-normal text-white tracking-tight">
                      Scientific Methodology &amp; Clinical Translation
                    </h2>
                    <div className="max-w-3xl space-y-4 text-[15px] text-white/80 leading-[1.8] font-light">
                      {topic.fullDescription.map((para, idx) => (
                        <p key={idx} className="m-0">
                          {para}
                        </p>
                      ))}
                    </div>

                    <div className="pt-3 max-w-3xl">
                      <div className="text-sm font-medium text-[#8EAFBF] mb-2">
                        Clinical Outcomes &amp; Validation
                      </div>
                      <p className="text-[15px] text-[#e2e8f0] leading-[1.8] font-light m-0">
                        {topic.clinicalImpact}
                      </p>
                    </div>
                  </section>

                  {/* 6. STUDY SPECIFICATIONS LEDGER */}
                  <section className="pt-6 border-t border-white/[0.08] space-y-4">
                    <h2 className="text-lg font-normal text-white tracking-tight">
                      Study Specifications &amp; Parameters
                    </h2>

                    <div className="divide-y divide-[rgba(111,156,175,0.12)] text-xs">
                      <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6">
                        <span className="text-xs font-medium text-[#94a3b8] shrink-0 w-48">
                          Signal modalities
                        </span>
                        <span className="text-[#f8fafc] text-sm leading-relaxed flex-1">
                          {topic.signalTypes?.join(', ')}
                        </span>
                      </div>

                      <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6">
                        <span className="text-xs font-medium text-[#94a3b8] shrink-0 w-48">
                          Algorithmic architecture
                        </span>
                        <span className="text-[#f8fafc] text-sm leading-relaxed flex-1">
                          {topic.algorithms?.join(', ')}
                        </span>
                      </div>

                      <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6">
                        <span className="text-xs font-medium text-[#94a3b8] shrink-0 w-48">
                          Computational stack
                        </span>
                        <span className="text-[#cbd5e1] text-sm leading-relaxed flex-1">
                          {topic.techStack?.join(', ')}
                        </span>
                      </div>

                      <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6">
                        <span className="text-xs font-medium text-[#94a3b8] shrink-0 w-48">
                          Clinical collaborators
                        </span>
                        <span className="text-[#f8fafc] text-sm leading-relaxed flex-1">
                          {topic.collaborators}
                        </span>
                      </div>
                    </div>
                  </section>

                  {/* 7. ACADEMIC PUBLICATION & PATENTS */}
                  {(topic.citation || topic.patent) && (
                    <section className="pt-6 border-t border-white/[0.08] space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="text-lg font-normal text-white tracking-tight">
                          Academic Publication
                        </h2>
                        {topic.citation && (
                          <button
                            type="button"
                            onClick={handleCopyCitation}
                            className="inline-flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors cursor-pointer py-1"
                          >
                            {copiedCitation ? (
                              <>
                                <Check size={12} className="text-white" />
                                <span className="text-white font-medium">Copied reference</span>
                              </>
                            ) : (
                              <>
                                <Copy size={12} />
                                <span>Copy reference</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>

                      {topic.citation && (
                        <div className="pl-4 border-l-2 border-white/20 py-1 text-xs sm:text-[13.5px] text-white/75 font-serif italic leading-relaxed max-w-3xl">
                          {topic.citation}
                        </div>
                      )}

                      {topic.patent && (
                        <div className="text-xs text-white/45 pt-1">
                          <span className="text-white/65 font-medium">Patent registration: </span>
                          <span className="font-mono text-white/80">{topic.patent}</span>
                        </div>
                      )}
                    </section>
                  )}

                  {/* 8. EDITORIAL FOOTER NAVIGATION */}
                  <footer className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/50">
                    {prevTopic ? (
                      <button
                        type="button"
                        onClick={() => onNavigateTopic?.(prevTopic, 'prev')}
                        className="hover:text-white transition-colors cursor-pointer flex items-center gap-2 text-left"
                      >
                        <ArrowLeft size={13} />
                        <span>
                          <span className="font-mono text-white/35 uppercase mr-1">Topic {prevTopic.index}:</span>
                          {prevTopic.title}
                        </span>
                      </button>
                    ) : <span />}

                    {nextTopic && (
                      <button
                        type="button"
                        onClick={() => onNavigateTopic?.(nextTopic, 'next')}
                        className="hover:text-white transition-colors cursor-pointer flex items-center gap-2 text-left sm:text-right sm:ml-auto"
                      >
                        <span>
                          <span className="font-mono text-white/35 uppercase mr-1">Topic {nextTopic.index}:</span>
                          {nextTopic.title}
                        </span>
                        <ArrowRight size={13} />
                      </button>
                    )}
                  </footer>
                </motion.div>
              </main>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default ResearchDetailModal;
