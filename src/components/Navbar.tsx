/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { NavProps } from '../types';
import { BguLogo } from './BguLogo';

const easeTransition = [0.16, 1, 0.3, 1] as const;

export const Navbar: React.FC<NavProps> = ({
  onNavigate,
  onOpenMenu,
}) => {

  return (
    <motion.nav
      id="navbar"
      className="navbar"
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: easeTransition }}
    >
      {/* Left Side */}
      <div className="nav-left nav-interactive">
        {/* Logo + Brand */}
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

        {/* Menu Button */}
        <button
          id="btn-menu"
          className="menu-btn"
          onClick={onOpenMenu}
          aria-label="Open Navigation Menu"
        >
          <div className="menu-circle">
            <Plus size={10} strokeWidth={4} color="currentColor" />
          </div>
          <span className="menu-text">Menu</span>
        </button>
      </div>

      {/* Right Side: Ben-Gurion University Emblem */}
      <div className="nav-right nav-interactive">
        {/* Ben-Gurion University of the Negev Emblem */}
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
