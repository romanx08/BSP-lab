'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { ResearchTopic, RESEARCH_TOPICS } from '../data/researchData';
import { SignalTelemetryVisualization } from './SignalTelemetryVisualization';

export interface ResearchDetailModalProps {
  topic: ResearchTopic | null;
  onClose: () => void;
  onNavigateTopic?: (topic: ResearchTopic, direction: 'next' | 'prev') => void;
  topicImages?: Record<string, string>;
}

const easeTransition = [0.16, 1, 0.3, 1] as const;

export const ResearchDetailModal: React.FC<ResearchDetailModalProps> = ({
  topic,
  onClose,
  onNavigateTopic,
  topicImages = {},
}) => {
  const [copiedCitation, setCopiedCitation] = useState(false);

  const currentIndex = topic ? RESEARCH_TOPICS.findIndex((t) => t.id === topic.id) : -1;
  const prevTopic = currentIndex > 0 ? RESEARCH_TOPICS[currentIndex - 1] : null;
  const nextTopic =
    currentIndex >= 0 && currentIndex < RESEARCH_TOPICS.length - 1
      ? RESEARCH_TOPICS[currentIndex + 1]
      : null;

  useEffect(() => {
    setCopiedCitation(false);
  }, [topic?.id]);

  useEffect(() => {
    if (!topic) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && nextTopic && onNavigateTopic) {
        onNavigateTopic(nextTopic, 'next');
      } else if (e.key === 'ArrowLeft' && prevTopic && onNavigateTopic) {
        onNavigateTopic(prevTopic, 'prev');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [topic, prevTopic, nextTopic, onClose, onNavigateTopic]);

  if (!topic) return null;

  const coverImage =
    topicImages[topic.id] ||
    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80';

  const handleCopyCitation = () => {
    if (topic.citation) {
      navigator.clipboard.writeText(topic.citation);
      setCopiedCitation(true);
      setTimeout(() => setCopiedCitation(false), 2200);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        key="editorial-research-reader"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.24, ease: easeTransition }}
        className="fixed inset-0 z-[9999] bg-[#020a1a] overflow-y-auto text-white"
      >
        {/* Sticky Editorial Top Bar: Quiet, Authoritative, Functional */}
        <header className="sticky top-0 z-50 bg-[#020a1a]/92 backdrop-blur-md border-b border-white/[0.08] px-6 sm:px-10 py-3.5 flex items-center justify-between text-xs select-none">
          {/* Institutional Breadcrumb */}
          <div className="flex items-center gap-2.5 text-white/50">
            <span className="text-white/80 font-medium tracking-tight">Biomedical Signal Processing Lab</span>
            <span className="text-white/25">/</span>
            <span className="font-mono text-[11px] text-white/45 uppercase tracking-wider inline-flex items-center">
              Topic&nbsp;
              <span className="inline-block overflow-hidden h-[15px] relative">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={topic.index}
                    initial={{ y: 8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -8, opacity: 0 }}
                    transition={{ duration: 0.22, ease: easeTransition }}
                    className="inline-block"
                  >
                    {topic.index}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
            <span className="text-white/25 hidden sm:inline">/</span>
            <span className="text-white/70 hidden sm:inline">
              {topic.category}
            </span>
          </div>

          {/* Navigation and Dismiss */}
          <div className="flex items-center gap-5">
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
              type="button"
              onClick={onClose}
              className="group inline-flex items-center gap-1.5 text-white/60 hover:text-white transition-colors cursor-pointer py-1 px-2 -mr-2"
              title="Return to research overview (Esc)"
            >
              <span className="text-xs">Close</span>
              <X size={15} className="group-hover:rotate-90 transition-transform duration-200" />
            </button>
          </div>
        </header>

        {/* Editorial Reading Canvas (Single uninterrupted page, no nested card containers) */}
        <main className="max-w-4xl mx-auto px-6 sm:px-10 md:px-12 pt-10 sm:pt-14 pb-28 space-y-16">
          
          {/* =========================================================================
              1. RESEARCH TITLE & CONTEXT
              Formula: RESEARCH TITLE → research context → large documentary image + finding
              ========================================================================= */}
          <section className="space-y-5">
            <h1 className="text-3xl sm:text-4xl md:text-[42px] font-normal tracking-[-0.025em] text-white leading-[1.18] max-w-3xl">
              {topic.title}
            </h1>

            <div className="space-y-4 max-w-2xl">
              <p className="text-lg sm:text-xl text-white/80 leading-relaxed font-light">
                {topic.shortSummary}
              </p>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/45 pt-1">
                <span className="text-white/70">Biomedical Signal Processing Research Lab</span>
                <span>•</span>
                <span>Department of Biomedical Engineering, BGU</span>
                <span>•</span>
                <span className="text-white/70">In clinical partnership with {topic.collaborators}</span>
              </div>
            </div>
          </section>

          {/* =========================================================================
              2. LARGE DOCUMENTARY IMAGE + RESEARCH FINDING (Integrated Moment)
              ========================================================================= */}
          <section className="space-y-6 pt-2">
            {/* Confident, documentary crop (Subtle rounded-sm, avoiding heavy rounded corners) */}
            <div className="w-full aspect-[21/10] sm:aspect-[21/9] overflow-hidden rounded-sm bg-black/40 relative">
              <img
                src={coverImage}
                alt={topic.title}
                className="w-full h-full object-cover object-center filter brightness-[0.92]"
              />
            </div>

            {/* Editorial Caption + Research Finding (Unboxed, Oversized, Annotated) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pt-1">
              {/* Documentary Figure Annotation */}
              <div className="md:col-span-6 space-y-1.5 text-xs text-white/50">
                <p className="font-serif italic text-white/65 leading-relaxed m-0">
                  Fig. 1 — Clinical signal capture and physiological telemetry in partner hospital environment ({topic.collaborators}).
                </p>
                <span className="font-mono text-[11px] text-white/35 block">
                  Hospital Gold Standard Protocol • Uncompressed Recording Telemetry
                </span>
              </div>

              {/* Research Finding: Oversized Typography, Not a Dashboard Metric */}
              <div className="md:col-span-6 space-y-2 md:pl-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-5xl sm:text-6xl font-light font-mono text-white tracking-tight">
                    {topic.heroMetric.value}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-white/40">
                    Primary Result
                  </span>
                </div>
                <div className="text-sm font-medium text-white/90">
                  {topic.heroMetric.label}
                </div>
                <p className="text-xs sm:text-[13px] text-white/70 leading-relaxed font-light m-0">
                  {topic.heroMetric.detail}
                </p>
                <div className="pt-1 text-[11px] font-mono text-white/35">
                  Cross-validated against expert clinician-graded diagnostic ground truth.
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================================
              3. ASYMMETRIC CLINICAL CONTEXT & PROTOCOL MARGINALIA
              ========================================================================= */}
          <section className="pt-6 border-t border-white/[0.08]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
              {/* Narrative Clinical Problem (Substantial Measure ~68ch) */}
              <div className="md:col-span-7 space-y-3">
                <h2 className="text-xl sm:text-2xl font-normal text-white tracking-tight">
                  The Clinical Bottleneck in Diagnosis
                </h2>
                <p className="text-[15px] text-white/80 leading-[1.8] font-light">
                  {topic.challenge}
                </p>
              </div>

              {/* Clinical Cohort & Setting Marginalia (Offset Column) */}
              <div className="md:col-span-5 space-y-3 md:pl-6 md:border-l border-white/[0.08] text-xs">
                <div className="text-[11px] uppercase tracking-wider text-white/40 font-mono">
                  Clinical Protocol &amp; Cohort
                </div>
                <div className="space-y-2.5 text-white/70">
                  <div>
                    <span className="text-white/40 font-mono block text-[11px]">Subject Cohort</span>
                    72 pediatric subjects (ages 2–6) during ADOS clinical evaluations
                  </div>
                  <div>
                    <span className="text-white/40 font-mono block text-[11px]">Diagnostic Instrument</span>
                    Autism Diagnostic Observation Schedule (ADOS, Modules 1 &amp; 2)
                  </div>
                  <div>
                    <span className="text-white/40 font-mono block text-[11px]">Acoustic Environment</span>
                    Multi-channel room reverberation cancellation &amp; speech enhancement
                  </div>
                  <div>
                    <span className="text-white/40 font-mono block text-[11px]">Clinical Validation</span>
                    Autism Center &amp; Child Development Specialist Clinics
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================================
              4. SPECIFIC RESEARCH DETAIL: RESTRAINED ACOUSTIC SIGNAL TELEMETRY
              ========================================================================= */}
          <section className="pt-6 border-t border-white/[0.08] space-y-4">
            <h2 className="text-xl sm:text-2xl font-normal text-white tracking-tight">
              Acoustic Signal Extraction &amp; Mathematical Modeling
            </h2>
            <p className="text-[15px] text-white/80 leading-[1.8] font-light max-w-3xl">
              {topic.approach}
            </p>

            {/* Authentic, scientific SVG signal telemetry (Waveform, pitch contour F0) */}
            <SignalTelemetryVisualization topicId={topic.id} />
          </section>

          {/* =========================================================================
              5. DEEP SCIENTIFIC METHODOLOGY (Continuous Reading Measure)
              ========================================================================= */}
          <section className="pt-8 border-t border-white/[0.08] space-y-5">
            <h2 className="text-xl sm:text-2xl font-normal text-white tracking-tight">
              Scientific Methodology &amp; Clinical Translation
            </h2>
            <div className="max-w-3xl space-y-5 text-[15px] text-white/80 leading-[1.8] font-light">
              {topic.fullDescription.map((para, idx) => (
                <p key={idx} className="m-0">
                  {para}
                </p>
              ))}
            </div>

            {/* Clinical Translation Impact */}
            <div className="pt-4 max-w-3xl">
              <div className="text-xs uppercase tracking-wider text-white/40 font-mono mb-2">
                Clinical Outcomes &amp; Translation
              </div>
              <p className="text-[15px] text-white/80 leading-[1.8] font-light m-0">
                {topic.clinicalImpact}
              </p>
            </div>
          </section>

          {/* =========================================================================
              6. TECHNICAL STUDY LEDGER (Clean Tabular Specs, Zero Box Containers)
              ========================================================================= */}
          <section className="pt-8 border-t border-white/[0.08] space-y-4">
            <h2 className="text-lg font-normal text-white tracking-tight">
              Study Specifications &amp; Parameters
            </h2>
            
            <div className="divide-y divide-white/[0.07] text-xs">
              <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6">
                <span className="font-mono text-[11px] uppercase tracking-wider text-white/40 shrink-0 w-48">
                  Signal Modalities
                </span>
                <span className="text-white/85 text-sm leading-relaxed flex-1">
                  {topic.signalTypes?.join(', ') || 'Physiological waveform telemetry'}
                </span>
              </div>

              <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6">
                <span className="font-mono text-[11px] uppercase tracking-wider text-white/40 shrink-0 w-48">
                  Algorithmic Architecture
                </span>
                <span className="text-white/85 text-sm leading-relaxed flex-1">
                  {topic.algorithms?.join(', ') || 'Signal modeling & pattern recognition'}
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

          {/* =========================================================================
              7. ACADEMIC CITATION & PATENTS
              ========================================================================= */}
          {(topic.citation || topic.patent) && (
            <section className="pt-8 border-t border-white/[0.08] space-y-4">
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

          {/* =========================================================================
              8. EDITORIAL FOOTER NAVIGATION
              ========================================================================= */}
          <footer className="pt-10 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/50">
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
      </motion.div>
    </AnimatePresence>
  );
};

export default ResearchDetailModal;
