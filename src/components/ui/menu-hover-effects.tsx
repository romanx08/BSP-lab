import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

export interface NavMenuItem {
  id?: string;
  label: string;
  href?: string;
}

export interface NavMenuProps {
  items?: (string | NavMenuItem)[];
  activeItem?: string;
  onSelect?: (id: string) => void;
  className?: string;
  variant?: 'light' | 'dark';
}

const defaultMenuItems = ['Home', 'About', 'Services', 'Team', 'Portfolio', 'Contact'];

export default function NavMenu({
  items = defaultMenuItems,
  activeItem,
  onSelect,
  className = '',
  variant = 'dark',
}: NavMenuProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!isMenuOpen) return;
    document.documentElement.classList.add('modal-open');
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.documentElement.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const normalizedItems: NavMenuItem[] = items.map((item) =>
    typeof item === 'string' ? { id: item.toLowerCase().replace(/\s+/g, '-'), label: item } : item
  );

  const isLight = variant === 'light';

  // Theme-aware styles
  const burgerBarColor = isLight ? 'bg-[#262626]' : 'bg-white';
  const textDefault = isLight ? 'text-[#262626]' : 'text-slate-200';
  const textHover = isLight ? 'group-hover:text-white' : 'group-hover:text-slate-950 font-bold';
  const borderHover = isLight ? 'border-[#262626]' : 'border-cyan-400';
  const fillHover = isLight ? 'bg-[#262626]' : 'bg-cyan-400';

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Mobile menu toggle button - only visible on small screens */}
      <button
        type="button"
        onClick={toggleMenu}
        className="md:hidden min-w-[44px] min-h-[44px] flex flex-col items-center justify-center p-2.5 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF]"
        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isMenuOpen}
      >
        <div
          className={`w-5 h-0.5 ${burgerBarColor} mb-1.5 transition-transform duration-300 ${
            isMenuOpen ? 'transform rotate-45 translate-y-2' : ''
          }`}
        />
        <div
          className={`w-5 h-0.5 ${burgerBarColor} mb-1.5 transition-opacity duration-300 ${
            isMenuOpen ? 'opacity-0' : ''
          }`}
        />
        <div
          className={`w-5 h-0.5 ${burgerBarColor} transition-transform duration-300 ${
            isMenuOpen ? 'transform -rotate-45 -translate-y-2' : ''
          }`}
        />
      </button>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center justify-center">
        <ul className="flex items-center space-x-1 lg:space-x-2">
          {normalizedItems.map((item) => {
            const itemId = item.id || item.label.toLowerCase().replace(/\s+/g, '-');
            const isActive =
              activeItem &&
              (activeItem.toLowerCase() === item.label.toLowerCase() ||
                activeItem.toLowerCase() === itemId.toLowerCase());

            return (
              <li key={itemId} className="list-none">
                <a
                  href={item.href || `#/${itemId === 'home' ? '' : itemId}`}
                  aria-current={isActive ? 'page' : undefined}
                  className="relative inline-block group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] rounded-xs"
                  onClick={(e) => {
                    if (!item.href || item.href === '#') {
                      e.preventDefault();
                    }
                    if (onSelect) {
                      onSelect(itemId);
                    }
                  }}
                >
                  {/* Link text */}
                  <span
                    className={`
                      relative z-10 block uppercase
                      font-sans transition-colors duration-300
                      ${isActive ? 'text-cyan-300 font-bold' : `${textDefault} font-semibold`}
                      ${textHover}
                      text-xs py-1.5 px-2.5
                      lg:text-sm lg:py-2 lg:px-3.5
                      tracking-wider
                    `}
                  >
                    {item.label}
                  </span>

                  {/* Top & bottom border animation */}
                  <span
                    className={`
                      absolute inset-0 border-t-2 border-b-2 ${borderHover}
                      transform scale-y-[2] opacity-0
                      transition-all duration-300 origin-center
                      group-hover:scale-y-100 group-hover:opacity-100
                      pointer-events-none
                      ${isActive ? 'scale-y-100 opacity-60' : ''}
                    `}
                  />

                  {/* Background fill animation */}
                  <span
                    className={`
                      absolute top-[2px] left-0 w-full h-[calc(100%-4px)] ${fillHover}
                      transform scale-0 opacity-0
                      transition-all duration-300 origin-top
                      group-hover:scale-100 group-hover:opacity-100
                      pointer-events-none
                    `}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Full-height Mobile Navigation Drawer Overlay rendered in document.body to avoid backdrop-filter/transform containing block */}
      {isMenuOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="md:hidden fixed inset-0 top-[68px] bg-[#010a1a]/98 backdrop-blur-2xl border-t border-[rgba(111,156,175,0.2)] shadow-2xl z-[999] flex flex-col justify-between overflow-y-auto px-6 py-8"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <ul className="flex flex-col items-stretch space-y-2 max-w-sm mx-auto w-full">
              {normalizedItems.map((item) => {
                const itemId = item.id || item.label.toLowerCase().replace(/\s+/g, '-');
                const isActive =
                  activeItem &&
                  (activeItem.toLowerCase() === item.label.toLowerCase() ||
                    activeItem.toLowerCase() === itemId.toLowerCase());

                return (
                  <li key={itemId} className="list-none w-full">
                    <a
                      href={item.href || `#/${itemId === 'home' ? '' : itemId}`}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between w-full min-h-[48px] px-4 py-3 rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] ${
                        isActive
                          ? 'bg-[#071a38] text-[#8EAFBF] border border-[rgba(111,156,175,0.35)] font-semibold'
                          : 'text-slate-200 hover:bg-white/5 hover:text-white border border-transparent font-medium'
                      }`}
                      onClick={(e) => {
                        if (!item.href || item.href === '#') {
                          e.preventDefault();
                        }
                        setIsMenuOpen(false);
                        if (onSelect) {
                          onSelect(itemId);
                        }
                      }}
                    >
                      <span className="uppercase font-sans text-sm tracking-wider">
                        {item.label}
                      </span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-[#6F9CAF]" aria-hidden="true" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 pt-6 border-t border-[rgba(111,156,175,0.16)] text-center max-w-sm mx-auto w-full">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#6F9CAF] m-0">
                BSPLab • Ben-Gurion University
              </p>
              <p className="text-xs text-[#94a3b8] mt-1.5 m-0">
                Biomedical Signal Processing Research Laboratory
              </p>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

export { NavMenu };
