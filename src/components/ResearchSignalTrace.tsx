/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Normalized 25-point SVG paths (viewBox 0 0 160 28) representing each study's real signal modality.
 * All paths share identical command structure (M + 24 L segments) so Framer Motion morphs cleanly
 * between modalities with zero jump or idle loop noise.
 */
const MODALITY_PATHS: Record<string, string> = {
  'autism-speech':
    'M 0 14 L 8 14 L 15 11 L 22 17 L 29 7 L 36 21 L 43 9 L 50 18 L 57 14 L 65 14 L 72 10 L 79 19 L 86 5 L 93 23 L 100 8 L 107 19 L 114 12 L 121 15 L 128 14 L 136 11 L 143 17 L 150 13 L 155 14 L 160 14',
  'sleep-research':
    'M 0 16 L 8 15 L 16 12 L 24 8 L 32 6 L 40 9 L 48 15 L 56 19 L 64 20 L 72 18 L 80 14 L 88 10 L 96 7 L 104 6 L 112 9 L 120 14 L 128 18 L 136 20 L 144 19 L 150 17 L 154 16 L 157 16 L 159 16 L 160 16',
  'breast-cancer-dbt':
    'M 0 21 L 10 21 L 20 20 L 30 19 L 40 17 L 50 15 L 60 12 L 68 8 L 75 5 L 82 5 L 89 8 L 97 12 L 106 15 L 116 17 L 126 19 L 136 20 L 144 21 L 149 21 L 152 21 L 155 21 L 157 21 L 158 21 L 159 21 L 160 21',
  'heart-ecg':
    'M 0 17 L 14 17 L 20 14 L 26 17 L 34 17 L 38 20 L 43 3 L 48 24 L 53 17 L 62 17 L 70 12 L 78 17 L 94 17 L 100 14 L 106 17 L 114 17 L 118 20 L 123 3 L 128 24 L 133 17 L 142 17 L 149 12 L 155 17 L 160 17',
  'respiratory-cough':
    'M 0 14 L 12 14 L 18 14 L 23 4 L 28 24 L 33 6 L 38 22 L 43 9 L 48 19 L 54 12 L 60 16 L 68 14 L 82 14 L 88 14 L 93 5 L 98 23 L 103 8 L 108 20 L 114 10 L 120 18 L 126 12 L 134 15 L 146 14 L 160 14',
};

const MODALITY_LABELS: Record<string, string> = {
  'autism-speech': 'Speech prosody',
  'sleep-research': 'Nocturnal acoustics',
  'breast-cancer-dbt': '3D slice profile',
  'heart-ecg': 'Surface ECG',
  'respiratory-cough': 'Cough burst',
};

export interface ResearchSignalTraceProps {
  activeTopicId: string;
  className?: string;
}

/**
 * Quiet physiological waveform trace that morphs strictly in response
 * to the study currently hovered or scrolled into view.
 */
export const ResearchSignalTrace: React.FC<ResearchSignalTraceProps> = ({
  activeTopicId,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const pathD = MODALITY_PATHS[activeTopicId] || MODALITY_PATHS['autism-speech'];
  const modalityLabel = MODALITY_LABELS[activeTopicId] || 'Biosignal';

  return (
    <div
      className={`inline-flex items-center gap-3 select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        width="124"
        height="24"
        viewBox="0 0 160 28"
        fill="none"
        className="overflow-visible shrink-0"
      >
        <line
          x1="0"
          y1="14"
          x2="160"
          y2="14"
          stroke="rgba(111, 156, 175, 0.16)"
          strokeWidth="1"
        />
        <motion.path
          d={pathD}
          stroke="#8EAFBF"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ d: pathD }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.48, ease: EDITORIAL_EASE }
          }
        />
      </svg>
      <span className="text-[12px] text-[#94a3b8] whitespace-nowrap min-w-[116px]">
        {modalityLabel}
      </span>
    </div>
  );
};
