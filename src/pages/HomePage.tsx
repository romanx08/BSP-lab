/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { PageId } from '../types';
import SmoothScroll from '../components/ui/smooth-scroll';
import { EDITORIAL_EASE, easeTransition } from '../lib/motion';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      // Guarantee silent playback across all browsers & WebKit/Safari policies
      video.defaultMuted = true;
      video.muted = true;
      video.volume = 0;
      
      // Slow down the video for a smooth, cinematic background pace
      const applySlowPlayback = () => {
        video.playbackRate = 0.6;
      };
      
      applySlowPlayback();
      video.addEventListener('play', applySlowPlayback);
      video.addEventListener('loadedmetadata', applySlowPlayback);

      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          // Autoplay policy fallback: muted autoplay will succeed upon interaction
          console.warn('Background video autoplay note:', err);
        });
      }

      return () => {
        video.removeEventListener('play', applySlowPlayback);
        video.removeEventListener('loadedmetadata', applySlowPlayback);
      };
    }
  }, []);

  const scrollToContent = () => {
    const el = document.getElementById('ethos-section') || document.getElementById('lab-vision-scroll-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="page-wrapper home-page-wrapper">
      {/* 1. Full-Screen Hero Viewport */}
      <section className="relative w-full h-screen min-h-[600px] flex flex-col justify-between overflow-hidden">
        {/* Full-Screen Background Video (No sound) */}
        <motion.div
          id="video-background-wrapper"
          className="video-wrapper"
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.01 }}
          transition={{ duration: 1.5, ease: easeTransition }}
        >
          <video
            ref={videoRef}
            id="hero-bg-video"
            className="video-element"
            autoPlay
            muted
            playsInline
            loop
            poster="/hero-poster.jpg"
            disablePictureInPicture
            controls={false}
            aria-hidden="true"
          >
            <source src="/hero-biomedical-equalizer.mp4" type="video/mp4" />
          </video>
        </motion.div>

        {/* Spacer to push footer to bottom */}
        <div style={{ flex: 1 }} />

        {/* 2. Footer Content (pinned to bottom of hero, over gradient) */}
        <motion.footer
          id="footer-section"
          className="footer-container"
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.65, ease: EDITORIAL_EASE }}
        >
          <div className="footer-inner flex justify-between items-end">
            {/* Left Block */}
            <div className="footer-left">
              {/* Subtitle Line */}
              <motion.div
                id="footer-subtitle"
                className="subtitle-row"
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.18, duration: 0.65, ease: EDITORIAL_EASE }}
              >
                <span className="subtitle-text">Ben Gurion University of the Negev</span>
              </motion.div>

              {/* Heading */}
              <motion.h1
                id="footer-heading"
                className="hero-heading"
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.28, duration: 0.72, ease: EDITORIAL_EASE }}
              >
                <span className="heading-line">The Biomedical Signal</span>
                <span className="heading-line">Processing Research Lab</span>
              </motion.h1>

              {/* Buttons */}
              <motion.div
                id="footer-buttons"
                className="footer-buttons"
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.42, duration: 0.65, ease: EDITORIAL_EASE }}
              >
                <button
                  id="btn-our-research"
                  className="btn-primary"
                  onClick={() => onNavigate('research')}
                >
                  <span>Our Research</span>
                  <ArrowRight size={14} className="ml-1.5" />
                </button>
                <button
                  id="btn-publications"
                  className="btn-secondary"
                  onClick={() => onNavigate('publications')}
                >
                  <span>Publications</span>
                </button>
              </motion.div>
            </div>

            {/* Right Block: Scroll Indicator */}
            <div className="flex flex-col items-end">
              <motion.button
                type="button"
                onClick={scrollToContent}
                className="group hidden lg:flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--text-primary)] pb-3 transition-colors pointer-events-auto cursor-pointer"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.65, ease: EDITORIAL_EASE }}
              >
                <span>Scroll to Explore Research</span>
                <ChevronDown size={16} className="text-[#6F9CAF] group-hover:translate-y-1 transition-transform duration-200" />
              </motion.button>
            </div>
          </div>
        </motion.footer>
      </section>

      {/* 3. Smooth-Scroll Animation with Vision & Overall Description */}
      <div id="lab-vision-scroll-section" className="relative w-full bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
        <SmoothScroll variant="lab" onNavigate={onNavigate} />
      </div>
    </div>
  );
};
