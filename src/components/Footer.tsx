/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { PageId } from '../types';
import { BspPulseLogo } from './BspPulseLogo';
import { BguLogo } from './BguLogo';

interface FooterProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const FOOTER_NAV: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'research', label: 'Research' },
  { id: 'people', label: 'People' },
  { id: 'publications', label: 'Publications' },
  { id: 'open-positions', label: 'Open Positions' },
  { id: 'media', label: 'In The Media' },
  { id: 'find-us', label: 'Find Us' },
];

export const Footer: React.FC<FooterProps> = ({ currentPage, onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="site-footer"
      className="relative z-10 w-full border-t border-[var(--border-color)] bg-[#020c1e] text-[var(--text-secondary)]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-12 pb-8 md:pt-14 md:pb-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-10 border-b border-[var(--border-color)]">
          {/* Column 1: Lab Identity */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="group inline-flex items-center gap-2.5 bg-transparent border-0 p-0 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] rounded"
              aria-label="BSPLab Home"
            >
              <BspPulseLogo size={26} />
              <span className="text-[17px] font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[#8EAFBF] transition-colors">
                BSPLab
              </span>
            </button>

            <p className="text-sm leading-relaxed text-[var(--text-muted)] max-w-sm m-0">
              Biomedical Signal Processing Research Laboratory, Department of Biomedical Engineering,
              Ben-Gurion University of the Negev.
            </p>

            <a
              href="https://www.bgu.ac.il/en/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors pt-1"
            >
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#0b2242] border border-[rgba(142,175,191,0.4)] overflow-hidden p-0.5 shrink-0">
                <BguLogo size={20} />
              </span>
              <span>Ben-Gurion University of the Negev</span>
              <ArrowUpRight size={13} aria-hidden="true" className="text-[#6F9CAF]" />
            </a>
          </div>

          {/* Column 2: Navigation */}
          <nav aria-label="Footer Navigation" className="md:col-span-3">
            <h2 className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#6F9CAF] mb-4 m-0">
              Navigation
            </h2>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-6 gap-y-2.5 list-none p-0 m-0">
              {FOOTER_NAV.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`bg-transparent border-0 p-0 text-sm cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] rounded ${
                        isActive
                          ? 'text-[var(--text-primary)] font-medium'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Column 3: Location & Contact */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#6F9CAF] mb-4 m-0">
              Contact &amp; Location
            </h2>

            <ul className="space-y-3 list-none p-0 m-0 text-sm">
              <li className="flex items-start gap-2.5 text-[var(--text-secondary)]">
                <MapPin size={15} aria-hidden="true" className="text-[#6F9CAF] shrink-0 mt-0.5" />
                <span>
                  Building 64, Room 101 · Marcus Family Campus, Beer-Sheva 8410501, Israel
                </span>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail size={15} aria-hidden="true" className="text-[#6F9CAF] shrink-0" />
                <a
                  href="mailto:yaniv@bgu.ac.il"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  yaniv@bgu.ac.il
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Phone size={15} aria-hidden="true" className="text-[#6F9CAF] shrink-0" />
                <a
                  href="tel:+97286428372"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
                >
                  +972-8-642-8372
                </a>
              </li>
            </ul>

            <div className="pt-1">
              <a
                href="https://scholar.google.com/citations?user=K_27U3IAAAAJ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8EAFBF] hover:text-[var(--text-primary)] transition-colors"
              >
                <span>Google Scholar Profile</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p className="m-0">
            © {new Date().getFullYear()} BSPLab · Biomedical Signal Processing Research Lab, BGU.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 bg-transparent border-0 p-0 text-xs font-mono uppercase tracking-[0.14em] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] rounded"
          >
            <span>Back to top</span>
            <ArrowUp size={13} aria-hidden="true" className="text-[#6F9CAF]" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
