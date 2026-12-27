/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Check,
  Copy,
  ExternalLink,
  GraduationCap,
  X,
} from 'lucide-react';
import { PageId } from '../types';
import { ALL_PUBLICATIONS, PublicationItem, PUBLICATION_SECTIONS } from '../data/publicationsData';
import { HeroSequence, ScrollReveal, heroItemVariants, EDITORIAL_EASE } from '../lib/motion';

interface PublicationsPageProps {
  onNavigate: (page: PageId) => void;
}

export const PublicationsPage: React.FC<PublicationsPageProps> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState<boolean>(false);

  // Filter publications
  const filteredPublications = useMemo(() => {
    return ALL_PUBLICATIONS.filter((pub) => {
      // Category filter
      const matchesCategory =
        selectedCategory === 'all' || pub.category === selectedCategory;

      // Search term
      const query = searchTerm.trim().toLowerCase();
      const matchesSearch =
        query === '' ||
        pub.title.toLowerCase().includes(query) ||
        pub.authors.toLowerCase().includes(query) ||
        pub.venue.toLowerCase().includes(query) ||
        pub.year.toString().includes(query) ||
        pub.fullCitation.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  // Group filtered publications by academic category section (Weebly format)
  const groupedSections = useMemo(() => {
    const activeSections = selectedCategory === 'all'
      ? PUBLICATION_SECTIONS
      : PUBLICATION_SECTIONS.filter((sec) => sec.id === selectedCategory);

    return activeSections.map((sec) => {
      const items = filteredPublications
        .filter((p) => p.category === sec.id)
        .sort((a, b) => a.indexInSection - b.indexInSection);

      return {
        ...sec,
        items,
        totalInSection: ALL_PUBLICATIONS.filter((p) => p.category === sec.id).length,
      };
    }).filter((sec) => sec.items.length > 0 || searchTerm === '');
  }, [filteredPublications, selectedCategory, searchTerm]);

  // Robust clipboard copy with universal fallback
  const copyToClipboard = async (text: string): Promise<boolean> => {
    // 1. Try modern clipboard API if available in secure context
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) {
        console.warn('navigator.clipboard.writeText failed, using fallback:', err);
      }
    }

    // 2. Universal fallback using textarea and document.execCommand('copy')
    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.setAttribute('readonly', '');
      textArea.style.position = 'fixed';
      textArea.style.top = '0';
      textArea.style.left = '0';
      textArea.style.width = '2em';
      textArea.style.height = '2em';
      textArea.style.padding = '0';
      textArea.style.border = 'none';
      textArea.style.outline = 'none';
      textArea.style.boxShadow = 'none';
      textArea.style.background = 'transparent';
      textArea.style.opacity = '0';
      textArea.style.zIndex = '-9999';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      textArea.setSelectionRange(0, text.length);

      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      return successful;
    } catch (err) {
      console.error('All copy strategies failed:', err);
      return false;
    }
  };

  // Handle single copy
  const handleCopyCitation = async (pub: PublicationItem) => {
    await copyToClipboard(pub.fullCitation);
    setCopiedId(pub.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Handle copy all filtered
  const handleCopyAllFiltered = async () => {
    const text = filteredPublications
      .map((p) => `${p.indexInSection}. ${p.fullCitation}`)
      .join('\n\n');
    await copyToClipboard(text);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const CATEGORY_TABS = useMemo(() => {
    return [
      { id: 'all', label: 'All', count: ALL_PUBLICATIONS.length },
      { id: 'textbook', label: 'Textbooks', count: ALL_PUBLICATIONS.filter((p) => p.category === 'textbook').length },
      { id: 'chapter', label: 'Book Chapters', count: ALL_PUBLICATIONS.filter((p) => p.category === 'chapter').length },
      { id: 'journal', label: 'Journals / Transactions', count: ALL_PUBLICATIONS.filter((p) => p.category === 'journal').length },
      { id: 'conference', label: 'Conference Papers', count: ALL_PUBLICATIONS.filter((p) => p.category === 'conference').length },
      { id: 'abstract-report', label: 'Abstracts & Reports', count: ALL_PUBLICATIONS.filter((p) => p.category === 'abstract-report').length },
      { id: 'patent', label: 'Patents', count: ALL_PUBLICATIONS.filter((p) => p.category === 'patent').length },
    ];
  }, []);

  return (
    <div className="page-wrapper subpage-wrapper">
      <div className="subpage-content pub-reading-layout">
        {/* Editorial Hero Sequence */}
        <HeroSequence>
          {/* Breadcrumbs */}
          <motion.div variants={heroItemVariants} className="subpage-breadcrumb-row">
            <button className="breadcrumb-back-btn" onClick={() => onNavigate('home')}>
              <ArrowLeft size={14} />
              <span>Home</span>
            </button>
            <span className="breadcrumb-divider">/</span>
            <span className="breadcrumb-current">Publications</span>
          </motion.div>

          {/* Hero Section */}
          <motion.div variants={heroItemVariants} className="subpage-hero" style={{ marginBottom: '22px' }}>
            <h1 className="subpage-title" style={{ marginBottom: '16px' }}>
              Publications
            </h1>
            <p className="pub-supervision-notice">
              *names <u>underlined</u> are students under the supervision of <strong>Prof. Yaniv Zigel</strong>
            </p>
          </motion.div>
        </HeroSequence>

        {/* Typographic Category Links (Scroll Reveal) */}
        <ScrollReveal delay={0.04} className="pub-category-filter-bar">
          {CATEGORY_TABS.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`pub-category-filter-link ${isActive ? 'active' : ''}`}
              >
                <span>{tab.label}</span>
                <span style={{ fontSize: '12px', opacity: 0.6, marginLeft: '4px' }}>
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </ScrollReveal>

        {/* Search & Actions Toolbar (Scroll Reveal) */}
        <ScrollReveal delay={0.08} className="pub-search-row">
          <div className="pub-search-input-wrap">
            <Search
              size={15}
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
              aria-label="Search publications by author, title, journal, or year"
              placeholder="Search by author, title, journal, year..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pub-search-input"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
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

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '12.5px' }}>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  fontSize: '12.5px',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px',
                }}
              >
                Reset search ({filteredPublications.length} found)
              </button>
            )}
            <button
              onClick={handleCopyAllFiltered}
              className="pub-quiet-link"
              title="Copy citations to clipboard"
            >
              {copiedAll ? <Check size={13} color="#4ade80" /> : <Copy size={13} />}
              <span>{copiedAll ? 'List Copied' : 'Copy List'}</span>
            </button>
          </div>
        </ScrollReveal>

        {/* ========================================================================= */}
        {/* Weebly-matched Publications Sections with Scrolling Fade-In               */}
        {/* ========================================================================= */}
        <div style={{ marginBottom: '44px' }}>
          {groupedSections.map((section) => (
            <ScrollReveal asSection key={section.id} style={{ marginBottom: '40px' }}>
              {/* Section Header */}
              <h2 className="pub-section-heading">
                <span>{section.title}</span>
                <span className="pub-section-count">
                  {section.items.length} {section.items.length === 1 ? 'item' : 'items'}
                </span>
              </h2>

              {/* Numbered Academic List with Item-Level Scroll Reveals */}
              <ol className="pub-ol">
                {section.items.map((pub) => {
                  const scholarQuery = encodeURIComponent(`${pub.title} ${pub.authors}`);

                  return (
                    <motion.li
                      key={pub.id}
                      className="pub-li"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-25px' }}
                      transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                    >
                      {/* Number */}
                      <span className="pub-num">
                        {pub.indexInSection}.
                      </span>

                      {/* Citation Body */}
                      <div className="pub-text">
                        <div
                          dangerouslySetInnerHTML={{ __html: pub.htmlCitation || pub.fullCitation }}
                        />

                        {/* Quiet Actions on Hover (Placed below citation text) */}
                        <div className="pub-li-actions">
                          <button
                            onClick={() => handleCopyCitation(pub)}
                            className={`pub-quiet-link ${copiedId === pub.id ? 'copied' : ''}`}
                            title="Copy citation"
                          >
                            {copiedId === pub.id ? <Check size={11} color="#4ade80" /> : <Copy size={11} />}
                            <span>{copiedId === pub.id ? 'Copied' : 'Copy'}</span>
                          </button>

                          <a
                            href={`https://scholar.google.com/scholar?q=${scholarQuery}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pub-quiet-link"
                            title="Search on Google Scholar"
                          >
                            <GraduationCap size={12} />
                            <span>Scholar</span>
                          </a>

                          {pub.externalLink && (
                            <a
                              href={pub.externalLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="pub-quiet-link"
                              title="Direct link"
                            >
                              <ExternalLink size={11} />
                              <span>Link</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.li>
                  );
                })}
              </ol>
            </ScrollReveal>
          ))}

          {/* Empty State */}
          {filteredPublications.length === 0 && (
            <div style={{ textAlign: 'center', padding: '56px 16px', color: 'var(--text-muted)' }}>
              <p style={{ fontSize: '15px', marginBottom: '12px', color: 'var(--text-secondary)' }}>
                No publications found matching &ldquo;{searchTerm}&rdquo;.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchTerm('');
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--accent-steel, #6F9CAF)',
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  fontSize: '13.5px',
                  textUnderlineOffset: '3px',
                }}
              >
                Reset search
              </button>
            </div>
          )}
        </div>

        {/* Supervision Footnote (Scroll Reveal) */}
        <ScrollReveal
          style={{
            fontSize: '13.5px',
            color: 'var(--text-muted)',
            fontStyle: 'italic',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '18px',
            marginBottom: '32px',
          }}
        >
          *names underlined are students under the supervision of Prof. Yaniv Zigel
        </ScrollReveal>

        {/* Archival Note (Scroll Reveal) */}
        <ScrollReveal
          style={{
            borderTop: '1px solid var(--border-color)',
            paddingTop: '20px',
            marginBottom: '40px',
            color: 'var(--text-muted)',
            fontSize: '13px',
            lineHeight: 1.6,
          }}
        >
          <p style={{ margin: 0 }}>
            Publications originate from research conducted at the Biomedical Signal Processing Research Lab (BSPLab),
            Department of Biomedical Engineering, Ben-Gurion University of the Negev, in collaborative partnership with
            Soroka University Medical Center, Tel-Aviv University, and international clinical partners.
          </p>
        </ScrollReveal>

        {/* Footer Navigation */}
        <div className="subpage-footer-nav">
          <button className="subpage-prev-btn" onClick={() => onNavigate('people')}>
            <ArrowLeft size={16} />
            <span>Lab Members</span>
          </button>
          <button className="subpage-next-btn" onClick={() => onNavigate('open-positions')}>
            <span>Open Positions</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
