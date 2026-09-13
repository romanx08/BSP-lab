/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, HTMLMotionProps, Variants } from 'motion/react';

// ============================================================================
// 1. TIMING & EASING SCALES
// ============================================================================

/**
 * Global Editorial Easing: Custom cubic-bezier with immediate start and smooth,
 * organic deceleration. Avoids bouncy springs or robotic linear transitions.
 */
export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;
export const easeTransition = EDITORIAL_EASE;

/**
 * Timing Tiers:
 * - FAST (150–220ms): Micro-interactions, button hover/press, arrow shifts
 * - MEDIUM (350–500ms): Section reveals, navigation drawer, tab switches
 * - SLOW (600–800ms): Hero entrances, primary editorial imagery
 * - 900ms+: Almost never used
 */
export const MOTION_DURATIONS = {
  micro: 0.18, // 180ms
  fast: 0.22,  // 220ms
  medium: 0.42, // 420ms
  slow: 0.68,  // 680ms
  hero: 0.75,  // 750ms
} as const;

// ============================================================================
// 2. GLOBAL PAGE VARIANTS (Fast, mostly opacity, max 8px settle)
// ============================================================================

export const pageVariants: Variants = {
  initial: {
    opacity: 0,
    y: 8,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.24,
      ease: EDITORIAL_EASE,
    },
  },
  exit: {
    opacity: 0,
    pointerEvents: 'none' as const,
    transition: {
      duration: 0.16,
      ease: EDITORIAL_EASE,
    },
  },
};

// ============================================================================
// 3. HERO SEQUENCE VARIANTS (Choreographed Editorial Header)
// ============================================================================

export const heroContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATIONS.slow,
      ease: EDITORIAL_EASE,
    },
  },
};

// ============================================================================
// 4. SECTION SCROLL REVEAL VARIANTS
// ============================================================================

export const sectionRevealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATIONS.medium,
      ease: EDITORIAL_EASE,
    },
  },
};

export const staggeredGroupVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.02,
    },
  },
};

export const staggeredItemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATIONS.medium,
      ease: EDITORIAL_EASE,
    },
  },
};

// ============================================================================
// 5. NAVIGATION DRAWER VARIANTS
// ============================================================================

export const drawerPanelVariants: Variants = {
  closed: {
    x: '-100%',
    transition: {
      duration: 0.32,
      ease: EDITORIAL_EASE,
    },
  },
  open: {
    x: 0,
    transition: {
      duration: 0.38,
      ease: EDITORIAL_EASE,
    },
  },
};

export const navListVariants: Variants = {
  closed: { opacity: 0 },
  open: {
    opacity: 1,
    transition: {
      staggerChildren: 0.035,
      delayChildren: 0.1,
    },
  },
};

export const navItemVariants: Variants = {
  closed: { opacity: 0, x: -10 },
  open: {
    opacity: 1,
    x: 0,
    transition: {
      duration: MOTION_DURATIONS.medium,
      ease: EDITORIAL_EASE,
    },
  },
};

// ============================================================================
// 6. REUSABLE MOTION COMPONENTS
// ============================================================================

export interface ScrollRevealProps extends HTMLMotionProps<'div'> {
  delay?: number;
  threshold?: number;
  asSection?: boolean;
}

/**
 * ScrollReveal: Wraps any section or visual group to trigger a smooth, once-only
 * upward reveal when scrolled into view.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  delay = 0,
  className = '',
  asSection = false,
  style,
  ...props
}) => {
  const Component = asSection ? motion.section : motion.div;

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: MOTION_DURATIONS.medium,
            delay,
            ease: EDITORIAL_EASE,
          },
        },
      }}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </Component>
  );
};

/**
 * HeroSequence: Container that choreographs editorial hero elements
 * (breadcrumb -> title -> lead description -> CTA / tabs).
 */
export interface HeroSequenceProps extends HTMLMotionProps<'div'> {}

export const HeroSequence: React.FC<HeroSequenceProps> = ({
  children,
  className = '',
  style,
  ...props
}) => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={heroContainerVariants}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  );
};
