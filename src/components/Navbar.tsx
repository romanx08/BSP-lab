/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { NavProps, PageId } from '../types';
import { BguLogo } from './BguLogo';
import NavMenu, { NavMenuItem } from './ui/menu-hover-effects';

const easeTransition = [0.16, 1, 0.3, 1] as const;

const NAV_ITEMS: NavMenuItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'research', label: 'Research' },
  { id: 'people', label: 'People' },
  { id: 'publications', label: 'Publications' },
  { id: 'open-positions', label: 'Open Positions' },
  { id: 'media', label: 'In The Media' },
  { id: 'find-us', label: 'Find Us' },
];

export const Navbar: React.FC<NavProps> = ({
  currentPage,
  onNavigate,
}) => {
  return (
    <motion.nav
      id="navbar"
      className="navbar"
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: easeTransition }}
    >
      {/* Left: Brand Logo */}
      <div className="nav-left nav-interactive">
        <button
          id="brand-logo"
          className="brand-group"
          onClick={() => onNavigate('home')}
          aria-label="BSPLab Home"
        >
          <div className="brand-icon-wrapper">
            <svg
              width="24"
              height="24"
              viewBox="0 0 40 40"
              style={{ transform: 'rotate(-35deg)' }}
              fill="currentColor"
            >
              <rect x="8" y="12" width="8" height="16" rx="4" fill="currentColor" />
              <rect x="24" y="12" width="8" height="16" rx="4" fill="currentColor" />
            </svg>
          </div>
          <span className="brand-title">BSPLab</span>
        </button>
      </div>

      {/* Center: Top Navigation Bar with Hover Effects */}
      <div className="nav-interactive flex-1 flex justify-center px-2 lg:px-4">
        <NavMenu
          items={NAV_ITEMS}
          activeItem={currentPage}
          onSelect={(id) => onNavigate(id as PageId)}
          variant="dark"
        />
      </div>

      {/* Right Side: Ben-Gurion University Emblem */}
      <div className="nav-right nav-interactive flex items-center gap-3">
        <a
          id="bgu-logo-link"
          href="https://www.bgu.ac.il/"
          target="_blank"
          rel="noopener noreferrer"
          className="bgu-seal-btn"
          title="Ben-Gurion University of the Negev"
          aria-label="Ben-Gurion University of the Negev"
        >
          <BguLogo size={42} className="bgu-seal-svg" />
        </a>
      </div>
    </motion.nav>
  );
};
