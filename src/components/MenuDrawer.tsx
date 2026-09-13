/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { X, ArrowRight } from 'lucide-react';
import { PageId } from '../types';
import { drawerPanelVariants, navListVariants, navItemVariants } from '../lib/motion';

interface MenuDrawerProps {
  isOpen: boolean;
  currentPage: PageId;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

interface MenuItem {
  id: PageId;
  label: string;
  tag: string;
  desc: string;
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: 'home',
    label: 'Home',
    tag: '01',
    desc: 'Main laboratory overview & diagnostic systems',
  },
  {
    id: 'research',
    label: 'Research',
    tag: '02',
    desc: 'Biosignals, AI diagnostics & neuro-engineering',
  },
  {
    id: 'people',
    label: 'People',
    tag: '03',
    desc: 'Faculty, researchers, Ph.D. students & alumni',
  },
  {
    id: 'publications',
    label: 'Publications',
    tag: '04',
    desc: 'Peer-reviewed journals, conferences & preprints',
  },
  {
    id: 'open-positions',
    label: 'Open Positions',
    tag: '05',
    desc: 'Postdoc, Ph.D., M.Sc. & research opportunities',
  },
  {
    id: 'media',
    label: 'In The Media',
    tag: '06',
    desc: 'Press coverage, awards, interviews & breakthroughs',
  },
  {
    id: 'find-us',
    label: 'Find Us',
    tag: '07',
    desc: 'Ben-Gurion University campus location & contact',
  },
];

export const MenuDrawer: React.FC<MenuDrawerProps> = ({
  isOpen,
  currentPage,
  onClose,
  onNavigate,
  theme,
  onToggleTheme,
}) => {
  if (!isOpen) return null;

  return (
    <motion.div
      id="menu-backdrop"
      className="menu-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        id="menu-drawer-panel"
        className="menu-panel"
        variants={drawerPanelVariants}
        initial="closed"
        animate="open"
        exit="closed"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="menu-top-section">
          <div className="menu-header">
            <button
              className="brand-group"
              onClick={() => {
                onNavigate('home');
                onClose();
              }}
            >
              <div className="brand-icon-wrapper">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 40 40"
                  style={{ transform: 'rotate(-35deg)' }}
                  fill="currentColor"
                >
                  <rect x="8" y="12" width="8" height="16" rx="4" fill="currentColor" />
                  <rect x="24" y="12" width="8" height="16" rx="4" fill="currentColor" />
                </svg>
              </div>
              <span style={{ fontWeight: 600, fontSize: '15px', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                BSPLab
              </span>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                id="btn-close-menu"
                className="menu-close-btn"
                onClick={onClose}
                aria-label="Close menu"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="menu-nav-heading">
            <span>Navigation Index</span>
          </div>

          <motion.ul
            className="menu-links"
            variants={navListVariants}
            initial="closed"
            animate="open"
          >
            {MENU_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <motion.li
                  key={item.id}
                  className="menu-link-item"
                  variants={navItemVariants}
                >
                  <button
                    className={`menu-option-btn ${isActive ? 'menu-active' : ''}`}
                    onClick={() => {
                      onNavigate(item.id);
                      onClose();
                    }}
                  >
                    <div className="menu-btn-left">
                      <span className="menu-tag-num">{item.tag}</span>
                      <div className="menu-text-stack">
                        <span className="menu-item-name">{item.label}</span>
                        <span className="menu-item-desc">{item.desc}</span>
                      </div>
                    </div>
                    {isActive ? (
                      <div className="menu-active-dot" />
                    ) : (
                      <ArrowRight size={14} className="menu-arrow-icon" />
                    )}
                  </button>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>

        <div className="menu-footer">
          <div className="menu-footer-row">
            <div className="menu-status-indicator">
              <span className="status-pulse" />
              <span>BSPLab Research Portal</span>
            </div>
            <span>BGU Negev</span>
          </div>
          <p className="menu-footer-sub">Biomedical Signal Processing Research Laboratory</p>
        </div>
      </motion.div>
    </motion.div>
  );
};
