/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from './types';
import { Navbar } from './components/Navbar';
import { MenuDrawer } from './components/MenuDrawer';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ResearchPage } from './pages/ResearchPage';
import { PeoplePage } from './pages/PeoplePage';
import { PublicationsPage } from './pages/PublicationsPage';
import { OpenPositionsPage } from './pages/OpenPositionsPage';
import { MediaPage } from './pages/MediaPage';
import { FindUsPage } from './pages/FindUsPage';

import { pageVariants } from './lib/motion';

const VALID_PAGES: PageId[] = [
  'home',
  'research',
  'people',
  'publications',
  'open-positions',
  'media',
  'find-us',
];

function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (VALID_PAGES.includes(raw as PageId)) {
    return raw as PageId;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash);
  const [menuOpen, setMenuOpen] = useState(false);

  // Sync state when browser Back / Forward buttons are pressed
  useEffect(() => {
    const handleHashChange = () => {
      const pageFromUrl = getPageFromHash();
      setCurrentPage((prev) => (prev !== pageFromUrl ? pageFromUrl : prev));
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Permanently lock document to the signature biomedical dark theme
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('dark');
    root.setAttribute('data-theme', 'dark');
  }, []);

  // Disable browser automatic scroll restoration so page transitions start at top cleanly
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Close menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (page: PageId) => {
    // 1. Immediately reset scroll position to prevent browser scroll animations during cross-fade
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    } catch {
      window.scrollTo(0, 0);
    }

    // 2. Update address bar hash for shareable URLs and browser history
    if (page === 'home') {
      if (window.location.hash) {
        if (window.history && window.history.pushState) {
          window.history.pushState(null, '', window.location.pathname + window.location.search);
        } else {
          window.location.hash = '';
        }
      }
    } else {
      const targetHash = `#/${page}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = `/${page}`;
      }
    }

    // 3. Set new active page
    setCurrentPage(page);
  };

  // Ensure scroll is pinned to top when page changes
  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    } catch {
      window.scrollTo(0, 0);
    }
  }, [currentPage]);

  return (
    <div id="hero-root" className="hero-layout">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* 1. Top Fixed Navbar (Shared across all full webpages) */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenMenu={() => setMenuOpen(true)}
      />

      {/* 2. Full Webpage Content with smooth overlapping transition */}
      <main id="main-content" className="page-transition-grid">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentPage}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="page-transition-layer"
          >
            {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
            {currentPage === 'research' && <ResearchPage onNavigate={handleNavigate} />}
            {currentPage === 'people' && <PeoplePage onNavigate={handleNavigate} />}
            {currentPage === 'publications' && <PublicationsPage onNavigate={handleNavigate} />}
            {currentPage === 'open-positions' && <OpenPositionsPage onNavigate={handleNavigate} />}
            {currentPage === 'media' && <MediaPage onNavigate={handleNavigate} />}
            {currentPage === 'find-us' && <FindUsPage onNavigate={handleNavigate} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Shared Site Footer */}
      <Footer currentPage={currentPage} onNavigate={handleNavigate} />

      {/* 4. Slide-out Navigation Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <MenuDrawer
            isOpen={menuOpen}
            currentPage={currentPage}
            onClose={() => setMenuOpen(false)}
            onNavigate={handleNavigate}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
