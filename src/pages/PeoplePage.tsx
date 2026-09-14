/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { PageId } from '../types';
import {
  PAST_STUDENTS_POSTDOC_PHD,
  PAST_STUDENTS_MSC,
  PAST_STUDENTS_BSC,
  LAB_PHOTOS,
} from '../data/peopleData';
import { PersonSplitCard } from '../components/ui/person-split-card';
import { ImageAutoSlider } from '../components/ui/image-auto-slider';
import { HeroSequence, ScrollReveal, heroItemVariants } from '../lib/motion';

const easeTransition = [0.16, 1, 0.3, 1] as const;

interface PeoplePageProps {
  onNavigate: (page: PageId) => void;
}

export const PeoplePage: React.FC<PeoplePageProps> = ({ onNavigate }) => {
  const filteredPostDocAlumni = PAST_STUDENTS_POSTDOC_PHD;
  const filteredMScAlumni = PAST_STUDENTS_MSC;
  const filteredBScAlumni = PAST_STUDENTS_BSC;

  const totalAlumni =
    PAST_STUDENTS_POSTDOC_PHD.length + PAST_STUDENTS_MSC.length + PAST_STUDENTS_BSC.length;

  return (
    <div className="page-wrapper subpage-wrapper">
      <div className="subpage-content" style={{ maxWidth: '1080px', margin: '0 auto', width: '100%' }}>
        {/* Choreographed Editorial Hero Sequence */}
        <HeroSequence>
          {/* Breadcrumbs */}
          <motion.div variants={heroItemVariants} className="subpage-breadcrumb-row">
            <button className="breadcrumb-back-btn" onClick={() => onNavigate('home')}>
              Home
            </button>
            <span className="subpage-breadcrumb-separator">/</span>
            <span className="subpage-breadcrumb-current">People</span>
          </motion.div>

          <motion.div variants={heroItemVariants} className="subpage-header">
            <h1 className="subpage-title">Research Team &amp; Scholars</h1>
            <p className="subpage-subtitle">
              The principal investigator, graduate researchers, and alumni advancing biomedical signal processing,
              physiological computing, and clinical intelligence at Ben-Gurion University of the Negev.
            </p>
          </motion.div>
        </HeroSequence>

        {/* ========================================================================= */}
        {/* LABORATORY LIFE & MOMENTS AUTO-SLIDER                                     */}
        {/* ========================================================================= */}
        <ScrollReveal asSection style={{ marginBottom: '60px' }}>
          <div style={{ marginBottom: '16px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
              Laboratory Life &amp; Moments
            </h2>
          </div>

          <div className="overflow-hidden bg-transparent">
            <ImageAutoSlider
              images={LAB_PHOTOS.map((p) => p.url)}
              className="min-h-[190px] sm:min-h-[230px] md:min-h-[260px] bg-transparent py-2 sm:py-4"
              itemClassName="w-48 h-32 sm:w-60 sm:h-40 md:w-72 md:h-48"
              speed={60}
            />
          </div>
        </ScrollReveal>

        {/* ========================================================================= */}
        {/* 1. HEAD OF THE LABORATORY                                                 */}
        {/* ========================================================================= */}
        <ScrollReveal asSection style={{ marginBottom: '64px' }}>
          <div style={{ marginBottom: '12px' }}>
            <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              Head of the Laboratory
            </h2>
          </div>

          <PersonSplitCard
            tag="Department of Biomedical Engineering • Ben-Gurion University"
            description="Leads laboratory research and clinical translation in biomedical signal processing, machine learning, and physiological computing in partnership with Soroka University Medical Center, Tel Aviv University, and medical industry leaders."
            name="Prof. Yaniv Zigel"
            role="Head of Laboratory • Principal Investigator"
            department="Building 64, Room 104 • yaniv@bgu.ac.il"
            image="https://bsplab.weebly.com/uploads/1/4/1/1/141107438/published/8251365_2.jpg"
            office="Building 64, Room 104"
            phone="08-6428372"
            email="yaniv@bgu.ac.il"
            focus="Biomedical Signal Processing, Acoustic Biosignals, Sleep Apnea (OSA) Diagnosis, Cardiac Electrophysiology (ECG), Fall Detection & Speech Analysis"
            bio="Associate Professor and Head of the Biomedical Signal Processing Research Laboratory (BSPLab) at Ben-Gurion University of the Negev. Directs cutting-edge clinical signal processing and pattern recognition systems developed in partnership with Soroka University Medical Center, Tel Aviv University, and medical industry leaders."
            socialLinks={{
              linkedinUrl: 'https://www.linkedin.com/school/ben-gurion-university-of-the-negev/',
              scholarUrl: 'https://scholar.google.com/citations?user=K_27U3IAAAAJ',
              onViewPublications: () => onNavigate('publications'),
            }}
          />
        </ScrollReveal>

        {/* ========================================================================= */}
        {/* 2. DOCTORAL RESEARCHERS (PH.D.)                                           */}
        {/* ========================================================================= */}
        <ScrollReveal asSection style={{ marginBottom: '64px' }}>
          <div style={{ marginBottom: '12px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
              Doctoral Researchers (Ph.D.)
            </h2>
          </div>

          <PersonSplitCard
            tag="Doctoral Researcher • Acoustic & Respiratory AI"
            description="Develops advanced acoustic biosignal processing algorithms and deep learning models for clinical diagnostics, cough classification, and real-time audio-based healthcare monitoring."
            name="Nir Iakoby"
            role="Ph.D. Candidate in Biomedical Engineering"
            department="Building 64, Room 103 • iakoby@post.bgu.ac.il"
            image="https://bsplab.weebly.com/uploads/1/4/1/1/141107438/published/1356131473_2.jpg?1730368101"
            office="Building 64, Room 103"
            phone="08-6428374"
            email="iakoby@post.bgu.ac.il"
            focus="Biomedical Signal Processing, Acoustic Biosignals, Cough & Respiratory Audio AI Diagnostics"
            bio="Doctoral researcher in biomedical engineering developing advanced acoustic and respiratory signal processing algorithms for clinical diagnostics, cough classification, and real-time healthcare monitoring."
            socialLinks={{
              linkedinUrl: 'https://www.linkedin.com/school/ben-gurion-university-of-the-negev/',
            }}
          />
        </ScrollReveal>

        {/* ========================================================================= */}
        {/* 3. MASTER OF SCIENCE (M.SC.) RESEARCHERS                                  */}
        {/* ========================================================================= */}
        <ScrollReveal asSection style={{ marginBottom: '64px' }}>
          <div style={{ marginBottom: '12px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
              Master of Science (M.Sc.) Researchers
            </h2>
          </div>

          <div className="space-y-6 md:space-y-8 divide-y divide-white/10">
            <div>
              <PersonSplitCard
                tag="Graduate Researcher • Epilepsy EEG & Neurodynamics"
                description="Detects interictal epileptiform discharges in scalp EEG signals by combining clinician-seeded template matching with measures of critical brain dynamics (neuronal avalanches) for clinical decision support."
                name="Tal Hefer Malichi"
                role="M.Sc. Candidate in Biomedical Engineering"
                department="Building 64 • In collaboration with Ichilov Hospital"
                image="/images/people/tal-hefer-malichi.jpg"
                office="Building 64"
                focus="EEG Interictal Epileptiform Discharge (IED) Detection, Critical Brain Dynamics & Neuronal Avalanches"
                bio="I am an M.Sc. student co-supervised by Prof. Yaniv Zigel and Prof. Oren Shriki, in collaboration with Ichilov Hospital. My research centers on identifying interictal epileptiform discharges (IEDs) in scalp EEG signals. To address inter-subject variability, we integrate personalized clinician-seeded template matching with measures of critical brain dynamics (neuronal avalanches), aiming to provide an interpretable, high-precision decision-support tool for clinical epilepsy management."
                socialLinks={{
                  linkedinUrl: 'https://www.linkedin.com/school/ben-gurion-university-of-the-negev/',
                }}
              />
            </div>

            <div className="pt-6 md:pt-8">
              <PersonSplitCard
                tag="Graduate Researcher • Medical Computer Vision & DBT"
                description="Designs deep convolutional neural networks and transformer vision architectures for digital breast tomosynthesis (DBT) lesion classification and diagnostic computer vision."
                name="Eden Koresh"
                role="M.Sc. Candidate in Biomedical Engineering"
                department="Building 64, Room 101 • edenkor@post.bgu.ac.il"
                image="https://bsplab.weebly.com/uploads/1/4/1/1/141107438/published/thumbnail-labpic-eden-koresh.jpg?1730368352"
                office="Building 64, Room 101"
                email="edenkor@post.bgu.ac.il"
                focus="Medical Computer Vision, Breast Cancer Detection & Deep Learning Models"
                bio="Working on deep convolutional and transformer-based neural network architectures for digital breast tomosynthesis (DBT) lesion classification."
                socialLinks={{
                  linkedinUrl: 'https://www.linkedin.com/school/ben-gurion-university-of-the-negev/',
                }}
              />
            </div>
          </div>
        </ScrollReveal>

        {/* ========================================================================= */}
        {/* 4. BACHELOR OF SCIENCE (B.SC.) RESEARCH ASSISTANTS                        */}
        {/* ========================================================================= */}
        <ScrollReveal asSection style={{ marginBottom: '68px' }}>
          <div style={{ marginBottom: '12px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
              Bachelor of Science (B.Sc.) Research Assistants
            </h2>
          </div>

          <PersonSplitCard
            tag="Undergraduate Researcher • Signal Processing Pipelines"
            description="Supports computational signal processing pipelines, algorithmic optimization, and laboratory research engineering across active BSPLab clinical diagnostics projects."
            name="Roman Reitman"
            role="B.Sc. Student & Research Assistant"
            department="Building 64, Room 103"
            image="/images/people/roman-reitman.png"
            office="Building 64, Room 103"
            focus="Biomedical Signal Processing & Research Engineering"
            bio="B.Sc. student and research assistant at the Biomedical Signal Processing Research Lab (BSPLab), supporting computational pipelines, signal processing development, and laboratory research engineering."
            socialLinks={{
              linkedinUrl: 'https://www.linkedin.com/school/ben-gurion-university-of-the-negev/',
            }}
          />
        </ScrollReveal>

        {/* ========================================================================= */}
        {/* 5. ALUMNI & PAST GRADUATES NETWORK                                        */}
        {/* ========================================================================= */}
        {(filteredPostDocAlumni.length > 0 || filteredMScAlumni.length > 0 || filteredBScAlumni.length > 0) && (
          <section style={{ marginBottom: '64px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: '20px',
                paddingBottom: '12px',
                borderBottom: '1px solid #e5e7eb',
              }}
            >
              <h2 style={{ fontSize: '18px', fontWeight: 500, color: 'var(--text-primary)', margin: 0 }}>
                BSPLab Alumni &amp; Past Graduates
              </h2>
              <span style={{ fontSize: '12.5px', color: 'rgba(0,0,0,0.5)' }}>
                {totalAlumni} graduates
              </span>
            </div>

            <p style={{ fontSize: '14px', color: 'rgba(0,0,0,0.65)', lineHeight: 1.65, margin: '0 0 36px 0' }}>
              Over {totalAlumni} researchers have completed their degree theses and post-doctoral work at BSPLab,
              subsequently advancing to key roles in the medical device industry, AI biotechnology, and university faculties.
            </p>

            {/* Post-Doc & Ph.D. Alumni */}
            {filteredPostDocAlumni.length > 0 && (
              <div style={{ marginBottom: '40px' }}>
                <h3
                  style={{
                    fontSize: '13.5px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    margin: '0 0 16px 0',
                    letterSpacing: '0.01em',
                  }}
                >
                  Post-Doctoral &amp; Doctoral (Ph.D.) Alumni
                </h3>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                    gap: '12px 28px',
                    lineHeight: 1.8,
                  }}
                >
                  {filteredPostDocAlumni.map((alum, aIdx) => (
                    <motion.div
                      key={alum.name}
                      className="alumni-interactive-item"
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-30px' }}
                      transition={{ duration: 0.45, delay: (aIdx % 3) * 0.04, ease: easeTransition }}
                      style={{ display: 'flex', flexDirection: 'row', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}
                    >
                      <span className="alumni-name" style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' }}>
                        {alum.name}
                      </span>
                      <span className="alumni-meta" style={{ fontSize: '12.5px', color: 'rgba(0,0,0,0.5)' }}>
                        {alum.degree}{alum.year ? ` • ${alum.year}` : ''}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* M.Sc. Alumni */}
            {filteredMScAlumni.length > 0 && (
              <div style={{ marginBottom: '40px' }}>
                <h3
                  style={{
                    fontSize: '13.5px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    margin: '0 0 16px 0',
                    letterSpacing: '0.01em',
                  }}
                >
                  Master of Science (M.Sc.) Alumni
                </h3>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
                    gap: '10px 24px',
                    lineHeight: 1.8,
                  }}
                >
                  {filteredMScAlumni.map((alum, aIdx) => (
                    <motion.div
                      key={alum.name}
                      className="alumni-interactive-item"
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-30px' }}
                      transition={{ duration: 0.45, delay: (aIdx % 3) * 0.03, ease: easeTransition }}
                      style={{ display: 'flex', flexDirection: 'row', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}
                    >
                      <span className="alumni-name" style={{ fontSize: '13.5px', fontWeight: 500, color: 'var(--text-primary)' }}>
                        {alum.name}
                      </span>
                      <span className="alumni-meta" style={{ fontSize: '12px', color: 'rgba(0,0,0,0.45)' }}>
                        {alum.year ? `M.Sc. ${alum.year}` : 'M.Sc.'}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* B.Sc. Alumni */}
            {filteredBScAlumni.length > 0 && (
              <div>
                <h3
                  style={{
                    fontSize: '13.5px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    margin: '0 0 16px 0',
                    letterSpacing: '0.01em',
                  }}
                >
                  Bachelor of Science (B.Sc.) Project Alumni
                </h3>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))',
                    gap: '8px 20px',
                    lineHeight: 1.8,
                  }}
                >
                  {filteredBScAlumni.map((alum, aIdx) => (
                    <motion.div
                      key={alum.name}
                      className="alumni-interactive-item"
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-30px' }}
                      transition={{ duration: 0.45, delay: (aIdx % 3) * 0.03, ease: easeTransition }}
                      style={{ display: 'flex', flexDirection: 'row', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}
                    >
                      <span className="alumni-name" style={{ fontSize: '13px', fontWeight: 400, color: '#374151' }}>
                        {alum.name}
                      </span>
                      <span className="alumni-meta" style={{ fontSize: '11.5px', color: 'rgba(0,0,0,0.4)' }}>
                        {alum.year ? `B.Sc. ${alum.year}` : 'B.Sc.'}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Subpage Footer Navigation */}
        <div className="subpage-footer-nav" style={{ paddingTop: '20px' }}>
          <button className="subpage-prev-btn" onClick={() => onNavigate('research')}>
            <ArrowLeft size={16} />
            <span>Research Thrusts</span>
          </button>
          <button className="subpage-next-btn" onClick={() => onNavigate('publications')}>
            <span>View Publications</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
