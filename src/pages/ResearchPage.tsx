/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  Minus,
  Cpu,
  Activity,
  Stethoscope,
  Share2,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
  Maximize2,
  Eye,
  Award,
} from 'lucide-react';
import { PageId } from '../types';
import { RESEARCH_TOPICS, LAB_VISION, ResearchTopic } from '../data/researchData';
import { Gallery4, Gallery4Item } from '@/components/ui/gallery4';
import { ResearchDetailModal } from '../components/ResearchDetailModal';
import { HeroSequence, ScrollReveal, heroItemVariants } from '../lib/motion';

const TOPIC_IMAGES: Record<string, string> = {
  // Topic 01: Speech & Neurodevelopment (Autism speech evaluation, pediatric acoustic recording)
  'autism-speech': 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&w=800&q=75',
  // Topic 02: Sleep Medicine & Acoustics (Polysomnography waveforms, clinical sleep study patient monitoring)
  'sleep-osa': '/images/clinical-sleep-study.jpg',
  // Topic 03: Infectious Disease AI (COVID-19 cough audio analysis, pulmonary stethoscope diagnostics)
  'covid-cough': 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=75',
  // Topic 04: Medical Imaging & Vision (3D Digital Breast Tomosynthesis with Vision Transformers)
  'breast-cancer-dbt': 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=75',
  // Topic 05: Cardiac Electrophysiology (Atrial activity, ECG arrhythmia separation, P-wave detection)
  'heart-ecg': 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=75',
  // Topic 06: Smart Medical Home (Elderly fall detection, ambient floor vibration & respiratory monitoring)
  'smart-home': 'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?auto=format&fit=crop&w=800&q=75',
  // Topic 07: Speech & Acoustic Biometrics (Robust speaker recognition, room reverberation, studio voice audio)
  'speech-biometrics': 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=75',
  // Topic 08: Multi-Channel Audio Separation (Coping with sleeping partner & bedroom noise)
  'multi-channel-sleep': 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=75',
};

const easeTransition = [0.16, 1, 0.3, 1] as const;

interface ResearchPageProps {
  onNavigate: (page: PageId) => void;
}

type SlideDirection = 'next' | 'prev' | 'initial';

// Animation variants for smooth tactile card sliding
const cardVariants = {
  enter: (dir: SlideDirection) => {
    if (dir === 'next') {
      // When advancing to Next topic: incoming card arrives from the right
      return {
        x: 240,
        opacity: 0,
        scale: 0.98,
      };
    }
    if (dir === 'prev') {
      // When returning to Previous topic: incoming card arrives from the left
      return {
        x: -240,
        opacity: 0,
        scale: 0.98,
      };
    }
    // Initial expansion from the deck
    return {
      x: 0,
      y: 35,
      opacity: 0,
      scale: 0.93,
    };
  },
  center: {
    x: 0,
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: 'spring', stiffness: 320, damping: 32 },
      y: { type: 'spring', stiffness: 320, damping: 32 },
      opacity: { duration: 0.22 },
      scale: { duration: 0.22 },
    },
  },
  exit: (dir: SlideDirection) => {
    if (dir === 'next') {
      // When advancing to Next topic: outgoing card exits to the left
      return {
        x: -240,
        opacity: 0,
        scale: 0.98,
        transition: {
          x: { duration: 0.2, ease: [0.32, 0.72, 0, 1] },
          opacity: { duration: 0.18 },
          scale: { duration: 0.18 },
        },
      };
    }
    if (dir === 'prev') {
      // When returning to Previous topic: outgoing card exits to the right
      return {
        x: 240,
        opacity: 0,
        scale: 0.98,
        transition: {
          x: { duration: 0.2, ease: [0.32, 0.72, 0, 1] },
          opacity: { duration: 0.18 },
          scale: { duration: 0.18 },
        },
      };
    }
    // Closing back to the deck
    return {
      x: 0,
      y: 25,
      opacity: 0,
      scale: 0.94,
      transition: {
        duration: 0.24,
        ease: [0.32, 0.72, 0, 1],
      },
    };
  },
};

export const ResearchPage: React.FC<ResearchPageProps> = ({ onNavigate }) => {
  // Active full-screen observed card topic and slide transition direction
  const [observedTopic, setObservedTopic] = useState<ResearchTopic | null>(null);
  const [slideDirection, setSlideDirection] = useState<SlideDirection>('initial');

  // Convert research topics to Gallery4 items
  const galleryItems: Gallery4Item[] = useMemo(() => {
    return RESEARCH_TOPICS.map((topic) => ({
      id: topic.id,
      index: topic.index,
      title: topic.title,
      description: topic.shortSummary,
      category: topic.category,
      image:
        TOPIC_IMAGES[topic.id] ||
        'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=75',
      href: `#topic-${topic.id}`,
      onClick: () => openTopic(topic),
    }));
  }, []);

  // Compute navigation in observer view
  const observedIndex = observedTopic
    ? RESEARCH_TOPICS.findIndex((t) => t.id === observedTopic.id)
    : -1;
  const prevObservedTopic = observedIndex > 0 ? RESEARCH_TOPICS[observedIndex - 1] : null;
  const nextObservedTopic =
    observedIndex >= 0 && observedIndex < RESEARCH_TOPICS.length - 1
      ? RESEARCH_TOPICS[observedIndex + 1]
      : null;

  const openTopic = (topic: ResearchTopic) => {
    setSlideDirection('initial');
    setObservedTopic(topic);
  };

  const closeObserver = () => {
    setSlideDirection('initial');
    setObservedTopic(null);
  };

  const goToNextTopic = () => {
    if (nextObservedTopic) {
      setSlideDirection('next');
      setObservedTopic(nextObservedTopic);
    }
  };

  const goToPrevTopic = () => {
    if (prevObservedTopic) {
      setSlideDirection('prev');
      setObservedTopic(prevObservedTopic);
    }
  };

  // Lock body scroll and listen for Escape / Arrow keys when observing a card
  useEffect(() => {
    if (!observedTopic) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeObserver();
      } else if (e.key === 'ArrowRight') {
        const currentIndex = RESEARCH_TOPICS.findIndex((t) => t.id === observedTopic.id);
        if (currentIndex < RESEARCH_TOPICS.length - 1) {
          setSlideDirection('next');
          setObservedTopic(RESEARCH_TOPICS[currentIndex + 1]);
        }
      } else if (e.key === 'ArrowLeft') {
        const currentIndex = RESEARCH_TOPICS.findIndex((t) => t.id === observedTopic.id);
        if (currentIndex > 0) {
          setSlideDirection('prev');
          setObservedTopic(RESEARCH_TOPICS[currentIndex - 1]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [observedTopic]);

  return (
    <div className="page-wrapper subpage-wrapper">
      <div className="subpage-content" style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        {/* Choreographed Editorial Hero Sequence */}
        <HeroSequence>
          {/* Breadcrumbs */}
          <motion.div variants={heroItemVariants} className="subpage-breadcrumb-row">
            <button className="breadcrumb-back-btn" onClick={() => onNavigate('home')}>
              <ArrowLeft size={14} />
              <span>Home</span>
            </button>
            <span className="breadcrumb-divider">/</span>
            <span className="breadcrumb-current">Research</span>
          </motion.div>

          {/* Hero Section */}
          <motion.div variants={heroItemVariants} className="subpage-hero research-hero" style={{ marginBottom: '36px' }}>
            <h1 className="subpage-title research-hero-title">
              Advancing Computer-Based Diagnostic &amp; Monitoring Systems
            </h1>
            <p className="subpage-lead research-hero-lead">
              Explore our 8 active research directions. Select any project to inspect the full clinical dossier and signal processing methodology.
            </p>
          </motion.div>
        </HeroSequence>

        {/* Header Section: Automated Clinical Monitoring Vision & Signal Processing Scope */}
        <ScrollReveal asSection id="research-vision-statement" style={{ marginBottom: '48px' }}>
          <blockquote
            style={{
              fontSize: '17px',
              lineHeight: 1.68,
              color: 'var(--text-primary)',
              fontWeight: 400,
              margin: '0 0 32px 0',
              paddingLeft: '20px',
              borderLeft: '2px solid var(--border-color)',
              fontStyle: 'italic',
            }}
          >
            &ldquo;{LAB_VISION.quote}&rdquo;
          </blockquote>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '28px',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '10px',
                }}
              >
                <Cpu size={16} style={{ color: 'var(--text-muted)' }} />
                <h3
                  style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    margin: 0,
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.01em',
                  }}
                >
                  Automated Clinical Monitoring Vision
                </h3>
              </div>
              <p style={{ fontSize: '14.5px', lineHeight: 1.7, color: 'var(--text-secondary)', margin: 0 }}>
                {LAB_VISION.vision}
              </p>
            </div>

            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '10px',
                }}
              >
                <Activity size={16} style={{ color: 'var(--text-muted)' }} />
                <h3
                  style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    margin: 0,
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.01em',
                  }}
                >
                  Signal Processing Scope
                </h3>
              </div>
              <p style={{ fontSize: '14.5px', lineHeight: 1.7, color: 'var(--text-secondary)', margin: 0 }}>
                {LAB_VISION.activity}
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Research Directions Carousel */}
        <div className="w-full my-10 md:my-14">
          <Gallery4
            title="Research Directions"
            description="Explore computational biomedical engineering projects spanning acoustic diagnostics, cardiac signal processing, sleep polysomnography, and non-contact ambient health sensing."
            items={galleryItems}
            onItemSelect={(item) => {
              const matched = RESEARCH_TOPICS.find((t) => t.id === item.id);
              if (matched) openTopic(matched);
            }}
          />
        </div>

        {/* Translation & Clinical Collaboration Editorial Notes */}
        <ScrollReveal
          asSection
          style={{
            marginTop: '36px',
            marginBottom: '48px',
            paddingTop: '36px',
            borderTop: '1px solid var(--border-color)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '32px',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Stethoscope size={15} style={{ color: 'var(--text-muted)' }} />
              <h3 style={{ fontSize: '14px', fontWeight: 600, margin: 0, color: 'var(--text-primary)' }}>
                Soroka University Medical Center
              </h3>
            </div>
            <p style={{ fontSize: '13.5px', lineHeight: 1.65, color: 'var(--text-secondary)', margin: 0 }}>
              Clinical partnerships with the Sleep-Wake Disorders Unit and Cardiology Department validate computational
              algorithms against hospital gold standards (PSG, 12-lead ECG, catheterization).
            </p>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Cpu size={15} style={{ color: 'var(--text-muted)' }} />
              <h3 style={{ fontSize: '14px', fontWeight: 600, margin: 0, color: 'var(--text-primary)' }}>
                Modern AI &amp; Transformers
              </h3>
            </div>
            <p style={{ fontSize: '13.5px', lineHeight: 1.65, color: 'var(--text-secondary)', margin: 0 }}>
              From Swin Transformers for 3D Digital Breast Tomosynthesis to lightweight MobileNet audio networks and CNN
              regression for autism symptom quantification.
            </p>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Share2 size={15} style={{ color: 'var(--text-muted)' }} />
              <h3 style={{ fontSize: '14px', fontWeight: 600, margin: 0, color: 'var(--text-primary)' }}>
                Non-Contact Ambient Health
              </h3>
            </div>
            <p style={{ fontSize: '13.5px', lineHeight: 1.65, color: 'var(--text-secondary)', margin: 0 }}>
              Advancing healthcare from hospital wards into daily life: passive floor vibration fall detection,
              nocturnal snore beamforming, and continuous domestic respiratory monitoring.
            </p>
          </div>
        </ScrollReveal>

        {/* Subpage Footer Navigation */}
        <div className="subpage-footer-nav" style={{ paddingTop: '20px' }}>
          <button className="subpage-prev-btn" onClick={() => onNavigate('home')}>
            <ArrowLeft size={16} />
            <span>Return to Home</span>
          </button>
          <button className="subpage-next-btn" onClick={() => onNavigate('people')}>
            <span>Meet The Team</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* ======================================================================
          UI UX Pro Max Research Topic Detail Modal (Bento Grid, Benchmarks, Tabs)
          ====================================================================== */}
      <ResearchDetailModal
        topic={observedTopic}
        onClose={closeObserver}
        onNavigateTopic={(topic) => {
          setSlideDirection('initial');
          setObservedTopic(topic);
        }}
        topicImages={TOPIC_IMAGES}
      />
    </div>
  );
};


