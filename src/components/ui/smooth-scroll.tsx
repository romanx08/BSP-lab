/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { forwardRef, useState, useEffect } from 'react';
import { ReactLenis } from 'lenis/react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowDown,
  ArrowUp,
  ChevronRight,
  Activity,
  Cpu,
  Stethoscope,
  Mic,
  Waves,
  Radio,
  Users,
  Award,
  Sparkles,
  Building2,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { EDITORIAL_EASE, MOTION_DURATIONS, ScrollReveal } from '../../lib/motion';
import { PageId } from '../../types';
import { SqueezeCarousel, type SqueezeSlide } from './carousel-squeeze';
import { InteractiveImageBentoGallery, type ImageItem } from './bento-gallery';
import { NewsBento } from './news-bento';
import { PublicationsBento } from './publications-bento';

const TEAM_GROUP_PHOTOS: ImageItem[] = [
  {
    id: 'lab-celebration-2024',
    title: 'Annual Lab Dinner & Celebration',
    desc: 'BSPLab team gathering and social celebration with faculty, graduate students, and researchers.',
    url: '/images/gallery/lab-social-2024.jpg',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'embc-delegation',
    title: 'EMBC International Delegation',
    desc: 'BSPLab researchers representing biomedical signal processing research at IEEE EMBC.',
    url: '/images/gallery/embc-conference-delegation.jpg',
    span: 'md:row-span-1',
  },
  {
    id: 'toast-celebration',
    title: 'Academic Milestones & Toast',
    desc: 'Laboratory toast celebrating successful thesis defenses and peer-reviewed journal publications.',
    url: '/images/gallery/toast-celebration.jpg',
    span: 'md:row-span-1',
  },
  {
    id: 'campus-gathering',
    title: 'Campus Research Gathering',
    desc: 'Faculty members, postdoctoral fellows, and graduate researchers on the BGU university campus.',
    url: '/images/gallery/lab-members-2018.jpg',
    span: 'md:row-span-2',
  },
  {
    id: 'scientific-presentations',
    title: 'Scientific Keynote & Presentations',
    desc: 'Presenting state-of-the-art physiological algorithms and clinical monitoring technologies.',
    url: '/images/gallery/conference-presentation.jpg',
    span: 'md:row-span-1',
  },
  {
    id: 'poster-session',
    title: 'Biomedical Engineering Poster Session',
    desc: 'Students presenting clinical audio analysis and sleep apnea diagnostic findings.',
    url: '/images/gallery/poster-session.jpg',
    span: 'md:col-span-2 md:row-span-1',
  },
  {
    id: 'department-workshop',
    title: 'Interdisciplinary Research Workshop',
    desc: 'Collaborative workshop uniting engineering researchers with clinical hospital partners.',
    url: '/images/gallery/bgu-event-gathering.jpg',
    span: 'md:row-span-1',
  },
  {
    id: 'lab-banner',
    title: 'BSPLab Research Team',
    desc: 'Department of Biomedical Engineering, Ben-Gurion University of the Negev.',
    url: '/images/gallery/lab-poster-banner.png',
    span: 'md:row-span-1',
  },
];


export interface SmoothScrollProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'default' | 'lab';
  onNavigate?: (page: PageId) => void;
}

const renderTopicWordmark = (title: string) => (
  <div className="font-sans text-base sm:text-lg md:text-xl font-semibold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] leading-snug select-none w-max max-w-[calc(100%-2rem)] text-left">
    {title}
  </div>
);

const RESEARCH_SLIDES: SqueezeSlide[] = [
  {
    id: 'sleep-acoustics',
    title: 'Non-contact nocturnal sound analysis for Obstructive Sleep Apnea (OSA) diagnosis.',
    description:
      'We isolate acoustic formant trajectories, snore pitch dynamics, and inspiratory airflow turbulence with ambient microphones to classify Obstructive Sleep Apnea severity without a single sensor touching the patient.',
    image: '/images/research-sleep-acoustics.jpg',
    imageAlt: 'Non-contact nocturnal sound analysis for Obstructive Sleep Apnea (OSA) diagnosis',
    overlay: renderTopicWordmark('Obstructive Sleep Apnea (OSA) Detection'),
    action: 'Explore OSA Research',
  },
  {
    id: 'autism-speech',
    title: 'Quantification of Autism Spectrum Disorder (ASD) symptoms using speech signal processing.',
    description:
      'Quantifying acoustic and prosodic micro-fluctuations in toddler vocalizations during clinical ADOS evaluations to enable objective, early neurodevelopmental screening before formal clinical onset.',
    image: '/images/research-autism-speech.jpg',
    imageAlt: 'Quantification of Autism Spectrum Disorder symptoms using speech signal processing',
    overlay: renderTopicWordmark('Autism Symptom Quantification from Speech'),
    action: 'Explore Autism Speech Research',
  },
  {
    id: 'breast-cancer',
    title: 'Detection of breast cancer in Digital Breast Tomosynthesis (DBT) with vision transformers.',
    description:
      'Deploying Swin Vision Transformers and cross-slice contextual aggregation on 3D Digital Breast Tomosynthesis volumes for computer-aided diagnostic lesion detection and biopsy subjectivity reduction.',
    image: '/images/research-breast-cancer.jpg',
    imageAlt: 'Detection of breast cancer in Digital Breast Tomosynthesis (DBT) with vision transformers',
    overlay: renderTopicWordmark('Breast Cancer Detection in Digital Breast Tomosynthesis (DBT)'),
    action: 'Explore DBT Cancer Research',
  },
  {
    id: 'covid19-respiratory',
    title: 'COVID-19 screening and diagnosis using cough audio signal processing.',
    description:
      'Deploying YAMNet automated acoustic event segmentation and Recurrent Convolutional Neural Networks on mobile cough sound waveforms to classify viral respiratory compromise in real time.',
    image: '/images/research-covid19-respiratory.jpg',
    imageAlt: 'COVID-19 screening and diagnosis using cough audio signal processing',
    overlay: renderTopicWordmark('COVID-19 Diagnosis Using Cough Audio Signals'),
    action: 'Explore Cough Audio Research',
  },
];

export const SmoothScroll = forwardRef<HTMLElement, SmoothScrollProps>(
  ({ variant = 'lab', onNavigate, className, ...props }, ref) => {
    const slidesWithActions: SqueezeSlide[] = RESEARCH_SLIDES.map((slide) => ({
      ...slide,
      onAction: () => onNavigate?.('research'),
    }));

    const scrollToSection = (id: string) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (variant === 'lab') {
      return (
        <ReactLenis root options={{ lerp: 0.08, smoothWheel: true }}>
          <main
            ref={ref}
            {...props}
            className={cn(
              'relative w-full bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300',
              className
            )}
          >

            {/* ========================================================================= */}
            {/* ========================================================================= */}
            {/* ACT 1: THE LABORATORY VISION & MISSION */}
            {/* ========================================================================= */}
            <section
              id="ethos-section"
              className="relative w-full px-6 sm:px-10 lg:px-16 py-20 md:py-28 border-b border-[var(--border-color)] bg-[var(--bg-primary)]"
            >
              <div className="max-w-7xl mx-auto w-full">
                {/* 2-Column Asymmetrical Grid: 7 cols text, 5 cols connected photo */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  {/* Left Column: Vision Narrative */}
                  <div className="lg:col-span-7 flex flex-col items-start text-left">
                    <ScrollReveal delay={0.05}>
                      <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#6F9CAF] mb-4">
                        Laboratory Vision • Ben-Gurion University of the Negev
                      </p>
                    </ScrollReveal>

                    <ScrollReveal delay={0.1}>
                      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-light tracking-tight text-[var(--text-primary)] leading-[115%] mb-6">
                        Advancing computer-based <br className="hidden sm:inline" />
                        <span className="font-semibold text-[var(--text-primary)]">
                          diagnostic &amp; monitoring systems
                        </span>
                      </h2>
                    </ScrollReveal>

                    {/* The Exact User-Specified Lab Vision */}
                    <ScrollReveal delay={0.16}>
                      <div className="border-l-2 border-[#6F9CAF] pl-5 sm:pl-6 py-1 my-4 sm:my-6">
                        <blockquote className="text-base sm:text-lg md:text-xl text-[var(--text-primary)] font-light leading-relaxed italic">
                          “The vision of the Biomedical Signal Processing Research Lab. is to advance the development of computer based diagnostic and monitoring systems which offer fully automated analysis. These diagnostic systems can help the physician in making well founded decisions and reduce the subjectivity of manual measurements and decision making process.”
                        </blockquote>
                      </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.22}>
                      <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-normal mb-8 max-w-2xl">
                        At the intersection of electrical engineering, physiological acoustics, and clinical medicine, our research concentrates on bioelectrical signals (such as ECG and EEG) and physiological acoustic signals (such as snore sounds, cough audio, phonocardiograms, and voice/speech). We develop new methods of signal processing and pattern recognition that extract clinically significant information to support bedside clinicians and provide real-time automated monitoring.
                      </p>
                    </ScrollReveal>

                    <ScrollReveal delay={0.28}>
                      <button
                        onClick={() => scrollToSection('inquiries-section')}
                        className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                      >
                        <span>Explore our research focus</span>
                        <ArrowDown size={14} className="text-[#6F9CAF] group-hover:translate-y-1 transition-transform duration-200" />
                      </button>
                    </ScrollReveal>
                  </div>

                  {/* Right Column: Connected Documentary Photo */}
                  <div className="lg:col-span-5 flex flex-col">
                    <ScrollReveal delay={0.18}>
                      <div className="relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-md group">
                        <img
                          src="/images/lab-vision-monitoring.jpg"
                          alt="Computer-based diagnostic and monitoring systems research"
                          className="w-full h-auto object-cover aspect-4/3 contrast-[1.02] group-hover:scale-[1.01] transition-transform duration-500"
                        />
                        <div className="p-4 sm:p-5 border-t border-[var(--border-color)] bg-[var(--bg-primary)]">
                          <span className="text-[11px] font-mono text-[#6F9CAF] uppercase tracking-wider block mb-1">
                            Clinical Monitoring &amp; Telemetry
                          </span>
                          <p className="text-xs text-[var(--text-muted)] leading-normal">
                            Continuous physiological monitoring systems: extracting diagnostic markers from multi-channel ECG waveforms and respiratory acoustics.
                          </p>
                        </div>
                      </div>
                    </ScrollReveal>
                  </div>
                </div>
              </div>
            </section>

            {/* ========================================================================= */}
            {/* ACT 2: OUR RESEARCH FOCUS (SqueezeCarousel) */}
            {/* ========================================================================= */}
            <section
              id="inquiries-section"
              className="relative w-full px-6 sm:px-10 lg:px-16 py-20 md:py-28 border-b border-[var(--border-color)] bg-[var(--bg-card)]/40"
            >
              <div className="max-w-7xl mx-auto w-full">
                {/* Section Header */}
                <div className="flex flex-col items-start mb-8 sm:mb-12">
                  <ScrollReveal delay={0.05}>
                    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#6F9CAF] mb-3">
                      <Sparkles size={14} />
                      <span>Clinical Frontiers &amp; Diagnostics</span>
                    </div>
                  </ScrollReveal>
                  <ScrollReveal delay={0.1}>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[var(--text-primary)] mb-4">
                      Our research <span className="font-semibold">focus</span>
                    </h2>
                  </ScrollReveal>
                  <ScrollReveal delay={0.16}>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed">
                      The Biomedical Signal Processing Lab develops AI and signal-processing methods for clinical diagnosis, working closely with hospital clinicians and medical centers to ensure our research addresses real diagnostic challenges
                    </p>
                  </ScrollReveal>
                </div>

                {/* Squeeze Carousel */}
                <ScrollReveal delay={0.22} className="w-full">
                  <SqueezeCarousel
                    slides={slidesWithActions}
                    height="clamp(260px, 34cqi, 400px)"
                    gap={16}
                    slatGap={8}
                    slatWidth={10}
                    radius={12}
                    duration={900}
                    hoverGrow={true}
                    autoplay={false}
                    controls={true}
                    accent="#6F9CAF"
                    accentForeground="#ffffff"
                    label="Our research focus"
                    panelClassName="border border-[var(--border-color)] shadow-sm"
                  />
                </ScrollReveal>

                {/* Section Footer / Partners */}
                <ScrollReveal delay={0.26}>
                  <div className="mt-8 pt-6 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
                    <div className="flex items-center gap-2">
                      <Building2 size={15} className="text-[#6F9CAF]" />
                      <span>Clinical Research Partner: Soroka University Medical Center &amp; BGU Faculty of Health Sciences</span>
                    </div>
                    {onNavigate && (
                      <button
                        type="button"
                        onClick={() => onNavigate('research')}
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[#6F9CAF] hover:underline cursor-pointer"
                      >
                        <span>Explore all 8 research directions &amp; datasets</span>
                        <ChevronRight size={13} />
                      </button>
                    )}
                  </div>
                </ScrollReveal>
              </div>
            </section>

            {/* ========================================================================= */}
            {/* ACT 2B: FEATURED RESEARCH PUBLICATIONS (Dedicated Publications Section)    */}
            {/* ========================================================================= */}
            <PublicationsBento onNavigate={onNavigate} />

            {/* ========================================================================= */}
            {/* ACT 3: RESEARCH TEAM & FACILITIES */}
            {/* ========================================================================= */}
            <section
              id="living-lab-section"
              className="relative w-full px-6 sm:px-10 lg:px-16 py-20 md:py-28 border-b border-[var(--border-color)] bg-[var(--bg-card)]/40 overflow-hidden"
            >
              <div className="max-w-7xl mx-auto w-full">
                {/* Header */}
                <div className="flex flex-col items-start max-w-4xl mb-6 sm:mb-8">
                  <ScrollReveal delay={0.05}>
                    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#6F9CAF] mb-3">
                      <Users size={14} />
                      <span>Fieldwork &amp; Research Culture</span>
                    </div>
                  </ScrollReveal>
                  <ScrollReveal delay={0.1}>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[var(--text-primary)] leading-[120%] mb-4">
                      Research team &amp; <span className="font-semibold">facilities</span>
                    </h2>
                  </ScrollReveal>
                  <ScrollReveal delay={0.16}>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      Our work is carried out by a multidisciplinary team of graduate researchers, doctoral students, and research engineers, in close collaboration with clinical staff at partner hospitals and through active participation in the international scientific community.
                    </p>
                  </ScrollReveal>
                </div>

                {/* Interactive Laboratory Bento Photo Gallery */}
                <ScrollReveal delay={0.2} className="w-full">
                  <InteractiveImageBentoGallery
                    imageItems={TEAM_GROUP_PHOTOS}
                    onAction={() => onNavigate?.('people')}
                    actionLabel="Meet Our Team & Alumni"
                  />
                </ScrollReveal>

              </div>
            </section>

            {/* ========================================================================= */}
            {/* ACT 4: IN THE MEDIA & CLINICAL BREAKTHROUGHS (Bento Grid Showcase)         */}
            {/* ========================================================================= */}
            <NewsBento onNavigate={onNavigate} />

            {/* ========================================================================= */}
            {/* ACT 5: ACADEMIC COMMUNITY & FELLOWSHIPS (Left-to-Right Asymmetrical) */}
            {/* ========================================================================= */}
            <section
              id="community-section"
              className="relative w-full px-6 sm:px-10 lg:px-16 py-20 md:py-32 bg-[var(--bg-card)]/40"
            >
              <div className="max-w-7xl mx-auto w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  {/* Left Column: Narrative, Opportunities, and Action (7 cols) */}
                  <div className="lg:col-span-7 flex flex-col items-start text-left">
                    <ScrollReveal delay={0.05}>
                      <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#6F9CAF] mb-3">
                        Academic Community &amp; Fellowships
                      </p>
                    </ScrollReveal>

                    <ScrollReveal delay={0.1}>
                      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-[var(--text-primary)] leading-[118%] mb-6">
                        Join our <span className="font-semibold text-[var(--text-primary)]">research group</span>
                      </h2>
                    </ScrollReveal>

                    <ScrollReveal delay={0.16}>
                      <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed font-normal mb-8 max-w-2xl">
                        We welcome prospective graduate students (M.Sc. and Ph.D.), postdoctoral fellows, and clinical collaborators interested in biomedical signal processing and its application to patient care. Current opportunities include:
                      </p>
                    </ScrollReveal>

                    {/* Fellowship Pathways */}
                    <ScrollReveal delay={0.2}>
                      <div className="space-y-4 mb-10 w-full max-w-2xl border-t border-[var(--border-color)] pt-6">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-4 pb-3 border-b border-[var(--border-color)]/60">
                          <div>
                            <h4 className="text-sm font-medium text-[var(--text-primary)]">
                              Doctoral &amp; Master’s Research (Ph.D. / M.Sc.)
                            </h4>
                            <p className="text-xs text-[var(--text-muted)] leading-relaxed mt-0.5">
                              Funded graduate fellowships in biomedical acoustics, time-frequency signal decomposition, and touchless ICU sensors.
                            </p>
                          </div>
                          <span className="text-[11px] font-mono text-[#6F9CAF] whitespace-nowrap mt-1 sm:mt-0">Open Cycles</span>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-4 pb-3 border-b border-[var(--border-color)]/60">
                          <div>
                            <h4 className="text-sm font-medium text-[var(--text-primary)]">
                              Clinical Postdoctoral Fellowships
                            </h4>
                            <p className="text-xs text-[var(--text-muted)] leading-relaxed mt-0.5">
                              Joint appointments bridging engineering algorithms with patient trials at Soroka University Medical Center.
                            </p>
                          </div>
                          <span className="text-[11px] font-mono text-[#6F9CAF] whitespace-nowrap mt-1 sm:mt-0">Rolling Application</span>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-4">
                          <div>
                            <h4 className="text-sm font-medium text-[var(--text-primary)]">
                              Undergraduate Capstone Projects (B.Sc.)
                            </h4>
                            <p className="text-xs text-[var(--text-muted)] leading-relaxed mt-0.5">
                              Hands-on biomedical instrumentation, embedded DSP, and clinician-evaluated senior design theses.
                            </p>
                          </div>
                          <span className="text-[11px] font-mono text-[#6F9CAF] whitespace-nowrap mt-1 sm:mt-0">Annual (Fall/Spring)</span>
                        </div>
                      </div>
                    </ScrollReveal>

                    {/* Actions */}
                    {onNavigate && (
                      <ScrollReveal delay={0.24}>
                        <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8">
                          <button
                            type="button"
                            onClick={() => onNavigate('research')}
                            className="btn-primary"
                          >
                            <span>Explore 8 Research Directions</span>
                            <ChevronRight size={15} className="ml-1" />
                          </button>

                          <button
                            type="button"
                            onClick={() => onNavigate('people')}
                            className="btn-secondary"
                          >
                            <span>Meet Our Team &amp; Alumni</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onNavigate('open-positions')}
                            className="btn-secondary"
                          >
                            <GraduationCap size={15} className="mr-1.5 text-[#6F9CAF]" />
                            <span>Open Positions &amp; Grants</span>
                          </button>
                        </div>
                      </ScrollReveal>
                    )}

                    <ScrollReveal delay={0.28}>
                      <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="inline-flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] text-xs uppercase tracking-[0.18em] font-mono transition-colors cursor-pointer"
                      >
                        <ArrowUp size={14} className="text-[#6F9CAF]" />
                        <span>Return to Top</span>
                      </button>
                    </ScrollReveal>
                  </div>

                  {/* Right Column: Authentic Team Photo & Location Card (5 cols) */}
                  <div className="lg:col-span-5 flex flex-col">
                    <ScrollReveal delay={0.16}>
                      <div className="relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-md group">
                        <img
                          src="/images/gallery/conference-presentation.jpg"
                          alt="The Biomedical Signal Processing Research Lab Team at Ben-Gurion University"
                          className="w-full h-auto object-cover aspect-[16/10] object-top contrast-[1.02] group-hover:scale-[1.01] transition-transform duration-500"
                        />
                        <div className="p-5 bg-[var(--bg-primary)] border-t border-[var(--border-color)] space-y-3">
                          <div>
                            <span className="text-[11px] font-mono text-[#6F9CAF] uppercase tracking-wider block mb-1">
                              Laboratory Headquarters
                            </span>
                            <h4 className="text-sm font-medium text-[var(--text-primary)]">
                              Biomedical Signal Processing Research Lab
                            </h4>
                            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                              Department of Biomedical Engineering, Ben-Gurion University of the Negev
                            </p>
                          </div>

                          <div className="flex items-start gap-2 pt-3 border-t border-[var(--border-color)] text-xs text-[var(--text-muted)]">
                            <MapPin size={15} className="text-[#6F9CAF] shrink-0 mt-0.5" />
                            <span>Building 64, Marcus Family Campus, P.O.B. 653, Beer-Sheva 8410501, Israel</span>
                          </div>
                        </div>
                      </div>
                    </ScrollReveal>
                  </div>
                </div>
              </div>
            </section>
          </main>
        </ReactLenis>
      );
    }

    // Default Fallback
    return (
      <main ref={ref} {...props} className={cn('bg-[var(--bg-primary)] text-[var(--text-primary)]', className)}>
        <section className="h-screen w-full flex items-center justify-center">
          <h1 className="text-4xl font-light">BSPLab Research</h1>
        </section>
      </main>
    );
  }
);

SmoothScroll.displayName = 'SmoothScroll';

export default SmoothScroll;
