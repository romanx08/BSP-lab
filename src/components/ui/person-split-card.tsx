"use client";

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone, MapPin, GraduationCap, ArrowUpRight, BookOpen, ExternalLink } from 'lucide-react';

export interface PersonSocialLinks {
  linkedinUrl?: string;
  scholarUrl?: string;
  emailUrl?: string;
  onViewPublications?: () => void;
}

export interface PersonSplitCardProps {
  key?: React.Key;
  tag: string;
  description: string;
  name: string;
  role: string;
  department?: string;
  image: string;
  office?: string;
  phone?: string;
  email?: string;
  bio?: string;
  focus?: string;
  socialLinks?: PersonSocialLinks;
}

export const PersonSplitCard: React.FC<PersonSplitCardProps> = ({
  tag,
  description,
  name,
  role,
  department,
  image,
  office,
  phone,
  email,
  bio,
  focus,
  socialLinks = {},
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [imgSrc, setImgSrc] = useState(image);

  useEffect(() => {
    setImgSrc(image);
  }, [image]);

  // Body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.documentElement.classList.add('modal-open');
    } else {
      document.documentElement.classList.remove('modal-open');
    }
    return () => {
      document.documentElement.classList.remove('modal-open');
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

  const { linkedinUrl, scholarUrl, emailUrl, onViewPublications }: PersonSocialLinks = socialLinks || {};
  const effectiveEmail = emailUrl || (email ? `mailto:${email}` : undefined);

  return (
    <>
      {/* --- Full-Width Person Row (Sitting directly on background, no card/border) --- */}
      <div
        role="button"
        tabIndex={0}
        aria-label={`View full profile of ${name}`}
        className="w-full relative py-6 sm:py-8 md:py-10 transition-colors group cursor-pointer rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#010a1a]"
        onClick={() => setIsOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsOpen(true);
          }
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 md:gap-14 lg:gap-16 items-center">
          {/* Left: Text Content */}
          <div className="space-y-5 md:space-y-6">
            {/* Degree / Institution Tag */}
            <div className="inline-flex items-center gap-2.5 text-xs tracking-[0.2em] uppercase text-slate-400 font-mono">
              <span className="w-8 h-px bg-slate-500/50" />
              <span>{tag}</span>
            </div>

            {/* Prominent Name & Credentials */}
            <div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight group-hover:text-slate-100 transition-colors leading-tight">
                {name}
              </h3>
              <p className="text-sm sm:text-base text-slate-400 font-medium mt-1">
                {role} {department ? `• ${department}` : ''}
              </p>
            </div>

            {/* Short Description of what they do (No quotes!) */}
            <p className="text-base sm:text-lg md:text-[20px] font-light leading-[1.5] text-slate-200/90 tracking-normal max-w-2xl">
              {description}
            </p>

            {/* Direct Actions & Drawer Link */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {scholarUrl && (
                <a
                  href={scholarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/15 border border-white/15 text-white text-xs font-medium transition-colors"
                  title="Google Scholar Profile"
                >
                  <GraduationCap size={14} className="text-slate-300" />
                  <span>Scholar</span>
                  <ExternalLink size={10} className="text-slate-400" />
                </a>
              )}

              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-2 rounded-md bg-white/5 hover:bg-white/15 border border-white/15 text-slate-300 hover:text-white transition-colors"
                  title="LinkedIn Profile"
                  aria-label={`${name} LinkedIn Profile`}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              )}

              {effectiveEmail && (
                <a
                  href={effectiveEmail}
                  onClick={(e) => e.stopPropagation()}
                  className="p-2 rounded-md bg-white/5 hover:bg-white/15 border border-white/15 text-slate-300 hover:text-white transition-colors"
                  title="Send Email"
                  aria-label={`Email ${name}`}
                >
                  <Mail size={13} className="text-slate-300" aria-hidden="true" />
                </a>
              )}

              {onViewPublications && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onViewPublications();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition-colors cursor-pointer"
                  title="Browse Lab Publications"
                >
                  <BookOpen size={13} aria-hidden="true" />
                  <span>Publications</span>
                </button>
              )}

              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 group-hover:text-white transition-colors ml-1 whitespace-nowrap shrink-0">
                <span>View Full Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Right: Larger Portrait */}
          <div className="relative w-52 h-68 sm:w-60 sm:h-80 md:w-68 md:h-88 lg:w-72 lg:h-92 flex-shrink-0 mx-auto md:mx-0">
            <div className="w-full h-full rounded-2xl overflow-hidden border border-white/15 group-hover:border-white/30 shadow-2xl transition-all duration-300 bg-slate-950">
              <img
                src={imgSrc}
                alt={name}
                onError={() => {
                  setImgSrc('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80');
                }}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </div>
          </div>
        </div>
      </div>

      {/* --- Slide-Out Profile Drawer --- */}
      {typeof document !== 'undefined' && createPortal(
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
                  backgroundColor: 'rgba(0, 0, 0, 0.75)',
                  zIndex: 9998,
                  backdropFilter: 'blur(6px)',
                  WebkitBackdropFilter: 'blur(6px)',
                  cursor: 'pointer',
                }}
                onClick={() => setIsOpen(false)}
              />

              {/* Drawer Container */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 32, stiffness: 320 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={{ left: 0, right: 0.4 }}
                onDragEnd={(_, { offset, velocity }) => {
                  if (offset.x > 90 || velocity.x > 90) setIsOpen(false);
                }}
                style={{
                  position: 'fixed',
                  top: 0,
                  right: 0,
                  bottom: 0,
                  width: '100%',
                  maxWidth: '500px',
                  backgroundColor: '#040b17',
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
                      background: 'linear-gradient(to top, #040b17 0%, transparent 100%)',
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
                    textAlign: 'left',
                  }}
                >
                  {/* Name & Role Header */}
                  <div>
                    <h2
                      style={{
                        fontSize: 26,
                        fontWeight: 700,
                        color: '#f8fafc',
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
                        color: '#94a3b8',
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
                        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                      }}
                    >
                      {office && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          <MapPin size={14} style={{ color: '#94a3b8' }} />
                          <span>{office}</span>
                        </span>
                      )}
                      {phone && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          <Phone size={14} style={{ color: '#94a3b8' }} />
                          <span>{phone}</span>
                        </span>
                      )}
                      {email && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          <Mail size={14} style={{ color: '#94a3b8' }} />
                          <a
                            href={`mailto:${email}`}
                            style={{ color: '#93c5fd', textDecoration: 'none' }}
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
                        borderLeft: '2px solid rgba(255, 255, 255, 0.35)',
                        backgroundColor: 'rgba(255, 255, 255, 0.04)',
                        padding: '12px 14px',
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
                          color: '#cbd5e1',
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
                          color: '#f8fafc',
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
                          backgroundColor: '#ffffff',
                          color: '#090d16',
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
                          backgroundColor: 'rgba(255, 255, 255, 0.08)',
                          color: '#f8fafc',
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
                          backgroundColor: 'rgba(255, 255, 255, 0.08)',
                          color: '#f8fafc',
                          fontSize: 12.5,
                          fontWeight: 600,
                          textDecoration: 'none',
                          border: '1px solid rgba(255, 255, 255, 0.15)',
                        }}
                      >
                        <GraduationCap size={16} style={{ color: '#cbd5e1' }} />
                        <span>Google Scholar</span>
                      </motion.a>
                    )}

                    {effectiveEmail && (
                      <motion.a
                        href={effectiveEmail}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 8,
                          padding: '8px 16px',
                          borderRadius: 8,
                          backgroundColor: 'rgba(255, 255, 255, 0.1)',
                          color: '#ffffff',
                          fontSize: 12.5,
                          fontWeight: 600,
                          textDecoration: 'none',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                        }}
                      >
                        <Mail size={15} />
                        <span>Send Email</span>
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};

export default PersonSplitCard;
