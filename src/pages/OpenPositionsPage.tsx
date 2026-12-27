/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Mail,
} from 'lucide-react';
import { PageId } from '../types';
import { HeroSequence, ScrollReveal, heroItemVariants, EDITORIAL_EASE, easeTransition, MOTION_DURATIONS } from '../lib/motion';

interface OpenPositionsPageProps {
  onNavigate: (page: PageId) => void;
}

interface Position {
  id: string;
  tabLabel: string;
  title: string;
  level: string;
  type: string;
  location: string;
  funding: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
}

const POSITIONS: Position[] = [
  {
    id: 'pos-postdoc',
    tabLabel: 'Postdoctoral Fellow',
    title: 'Postdoctoral Fellow in Multi-Modal Deep Learning for Biosignals',
    level: 'Postdoctoral Level',
    type: 'Full-Time (1–2 Years, Renewable)',
    location: 'BSPLab, Ben-Gurion University of the Negev, Beer-Sheva',
    funding: 'Fully Funded Competitive Fellowship + Conference Travel Budget',
    description:
      'We are seeking an outstanding postdoctoral researcher to lead research at the nexus of self-supervised learning, foundation models for time-series physiological signals (EEG, ECG, PPG), and clinical validation in collaboration with Soroka Medical Center.',
    requirements: [
      'Ph.D. in Biomedical Engineering, Electrical Engineering, Computer Science, or related quantitative discipline',
      'Strong publication track record in top journals (IEEE TBME, JBHI) or tier-1 ML conferences (NeurIPS, ICML, ICLR, CHIL)',
      'Expertise in Python, PyTorch, and deep learning for temporal and sequential physiological data',
      'Excellent written and spoken English communication skills and ability to mentor junior researchers',
    ],
    responsibilities: [
      'Lead innovative algorithmic designs and author high-impact scientific publications',
      'Mentor graduate M.Sc. and Ph.D. students in experiment design and execution',
      'Collaborate directly with clinical partners to acquire and annotate real-world diagnostic cohorts',
    ],
  },
  {
    id: 'pos-phd',
    tabLabel: 'Ph.D. Studentship',
    title: 'Ph.D. Studentship: Automated Acoustic & Wearable Sleep Diagnostics',
    level: 'Doctoral Level (Ph.D.)',
    type: 'Full-Time (3–4 Years)',
    location: 'Department of Biomedical Engineering, BGU',
    funding: 'Full Tuition Waiver + Monthly Living Stipend + Excellence Scholarship Eligibility',
    description:
      'Join an ambitious research initiative focused on unobtrusive nocturnal acoustic and optical signal processing for continuous screening of pediatric and adult sleep-disordered breathing and sleep quality metrics.',
    requirements: [
      'M.Sc. degree in Biomedical, Electrical, or Software Engineering with exceptional academic standing (GPA 85+ or equivalent)',
      'Solid mathematical grounding in linear systems, statistical signal processing, and machine learning',
      'Proficiency in Python or MATLAB for biomedical data analysis',
      'Curiosity, scientific rigor, and a drive to solve unmet medical needs',
    ],
    responsibilities: [
      'Design, train, and validate algorithmic pipelines for physiological time series',
      'Engage in clinical protocol design and data collection at partner hospital sleep units',
      'Present research findings at premier international conferences (EMBC, Computing in Cardiology, SLEEP)',
    ],
  },
  {
    id: 'pos-msc',
    tabLabel: 'M.Sc. Research Fellow',
    title: 'M.Sc. Research Fellow: Cardiovascular Signal Processing & Optical Hemodynamics',
    level: 'Master’s Level (M.Sc.)',
    type: 'Full-Time Research Thesis (2 Years)',
    location: 'Department of Biomedical Engineering, BGU',
    funding: 'Departmental Research Scholarship Provided',
    description:
      'Investigate the fluid-mechanical and optical interactions behind reflectance photoplethysmography (PPG) to invent novel, calibration-free cuffless blood pressure monitors.',
    requirements: [
      'B.Sc. in Biomedical Engineering, Electrical Engineering, or Physics with high academic standing',
      'Genuine interest in biological instrumentation, signal acquisition, and biomedical algorithms',
      'Motivation to pursue thesis-track graduate studies in a collaborative environment',
    ],
    responsibilities: [
      'Develop signal processing filters and feature extraction routines for cardiac pulse waveforms',
      'Conduct controlled physiological laboratory trials and benchmark evaluations',
      'Author master’s thesis dissertation and submit scientific findings to peer-reviewed literature',
    ],
  },
];

export const OpenPositionsPage: React.FC<OpenPositionsPageProps> = ({ onNavigate }) => {
  const [selectedPos, setSelectedPos] = useState<string>(POSITIONS[0].id);
  const activePosition = POSITIONS.find((p) => p.id === selectedPos) || POSITIONS[0];

  return (
    <div className="page-wrapper subpage-wrapper">
      <div className="subpage-content">
        {/* Choreographed Editorial Hero Sequence */}
        <HeroSequence>
          {/* Breadcrumb Header */}
          <motion.div variants={heroItemVariants} className="subpage-breadcrumb-row">
            <button className="breadcrumb-back-btn" onClick={() => onNavigate('home')}>
              <ArrowLeft size={14} />
              <span>Home</span>
            </button>
            <span className="breadcrumb-divider">/</span>
            <span className="breadcrumb-current">Open Positions</span>
          </motion.div>

          {/* Hero Header */}
          <motion.div variants={heroItemVariants} className="subpage-hero" style={{ marginBottom: '36px', maxWidth: '880px' }}>
            <h1 className="subpage-title" style={{ marginBottom: '18px', lineHeight: 1.18 }}>
              Build the Future of Clinical Biomedical Diagnostics
            </h1>
            <p
              style={{
                fontSize: '16.5px',
                lineHeight: 1.7,
                color: 'var(--text-secondary)',
                maxWidth: '820px',
              }}
            >
              We are always actively looking for passionate, quantitatively minded researchers,
              postdoctoral scholars, and graduate students eager to develop machine learning and signal processing algorithms
              that directly impact patient outcomes.
            </p>
          </motion.div>
        </HeroSequence>

        {/* Typographic Tabs (Borderless row of text links) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: MOTION_DURATIONS.medium, ease: EDITORIAL_EASE }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '16px 32px',
            alignItems: 'center',
            fontSize: '14px',
            paddingBottom: '16px',
            borderBottom: '1px solid var(--border-color)',
            marginBottom: '40px',
          }}
        >
          {POSITIONS.map((pos) => {
            const isSelected = selectedPos === pos.id;
            return (
              <button
                key={pos.id}
                onClick={() => setSelectedPos(pos.id)}
                className={`positions-tab-btn ${isSelected ? 'active' : ''}`}
              >
                {pos.tabLabel}
              </button>
            );
          })}
        </motion.div>

        {/* Position Details Block with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: easeTransition }}
          style={{ marginBottom: '56px' }}
        >
          <motion.div
            key={activePosition.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: easeTransition }}
          >
            {/* Minimalist Metadata Pills: wraps cleanly on mobile without orphaned dots */}
            <div
              style={{
                marginBottom: '16px',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                alignItems: 'center',
              }}
            >
              {[activePosition.level, activePosition.type, activePosition.funding].map((meta) => (
                <span
                  key={meta}
                  style={{
                    fontSize: '12.5px',
                    color: 'var(--text-secondary)',
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '9999px',
                    padding: '4px 12px',
                    lineHeight: 1.4,
                  }}
                >
                  {meta}
                </span>
              ))}
            </div>

            {/* Position Title: Soft font-medium visual anchor */}
            <h2
              style={{
                fontSize: '25px',
                fontWeight: 500,
                color: 'var(--text-primary)',
                marginBottom: '14px',
                letterSpacing: '-0.015em',
                lineHeight: 1.25,
                maxWidth: '850px',
              }}
            >
              {activePosition.title}
            </h2>

            {/* Location */}
            <p
              style={{
                fontSize: '13.5px',
                color: 'var(--text-muted)',
                margin: '0 0 20px 0',
              }}
            >
              Location: {activePosition.location}
            </p>

            {/* Description */}
            <p
              style={{
                fontSize: '15.5px',
                lineHeight: 1.7,
                color: 'var(--text-secondary)',
                marginBottom: '36px',
                maxWidth: '820px',
              }}
            >
              {activePosition.description}
            </p>

            {/* Candidate Requirements & Primary Responsibilities: Clean 2-column typographic list */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '40px',
                paddingTop: '28px',
                borderTop: '1px solid var(--border-color)',
              }}
            >
              {/* Requirements */}
              <div>
                <h3
                  style={{
                    fontSize: '16px',
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                    margin: '0 0 16px 0',
                    letterSpacing: '-0.01em',
                  }}
                >
                  Candidate Requirements
                </h3>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  {activePosition.requirements.map((req, i) => (
                    <li
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        fontSize: '14.5px',
                        lineHeight: 1.7,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <span
                        style={{
                          color: 'var(--accent-steel, #6F9CAF)',
                          userSelect: 'none',
                          flexShrink: 0,
                        }}
                      >
                        —
                      </span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Responsibilities */}
              <div>
                <h3
                  style={{
                    fontSize: '16px',
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                    margin: '0 0 16px 0',
                    letterSpacing: '-0.01em',
                  }}
                >
                  Primary Responsibilities
                </h3>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  {activePosition.responsibilities.map((resp, i) => (
                    <li
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        fontSize: '14.5px',
                        lineHeight: 1.7,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <span
                        style={{
                          color: 'var(--accent-steel, #6F9CAF)',
                          userSelect: 'none',
                          flexShrink: 0,
                        }}
                      >
                        —
                      </span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* How to Apply: Borderless, refined academic callout */}
            <div
              style={{
                marginTop: '44px',
                paddingTop: '32px',
                borderTop: '1px solid var(--border-color)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '24px',
              }}
            >
              <div style={{ maxWidth: '620px' }}>
                <h4
                  style={{
                    margin: '0 0 6px 0',
                    fontSize: '16px',
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                  }}
                >
                  How to Apply
                </h4>
                <p
                  style={{
                    margin: 0,
                    fontSize: '14.5px',
                    lineHeight: 1.65,
                    color: 'var(--text-secondary)',
                  }}
                >
                  Please send your curriculum vitae (CV), academic transcripts, and a brief statement
                  of research interests directly to Prof. Yaniv Zigel.
                </p>
              </div>

              {/* Clean Action Button: Refined, minimalist solid black button with white text and arrow (→) */}
              <a
                href={`mailto:yaniv@bgu.ac.il?subject=Application%20for%20BSPLab%20Position:%20${encodeURIComponent(
                  activePosition.title
                )}`}
                className="positions-apply-btn"
              >
                <Mail size={14} />
                <span>Submit Application via Email</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Footer Navigation */}
        <div className="subpage-footer-nav">
          <button className="subpage-prev-btn" onClick={() => onNavigate('publications')}>
            <ArrowLeft size={16} />
            <span>Publications</span>
          </button>
          <button className="subpage-next-btn" onClick={() => onNavigate('media')}>
            <span>In The Media</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
