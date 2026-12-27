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

const EASE_OUT_EDITORIAL = [0.16, 1, 0.3, 1] as const;
const EASE_IN_EXIT = [0.4, 0, 1, 1] as const;

export const ResearchDetailModal: React.FC<ResearchDetailModalProps> = ({
  topic,
  onClose,
  onNavigateTopic,
  topicImages = {},
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [copiedCitation, setCopiedCitation] = useState(false);
  const [navDirection, setNavDirection] = useState<'next' | 'prev'>('next');
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const isOpen = Boolean(topic);

  const currentIndex = topic ? RESEARCH_TOPICS.findIndex((t) => t.id === topic.id) : -1;
  const prevTopic = currentIndex > 0 ? RESEARCH_TOPICS[currentIndex - 1] : null;
  const nextTopic =
    currentIndex >= 0 && currentIndex < RESEARCH_TOPICS.length - 1
      ? RESEARCH_TOPICS[currentIndex + 1]
      : null;

  const navigateWithDirection = (target: ResearchTopic, direction: 'next' | 'prev') => {
    setNavDirection(direction);
    onNavigateTopic?.(target, direction);
  };

  useEffect(() => {
    setCopiedCitation(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [topic?.id]);

  const prevPaddingRightRef = useRef<string>('');

  const releaseScrollLock = () => {
    const root = document.documentElement;
    root.classList.remove('modal-open');
    root.style.paddingRight = prevPaddingRightRef.current;
  };

  // Lock background scroll on open with scrollbar-width compensation (released in onExitComplete so exit animation has zero reflow)
  useEffect(() => {
    if (!isOpen) return;

    const root = document.documentElement;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    prevPaddingRightRef.current = root.style.paddingRight;

    if (scrollbarWidth > 0) {
      root.style.paddingRight = `${scrollbarWidth}px`;
    }
    root.classList.add('modal-open');

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 40);

    return () => {
      window.clearTimeout(focusTimer);
    };
  }, [isOpen]);

  // Safety cleanup if component unmounts while modal is open
  useEffect(() => {
    return () => {
      releaseScrollLock();
    };
  }, []);

  // Handle Escape and Left/Right arrow navigation while modal is open
  useEffect(() => {
    if (!topic) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' && nextTopic && onNavigateTopic) {
        e.preventDefault();
        setNavDirection('next');
        onNavigateTopic(nextTopic, 'next');
      } else if (e.key === 'ArrowLeft' && prevTopic && onNavigateTopic) {
        e.preventDefault();
        setNavDirection('prev');
        onNavigateTopic(prevTopic, 'prev');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [topic, prevTopic, nextTopic, onClose, onNavigateTopic]);

  const handleCopyCitation = async () => {
    if (!topic?.citation) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(topic.citation);
      } else {
        const ta = document.createElement('textarea');
        ta.value = topic.citation;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedCitation(true);
      setTimeout(() => setCopiedCitation(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  if (typeof document === 'undefined') return null;

  const coverImage = topic
    ? topicImages[topic.id] || '/images/pub-sleep-nocturnal-audio.png'
    : '';

  return createPortal(
    <AnimatePresence onExitComplete={releaseScrollLock}>
      {topic && (
        <motion.div
          key="research-modal-portal"
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: { duration: prefersReducedMotion ? 0.12 : 0.24, ease: EASE_OUT_EDITORIAL },
          }}
          exit={{
            opacity: 0,
            transition: { duration: prefersReducedMotion ? 0.1 : 0.18, ease: EASE_IN_EXIT },
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 md:p-8"
        >
          {/* Backdrop Scrim (pure opacity GPU fade, zero expensive blur) */}
          <div
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-[#010712]/88"
          />

          {/* Centered, GPU-Composited Editorial Dossier Dialog */}
          <motion.div
            key="research-modal-dialog"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.976 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1, transition: { duration: 0.12 } }
                : {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.3, ease: EASE_OUT_EDITORIAL },
                  }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: 0.1 } }
                : {
                    opacity: 0,
                    y: 12,
                    scale: 0.984,
                    transition: { duration: 0.18, ease: EASE_IN_EXIT },
                  }
            }
            style={{ willChange: 'transform, opacity' }}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`research-dossier-title-${topic.id}`}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden rounded-[6px] border border-[rgba(111,156,175,0.28)] bg-[#040d1d] text-white shadow-2xl"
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

              <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                <div className="flex items-center gap-2 sm:gap-4 text-[#cbd5e1]">
                  {prevTopic && (
                    <button
                      type="button"
                      onClick={() => navigateWithDirection(prevTopic, 'prev')}
                      className="group hover:text-[#f8fafc] transition-colors cursor-pointer flex items-center gap-1 py-1 px-1.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF]"
                      title="Previous topic (Left arrow)"
                      aria-label="Previous topic"
                    >
                      <ArrowLeft size={14} aria-hidden="true" className="group-hover:-translate-x-0.5 transition-transform duration-200" />
                      <span className="hidden sm:inline">Previous</span>
                    </button>
                  )}
                  {nextTopic && (
                    <button
                      type="button"
                      onClick={() => navigateWithDirection(nextTopic, 'next')}
                      className="group hover:text-[#f8fafc] transition-colors cursor-pointer flex items-center gap-1 py-1 px-1.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF]"
                      title="Next topic (Right arrow)"
                      aria-label="Next topic"
                    >
                      <span className="hidden sm:inline">Next</span>
                      <ArrowRight size={14} aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform duration-200" />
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

            {/* Scrollable Dossier Content with Smooth Directional Switch on Prev/Next */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto overscroll-contain"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={topic.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: navDirection === 'next' ? 14 : -14 }
                  }
                  animate={{
                    opacity: 1,
                    x: 0,
                    transition: { duration: prefersReducedMotion ? 0.1 : 0.22, ease: EASE_OUT_EDITORIAL },
                  }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0, transition: { duration: 0.08 } }
                      : {
                          opacity: 0,
                          x: navDirection === 'next' ? -14 : 14,
                          transition: { duration: 0.14, ease: EASE_IN_EXIT },
                        }
                  }
                >
                  {/* Uncropped Publication Figure */}
                  <div
                    className={`w-full border-b border-[rgba(111,156,175,0.16)] p-4 sm:p-6 flex items-center justify-center ${
                      topic.id === 'breast-cancer-dbt' ? 'bg-[#030710]' : 'bg-white'
                    }`}
                  >
                    <img
                      src={coverImage}
                      alt={topic.figureCaption}
                      loading="eager"
                      decoding="async"
                      className="w-full max-h-[420px] object-contain object-center"
                    />
                  </div>

                  <div className="px-6 sm:px-10 md:px-12 pt-8 pb-14 space-y-12">
                    {/* 1. TITLE + SUMMARY */}
                    <section className="space-y-4">
                      <h1
                        id={`research-dossier-title-${topic.id}`}
                        className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-white leading-[1.2] max-w-3xl"
                      >
                        {topic.title}
                      </h1>

                      <div className="space-y-3 max-w-3xl">
                        <p className="text-base sm:text-lg text-[#e2e8f0] leading-relaxed font-light m-0">
                          {topic.shortSummary}
                        </p>

                        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-1 text-xs text-[#94a3b8] pt-1">
                          <span className="text-[#cbd5e1]">Biomedical Signal Processing Research Lab</span>
                          <span className="hidden sm:inline" aria-hidden="true">•</span>
                          <span>Department of Biomedical Engineering, BGU</span>
                          <span className="hidden sm:inline" aria-hidden="true">•</span>
                          <span className="text-[#cbd5e1]">In collaboration with {topic.collaborators}</span>
                        </div>
                      </div>
                    </section>

                    {/* Additional Dossier Body */}
                    <div className="space-y-12">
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
                        onClick={() => navigateWithDirection(prevTopic, 'prev')}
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
                        onClick={() => navigateWithDirection(nextTopic, 'next')}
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
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default ResearchDetailModal;
