/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Search,
  X,
  Share2,
  Volume2,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import { PageId } from '../types';
import {
  HEBREW_MEDIA_ARTICLES,
  ENGLISH_MEDIA_ARTICLES,
  RADIO_INTERVIEWS,
} from '../data/mediaData';
import { OptimizedImage } from '../components/ui/optimized-image';
import { HeroSequence, ScrollReveal, heroItemVariants, EDITORIAL_EASE, easeTransition, MOTION_DURATIONS } from '../lib/motion';

interface MediaPageProps {
  onNavigate: (page: PageId) => void;
}

type MediaFilter = 'all' | 'hebrew' | 'english' | 'radio';

export const MediaPage: React.FC<MediaPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<MediaFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const handleImageError = (id: string) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  const handleCopyLink = async (url: string, id: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const ta = document.createElement('textarea');
        ta.value = url;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
    } catch {
      // Fallback ignored
    }
    setCopiedLink(id);
    setTimeout(() => setCopiedLink(null), 2200);
  };

  const query = searchQuery.trim().toLowerCase();

  const matchesSearch = (text?: string) => {
    if (!text || !query) return false;
    return text.toLowerCase().includes(query);
  };

  const filteredHebrewArticles = useMemo(() => {
    if (activeTab === 'english' || activeTab === 'radio') return [];
    if (!query) return HEBREW_MEDIA_ARTICLES;
    return HEBREW_MEDIA_ARTICLES.filter(
      (item) =>
        matchesSearch(item.title) ||
        matchesSearch(item.titleHebrew) ||
        matchesSearch(item.outlet) ||
        matchesSearch(item.summary) ||
        matchesSearch(item.summaryHebrew) ||
        item.keyTopics.some((t) => matchesSearch(t))
    );
  }, [activeTab, query]);

  const filteredEnglishArticles = useMemo(() => {
    if (activeTab === 'hebrew' || activeTab === 'radio') return [];
    if (!query) return ENGLISH_MEDIA_ARTICLES;
    return ENGLISH_MEDIA_ARTICLES.filter(
      (item) =>
        matchesSearch(item.title) ||
        matchesSearch(item.outlet) ||
        matchesSearch(item.summary) ||
        item.keyTopics.some((t) => matchesSearch(t))
    );
  }, [activeTab, query]);

  const filteredRadioInterviews = useMemo(() => {
    if (activeTab === 'english' || activeTab === 'hebrew') return [];
    if (!query) return RADIO_INTERVIEWS;
    return RADIO_INTERVIEWS.filter(
      (item) =>
        matchesSearch(item.title) ||
        matchesSearch(item.titleHebrew) ||
        matchesSearch(item.station) ||
        matchesSearch(item.stationHebrew) ||
        matchesSearch(item.guest) ||
        matchesSearch(item.description) ||
        matchesSearch(item.descriptionHebrew) ||
        item.topics.some((t) => matchesSearch(t))
    );
  }, [activeTab, query]);

  const totalCount =
    HEBREW_MEDIA_ARTICLES.length + ENGLISH_MEDIA_ARTICLES.length + RADIO_INTERVIEWS.length;

  const MEDIA_TABS = [
    { id: 'all', label: `All Media Coverage (${totalCount})` },
    { id: 'hebrew', label: `Hebrew Press / עברית (${HEBREW_MEDIA_ARTICLES.length})` },
    { id: 'english', label: `English Press (${ENGLISH_MEDIA_ARTICLES.length})` },
    { id: 'radio', label: `Radio Broadcasts (${RADIO_INTERVIEWS.length})` },
  ];

  return (
    <div className="page-wrapper subpage-wrapper">
      <div className="subpage-content">
        {/* Choreographed Editorial Hero Sequence */}
        <HeroSequence>
          {/* Breadcrumb Row */}
          <motion.div variants={heroItemVariants} className="subpage-breadcrumb-row">
            <button className="breadcrumb-back-btn" onClick={() => onNavigate('home')}>
              <ArrowLeft size={14} />
              <span>Home</span>
            </button>
            <span className="breadcrumb-divider">/</span>
            <span className="breadcrumb-current">In The Media</span>
          </motion.div>

          {/* Hero Header */}
          <motion.div variants={heroItemVariants} className="subpage-hero" style={{ marginBottom: '36px', maxWidth: '880px' }}>
            <h1 className="subpage-title" style={{ marginBottom: '20px', lineHeight: 1.18 }}>
              Stories About Our Research from the Media
            </h1>
            <p
              className="subpage-lead"
              style={{ fontSize: '16.5px', lineHeight: 1.7, color: 'var(--text-secondary)', maxWidth: '800px' }}
            >
              National and international science features highlighting discoveries in
              non-contact biomedical signal processing, acoustic sleep monitoring, and snore analysis
              developed at Prof. Yaniv Zigel’s Biomedical Signal Processing Research Lab (BSPLab).
            </p>
          </motion.div>
        </HeroSequence>

        {/* Typographic Filter Row (Border-free text links, active = solid black, inactive = muted gray) */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '16px 28px',
            alignItems: 'center',
            fontSize: '13.5px',
            paddingBottom: '16px',
            borderBottom: '1px solid var(--border-color)',
            marginBottom: '24px',
          }}
        >
          {MEDIA_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as MediaFilter)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  fontSize: '13.5px',
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                  textDecoration: isActive ? 'underline' : 'none',
                  textUnderlineOffset: '6px',
                  transition: 'color 0.15s ease',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Minimal Search & Reset Row (No SaaS cards or heavy borders) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            flexWrap: 'wrap',
            marginBottom: '40px',
          }}
        >
          <div style={{ position: 'relative', width: '100%', maxWidth: '440px' }}>
            <Search
              size={15}
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="text"
              aria-label="Search media coverage"
              placeholder="Search articles, outlets, keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '9px 36px 9px 36px',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-input)',
                fontSize: '13.5px',
                outline: 'none',
                fontFamily: 'inherit',
                color: 'var(--text-primary)',
                transition: 'border-color 0.15s ease',
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: '4px',
                }}
                title="Clear search"
                aria-label="Clear search"
              >
                <X size={13} aria-hidden="true" />
              </button>
            )}
          </div>

          {(activeTab !== 'all' || searchQuery) && (
            <button
              onClick={() => {
                setActiveTab('all');
                setSearchQuery('');
              }}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                fontSize: '12.5px',
                color: 'var(--text-primary)',
                cursor: 'pointer',
                fontWeight: 500,
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
              }}
            >
              Reset filters
            </button>
          )}
        </div>

        {/* ========================================================================= */}
        {/* SECTION 1: HEBREW MEDIA (עברית) */}
        {/* ========================================================================= */}
        {filteredHebrewArticles.length > 0 && (
          <section style={{ marginBottom: '64px' }}>
            {/* Section Heading with Scroll Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: MOTION_DURATIONS.medium, ease: EDITORIAL_EASE }}
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
                paddingBottom: '12px',
                borderBottom: '1px solid var(--border-color)',
                marginBottom: '32px',
              }}
            >
              <h2
                style={{
                  fontSize: '26px',
                  fontWeight: 300,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.02em',
                  margin: 0,
                  lineHeight: 1.2,
                }}
              >
                Hebrew Press Coverage (עברית)
              </h2>
              <span style={{ fontSize: '12.5px', color: 'var(--text-muted)', fontWeight: 400 }}>
                {filteredHebrewArticles.length} published stories in Israeli science &amp; national media
              </span>
            </motion.div>

            {/* Showcase Feature in Editorial Side-by-Side Layout */}
            <motion.div
              className="media-feature-split"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: MOTION_DURATIONS.medium, ease: EDITORIAL_EASE }}
              style={{
                paddingBottom: '36px',
                marginBottom: '36px',
                borderBottom: '1px solid var(--border-color)',
              }}
            >
              {/* Feature Image with Progressive Loading & Shimmer */}
              <div>
                <OptimizedImage
                  src="/images/media/sleep_system_hebrew.png"
                  fallbackSrc="https://bsplab.weebly.com/uploads/5/4/8/6/54864235/1435237632.png"
                  alt="Touch-free acoustic sleep recording system developed by BSPLab"
                  variant="editorial"
                  interactive
                  containerClassName="w-full rounded-lg overflow-hidden bg-[var(--bg-tertiary)]"
                  className="w-full h-auto rounded-lg block object-cover"
                />
                <p
                  style={{
                    fontSize: '12px',
                    color: 'var(--text-muted)',
                    lineHeight: 1.5,
                    margin: '10px 0 0 0',
                  }}
                >
                  <strong>BSPLab Non-Contact System Architecture:</strong> Ambient microphone setup capturing sleep audio for computational screening without body sensors.
                </p>
              </div>

              {/* Context Text */}
              <div>
                <div
                  style={{
                    fontSize: '11.5px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.07em',
                    color: 'var(--accent-steel, #6F9CAF)',
                    fontWeight: 600,
                    marginBottom: '6px',
                  }}
                >
                  Clinical Breakthrough • Sleep Medicine
                </div>
                <h3
                  style={{
                    fontSize: '21px',
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                    lineHeight: 1.35,
                    margin: '0 0 12px 0',
                    letterSpacing: '-0.01em',
                  }}
                >
                  Screening Sleep Apnea at the Speed of Sound
                </h3>
                <p
                  style={{
                    fontSize: '14.5px',
                    lineHeight: 1.68,
                    color: 'var(--text-secondary)',
                    margin: '0 0 14px 0',
                  }}
                >
                  Traditional polysomnography requires patients to sleep connected to dozens of wired electrodes in
                  a hospital laboratory. In a collaborative research program between <strong>Prof. Yaniv Zigel</strong> (BGU
                  BSPLab) and <strong>Prof. Ariel Tarasiuk</strong> (Soroka Sleep-Wake Disorders Center), researchers
                  pioneered algorithms that accurately classify obstructive apnea events purely from nocturnal breathing sounds.
                </p>
                <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', margin: 0 }}>
                  Topics: Non-invasive Recording, Pediatric &amp; Adult Screening, Soroka University Medical Center, Upper Airway Bioacoustics
                </p>
              </div>
            </motion.div>

            {/* Hebrew Articles List */}
            <div style={{ display: 'flex', flexDirection: 'column', maxWidth: '820px' }}>
              {filteredHebrewArticles.map((article) => (
                <motion.article
                  key={article.id}
                  className="media-article-editorial"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, ease: easeTransition }}
                >
                  {/* Outlet & Date in lighter, muted gray */}
                  <div
                    style={{
                      fontSize: '13px',
                      color: 'var(--text-muted)',
                      marginBottom: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{article.outlet}</span>
                    {article.date && (
                      <>
                        <span>•</span>
                        <span>{article.date}</span>
                      </>
                    )}
                  </div>

                  {/* Hebrew Headline (Visual Anchor, soft font-medium) */}
                  <h3
                    dir="rtl"
                    style={{
                      fontSize: '18.5px',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                      lineHeight: 1.45,
                      margin: '0 0 6px 0',
                      fontFamily: 'system-ui, -apple-system, sans-serif',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {article.titleHebrew}
                  </h3>

                  {/* English Translation Sub-Headline */}
                  <div
                    style={{
                      fontSize: '13.5px',
                      color: 'var(--text-muted)',
                      lineHeight: 1.45,
                      marginBottom: '10px',
                    }}
                  >
                    Translation: &ldquo;{article.title}&rdquo;
                  </div>

                  {/* Summary Text */}
                  <p
                    style={{
                      fontSize: '14.5px',
                      lineHeight: 1.68,
                      color: 'var(--text-secondary)',
                      margin: '0 0 10px 0',
                    }}
                  >
                    {article.summary}
                  </p>

                  {/* Refined Tags: simple unstyled comma-separated text string in small muted gray font */}
                  <p
                    style={{
                      fontSize: '12.5px',
                      color: 'var(--text-muted)',
                      margin: '0 0 16px 0',
                      lineHeight: 1.5,
                    }}
                  >
                    Topics: {article.keyTopics.join(', ')}
                  </p>

                  {/* Outbound Link Actions */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="media-action-link"
                    >
                      <span>Read Original Article</span>
                      <ExternalLink size={12} />
                    </a>

                    <button
                      onClick={() => handleCopyLink(article.url, article.id)}
                      className="media-secondary-link"
                      title="Copy article link"
                    >
                      {copiedLink === article.id ? (
                        <>
                          <CheckCircle2 size={13} color="#16a34a" />
                          <span style={{ color: '#16a34a' }}>Link Copied</span>
                        </>
                      ) : (
                        <>
                          <Share2 size={12} />
                          <span>Share</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* SECTION 2: ENGLISH MEDIA */}
        {/* ========================================================================= */}
        {filteredEnglishArticles.length > 0 && (
          <section style={{ marginBottom: '64px' }}>
            {/* Section Heading with Scroll Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: MOTION_DURATIONS.medium, ease: EDITORIAL_EASE }}
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
                paddingBottom: '12px',
                borderBottom: '1px solid var(--border-color)',
                marginBottom: '32px',
              }}
            >
              <h2
                style={{
                  fontSize: '26px',
                  fontWeight: 300,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.02em',
                  margin: 0,
                  lineHeight: 1.2,
                }}
              >
                English Media &amp; International Science Press
              </h2>
              <span style={{ fontSize: '12.5px', color: 'var(--text-muted)', fontWeight: 400 }}>
                {filteredEnglishArticles.length} worldwide science publication features
              </span>
            </motion.div>

            {/* Showcase Feature in Editorial Side-by-Side Layout */}
            <motion.div
              className="media-feature-split"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: MOTION_DURATIONS.medium, ease: EDITORIAL_EASE }}
              style={{
                paddingBottom: '36px',
                marginBottom: '36px',
                borderBottom: '1px solid var(--border-color)',
              }}
            >
              {/* Feature Image with Progressive Loading & Shimmer */}
              <div>
                <OptimizedImage
                  src="/images/media/sleep_research_english.jpg"
                  fallbackSrc="https://bsplab.weebly.com/uploads/5/4/8/6/54864235/590124_orig.jpg"
                  alt="Clinical validation of sleep apnea acoustic recording apparatus"
                  variant="editorial"
                  interactive
                  containerClassName="w-full rounded-lg overflow-hidden bg-[var(--bg-tertiary)]"
                  className="w-full h-auto rounded-lg block object-cover"
                />
                <p
                  style={{
                    fontSize: '12px',
                    color: 'var(--text-muted)',
                    lineHeight: 1.5,
                    margin: '10px 0 0 0',
                  }}
                >
                  <strong>Clinical Sleep Laboratory Testing:</strong> Evaluating patients with contactless ambient acoustic detectors in comparison to polysomnography standard benchmarks.
                </p>
              </div>

              {/* Context Text */}
              <div>
                <div
                  style={{
                    fontSize: '11.5px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.07em',
                    color: 'var(--accent-steel, #6F9CAF)',
                    fontWeight: 600,
                    marginBottom: '6px',
                  }}
                >
                  World Recognition • Scientific Impact
                </div>
                <h3
                  style={{
                    fontSize: '21px',
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                    lineHeight: 1.35,
                    margin: '0 0 12px 0',
                    letterSpacing: '-0.01em',
                  }}
                >
                  Global Science Outlets Spotlight BSPLab Discoveries
                </h3>
                <p
                  style={{
                    fontSize: '14.5px',
                    lineHeight: 1.68,
                    color: 'var(--text-secondary)',
                    margin: '0 0 14px 0',
                  }}
                >
                  The research conducted at BSPLab in partnership with Soroka University Medical Center received
                  widespread international coverage from leading science publications including <em>ScienceDaily</em> and{' '}
                  <em>Live Science</em>. The coverage praised the technology for breaking the barrier to accessible,
                  home-based sleep diagnostics for millions suffering from undiagnosed sleep apnea.
                </p>
                <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', margin: 0 }}>
                  Topics: ScienceDaily, Live Science, American Associates BGU, Home Diagnostics
                </p>
              </div>
            </motion.div>

            {/* English Articles List */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {filteredEnglishArticles.map((article) => (
                <motion.article
                  key={article.id}
                  className="media-article-editorial"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, ease: easeTransition }}
                >
                  {/* Outlet & Date in lighter, muted gray */}
                  <div
                    style={{
                      fontSize: '13px',
                      color: 'var(--text-muted)',
                      marginBottom: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{article.outlet}</span>
                    {article.date && (
                      <>
                        <span>•</span>
                        <span>{article.date}</span>
                      </>
                    )}
                  </div>

                  {/* Headline (Visual Anchor, soft font-medium) */}
                  <h3
                    style={{
                      fontSize: '18.5px',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                      lineHeight: 1.4,
                      margin: '0 0 10px 0',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {article.title}
                  </h3>

                  {/* Summary Text */}
                  <p
                    style={{
                      fontSize: '14.5px',
                      lineHeight: 1.68,
                      color: 'var(--text-secondary)',
                      margin: '0 0 10px 0',
                    }}
                  >
                    {article.summary}
                  </p>

                  {/* Refined Tags: simple unstyled comma-separated text string in small muted gray font */}
                  <p
                    style={{
                      fontSize: '12.5px',
                      color: 'var(--text-muted)',
                      margin: '0 0 16px 0',
                      lineHeight: 1.5,
                    }}
                  >
                    Topics: {article.keyTopics.join(', ')}
                  </p>

                  {/* Outbound Link Actions */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="media-action-link"
                    >
                      <span>Read on {article.outlet.split('/')[0].trim()}</span>
                      <ExternalLink size={12} />
                    </a>

                    <button
                      onClick={() => handleCopyLink(article.url, article.id)}
                      className="media-secondary-link"
                      title="Copy article link"
                    >
                      {copiedLink === article.id ? (
                        <>
                          <CheckCircle2 size={13} color="#16a34a" />
                          <span style={{ color: '#16a34a' }}>Link Copied</span>
                        </>
                      ) : (
                        <>
                          <Share2 size={12} />
                          <span>Share</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* SECTION 3: FROM THE RADIO (HEBREW) */}
        {/* ========================================================================= */}
        {filteredRadioInterviews.length > 0 && (
          <section style={{ marginBottom: '56px' }}>
            {/* Section Heading with Scroll Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: MOTION_DURATIONS.medium, ease: EDITORIAL_EASE }}
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
                paddingBottom: '12px',
                borderBottom: '1px solid var(--border-color)',
                marginBottom: '32px',
              }}
            >
              <h2
                style={{
                  fontSize: '26px',
                  fontWeight: 300,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.02em',
                  margin: 0,
                  lineHeight: 1.2,
                }}
              >
                From the Radio (Hebrew) • מהרדיו
              </h2>
              <span style={{ fontSize: '12.5px', color: 'var(--text-muted)', fontWeight: 400 }}>
                Radio interview featuring Dr. Yaniv Zigel
              </span>
            </motion.div>

            {filteredRadioInterviews.map((interview) => (
              <motion.div
                key={interview.id}
                className="media-feature-split"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: MOTION_DURATIONS.medium, ease: EDITORIAL_EASE }}
                style={{
                  paddingBottom: '36px',
                  marginBottom: '36px',
                  borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
                }}
              >
                {/* Video Player Column: soft rounded corners (8px), no borders or heavy drop shadows */}
                <div>
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      paddingTop: '56.25%', // 16:9 Aspect Ratio
                      borderRadius: '8px',
                      overflow: 'hidden',
                      backgroundColor: '#000000',
                    }}
                  >
                    <iframe
                      src={`${interview.youtubeEmbedUrl}?rel=0`}
                      title={interview.titleHebrew}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        border: 0,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      marginTop: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '8px 16px',
                      fontSize: '12.5px',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Volume2 size={13} color="currentColor" aria-hidden="true" />
                      <span>Audio Recording broadcast via YouTube</span>
                    </div>
                    <a
                      href={interview.youtubeWatchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="media-action-link"
                      style={{ fontSize: '12.5px', whiteSpace: 'nowrap', flexShrink: 0 }}
                    >
                      <span>Open in YouTube</span>
                      <ExternalLink size={11} aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Information Column */}
                <div>
                  {/* Station & Year in lighter, muted gray */}
                  <div
                    style={{
                      fontSize: '13px',
                      color: 'var(--text-muted)',
                      marginBottom: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{interview.station}</span>
                    <span>•</span>
                    <span>Year {interview.year}</span>
                  </div>

                  {/* Headline in Hebrew (soft font-medium) */}
                  <h3
                    dir="rtl"
                    style={{
                      fontSize: '18.5px',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                      lineHeight: 1.4,
                      margin: '0 0 6px 0',
                      fontFamily: 'system-ui, -apple-system, sans-serif',
                    }}
                  >
                    {interview.titleHebrew}
                  </h3>

                  {/* English title & Interviewee */}
                  <div style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                    Interviewee: <strong>{interview.guest}</strong> ({interview.guestHebrew}), Head of BSPLab
                  </div>

                  {/* Description */}
                  <p
                    dir="rtl"
                    style={{
                      fontSize: '14.5px',
                      lineHeight: 1.68,
                      color: 'var(--text-secondary)',
                      margin: '0 0 10px 0',
                      fontFamily: 'system-ui, -apple-system, sans-serif',
                    }}
                  >
                    {interview.descriptionHebrew}
                  </p>
                  <p
                    style={{
                      fontSize: '14.5px',
                      lineHeight: 1.68,
                      color: 'var(--text-secondary)',
                      margin: '0 0 14px 0',
                    }}
                  >
                    {interview.description}
                  </p>

                  {/* Refined Tags */}
                  <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
                    Topics: {interview.topics.join(', ')}
                  </p>
                </div>
              </motion.div>
            ))}
          </section>
        )}

        {/* Empty State */}
        {filteredHebrewArticles.length === 0 &&
          filteredEnglishArticles.length === 0 &&
          filteredRadioInterviews.length === 0 && (
            <div
              style={{
                textAlign: 'center',
                padding: '64px 24px',
                borderTop: '1px solid var(--border-color)',
                borderBottom: '1px solid var(--border-color)',
                margin: '20px 0',
              }}
            >
              <FileText size={32} style={{ color: 'var(--text-muted)', margin: '0 auto 16px' }} />
              <h3 style={{ fontSize: '17px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '8px' }}>
                No media articles found
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '13.5px', maxWidth: '420px', margin: '0 auto 20px', lineHeight: 1.6 }}>
                No coverage matches your search query &ldquo;{searchQuery}&rdquo;. Try searching for general keywords like &ldquo;sleep&rdquo;, &ldquo;apnea&rdquo;, or &ldquo;נשימה&rdquo;.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveTab('all');
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  fontSize: '13px',
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                  fontWeight: 500,
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px',
                }}
              >
                Clear all filters
              </button>
            </div>
          )}

        {/* Navigation Footer */}
        <div className="subpage-footer-nav">
          <button className="subpage-prev-btn" onClick={() => onNavigate('open-positions')}>
            <ArrowLeft size={16} />
            <span>Open Positions</span>
          </button>
          <button className="subpage-next-btn" onClick={() => onNavigate('find-us')}>
            <span>Find Us on Campus</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

