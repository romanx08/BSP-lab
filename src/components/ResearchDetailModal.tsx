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

function computeGpuDelta(tile: BoxRect | null, target: BoxRect) {
  if (!tile) {
    return { x: 0, y: 20, scale: 0.94 };
  }
  const isVisible = tile.left + tile.width > 0 && tile.left < window.innerWidth;
  if (!isVisible) {
    return { x: 0, y: 20, scale: 0.94 };
  }
  const tileCx = tile.left + tile.width / 2;
  const tileCy = tile.top + tile.height / 2;
  const targetCx = target.left + target.width / 2;
  const targetCy = target.top + target.height / 2;
  const scale = Math.max(0.45, Math.min(0.85, tile.width / target.width));
  return {
    x: Math.round(tileCx - targetCx),
    y: Math.round(tileCy - targetCy),
    scale,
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
  const [closingDelta, setClosingDelta] = useState<{ x: number; y: number; scale: number } | null>(null);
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

  useEffect(() => {
    if (!topic) return;
    isClosingRef.current = false;
    setPhase('open');
    setClosingDelta(null);
    setCopiedCitation(false);
    setTargetRect(getCenteredTargetRect());
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [topic?.id]);

  useEffect(() => {
    if (!topic) return;
    const handleResize = () => setTargetRect(getCenteredTargetRect());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [topic]);

  // Pure GPU-composited close animation back toward the exact tile center — zero text reflow
  const requestClose = useCallback(() => {
    if (!topic || isClosingRef.current) return;
    isClosingRef.current = true;

    if (prefersReducedMotion) {
      onClose();
      return;
    }

    const liveTileRect = toBoxRect(getTargetRect?.(topic.id)) ?? toBoxRect(sourceRect);
    setClosingDelta(computeGpuDelta(liveTileRect, targetRect));
    setPhase('closing');
  }, [topic, prefersReducedMotion, getTargetRect, sourceRect, targetRect, onClose]);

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
  const isClosing = phase === 'closing';
  const openDelta = computeGpuDelta(toBoxRect(sourceRect), targetRect);
  const exitDelta = closingDelta ?? openDelta;

  return createPortal(
    <>
      {/* GPU-composited dark scrim */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isClosing ? 0 : 1 }}
        transition={{
          duration: prefersReducedMotion ? 0.12 : isClosing ? 0.2 : 0.22,
          ease: EASE_OUT_EXPO,
        }}
        onClick={requestClose}
        aria-hidden="true"
        className="fixed inset-0 z-[9998] bg-[#010712]/84"
      />

      {/* Fixed-size GPU-composited Morphing Dossier: animates ONLY transform (x, y, scale) + opacity — zero layout/text reflow */}
      <motion.div
        initial={
          prefersReducedMotion
            ? { x: 0, y: 0, scale: 1, opacity: 0 }
            : { x: openDelta.x, y: openDelta.y, scale: openDelta.scale, opacity: 0 }
        }
        animate={
          isClosing
            ? { x: exitDelta.x, y: exitDelta.y, scale: exitDelta.scale, opacity: 0 }
            : { x: 0, y: 0, scale: 1, opacity: 1 }
        }
        transition={{
          duration: prefersReducedMotion ? 0.14 : isClosing ? 0.22 : 0.28,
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
        style={{
          top: targetRect.top,
          left: targetRect.left,
          width: targetRect.width,
          height: targetRect.height,
          borderRadius: 12,
        }}
        className="fixed z-[9999] flex flex-col overflow-hidden border border-white/[0.12] bg-[#040d1d] text-white shadow-2xl will-change-transform"
      >
        {/* Sticky Editorial Top Bar */}
        <header className="shrink-0 bg-[#040d1d] border-b border-white/[0.08] px-5 sm:px-8 py-3.5 flex items-center justify-between text-xs select-none">
          <div className="flex items-center gap-2.5 text-white/50 min-w-0">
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

          <div className="flex items-center gap-4 shrink-0">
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
        </header>

        {/* Scrollable Dossier Content */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto overscroll-contain"
        >
          {/* Uncropped Publication Figure */}
          <div
            className={`w-full h-[260px] sm:h-[360px] shrink-0 border-b border-white/[0.1] p-4 sm:p-6 flex items-center justify-center ${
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
          </div>

          <main className="px-6 sm:px-10 md:px-12 pt-7 sm:pt-8 pb-14 space-y-12">
            {/* 1. TITLE + SUMMARY */}
            <section className="space-y-4">
              <h1
                id={`research-dossier-title-${topic.id}`}
                className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-white leading-[1.2] max-w-3xl"
              >
                {topic.title}
              </h1>

              <div className="space-y-3 max-w-3xl">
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
              </div>
            </section>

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
          </main>
        </div>
      </motion.div>
    </>,
    document.body
  );
};

export default ResearchDetailModal;
