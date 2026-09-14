/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  GraduationCap,
  Sparkles,
  Layers,
} from 'lucide-react';
import { PageId } from '../types';
import {
  PAST_STUDENTS_POSTDOC_PHD,
  PAST_STUDENTS_MSC,
  PAST_STUDENTS_BSC,
  LAB_PHOTOS,
} from '../data/peopleData';
import { TeamCardDrawer, TeamCardDrawerProps } from '../components/ui/team-card-drawer';
import { ImageAutoSlider } from '../components/ui/image-auto-slider';
import { HeroSequence, ScrollReveal, heroItemVariants } from '../lib/motion';

const easeTransition = [0.16, 1, 0.3, 1] as const;

interface PeoplePageProps {
  onNavigate: (page: PageId) => void;
}

export const PeoplePage: React.FC<PeoplePageProps> = ({ onNavigate }) => {
  // 1. Principal Investigator (Head of Lab)
  const HEAD_OF_LAB: TeamCardDrawerProps = {
    content: {
      image: {
        src: 'https://bsplab.weebly.com/uploads/1/4/1/1/141107438/published/8251365_2.jpg',
        alt: 'Prof. Yaniv Zigel',
      },
      name: 'Prof. Yaniv Zigel',
      role: 'Head of Lab • Principal Investigator',
      degreeBadge: 'HEAD OF LABORATORY • PRINCIPAL INVESTIGATOR',
      department: 'Department of Biomedical Engineering, Ben-Gurion University of the Negev',
      office: 'Building 64, Room 104',
      phone: '08-6428372',
      email: 'yaniv@bgu.ac.il',
      shortBio: 'Associate Professor and Director of the Biomedical Signal Processing Research Laboratory (BSPLab). Leading clinical translation in physiological computing, acoustic AI, and cardiovascular diagnostics with Soroka University Medical Center and medical technology partners.',
      bio: 'Associate Professor and Head of the Biomedical Signal Processing Research Laboratory (BSPLab) at Ben-Gurion University of the Negev. Directs cutting-edge clinical signal processing and pattern recognition systems developed in partnership with Soroka University Medical Center, Tel Aviv University, and medical industry leaders.',
      focus: 'Biomedical Signal Processing, Acoustic Biosignals, Sleep Apnea (OSA) Diagnosis, Cardiac Electrophysiology (ECG), Fall Detection & Speech Analysis',
      tags: ['Physiological Computing', 'Signal Processing', 'Sleep Apnea (OSA)', 'Cardiac ECG', 'Acoustic AI', 'Clinical ML'],
    },
    socialLinks: {
      linkedinUrl: 'https://www.linkedin.com/school/ben-gurion-university-of-the-negev/',
      scholarUrl: 'https://scholar.google.com/citations?user=K_27U3IAAAAJ',
      onViewPublications: () => onNavigate('publications'),
    },
    cardSettings: {
      layoutVariant: 'featured',
      borderRadius: 16,
    },
  };

  // 2. Doctoral Candidate (Ph.D.)
  const PHD_RESEARCHER: TeamCardDrawerProps = {
    content: {
      image: {
        src: 'https://bsplab.weebly.com/uploads/1/4/1/1/141107438/published/1356131473_2.jpg?1730368101',
        alt: 'Nir Iakoby',
      },
      name: 'Nir Iakoby',
      role: 'Ph.D. Researcher',
      degreeBadge: 'DOCTORAL CANDIDATE • PH.D.',
      department: 'Department of Biomedical Engineering, BGU',
      office: 'Building 64, Room 103',
      phone: '08-6428374',
      email: 'iakoby@post.bgu.ac.il',
      shortBio: 'Developing advanced acoustic and respiratory audio signal processing algorithms for clinical diagnostics, cough classification, and real-time healthcare monitoring.',
      bio: 'Doctoral researcher in biomedical engineering developing advanced acoustic and respiratory signal processing algorithms for clinical diagnostics, cough classification, and real-time healthcare monitoring.',
      focus: 'Biomedical Signal Processing, Acoustic Biosignals, Cough & Respiratory Audio AI Diagnostics',
      tags: ['Acoustic AI', 'Respiratory Audio', 'Cough Classification', 'Clinical Signal Processing'],
    },
    socialLinks: {
      linkedinUrl: 'https://www.linkedin.com/school/ben-gurion-university-of-the-negev/',
    },
    cardSettings: {
      layoutVariant: 'standard',
      borderRadius: 14,
    },
  };

  // 3. Graduate Researchers (M.Sc.)
  const MSC_RESEARCHERS: TeamCardDrawerProps[] = [
    {
      content: {
        image: {
          src: '/images/people/tal-hefer-malichi.jpg',
          alt: 'Tal Hefer Malichi',
        },
        name: 'Tal Hefer Malichi',
        role: 'M.Sc. Researcher',
        degreeBadge: 'GRADUATE RESEARCHER • M.SC.',
        department: 'Department of Biomedical Engineering, BGU',
        office: 'Building 64 • Ichilov Hospital',
        shortBio: 'Detecting interictal epileptiform discharges (IEDs) in scalp EEG signals by integrating clinician-seeded template matching with neuronal avalanches and critical brain dynamics.',
        bio: 'I am an M.Sc. student co-supervised by Prof. Yaniv Zigel and Prof. Oren Shriki, in collaboration with Ichilov Hospital. My research centers on identifying interictal epileptiform discharges (IEDs) in scalp EEG signals. To address inter-subject variability, we integrate personalized clinician-seeded template matching with measures of critical brain dynamics (neuronal avalanches), aiming to provide an interpretable, high-precision decision-support tool for clinical epilepsy management.',
        focus: 'EEG Interictal Epileptiform Discharge (IED) Detection, Critical Brain Dynamics & Neuronal Avalanches',
        tags: ['Epilepsy EEG', 'Critical Dynamics', 'Neuronal Avalanches', 'Decision Support'],
      },
      socialLinks: {
        linkedinUrl: 'https://www.linkedin.com/school/ben-gurion-university-of-the-negev/',
      },
      cardSettings: {
        layoutVariant: 'standard',
        borderRadius: 14,
      },
    },
    {
      content: {
        image: {
          src: 'https://bsplab.weebly.com/uploads/1/4/1/1/141107438/published/thumbnail-labpic-eden-koresh.jpg?1730368352',
          alt: 'Eden Koresh',
        },
        name: 'Eden Koresh',
        role: 'M.Sc. Researcher',
        degreeBadge: 'GRADUATE RESEARCHER • M.SC.',
        department: 'Department of Biomedical Engineering, BGU',
        office: 'Building 64, Room 101',
        email: 'edenkor@post.bgu.ac.il',
        shortBio: 'Developing deep convolutional and transformer architectures for digital breast tomosynthesis (DBT) lesion classification and medical computer vision.',
        bio: 'Working on deep convolutional and transformer-based neural network architectures for digital breast tomosynthesis (DBT) lesion classification.',
        focus: 'Medical Computer Vision, Breast Cancer Detection & Deep Learning Models',
        tags: ['Medical Vision', 'Deep Learning', 'DBT Imaging', 'Lesion Detection'],
      },
      socialLinks: {
        linkedinUrl: 'https://www.linkedin.com/school/ben-gurion-university-of-the-negev/',
      },
      cardSettings: {
        layoutVariant: 'standard',
        borderRadius: 14,
      },
    },
  ];

  // 4. Undergraduate Research Assistant (B.Sc.)
  const BSC_RESEARCHER: TeamCardDrawerProps = {
    content: {
      image: {
        src: '/images/people/roman-reitman.png',
        alt: 'Roman Reitman',
      },
      name: 'Roman Reitman',
      role: 'B.Sc. Research Assistant',
      degreeBadge: 'RESEARCH ASSISTANT • B.SC.',
      department: 'Department of Biomedical Engineering, BGU',
      office: 'Building 64, Room 103',
      shortBio: 'Supporting computational research pipelines, biomedical signal processing algorithms, and laboratory engineering across active clinical diagnostics projects.',
      bio: 'B.Sc. student and research assistant at the Biomedical Signal Processing Research Lab (BSPLab), supporting computational pipelines, signal processing development, and laboratory research engineering.',
      focus: 'Biomedical Signal Processing & Research Engineering',
      tags: ['Signal Processing', 'Biosignals', 'Research Engineering', 'Data Pipelines'],
    },
    socialLinks: {
      linkedinUrl: 'https://www.linkedin.com/school/ben-gurion-university-of-the-negev/',
    },
    cardSettings: {
      layoutVariant: 'standard',
      borderRadius: 14,
    },
  };

  const filteredPostDocAlumni = PAST_STUDENTS_POSTDOC_PHD;
  const filteredMScAlumni = PAST_STUDENTS_MSC;
  const filteredBScAlumni = PAST_STUDENTS_BSC;

  const totalAlumni =
    PAST_STUDENTS_POSTDOC_PHD.length + PAST_STUDENTS_MSC.length + PAST_STUDENTS_BSC.length;

  return (
    <div className="page-wrapper subpage-wrapper">
      <div className="subpage-content" style={{ maxWidth: '1040px', margin: '0 auto', width: '100%' }}>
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
        <ScrollReveal asSection style={{ marginBottom: '52px' }}>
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
        {/* 1. HEAD OF THE LABORATORY (PROMINENT OVERSIZED CARD)                       */}
        {/* ========================================================================= */}
        <ScrollReveal asSection style={{ marginBottom: '52px' }}>
          <div style={{ marginBottom: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck size={16} className="text-cyan-400" />
                <span className="text-[11px] font-mono text-cyan-400 font-semibold tracking-wider uppercase">
                  Laboratory Direction
                </span>
              </div>
              <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                Head of the Laboratory
              </h2>
            </div>
            <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950/60 border border-cyan-800/50 px-2.5 py-1 rounded-full">
              Principal Investigator
            </span>
          </div>

          <TeamCardDrawer
            content={HEAD_OF_LAB.content}
            socialLinks={HEAD_OF_LAB.socialLinks}
            cardSettings={HEAD_OF_LAB.cardSettings}
          />
        </ScrollReveal>

        {/* ========================================================================= */}
        {/* 2. DOCTORAL RESEARCHERS (PH.D.)                                           */}
        {/* ========================================================================= */}
        <ScrollReveal asSection style={{ marginBottom: '52px' }}>
          <div style={{ marginBottom: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <GraduationCap size={16} className="text-cyan-400" />
                <span className="text-[11px] font-mono text-cyan-400 font-semibold tracking-wider uppercase">
                  Doctoral Program
                </span>
              </div>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
                Doctoral Researchers (Ph.D.)
              </h2>
            </div>
            <span className="text-[11px] font-mono text-slate-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
              1 Ph.D. Candidate
            </span>
          </div>

          <TeamCardDrawer
            content={PHD_RESEARCHER.content}
            socialLinks={PHD_RESEARCHER.socialLinks}
            cardSettings={PHD_RESEARCHER.cardSettings}
          />
        </ScrollReveal>

        {/* ========================================================================= */}
        {/* 3. MASTER OF SCIENCE (M.SC.) RESEARCHERS                                  */}
        {/* ========================================================================= */}
        <ScrollReveal asSection style={{ marginBottom: '52px' }}>
          <div style={{ marginBottom: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles size={16} className="text-cyan-400" />
                <span className="text-[11px] font-mono text-cyan-400 font-semibold tracking-wider uppercase">
                  Graduate Program
                </span>
              </div>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
                Master of Science (M.Sc.) Researchers
              </h2>
            </div>
            <span className="text-[11px] font-mono text-slate-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
              2 M.Sc. Candidates
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {MSC_RESEARCHERS.map((member) => (
              <TeamCardDrawer
                key={member.content?.name}
                content={member.content}
                socialLinks={member.socialLinks}
                cardSettings={member.cardSettings}
              />
            ))}
          </div>
        </ScrollReveal>

        {/* ========================================================================= */}
        {/* 4. BACHELOR OF SCIENCE (B.SC.) RESEARCH ASSISTANTS                        */}
        {/* ========================================================================= */}
        <ScrollReveal asSection style={{ marginBottom: '56px' }}>
          <div style={{ marginBottom: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Layers size={16} className="text-cyan-400" />
                <span className="text-[11px] font-mono text-cyan-400 font-semibold tracking-wider uppercase">
                  Undergraduate Research
                </span>
              </div>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
                Bachelor of Science (B.Sc.) Research Assistants
              </h2>
            </div>
            <span className="text-[11px] font-mono text-slate-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
              1 B.Sc. Assistant
            </span>
          </div>

          <TeamCardDrawer
            content={BSC_RESEARCHER.content}
            socialLinks={BSC_RESEARCHER.socialLinks}
            cardSettings={BSC_RESEARCHER.cardSettings}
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
