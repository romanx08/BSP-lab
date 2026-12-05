'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'motion/react';
import { X, Copy, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { ResearchTopic, RESEARCH_TOPICS } from '../data/researchData';

export interface ResearchDetailModalProps {
  topic: ResearchTopic | null;
  sourceRect?: DOMRect | null;
  getTargetRect?: (id: string) => DOMRect | null;
  onClose: () => void;
  onNavigateTopic?: (topic: ResearchTopic, direction: 'next' | 'prev') => void;
  topicImages?: Record<string, string>;
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

interface BoxRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

function getCenteredTargetRect(): BoxRect {
  if (typeof window === 'undefined') {
    return { top: 48, left: 200, width: 896, height: 760 };
  }
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const padX = vw < 640 ? 12 : vw < 768 ? 24 : 32;
  const padY = vw < 640 ? 16 : 32;
  const width = Math.min(896, vw - padX * 2);
  const height = Math.min(Math.round(vh * 0.9), vh - padY * 2);
  return {
    top: Math.round((vh - height) / 2),
    left: Math.round((vw - width) / 2),
    width,
    height,
  };
}

function toBoxRect(r: DOMRect | null | undefined): BoxRect | null {
  if (!r || r.width === 0 || r.height === 0) return null;
  return {
    top: r.top,
    left: r.left,
    width: r.width,
    height: r.height,
  };
}

export const ResearchDetailModal: React.FC<ResearchDetailModalProps> = ({
  topic,
  sourceRect,
  getTargetRect,
  onClose,
  onNavigateTopic,
  topicImages = {},
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [copiedCitation, setCopiedCitation] = useState(false);
  const [phase, setPhase] = useState<'open' | 'closing'>('open');
  const [closingRect, setClosingRect] = useState<BoxRect | null>(null);
  const [targetRect, setTargetRect] = useState<BoxRect>(() => getCenteredTargetRect());

  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const isClosingRef = useRef(false);

  const currentIndex = topic ? RESEARCH_TOPICS.findIndex((t) => t.id === topic.id) : -1;
  const prevTopic = currentIndex > 0 ? RESEARCH_TOPICS[currentIndex - 1] : null;
  const nextTopic =
    currentIndex >= 0 && currentIndex < RESEARCH_TOPICS.length - 1
      ? RESEARCH_TOPICS[currentIndex + 1]
      : null;

  // Reset phase and scroll position whenever a topic opens or changes
  useEffect(() => {
    if (!topic) return;
    isClosingRef.current = false;
    setPhase('open');
    setClosingRect(null);
    setCopiedCitation(false);
    setTargetRect(getCenteredTargetRect());
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [topic?.id]);

  // Keep centered target responsive on viewport resize
  useEffect(() => {
    if (!topic) return;
    const handleResize = () => setTargetRect(getCenteredTargetRect());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [topic]);

  // Trigger smooth unclipped reverse morph back to the exact source tile before unmounting
  const requestClose = useCallback(() => {
    if (!topic || isClosingRef.current) return;
    isClosingRef.current = true;

    if (prefersReducedMotion) {
      onClose();
      return;
    }

    // Reset internal scroll so the figure aligns cleanly at the top of the card as it returns
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }

    const liveTileRect = toBoxRect(getTargetRect?.(topic.id)) ?? toBoxRect(sourceRect);
    setClosingRect(liveTileRect);
    setPhase('closing');
  }, [topic, prefersReducedMotion, getTargetRect, sourceRect, onClose]);

  // Move focus into the dialog when opened and handle Escape + Arrow keys + zero-shift scroll lock
  useEffect(() => {
    if (!topic) return;

    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        requestClose();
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
      document.body.style.paddingRight = originalPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [topic, prevTopic, nextTopic, requestClose, onNavigateTopic]);

  const handleCopyCitation = () => {
    if (topic?.citation) {
      navigator.clipboard.writeText(topic.citation);
      setCopiedCitation(true);
      setTimeout(() => setCopiedCitation(false), 2200);
    }
  };

  if (typeof document === 'undefined' || !topic) return null;

  const coverImage = topicImages[topic.id] || '/images/pub-sleep-nocturnal-audio.png';
  const startRect = toBoxRect(sourceRect) ?? targetRect;
  const isClosing = phase === 'closing';
  const endRect = closingRect ?? startRect;

  // Check if the return tile is currently inside the horizontal viewport
  const isEndRectVisible =
    endRect.left + endRect.width > 0 && endRect.left < window.innerWidth;

  const shellAnimate = isClosing
    ? isEndRectVisible
      ? {
          top: endRect.top,
          left: endRect.left,
          width: endRect.width,
          height: endRect.height,
          opacity: 1,
        }
      : {
          top: targetRect.top + 16,
          left: targetRect.left,
          width: targetRect.width,
          height: targetRect.height,
          opacity: 0,
        }
    : {
        top: targetRect.top,
        left: targetRect.left,
        width: targetRect.width,
        height: targetRect.height,
        opacity: 1,
      };

  const figureHeightOpen = window.innerWidth < 640 ? 280 : 360;
  const figureHeightClosed = window.innerWidth < 768 ? 230 : 250;

  return createPortal(
    <>
      {/* GPU-composited dark scrim */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isClosing ? 0 : 1 }}
        transition={{ duration: prefersReducedMotion ? 0.12 : isClosing ? 0.24 : 0.24, ease: EASE_OUT_EXPO }}
        onClick={requestClose}
        aria-hidden="true"
        className="fixed inset-0 z-[9998] bg-[#010712]/84"
      />

      {/* Unclipped Fixed Morphing Dossier Container — animates smoothly both open and closed with ZERO flash */}
      <motion.div
        initial={
          prefersReducedMotion
            ? { ...targetRect, opacity: 0 }
            : {
                top: startRect.top,
                left: startRect.left,
                width: startRect.width,
                height: startRect.height,
                opacity: 1,
              }
        }
        animate={shellAnimate}
        transition={{
          duration: prefersReducedMotion ? 0.14 : isClosing ? 0.28 : 0.34,
          ease: EASE_OUT_EXPO,
        }}
        onAnimationComplete={() => {
          if (isClosingRef.current) {
            onClose();
          }
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`research-dossier-title-${topic.id}`}
        style={{ borderRadius: 12 }}
        className="fixed z-[9999] flex flex-col overflow-hidden border border-white/[0.12] bg-[#040d1d] text-white shadow-2xl will-change-[top,left,width,height]"
      >
        {/* Top Bar fades out rapidly on close so the returning card matches the clean tile */}
        <motion.header
          initial={{ opacity: 0, height: 0 }}
          animate={
            isClosing
              ? { opacity: 0, height: 0, borderBottomWidth: 0 }
              : { opacity: 1, height: 'auto', borderBottomWidth: 1 }
          }
          transition={{ duration: isClosing ? 0.14 : 0.22, ease: EASE_OUT_EXPO }}
          className="shrink-0 overflow-hidden bg-[#040d1d] border-white/[0.08] px-5 sm:px-8 flex items-center justify-between text-xs select-none"
        >
          <div className="py-3.5 flex items-center gap-2.5 text-white/50 min-w-0">
            <span className="text-white/80 font-medium tracking-tight hidden sm:inline">
              Biomedical Signal Processing Lab
            </span>
            <span className="text-white/25 hidden sm:inline">/</span>
            <span className="font-mono text-[11px] text-[#6F9CAF] uppercase tracking-wider shrink-0">
              Topic {topic.index}
            </span>
            <span className="text-white/25">/</span>
            <span className="text-white/70 truncate">
              {topic.category}
            </span>
          </div>

          <div className="py-3.5 flex items-center gap-4 shrink-0">
            <div className="hidden sm:flex items-center gap-4 text-white/50">
              {prevTopic && (
                <button
                  type="button"
                  onClick={() => onNavigateTopic?.(prevTopic, 'prev')}
                  className="group hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                  title="Previous topic (Left arrow)"
                >
                  <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform duration-200" />
                  <span>Previous</span>
                </button>
              )}
              {nextTopic && (
                <button
                  type="button"
                  onClick={() => onNavigateTopic?.(nextTopic, 'next')}
                  className="group hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                  title="Next topic (Right arrow)"
                >
                  <span>Next</span>
                  <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform duration-200" />
                </button>
              )}
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={requestClose}
              className="group inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors cursor-pointer py-1 px-2 -mr-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF]"
              title="Return to research overview (Esc)"
              aria-label="Close research dossier"
            >
              <span className="text-xs">Close</span>
              <X size={15} className="group-hover:rotate-90 transition-transform duration-200" />
            </button>
          </div>
        </motion.header>

        {/* Scrollable Dossier Content */}
        <div
          ref={scrollContainerRef}
          className={`flex-1 overscroll-contain ${isClosing ? 'overflow-hidden' : 'overflow-y-auto'}`}
        >
          {/* Uncropped Publication Figure — smoothly interpolates height between tile and dossier */}
          <motion.div
            initial={prefersReducedMotion ? false : { height: figureHeightClosed }}
            animate={{ height: isClosing ? figureHeightClosed : figureHeightOpen }}
            transition={{
              duration: prefersReducedMotion ? 0.14 : isClosing ? 0.28 : 0.34,
              ease: EASE_OUT_EXPO,
            }}
            className={`w-full shrink-0 border-b border-white/[0.1] p-3 sm:p-5 flex items-center justify-center ${
              topic.id === 'breast-cancer-dbt' ? 'bg-black' : 'bg-white'
            }`}
          >
            <img
              src={coverImage}
              alt={topic.figureCaption}
              loading="eager"
              decoding="sync"
              className="h-full w-full object-contain object-center"
            />
          </motion.div>

          <main className="px-6 sm:px-10 md:px-12 pt-6 sm:pt-8 pb-14 space-y-12">
            {/* 1. TITLE + SUMMARY */}
            <section className="space-y-4">
              <h1
                id={`research-dossier-title-${topic.id}`}
                className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-white leading-[1.2] max-w-3xl"
              >
                {topic.title}
              </h1>

              <motion.div
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
                animate={
                  isClosing
                    ? { opacity: 0, y: 0, transition: { duration: 0.1 } }
                    : {
                        opacity: 1,
                        y: 0,
                        transition: {
                          delay: prefersReducedMotion ? 0 : 0.12,
                          duration: 0.24,
                          ease: EASE_OUT_EXPO,
                        },
                      }
                }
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

            {/* Additional Dossier Body (fades in after expansion starts, fades out immediately on close) */}
            <motion.div
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
              animate={
                isClosing
                  ? { opacity: 0, y: 0, transition: { duration: 0.09 } }
                  : {
                      opacity: 1,
                      y: 0,
                      transition: {
                        delay: prefersReducedMotion ? 0 : 0.14,
                        duration: 0.24,
                        ease: EASE_OUT_EXPO,
                      },
                    }
              }
              className="space-y-12"
            >
              {/* 2. PUBLICATION FIGURE CAPTION & SOURCE */}
              <section className="pt-5 border-t border-white/[0.08]">
                <div className="space-y-1.5 text-xs text-white/50 max-w-3xl">
                  <p className="font-serif italic text-white/75 leading-relaxed m-0">
                    {topic.figureCaption}
                  </p>
                  <span className="font-mono text-[11px] text-white/45 block">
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

                  <div className="md:col-span-5 space-y-3 md:pl-6 md:border-l border-white/[0.08] text-xs">
                    <div className="text-[11px] uppercase tracking-wider text-white/40 font-mono">
                      Study Cohort &amp; Protocol
                    </div>
                    <div className="space-y-2.5 text-white/70">
                      <div>
                        <span className="text-white/40 font-mono block text-[11px]">Study Cohort / Dataset</span>
                        {topic.protocol.cohort}
                      </div>
                      <div>
                        <span className="text-white/40 font-mono block text-[11px]">Reference Standard</span>
                        {topic.protocol.referenceStandard}
                      </div>
                      <div>
                        <span className="text-white/40 font-mono block text-[11px]">Signal Acquisition</span>
                        {topic.protocol.acquisition}
                      </div>
                      <div>
                        <span className="text-white/40 font-mono block text-[11px]">Clinical Collaboration</span>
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
                  <div className="text-xs uppercase tracking-wider text-white/40 font-mono mb-2">
                    Clinical Outcomes &amp; Translation
                  </div>
                  <p className="text-[15px] text-white/80 leading-[1.8] font-light m-0">
                    {topic.clinicalImpact}
                  </p>
                </div>
              </section>

              {/* 6. STUDY SPECIFICATIONS LEDGER */}
              <section className="pt-6 border-t border-white/[0.08] space-y-4">
                <h2 className="text-lg font-normal text-white tracking-tight">
                  Study Specifications &amp; Parameters
                </h2>

                <div className="divide-y divide-white/[0.07] text-xs">
                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-white/40 shrink-0 w-48">
                      Signal Modalities
                    </span>
                    <span className="text-white/85 text-sm leading-relaxed flex-1">
                      {topic.signalTypes?.join(', ')}
                    </span>
                  </div>

                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-white/40 shrink-0 w-48">
                      Algorithmic Architecture
                    </span>
                    <span className="text-white/85 text-sm leading-relaxed flex-1">
                      {topic.algorithms?.join(', ')}
                    </span>
                  </div>

                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-white/40 shrink-0 w-48">
                      Computational Stack
                    </span>
                    <span className="text-white/75 font-mono text-xs leading-relaxed flex-1">
                      {topic.techStack?.join('  •  ')}
                    </span>
                  </div>

                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-white/40 shrink-0 w-48">
                      Hospital Partner
                    </span>
                    <span className="text-white/85 text-sm leading-relaxed flex-1">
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
    </>,
    document.body
  );
};

export default ResearchDetailModal;
