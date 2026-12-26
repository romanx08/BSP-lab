/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef, useCallback } from 'react';
import { motion, LayoutGroup } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageId } from '../types';
import { RESEARCH_TOPICS, LAB_VISION, ResearchTopic } from '../data/researchData';
import { Gallery4, Gallery4Item } from '@/components/ui/gallery4';
import { ResearchDetailModal } from '../components/ResearchDetailModal';
import { HeroSequence, ScrollReveal, heroItemVariants } from '../lib/motion';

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

interface ResearchPageProps {
  onNavigate: (page: PageId) => void;
}

export const ResearchPage: React.FC<ResearchPageProps> = ({ onNavigate }) => {
  const [observedTopic, setObservedTopic] = useState<ResearchTopic | null>(null);
  const triggerRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const lastOpenedTopicIdRef = useRef<string | null>(null);

  const registerTriggerRef = useCallback((id: string, el: HTMLDivElement | null) => {
    triggerRefs.current[id] = el;
  }, []);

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

  // Convert research topics to Gallery4 items
  const galleryItems: Gallery4Item[] = useMemo(() => {
    return RESEARCH_TOPICS.map((topic) => ({
      id: topic.id,
      index: topic.index,
      title: topic.title,
      description: topic.shortSummary,
      category: topic.category,
      image: TOPIC_IMAGES[topic.id] || '/images/pub-sleep-nocturnal-audio.png',
      figureSource: topic.figureSource,
      signalTypes: topic.signalTypes,
      cohortSummary: topic.protocol.cohort,
      href: `#topic-${topic.id}`,
      onClick: () => openTopic(topic),
    }));
  }, [openTopic]);

  return (
    <div className="page-wrapper subpage-wrapper">
      <div className="subpage-content" style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        {/* Editorial Academic Header (Asymmetric 12-Column Grid) */}
        <HeroSequence>
          <motion.div variants={heroItemVariants} className="subpage-breadcrumb-row">
            <button className="breadcrumb-back-btn" onClick={() => onNavigate('home')}>
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Home</span>
            </button>
            <span className="breadcrumb-divider" aria-hidden="true">/</span>
            <span className="breadcrumb-current">Research</span>
          </motion.div>

          <motion.header
            variants={heroItemVariants}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 mb-10 border-b border-[var(--border-color)]"
          >
            <div className="lg:col-span-7 space-y-4">
              <h1 className="subpage-title research-hero-title m-0">
                Biomedical Signal Processing &amp; Medical Imaging Research
              </h1>
              <p className="text-base sm:text-[17px] text-[var(--text-secondary)] leading-[1.7] max-w-[60ch] m-0">
                Computational methods for extracting clinically measurable information from bioelectrical,
                physiological acoustic, and 3D radiographic signals. Select any direction below to inspect
                study cohorts, signal-processing methodologies, and peer-reviewed validation outcomes.
              </p>
            </div>

            <div className="lg:col-span-5 lg:pl-8 lg:border-l border-[var(--border-color)]">
              <blockquote className="text-[14.5px] sm:text-[15px] leading-[1.72] text-[var(--text-secondary)] font-serif italic m-0">
                &ldquo;{LAB_VISION.quote}&rdquo;
              </blockquote>
              <p className="text-xs text-[var(--text-muted)] mt-3 mb-0">
                Biomedical Signal Processing Research Lab, Department of Biomedical Engineering,
                Ben-Gurion University of the Negev
              </p>
            </div>
          </motion.header>
        </HeroSequence>

        {/* Research Directions Publication Plates + Shared-Element Morphing Dossier */}
        <LayoutGroup id="research-directions-morph">
          <div className="w-full my-6 md:my-8">
            <Gallery4
              title="Research Directions"
              description="Five active investigation areas spanning autism speech analysis, non-contact sleep diagnostics, 3D digital breast tomosynthesis, cardiac electrophysiology, and respiratory cough acoustics."
              items={galleryItems}
              activeItemId={observedTopic?.id ?? null}
              registerTriggerRef={registerTriggerRef}
              onItemSelect={(item) => {
                const matched = RESEARCH_TOPICS.find((t) => t.id === item.id);
                if (matched) openTopic(matched);
              }}
            />
          </div>

          <ResearchDetailModal
            topic={observedTopic}
            onClose={closeObserver}
            onNavigateTopic={(topic) => {
              lastOpenedTopicIdRef.current = topic.id;
              setObservedTopic(topic);
            }}
            topicImages={TOPIC_IMAGES}
          />
        </LayoutGroup>

        {/* Laboratory Research Scope & Vision (2-Column Editorial Reading Band) */}
        <ScrollReveal
          asSection
          id="research-vision-statement"
          className="mt-12 pt-10 border-t border-[var(--border-color)] grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14"
        >
          <div className="space-y-3">
            <h2 className="text-lg font-semibold tracking-[-0.015em] text-[var(--text-primary)] m-0">
              Automated Clinical Diagnostic &amp; Monitoring Systems
            </h2>
            <p className="text-[14.5px] leading-[1.75] text-[var(--text-secondary)] max-w-[64ch] m-0">
              {LAB_VISION.vision}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold tracking-[-0.015em] text-[var(--text-primary)] m-0">
              Bioelectrical &amp; Physiological Acoustic Signal Scope
            </h2>
            <p className="text-[14.5px] leading-[1.75] text-[var(--text-secondary)] max-w-[64ch] m-0">
              {LAB_VISION.activity}
            </p>
          </div>
        </ScrollReveal>

        {/* Clinical Collaborations & Methodological Foundations */}
        <ScrollReveal
          asSection
          aria-label="Clinical collaborations and methodological foundations"
          className="mt-12 mb-12 pt-10 border-t border-[var(--border-color)] grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
        >
          <div className="space-y-2.5">
            <h3 className="text-[15px] font-semibold text-[var(--text-primary)] tracking-[-0.01em] m-0">
              Clinical Validation Partners
            </h3>
            <p className="text-[13.5px] leading-[1.7] text-[var(--text-secondary)] m-0">
              Algorithms are evaluated against clinical reference standards—including full-night
              polysomnography (PSG), 12-lead ECG and electrophysiological studies, ADOS assessments,
              and radiologist-annotated DBT volumes—with Soroka University Medical Center and the
              Azrieli National Centre for Autism and Neurodevelopment Research.
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-[15px] font-semibold text-[var(--text-primary)] tracking-[-0.01em] m-0">
              Statistical Signal Processing &amp; Deep Learning
            </h3>
            <p className="text-[13.5px] leading-[1.7] text-[var(--text-secondary)] m-0">
              Methodologies combine domain-specific acoustic and bioelectrical feature modeling
              (linear-combination ECG filtering, blind source separation, snore-likelihood scoring)
              with supervised and transfer-learning architectures including Swin Vision Transformers,
              CNNs, RCNNs, and speech foundation embeddings.
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-[15px] font-semibold text-[var(--text-primary)] tracking-[-0.01em] m-0">
              Non-Contact &amp; Ambulatory Sensing
            </h3>
            <p className="text-[13.5px] leading-[1.7] text-[var(--text-secondary)] m-0">
              Acoustic acquisition protocols support bedside non-contact sleep staging and apnea
              assessment, multi-channel bed-partner sound separation, nocturnal cough detection,
              and speech-obfuscated 24-hour ambulatory respiratory monitoring.
            </p>
          </div>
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
