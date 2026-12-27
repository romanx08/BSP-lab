import { BspPulseLogo } from './BspPulseLogo';
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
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
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showSolidBar = isScrolled || currentPage !== 'home';

  return (
    <motion.nav
      id="navbar"
      aria-label="Primary Navigation"
      className={`navbar z-[1000] ${showSolidBar ? 'navbar-scrolled' : ''}`}
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: easeTransition }}
    >
      {/* Left: Brand Logo */}
      <div className="nav-left nav-interactive">
        <button
          id="brand-logo"
          className="brand-group group flex items-center"
          onClick={() => onNavigate('home')}
          aria-label="BSPLab Home"
        >
          {/* Phone scale: Full Logo (Pulse + BSP Lab) */}
          <div className="block md:hidden py-1">
            <img
              src="/images/bsp-full-logo.png?v=1"
              alt="BSP Lab Logo"
              className="h-9 sm:h-10 w-auto object-contain drop-shadow-[0_0_8px_rgba(254,76,11,0.35)] transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          {/* Desktop scale: Pulse icon + BSPLab text */}
          <div className="hidden md:flex items-center gap-2">
            <div className="brand-icon-wrapper group-hover:scale-105 transition-transform duration-300">
              <BspPulseLogo size={28} />
            </div>
            <span className="brand-title">BSPLab</span>
          </div>
        </button>
      </div>

      {/* Center: Top Navigation Bar with Hover Effects */}
      <div className="nav-interactive flex-1 flex justify-end md:justify-center px-2 lg:px-4">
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
          href="https://www.bgu.ac.il/en/"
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
