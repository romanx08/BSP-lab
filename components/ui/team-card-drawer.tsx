"use client";

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone, MapPin, GraduationCap, ArrowUpRight, BookOpen, ExternalLink } from 'lucide-react';

export interface TeamMemberContent {
  image: {
    src: string;
    alt?: string;
  };
  name: string;
  role: string;
  degreeBadge?: string;
  department?: string;
  office?: string;
  phone?: string;
  email?: string;
  focus?: string;
  shortBio?: string;
  bio?: string;
  tags?: string[];
}

export interface TeamCardSettings {
  layoutVariant?: 'featured' | 'standard';
  cardBackgroundColor?: string;
  cardTextAlign?: 'left' | 'center' | 'right';
  borderRadius?: number;
  padding?: number;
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
    degreeBadge,
    department,
    office,
    phone,
    email,
    focus,
    shortBio,
    bio = '',
    tags = [],
  }: TeamMemberContent = content;

  const {
    layoutVariant = 'standard',
    cardBackgroundColor = '#071226',
    borderRadius = 14,
    className = '',
  }: TeamCardSettings = cardSettings;

  const {
    drawerPosition = 'right',
    drawerWidth = 500,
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

  const isFeatured = layoutVariant === 'featured';

  return (
    <>
      {/* --- The Trigger Card --- */}
      <motion.div
        className={`group relative overflow-hidden cursor-pointer select-none border border-white/10 hover:border-cyan-400/50 transition-all duration-300 shadow-xl ${className}`}
        style={{
          width: '100%',
          borderRadius: `${borderRadius}px`,
          backgroundColor: cardBackgroundColor,
        }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onClick={() => setIsOpen(true)}
        whileTap={{ scale: 0.99 }}
      >
        {isFeatured ? (
          /* ========================================================================= */
          /* FEATURED OVERSIZED HERO CARD (HEAD OF LAB / PI)                           */
          /* ========================================================================= */
          <div className="flex flex-col md:flex-row items-stretch">
            {/* Portrait Image Container */}
            <div className="relative w-full md:w-[280px] lg:w-[320px] min-h-[300px] md:min-h-[360px] overflow-hidden flex-shrink-0 bg-slate-950">
              <motion.div
                className="w-full h-full"
                animate={{ scale: isHovered ? 1.05 : 1 }}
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
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-[#071226]/30 to-[#071226] pointer-events-none" />
              
              {/* Expand badge overlay */}
              <div className="absolute top-3 left-3 z-10">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-mono font-semibold bg-cyan-950/80 text-cyan-300 border border-cyan-400/40 backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  PI &amp; DIRECTOR
                </span>
              </div>
            </div>

            {/* Content & Metadata Area */}
            <div className="flex-1 p-6 md:p-8 flex flex-col justify-between relative">
              {/* Top Row: Degree badge & Drawer expand button */}
              <div>
                <div className="flex items-start justify-between gap-4 mb-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                    {degreeBadge || role}
                  </span>
                  <motion.div
                    className="w-8 h-8 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-slate-300 group-hover:bg-cyan-400 group-hover:text-slate-950 group-hover:border-cyan-300 transition-colors shadow"
                    whileHover={{ scale: 1.1 }}
                    title="View Full Profile Drawer"
                  >
                    <ArrowUpRight size={15} />
                  </motion.div>
                </div>

                {/* Name */}
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight group-hover:text-cyan-200 transition-colors leading-tight">
                  {name}
                </h3>
                <div className="text-xs sm:text-sm font-semibold text-cyan-300/90 mt-1 uppercase tracking-wide">
                  {role}
                </div>
                {department && (
                  <div className="text-xs text-slate-400 mt-1">
                    {department}
                  </div>
                )}

                {/* Office & Contact Strip */}
                {(office || phone || email) && (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300 mt-3 pt-3 border-t border-white/10">
                    {office && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={13} className="text-cyan-400" />
                        <span>{office}</span>
                      </span>
                    )}
                    {phone && (
                      <span className="inline-flex items-center gap-1.5">
                        <Phone size={13} className="text-cyan-400" />
                        <span>{phone}</span>
                      </span>
                    )}
                    {email && (
                      <span className="inline-flex items-center gap-1.5">
                        <Mail size={13} className="text-cyan-400" />
                        <span className="text-sky-300">{email}</span>
                      </span>
                    )}
                  </div>
                )}

                {/* Short Bio Synopsis */}
                {shortBio && (
                  <p className="text-xs sm:text-sm text-slate-300/95 leading-relaxed mt-3.5 mb-4">
                    {shortBio}
                  </p>
                )}

                {/* Discipline Tags */}
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 my-3">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium bg-cyan-950/50 text-cyan-300 border border-cyan-800/40 px-2.5 py-0.5 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 mt-2 border-t border-white/10">
                {/* Direct Action Icons */}
                <div className="flex items-center gap-2 flex-wrap">
                  {scholarUrl && (
                    <a
                      href={scholarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/15 border border-white/15 text-white text-xs font-medium transition-colors"
                      title="Google Scholar Profile"
                    >
                      <GraduationCap size={14} className="text-cyan-400" />
                      <span>Scholar</span>
                      <ExternalLink size={11} className="text-slate-400" />
                    </a>
                  )}

                  {linkedinUrl && (
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/15 border border-white/15 text-white text-xs font-medium transition-colors"
                      title="LinkedIn Profile"
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                      <span>LinkedIn</span>
                    </a>
                  )}

                  {effectiveEmailUrl && (
                    <a
                      href={effectiveEmailUrl}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/15 border border-white/15 text-white text-xs font-medium transition-colors"
                      title="Send Direct Email"
                    >
                      <Mail size={13} className="text-cyan-400" />
                      <span>Email</span>
                    </a>
                  )}

                  {onViewPublications && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewPublications();
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-cyan-400/20 hover:bg-cyan-400/30 border border-cyan-400/40 text-cyan-300 text-xs font-semibold transition-colors cursor-pointer"
                      title="Browse Lab Publications"
                    >
                      <BookOpen size={13} />
                      <span>Publications</span>
                    </button>
                  )}
                </div>

                {/* Open Full Profile Drawer Prompt */}
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 group-hover:text-cyan-300 transition-colors">
                  <span>View Full Profile</span>
                  <ArrowUpRight size={13} />
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ========================================================================= */
          /* STANDARD HIGH-FIDELITY CARD (PH.D., M.SC., B.SC.)                         */
          /* ========================================================================= */
          <div className="flex flex-col sm:flex-row items-stretch h-full">
            {/* Portrait Image (Split Left on sm screens) */}
            <div className="relative w-full sm:w-[170px] md:w-[190px] min-h-[220px] sm:min-h-[260px] overflow-hidden flex-shrink-0 bg-slate-950">
              <motion.div
                className="w-full h-full"
                animate={{ scale: isHovered ? 1.05 : 1 }}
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
              <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-transparent via-[#071226]/20 to-[#071226] pointer-events-none" />
              
              {/* Expand pill button */}
              <div className="absolute top-3 right-3 sm:hidden z-10">
                <div className="w-7 h-7 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white">
                  <ArrowUpRight size={13} />
                </div>
              </div>
            </div>

            {/* Content Body */}
            <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
              <div>
                {/* Degree Tier Label */}
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-semibold line-clamp-1">
                    {degreeBadge || role}
                  </span>
                  <div className="hidden sm:flex w-6 h-6 rounded-full bg-white/5 border border-white/10 items-center justify-center text-slate-400 group-hover:bg-cyan-400 group-hover:text-slate-950 group-hover:border-cyan-300 transition-colors shadow">
                    <ArrowUpRight size={13} />
                  </div>
                </div>

                {/* Name */}
                <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-cyan-200 transition-colors leading-tight">
                  {name}
                </h4>
                <div className="text-xs font-semibold text-cyan-300/80 mt-0.5 uppercase tracking-wide line-clamp-1">
                  {role}
                </div>
                {department && (
                  <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                    {department}
                  </div>
                )}

                {/* Short Bio Synopsis */}
                {shortBio && (
                  <p className="text-xs text-slate-300/90 leading-relaxed mt-2.5 line-clamp-3">
                    {shortBio}
                  </p>
                )}

                {/* Discipline Tags */}
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10.5px] font-medium bg-cyan-950/40 text-cyan-300/90 border border-cyan-800/30 px-2 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom Social & Detail Row */}
              <div className="flex items-center justify-between gap-2 pt-3.5 mt-3 border-t border-white/10">
                <div className="flex items-center gap-2">
                  {linkedinUrl && (
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-1.5 rounded-md bg-white/5 hover:bg-white/15 border border-white/15 text-slate-300 hover:text-white transition-colors"
                      title="LinkedIn Profile"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </a>
                  )}

                  {effectiveEmailUrl && (
                    <a
                      href={effectiveEmailUrl}
                      onClick={(e) => e.stopPropagation()}
                      className="p-1.5 rounded-md bg-white/5 hover:bg-white/15 border border-white/15 text-slate-300 hover:text-white transition-colors"
                      title="Send Direct Email"
                    >
                      <Mail size={12} className="text-cyan-400" />
                    </a>
                  )}

                  {office && (
                    <span className="text-[11px] text-slate-400 inline-flex items-center gap-1">
                      <MapPin size={11} className="text-cyan-400" />
                      <span className="line-clamp-1">{office}</span>
                    </span>
                  )}
                </div>

                <span className="text-[11.5px] font-semibold text-cyan-400 group-hover:text-cyan-300 transition-colors">
                  View Profile &rarr;
                </span>
              </div>
            </div>
          </div>
        )}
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
                        Biography &amp; Research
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

                  {/* Discipline Tags in Drawer */}
                  {tags.length > 0 && (
                    <div>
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
                        Key Disciplines &amp; Methodologies
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            style={{
                              fontSize: 11,
                              backgroundColor: 'rgba(0, 240, 255, 0.08)',
                              color: '#67e8f9',
                              border: '1px solid rgba(0, 240, 255, 0.25)',
                              padding: '3px 8px',
                              borderRadius: 4,
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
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
