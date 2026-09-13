/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  ExternalLink,
  BookOpen,
  X,
} from 'lucide-react';
import { PageId } from '../types';
import {
  PRINCIPAL_INVESTIGATOR,
  LAB_STAFF,
  PHD_STUDENTS,
  MSC_STUDENTS,
  BSC_STUDENTS,
  CO_SUPERVISED_STUDENTS,
  PAST_STUDENTS_POSTDOC_PHD,
  PAST_STUDENTS_MSC,
  PAST_STUDENTS_BSC,
  LAB_PHOTOS,
  LabMember,
} from '../data/peopleData';
import { ALL_PUBLICATIONS } from '../data/publicationsData';
import TeamShowcase, { TeamMember } from '../components/ui/team-showcase';
import { ImageAutoSlider } from '../components/ui/image-auto-slider';
import { OptimizedImage } from '../components/ui/optimized-image';
import { HeroSequence, ScrollReveal, heroItemVariants } from '../lib/motion';

const BSPLAB_CORE_MEMBERS: TeamMember[] = [
  {
    id: 'pi-yaniv-zigel',
    name: 'Prof. Yaniv Zigel',
    role: 'HEAD OF LAB • PI',
    image: 'https://bsplab.weebly.com/uploads/1/4/1/1/141107438/published/8251365_2.jpg',
    social: {
      linkedin: 'https://www.linkedin.com/school/ben-gurion-university-of-the-negev/',
      twitter: '#',
    },
  },
  {
    id: 'phd-nir-iakoby',
    name: 'Nir Iakoby',
    role: 'PH.D. RESEARCHER • ACOUSTIC AI',
    image: 'https://bsplab.weebly.com/uploads/1/4/1/1/141107438/published/1356131473_2.jpg?1730368101',
    social: {
      linkedin: 'https://www.linkedin.com/school/ben-gurion-university-of-the-negev/',
    },
  },
  {
    id: 'msc-tal-hefer-malichi',
    name: 'Tal Hefer Malichi',
    role: 'M.SC. RESEARCHER • EPILEPSY EEG',
    image: '/images/people/tal-hefer-malichi.jpg',
    social: {
      linkedin: 'https://www.linkedin.com/school/ben-gurion-university-of-the-negev/',
    },
  },
  {
    id: 'msc-eden-koresh',
    name: 'Eden Koresh',
    role: 'M.SC. RESEARCHER • MEDICAL VISION',
    image: 'https://bsplab.weebly.com/uploads/1/4/1/1/141107438/published/thumbnail-labpic-eden-koresh.jpg?1730368352',
    social: {
      linkedin: 'https://www.linkedin.com/school/ben-gurion-university-of-the-negev/',
    },
  },
  {
    id: 'bsc-roman-reitman',
    name: 'Roman Reitman',
    role: 'B.SC. RESEARCH ASSISTANT',
    image: '/images/people/roman-reitman.png',
    social: {
      linkedin: 'https://www.linkedin.com/school/ben-gurion-university-of-the-negev/',
    },
  },
];

const easeTransition = [0.16, 1, 0.3, 1] as const;

interface PeoplePageProps {
  onNavigate: (page: PageId) => void;
}

export const PeoplePage: React.FC<PeoplePageProps> = ({ onNavigate }) => {
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const selectedMember = React.useMemo(() => {
    if (!selectedMemberId) return null;
    if (selectedMemberId === PRINCIPAL_INVESTIGATOR.id) {
      return {
        ...PRINCIPAL_INVESTIGATOR,
        isPI: true,
        tierLabel: 'Principal Investigator',
      };
    }
    const staff = LAB_STAFF.find((m) => m.id === selectedMemberId);
    if (staff) {
      return {
        ...staff,
        isPI: false,
        tierLabel: 'Laboratory Staff & Research Engineer',
      };
    }
    const phd = PHD_STUDENTS.find((m) => m.id === selectedMemberId);
    if (phd) {
      return {
        ...phd,
        isPI: false,
        tierLabel: 'Doctoral Candidate (Ph.D.)',
      };
    }
    const msc = MSC_STUDENTS.find((m) => m.id === selectedMemberId);
    if (msc) {
      return {
        ...msc,
        isPI: false,
        tierLabel: 'Graduate Researcher (M.Sc.)',
      };
    }
    const bsc = BSC_STUDENTS.find((m) => m.id === selectedMemberId);
    if (bsc) {
      return {
        ...bsc,
        isPI: false,
        tierLabel: 'Research Assistant (B.Sc.)',
      };
    }
    const co = CO_SUPERVISED_STUDENTS.find((s) => s.id === selectedMemberId);
    if (co) {
      return {
        id: co.id,
        name: co.name,
        degreeTitle: co.degree,
        role: `Co-Supervised Graduate Researcher (${co.degree})`,
        category: 'co-supervised' as const,
        tierLabel: 'Co-Supervised Graduate Researcher',
        department: `${co.department}, ${co.institution}`,
        office: `Co-advised with ${co.coAdvisor}`,
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        initials: co.name.split(' ').map((n) => n[0]).join(''),
        focus: `Biomedical Signal Processing and machine learning research conducted in collaboration with ${co.coAdvisor} at ${co.institution}.`,
        bio: `Graduate research candidate pursuing their ${co.degree} degree under the joint co-supervision of Prof. Yaniv Zigel (Biomedical Signal Processing Research Lab) and ${co.coAdvisor} (${co.department}, ${co.institution}).`,
        email: undefined,
        phone: undefined,
        isPI: false,
      };
    }
    return null;
  }, [selectedMemberId]);

  const filteredPostDocAlumni = PAST_STUDENTS_POSTDOC_PHD;
  const filteredMScAlumni = PAST_STUDENTS_MSC;
  const filteredBScAlumni = PAST_STUDENTS_BSC;

  const totalAlumni =
    PAST_STUDENTS_POSTDOC_PHD.length + PAST_STUDENTS_MSC.length + PAST_STUDENTS_BSC.length;

  return (
    <div className="page-wrapper subpage-wrapper">
      <div className="subpage-content" style={{ maxWidth: '880px', margin: '0 auto', width: '100%' }}>
        {/* Choreographed Editorial Hero Sequence */}
        <HeroSequence>
          {/* Breadcrumbs */}
          <motion.div variants={heroItemVariants} className="subpage-breadcrumb-row">
            <button className="breadcrumb-back-btn" onClick={() => onNavigate('home')}>
              <ArrowLeft size={14} />
              <span>Home</span>
            </button>
            <span className="breadcrumb-divider">/</span>
            <span className="breadcrumb-current">People</span>
          </motion.div>

          {/* Hero Header */}
          <motion.div variants={heroItemVariants} className="subpage-hero" style={{ marginBottom: '32px' }}>
            <h1 className="subpage-title" style={{ marginBottom: '16px', lineHeight: 1.18 }}>
              People &amp; Students
            </h1>
            <p
              className="subpage-lead"
              style={{ fontSize: '16.5px', lineHeight: 1.7, color: 'rgba(0,0,0,0.7)', maxWidth: '780px' }}
            >
              Led by <strong>Prof. Yaniv Zigel</strong>, the Biomedical Signal Processing Research Lab (BSPLab)
              brings together researchers and students across academic degrees — doctoral candidates,
              master&apos;s researchers, laboratory engineers, co-supervised scholars, and an extensive alumni network.
            </p>
          </motion.div>
        </HeroSequence>

        {/* ========================================================================= */}
        {/* LABORATORY LIFE & MOMENTS AUTO-SLIDER (MOVED TO TOP)                       */}
        {/* ========================================================================= */}
        <ScrollReveal asSection style={{ marginBottom: '48px' }}>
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
        {/* TEAM SHOWCASE SPOTLIGHT                                                   */}
        {/* ========================================================================= */}
        <ScrollReveal style={{ marginBottom: '56px' }}>
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
              Research Team Spotlight
            </h2>
          </div>

          <TeamShowcase
            members={BSPLAB_CORE_MEMBERS}
            selectedId={selectedMemberId}
            onSelectMember={(member) => {
              setSelectedMemberId(member.id);
              setTimeout(() => {
                const target = document.getElementById('selected-member-profile-container');
                if (target) {
                  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }, 60);
            }}
          />
        </ScrollReveal>

        {/* ========================================================================= */}
        {/* EXCLUSIVE MEMBER DETAILS SPOTLIGHT                                        */}
        {/* ========================================================================= */}
        <div id="selected-member-profile-container" style={{ scrollMarginTop: '80px', marginBottom: selectedMember ? '64px' : '0' }}>
          <AnimatePresence mode="wait">
            {selectedMember && (
              <motion.div
                key={selectedMember.id}
                id="selected-member-profile"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: easeTransition }}
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '0px',
                  padding: '36px 32px',
                  boxShadow: 'none',
                }}
              >
                {/* Profile Top Bar */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: '1px solid var(--border-color)',
                    paddingBottom: '16px',
                    marginBottom: '28px',
                    flexWrap: 'wrap',
                    gap: '12px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {selectedMember.tierLabel}
                    </span>
                    <span style={{ color: 'var(--border-color)', fontSize: '13px' }}>/</span>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 500,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--text-muted)',
                      }}
                    >
                      Selected Profile
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedMemberId(null)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '6px 14px',
                      fontSize: '12px',
                      letterSpacing: '0.03em',
                      fontWeight: 500,
                      color: 'var(--text-secondary)',
                      backgroundColor: 'transparent',
                      border: '1px solid var(--border-color)',
                      borderRadius: '0px',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.color = 'var(--text-primary)';
                      e.currentTarget.style.borderColor = 'var(--text-primary)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.color = 'var(--text-secondary)';
                      e.currentTarget.style.borderColor = 'var(--border-color)';
                    }}
                    title="Close details"
                  >
                    <X size={13} />
                    <span>Close Profile</span>
                  </button>
                </div>

                {/* Profile Main Body */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    gap: '32px',
                    alignItems: 'flex-start',
                    flexWrap: 'wrap',
                  }}
                >
                  {/* Portrait */}
                  <div style={{ width: 'clamp(180px, 25vw, 230px)', flexShrink: 0 }}>
                    <div
                      style={{
                        width: '100%',
                        aspectRatio: '4 / 5',
                        borderRadius: '0px',
                        overflow: 'hidden',
                        backgroundColor: 'var(--bg-tertiary)',
                        border: '1px solid var(--border-color)',
                        boxShadow: 'none',
                      }}
                    >
                      <OptimizedImage
                        src={selectedMember.photo}
                        alt={selectedMember.name}
                        fallbackSrc="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
                        containerClassName="w-full h-full"
                        className="w-full h-full object-cover block"
                        priority={true}
                      />
                    </div>

                    {selectedMember.email && (
                      <a
                        href={`mailto:${selectedMember.email}`}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                          marginTop: '12px',
                          padding: '8px 12px',
                          borderRadius: '0px',
                          backgroundColor: 'transparent',
                          border: '1px solid var(--border-color)',
                          fontSize: '12px',
                          letterSpacing: '0.02em',
                          color: 'var(--text-primary)',
                          textDecoration: 'none',
                          fontWeight: 500,
                          transition: 'all 0.15s ease',
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.borderColor = 'var(--text-primary)';
                          e.currentTarget.style.textDecoration = 'underline';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.borderColor = 'var(--border-color)';
                          e.currentTarget.style.textDecoration = 'none';
                        }}
                      >
                        <Mail size={13} />
                        <span>Send Email</span>
                      </a>
                    )}
                  </div>

                  {/* Profile Info Details */}
                  <div style={{ flex: 1, minWidth: '260px' }}>
                    <h3
                      style={{
                        fontSize: '24px',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        margin: '0 0 4px 0',
                        letterSpacing: '-0.015em',
                        lineHeight: 1.25,
                      }}
                    >
                      {selectedMember.name}
                      {selectedMember.degreeTitle ? `, ${selectedMember.degreeTitle}` : ''}
                    </h3>

                    <div
                      style={{
                        fontSize: '15px',
                        fontWeight: 500,
                        color: 'var(--text-primary)',
                        marginBottom: '4px',
                      }}
                    >
                      {selectedMember.role}
                    </div>

                    {selectedMember.department && (
                      <div
                        style={{
                          fontSize: '13.5px',
                          color: 'var(--text-muted)',
                          marginBottom: '16px',
                          lineHeight: 1.5,
                        }}
                      >
                        {selectedMember.department}
                      </div>
                    )}

                    {/* Contact details */}
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '14px 20px',
                        fontSize: '13px',
                        color: 'var(--text-secondary)',
                        marginBottom: '20px',
                        paddingBottom: '16px',
                        borderBottom: '1px solid var(--border-color)',
                      }}
                    >
                      {selectedMember.office && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          <MapPin size={14} style={{ color: 'var(--text-muted)' }} />
                          <span>{selectedMember.office}</span>
                        </span>
                      )}
                      {selectedMember.phone && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          <Phone size={14} style={{ color: 'var(--text-muted)' }} />
                          <span>{selectedMember.phone}</span>
                        </span>
                      )}
                      {selectedMember.email && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          <Mail size={14} style={{ color: 'var(--text-muted)' }} />
                          <a
                            href={`mailto:${selectedMember.email}`}
                            style={{
                              color: 'inherit',
                              textDecoration: 'none',
                            }}
                            onMouseOver={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                            onMouseOut={(e) => (e.currentTarget.style.textDecoration = 'none')}
                          >
                            {selectedMember.email}
                          </a>
                        </span>
                      )}
                    </div>

                    {/* Focus */}
                    {selectedMember.focus && (
                      <div
                        style={{
                          borderLeft: '2px solid var(--text-primary)',
                          paddingLeft: '16px',
                          paddingTop: '2px',
                          paddingBottom: '2px',
                          marginBottom: '20px',
                          fontSize: '13.5px',
                          lineHeight: 1.6,
                        }}
                      >
                        <div
                          style={{
                            fontSize: '11px',
                            fontWeight: 600,
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                            color: 'var(--text-muted)',
                            marginBottom: '4px',
                          }}
                        >
                          Research Focus
                        </div>
                        <div style={{ color: 'var(--text-secondary)' }}>{selectedMember.focus}</div>
                      </div>
                    )}

                    {/* Bio */}
                    {selectedMember.bio && (
                      <p
                        style={{
                          fontSize: '14px',
                          lineHeight: 1.7,
                          color: 'var(--text-secondary)',
                          margin: '0 0 20px 0',
                        }}
                      >
                        {selectedMember.bio}
                      </p>
                    )}

                    {/* PI specific links */}
                    {selectedMember.isPI && (
                      <div style={{ display: 'flex', gap: '16px', marginTop: '20px', flexWrap: 'wrap' }}>
                        <button
                          onClick={() => onNavigate('publications')}
                          style={{
                            padding: '8px 16px',
                            borderRadius: '0px',
                            backgroundColor: 'var(--text-primary)',
                            color: 'var(--bg-primary)',
                            fontSize: '13px',
                            fontWeight: 500,
                            cursor: 'pointer',
                            border: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            transition: 'opacity 0.15s ease',
                          }}
                          onMouseOver={(e) => (e.currentTarget.style.opacity = '0.85')}
                          onMouseOut={(e) => (e.currentTarget.style.opacity = '1')}
                        >
                          <BookOpen size={14} />
                          <span>View {ALL_PUBLICATIONS.length} Lab Publications</span>
                          <ArrowRight size={13} />
                        </button>
                        <a
                          href="https://scholar.google.com/citations?user=K_27U3IAAAAJ"
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            padding: '8px 16px',
                            borderRadius: '0px',
                            backgroundColor: 'transparent',
                            color: 'var(--text-primary)',
                            border: '1px solid var(--border-color)',
                            fontSize: '13px',
                            fontWeight: 500,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            textDecoration: 'none',
                            transition: 'all 0.15s ease',
                          }}
                          onMouseOver={(e) => {
                            e.currentTarget.style.borderColor = 'var(--text-primary)';
                            e.currentTarget.style.textDecoration = 'underline';
                          }}
                          onMouseOut={(e) => {
                            e.currentTarget.style.borderColor = 'var(--border-color)';
                            e.currentTarget.style.textDecoration = 'none';
                          }}
                        >
                          <GraduationCap size={15} />
                          <span>Google Scholar Profile</span>
                          <ExternalLink size={12} />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ========================================================================= */}
        {/* 6. ALUMNI & PAST GRADUATES NETWORK */}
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

