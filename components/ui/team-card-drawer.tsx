"use client";

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone, MapPin, GraduationCap, ArrowUpRight, BookOpen } from 'lucide-react';

export interface TeamMemberContent {
  image: {
    src: string;
    alt?: string;
  };
  name: string;
  role: string;
  department?: string;
  office?: string;
  phone?: string;
  email?: string;
  focus?: string;
  bio?: string;
}

export interface TeamCardSettings {
  cardBackgroundColor?: string;
  cardTextAlign?: 'left' | 'center' | 'right';
  borderRadius?: number;
  padding?: number;
  cardHeight?: number | string;
  className?: string;
}

export interface TeamDrawerSettings {
  drawerPosition?: 'left' | 'right';
  drawerWidth?: number;
  drawerBackgroundColor?: string;
  textColor?: string;
  roleColor?: string;
  overlayColor?: string;
  dividerColor?: string;
  drawerTextAlign?: 'left' | 'center' | 'right';
}

export interface TeamSocialLinks {
  showSocialLinks?: boolean;
  linkedinUrl?: string;
  scholarUrl?: string;
  emailUrl?: string;
  twitterUrl?: string;
  websiteUrl?: string;
  publicationsUrl?: string;
  onViewPublications?: () => void;
  socialIconColor?: string;
  socialIconBackgroundColor?: string;
}

export interface TeamCardDrawerProps {
  key?: React.Key;
  content?: TeamMemberContent;
  cardSettings?: TeamCardSettings;
  drawerSettings?: TeamDrawerSettings;
  socialLinks?: TeamSocialLinks;
}

export const TeamCardDrawer: React.FC<TeamCardDrawerProps> = ({
  content = {
    image: { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80' },
    name: 'Researcher Name',
    role: 'Biomedical Researcher',
    bio: 'Research biography...',
  },
  cardSettings = {},
  drawerSettings = {},
  socialLinks = {},
}) => {
  const {
    image = { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80' },
    name = 'Researcher Name',
    role = 'Biomedical Researcher',
    department,
    office,
    phone,
    email,
    focus,
    bio = '',
  }: TeamMemberContent = content;

  const {
    cardBackgroundColor = '#071226',
    cardTextAlign = 'left',
    borderRadius = 14,
    padding = 16,
    cardHeight = 340,
    className = '',
  }: TeamCardSettings = cardSettings;

  const {
    drawerPosition = 'right',
    drawerWidth = 480,
    drawerBackgroundColor = '#040b17',
    textColor = '#f8fafc',
    roleColor = '#00f0ff',
    overlayColor = 'rgba(0, 0, 0, 0.72)',
    dividerColor = 'rgba(255, 255, 255, 0.12)',
    drawerTextAlign = 'left',
  }: TeamDrawerSettings = drawerSettings;

  const {
    showSocialLinks = true,
    linkedinUrl,
    scholarUrl,
    emailUrl,
    onViewPublications,
    socialIconColor = '#00f0ff',
    socialIconBackgroundColor = 'rgba(255, 255, 255, 0.08)',
  }: TeamSocialLinks = socialLinks;

  const effectiveEmailUrl = emailUrl || (email ? `mailto:${email}` : undefined);

  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [imgSrc, setImgSrc] = useState(image.src);

  useEffect(() => {
    setImgSrc(image.src);
  }, [image.src]);

  // Body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const Portal: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    if (typeof document === 'undefined') return null;
    return createPortal(children, document.body);
  };

  return (
    <>
      {/* --- The Trigger Card --- */}
      <motion.div
        className={`group relative overflow-hidden cursor-pointer select-none border border-white/10 hover:border-cyan-400/60 transition-all duration-300 shadow-xl ${className}`}
        style={{
          width: '100%',
          height: typeof cardHeight === 'number' ? `${cardHeight}px` : cardHeight,
          borderRadius: `${borderRadius}px`,
          backgroundColor: cardBackgroundColor,
        }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onClick={() => setIsOpen(true)}
        whileTap={{ scale: 0.98 }}
      >
        {/* Member Image with smooth zoom */}
        <motion.div
          className="w-full h-full"
          animate={{ scale: isHovered ? 1.06 : 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src={imgSrc}
            alt={name}
            onError={() => {
              setImgSrc('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80');
            }}
            className="w-full h-full object-cover object-top block"
          />
        </motion.div>

        {/* Ambient Darkening Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#020713]/95 via-[#020713]/35 to-transparent pointer-events-none" />

        {/* Top-Right Expand Pill Icon */}
        <div className="absolute top-3 right-3 z-10">
          <motion.div
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-cyan-400 group-hover:text-slate-950 group-hover:border-cyan-300 transition-colors duration-300 shadow-lg"
            whileHover={{ scale: 1.1 }}
          >
            <ArrowUpRight size={14} />
          </motion.div>
        </div>

        {/* Card Labels (Bottom) */}
        <div
          className="absolute bottom-0 left-0 right-0 flex flex-col justify-end pointer-events-none z-10"
          style={{ padding: `${padding}px`, textAlign: cardTextAlign }}
        >
          <span className="text-[14px] sm:text-[15px] font-bold text-white leading-tight drop-shadow-md tracking-tight group-hover:text-cyan-200 transition-colors line-clamp-1">
            {name}
          </span>
          <span className="text-[10px] sm:text-[11px] font-semibold text-cyan-400 uppercase tracking-wider mt-1 drop-shadow line-clamp-1">
            {role}
          </span>
          {department && (
            <span className="text-[9.5px] sm:text-[10px] text-slate-300/80 line-clamp-1 mt-0.5">
              {department}
            </span>
          )}
        </div>
      </motion.div>

      {/* --- Slide-Out Drawer --- */}
      <Portal>
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Backdrop Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: overlayColor,
                  zIndex: 9998,
                  backdropFilter: 'blur(6px)',
                  WebkitBackdropFilter: 'blur(6px)',
                  cursor: 'pointer',
                }}
                onClick={() => setIsOpen(false)}
              />

              {/* Drawer Container */}
              <motion.div
                initial={{ x: drawerPosition === 'right' ? '100%' : '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: drawerPosition === 'right' ? '100%' : '-100%' }}
                transition={{ type: 'spring', damping: 32, stiffness: 320 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={drawerPosition === 'right' ? { left: 0, right: 0.4 } : { left: 0.4, right: 0 }}
                onDragEnd={(_, { offset, velocity }) => {
                  if (drawerPosition === 'right') {
                    if (offset.x > 90 || velocity.x > 90) setIsOpen(false);
                  } else {
                    if (offset.x < -90 || velocity.x < -90) setIsOpen(false);
                  }
                }}
                style={{
                  position: 'fixed',
                  top: 0,
                  right: drawerPosition === 'right' ? 0 : 'auto',
                  left: drawerPosition === 'left' ? 0 : 'auto',
                  bottom: 0,
                  width: '100%',
                  maxWidth: `${drawerWidth}px`,
                  backgroundColor: drawerBackgroundColor,
                  zIndex: 9999,
                  overflowY: 'auto',
                  boxShadow: '-12px 0 50px rgba(0, 0, 0, 0.65)',
                  borderLeft: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <motion.button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.25)' }}
                  whileTap={{ scale: 0.9 }}
                  style={{
                    position: 'absolute',
                    top: 18,
                    right: 18,
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 20,
                    color: '#fff',
                    backdropFilter: 'blur(10px)',
                    padding: 0,
                  }}
                  aria-label="Close profile drawer"
                >
                  <X size={18} />
                </motion.button>

                {/* Top Portrait Banner */}
                <div style={{ width: '100%', height: 280, flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
                  <img
                    src={imgSrc}
                    alt={name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: '55%',
                      background: `linear-gradient(to top, ${drawerBackgroundColor} 0%, transparent 100%)`,
                    }}
                  />
                </div>

                {/* Details Content */}
                <div
                  style={{
                    padding: '24px 32px 48px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 16,
                    textAlign: drawerTextAlign,
                  }}
                >
                  {/* Name & Role Header */}
                  <div>
                    <h2
                      style={{
                        fontSize: 26,
                        fontWeight: 700,
                        color: textColor,
                        margin: '0 0 6px 0',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.2,
                      }}
                    >
                      {name}
                    </h2>
                    <span
                      style={{
                        fontSize: 13.5,
                        fontWeight: 600,
                        color: roleColor,
                        display: 'block',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {role}
                    </span>
                    {department && (
                      <span
                        style={{
                          fontSize: 12.5,
                          color: 'rgba(255, 255, 255, 0.65)',
                          display: 'block',
                          marginTop: 4,
                          lineHeight: 1.4,
                        }}
                      >
                        {department}
                      </span>
                    )}
                  </div>

                  {/* Office, Phone, Email details */}
                  {(office || phone || email) && (
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '12px 18px',
                        fontSize: '12.5px',
                        color: 'rgba(255, 255, 255, 0.8)',
                        padding: '12px 0',
                        borderTop: `1px solid ${dividerColor}`,
                        borderBottom: `1px solid ${dividerColor}`,
                      }}
                    >
                      {office && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          <MapPin size={14} style={{ color: roleColor }} />
                          <span>{office}</span>
                        </span>
                      )}
                      {phone && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          <Phone size={14} style={{ color: roleColor }} />
                          <span>{phone}</span>
                        </span>
                      )}
                      {email && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          <Mail size={14} style={{ color: roleColor }} />
                          <a
                            href={`mailto:${email}`}
                            style={{ color: '#38bdf8', textDecoration: 'none' }}
                            onMouseOver={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                            onMouseOut={(e) => (e.currentTarget.style.textDecoration = 'none')}
                          >
                            {email}
                          </a>
                        </span>
                      )}
                    </div>
                  )}

                  {/* Research Focus Box */}
                  {focus && (
                    <div
                      style={{
                        borderLeft: `2px solid ${roleColor}`,
                        backgroundColor: 'rgba(0, 240, 255, 0.05)',
                        padding: '10px 14px',
                        borderRadius: '0 8px 8px 0',
                      }}
                    >
                      <div
                        style={{
                          fontSize: 10.5,
                          fontFamily: 'monospace',
                          fontWeight: 700,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color: roleColor,
                          marginBottom: 3,
                        }}
                      >
                        Research Focus
                      </div>
                      <div style={{ fontSize: 12.5, color: '#e2e8f0', lineHeight: 1.5 }}>
                        {focus}
                      </div>
                    </div>
                  )}

                  {/* Bio Narrative */}
                  {bio && (
                    <div style={{ marginTop: 4 }}>
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          color: 'rgba(255, 255, 255, 0.5)',
                          marginBottom: 6,
                        }}
                      >
                        Biography & Research
                      </div>
                      <p
                        style={{
                          fontSize: 13.5,
                          lineHeight: 1.7,
                          color: textColor,
                          opacity: 0.88,
                          margin: 0,
                          whiteSpace: 'pre-wrap',
                        }}
                      >
                        {bio}
                      </p>
                    </div>
                  )}

                  {/* Action / Social Buttons */}
                  {showSocialLinks && (
                    <div
                      style={{
                        display: 'flex',
                        gap: 10,
                        marginTop: 12,
                        flexWrap: 'wrap',
                      }}
                    >
                      {onViewPublications && (
                        <motion.button
                          type="button"
                          onClick={() => {
                            setIsOpen(false);
                            onViewPublications();
                          }}
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '8px 16px',
                            borderRadius: 8,
                            backgroundColor: '#00f0ff',
                            color: '#040b17',
                            fontSize: 12.5,
                            fontWeight: 700,
                            border: 'none',
                            cursor: 'pointer',
                          }}
                        >
                          <BookOpen size={15} />
                          <span>View Lab Publications</span>
                        </motion.button>
                      )}

                      {linkedinUrl && (
                        <motion.a
                          href={linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '8px 16px',
                            borderRadius: 8,
                            backgroundColor: socialIconBackgroundColor,
                            color: textColor,
                            fontSize: 12.5,
                            fontWeight: 600,
                            textDecoration: 'none',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                          }}
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                            <rect x="2" y="9" width="4" height="12" />
                            <circle cx="4" cy="4" r="2" />
                          </svg>
                          <span>LinkedIn</span>
                        </motion.a>
                      )}

                      {scholarUrl && (
                        <motion.a
                          href={scholarUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '8px 16px',
                            borderRadius: 8,
                            backgroundColor: socialIconBackgroundColor,
                            color: textColor,
                            fontSize: 12.5,
                            fontWeight: 600,
                            textDecoration: 'none',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                          }}
                        >
                          <GraduationCap size={16} style={{ color: roleColor }} />
                          <span>Google Scholar</span>
                        </motion.a>
                      )}

                      {effectiveEmailUrl && (
                        <motion.a
                          href={effectiveEmailUrl}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '8px 16px',
                            borderRadius: 8,
                            backgroundColor: 'rgba(0, 240, 255, 0.15)',
                            color: roleColor,
                            fontSize: 12.5,
                            fontWeight: 600,
                            textDecoration: 'none',
                            border: '1px solid rgba(0, 240, 255, 0.3)',
                          }}
                        >
                          <Mail size={15} />
                          <span>Send Email</span>
                        </motion.a>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </Portal>
    </>
  );
};

export default TeamCardDrawer;
