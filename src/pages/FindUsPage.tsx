/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  Navigation,
  Compass,
  Maximize2,
  Minimize2,
  Mail,
} from 'lucide-react';
import { PageId } from '../types';
import { OptimizedImage } from '../components/ui/optimized-image';
import { HeroSequence, ScrollReveal, heroItemVariants, EDITORIAL_EASE, MOTION_DURATIONS } from '../lib/motion';

interface FindUsPageProps {
  onNavigate: (page: PageId) => void;
}

export const FindUsPage: React.FC<FindUsPageProps> = ({ onNavigate }) => {
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [isMapExpanded, setIsMapExpanded] = useState(false);
  const [directionsImageFailed, setDirectionsImageFailed] = useState(false);

  const handleCopy = async (text: string, label: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
    } catch {
      // Fallback ignored
    }
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const latitude = '31.263221';
  const longitude = '34.803450';
  const fullAddress =
    'Biomedical Signal Processing Laboratory (BSPLab), Building 64 Room 101, Marcus Family Campus, Ben-Gurion University of the Negev, P.O. Box 653, Beer-Sheva 8410501, Israel';

  return (
    <div className="page-wrapper subpage-wrapper">
      <div className="subpage-content">
        {/* Choreographed Editorial Hero Sequence */}
        <HeroSequence>
          {/* Breadcrumb Header */}
          <motion.div variants={heroItemVariants} className="subpage-breadcrumb-row">
            <button className="breadcrumb-back-btn" onClick={() => onNavigate('home')}>
              <ArrowLeft size={14} />
              <span>Home</span>
            </button>
            <span className="breadcrumb-divider">/</span>
            <span className="breadcrumb-current">Find Us</span>
          </motion.div>

          {/* Hero Banner */}
          <motion.div variants={heroItemVariants} className="subpage-hero" style={{ marginBottom: '36px', maxWidth: '880px' }}>
            <h1 className="subpage-title" style={{ marginBottom: '18px', lineHeight: 1.18 }}>
              Visit the Biomedical Signal Processing Lab
            </h1>
            <p
              style={{
                fontSize: '16.5px',
                lineHeight: 1.7,
                color: 'var(--text-secondary)',
                maxWidth: '800px',
              }}
            >
              We are located at the <strong>Marcus Family campus</strong> of Ben-Gurion University of the Negev,
              in Be&apos;er Sheva. On campus, you can find us in <strong>Building 64, Room 101</strong>.
            </p>
          </motion.div>
        </HeroSequence>

        {/* Interactive Google Map with Clean Links & Seamless Integration */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: MOTION_DURATIONS.medium, ease: EDITORIAL_EASE }}
          style={{ marginBottom: '56px' }}
        >
          {/* Header Row: Minimal typographic links, no pill buttons */}
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              marginBottom: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <span style={{ fontSize: '15px', fontWeight: 500, color: 'var(--text-primary)' }}>
                Marcus Family Campus • Building 64
              </span>
              <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                {latitude}, {longitude}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="findus-link"
              >
                <span>Google Maps</span>
                <ExternalLink size={12} />
              </a>
              <a
                href={`https://waze.com/ul?ll=${latitude},${longitude}&navigate=yes`}
                target="_blank"
                rel="noopener noreferrer"
                className="findus-link"
              >
                <span>Waze</span>
                <Navigation size={12} />
              </a>
            </div>
          </div>

          {/* Embedded Map: Soft 10px rounded corners, isolated stacking context below navbar */}
          <div
            style={{
              position: 'relative',
              zIndex: 1,
              isolation: 'isolate',
              width: '100%',
              height: '420px',
              borderRadius: '10px',
              overflow: 'hidden',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
            }}
          >
            <iframe
              title="BSPLab Location at BGU Building 64"
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block' }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${latitude},${longitude}&hl=en&z=17&output=embed`}
            />
          </div>
        </motion.div>

        {/* Minimalist Contact Blocks: Borderless 2-Column Typographic Layout */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: MOTION_DURATIONS.medium, ease: EDITORIAL_EASE }}
          style={{
            marginBottom: '56px',
            paddingBottom: '48px',
            borderBottom: '1px solid var(--border-color)',
          }}
        >
          <div className="findus-grid-2col">
            {/* Column 1: Campus & Building Location */}
            <div>
              <div
                style={{
                  fontSize: '13px',
                  color: 'var(--text-muted)',
                  marginBottom: '8px',
                  fontWeight: 500,
                }}
              >
                Campus &amp; Building Location
              </div>
              <h2
                style={{
                  fontSize: '23px',
                  fontWeight: 500,
                  color: 'var(--text-primary)',
                  margin: '0 0 16px 0',
                  letterSpacing: '-0.01em',
                }}
              >
                Building 64, Room 101
              </h2>

              <div
                style={{
                  fontSize: '14.5px',
                  lineHeight: 1.7,
                  color: 'var(--text-secondary)',
                  marginBottom: '22px',
                }}
              >
                <p style={{ margin: '0 0 8px 0', color: 'var(--text-primary)', fontWeight: 500 }}>
                  Marcus Family Campus • Ben-Gurion University of the Negev
                </p>
                <p style={{ margin: '0 0 4px 0' }}>• Main Laboratory: Building 64, Room 101</p>
                <p style={{ margin: '0 0 4px 0' }}>• Graduate Students Office: Building 64, Room 103</p>
                <p style={{ margin: '0 0 12px 0' }}>• Prof. Yaniv Zigel (Director): Building 64, Room 104</p>
                <p style={{ margin: '0 0 3px 0' }}>Department of Biomedical Engineering</p>
                <p style={{ margin: 0 }}>P.O. Box 653, Beer-Sheva 8410501, Israel</p>
              </div>

              {/* Clean Typographic Action Links */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => handleCopy(fullAddress, 'address')}
                  className={`findus-link ${copiedText === 'address' ? 'findus-link-copied' : ''}`}
                >
                  {copiedText === 'address' ? <Check size={13} color="#16a34a" /> : <Copy size={13} />}
                  <span>{copiedText === 'address' ? 'Address Copied' : 'Copy Full Address'}</span>
                </button>

                <button
                  onClick={() => handleCopy(`${latitude}, ${longitude}`, 'coords')}
                  className={`findus-link ${copiedText === 'coords' ? 'findus-link-copied' : ''}`}
                >
                  {copiedText === 'coords' ? <Check size={13} color="#16a34a" /> : <Compass size={13} />}
                  <span>{copiedText === 'coords' ? 'Coordinates Copied' : 'Copy Coordinates'}</span>
                </button>
              </div>
            </div>

            {/* Column 2: Laboratory Inquiries & Direct Contacts */}
            <div>
              <div
                style={{
                  fontSize: '13px',
                  color: 'var(--text-muted)',
                  marginBottom: '8px',
                  fontWeight: 500,
                }}
              >
                Laboratory Inquiries
              </div>
              <h2
                style={{
                  fontSize: '23px',
                  fontWeight: 500,
                  color: 'var(--text-primary)',
                  margin: '0 0 16px 0',
                  letterSpacing: '-0.01em',
                }}
              >
                Prof. Yaniv Zigel
              </h2>

              <div
                style={{
                  fontSize: '14.5px',
                  lineHeight: 1.7,
                  color: 'var(--text-secondary)',
                  marginBottom: '22px',
                }}
              >
                <p style={{ margin: '0 0 10px 0' }}>Director, Biomedical Signal Processing Lab</p>
                <p style={{ margin: '0 0 5px 0' }}>
                  <span style={{ color: 'var(--text-muted)', marginRight: '6px' }}>Email:</span>
                  <a
                    href="mailto:yaniv@bgu.ac.il"
                    style={{
                      color: 'var(--text-primary)',
                      textDecoration: 'underline',
                      textUnderlineOffset: '3px',
                    }}
                  >
                    yaniv@bgu.ac.il
                  </a>
                </p>
                <p style={{ margin: '0 0 5px 0' }}>
                  <span style={{ color: 'var(--text-muted)', marginRight: '6px' }}>Director Office Phone:</span>
                  <a href="tel:086428372" style={{ color: 'var(--text-primary)', textDecoration: 'none', whiteSpace: 'nowrap' }}>
                    08-6428372
                  </a>{' '}
                  <span style={{ fontSize: '12.5px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                    (Intl: +972-8-6428372)
                  </span>
                </p>
                <p style={{ margin: '0 0 5px 0' }}>
                  <span style={{ color: 'var(--text-muted)', marginRight: '6px' }}>Student Lab Office:</span>
                  <span style={{ color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>08-6428374</span>{' '}
                  <span style={{ fontSize: '12.5px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                    (Intl: +972-8-6428374)
                  </span>
                </p>
                <p style={{ margin: 0 }}>
                  <span style={{ color: 'var(--text-muted)', marginRight: '6px' }}>Hours:</span>
                  <span style={{ color: 'var(--text-primary)' }}>Sun – Thu: 09:00 – 17:30 (Visits by Appointment)</span>
                </p>
              </div>

              {/* Clean Typographic Action Links */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
                <a
                  href="mailto:yaniv@bgu.ac.il?subject=Inquiry%20regarding%20BSPLab%20Visit"
                  className="findus-link"
                >
                  <Mail size={13} />
                  <span>Contact Prof. Zigel</span>
                </a>

                <a
                  href="https://bsplab.weebly.com/find-us.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="findus-link"
                >
                  <span>Original Find Us Page</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Driving & Guest Parking Directions Section (Editorial Layout, No Cards) */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: MOTION_DURATIONS.medium, ease: EDITORIAL_EASE }}
          style={{
            marginBottom: '56px',
            paddingBottom: '48px',
            borderBottom: '1px solid var(--border-color)',
          }}
        >
          <h2
            style={{
              fontSize: '23px',
              fontWeight: 500,
              color: 'var(--text-primary)',
              margin: '0 0 10px 0',
              letterSpacing: '-0.01em',
            }}
          >
            Visiting by Car &amp; Guest Parking
          </h2>

          <p
            style={{
              fontSize: '15px',
              lineHeight: 1.68,
              color: 'var(--text-secondary)',
              margin: '0 0 28px 0',
              maxWidth: '820px',
            }}
          >
            If you are coming to visit us by car, visitor parking is available near <strong>Ramot Gate</strong> (across the railroad) or adjacent to <strong>Building 90</strong>. Below are the walking directions and campus pathway routes from these parking locations to Building 64.
          </p>

          {/* Two Parking Options: Spacious borderless 2-column typographic layout */}
          <div className="findus-grid-2col" style={{ marginBottom: '36px' }}>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, color: 'var(--text-primary)', margin: '0 0 8px 0' }}>
                1. Ramot Gate Guest Parking
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                Located across the railroad near Ramot Gate. Park your vehicle in the designated visitor lot, cross the pedestrian railroad bridge, enter through the campus pedestrian gate, and follow the marked pathway southwest directly toward <strong>Building 64</strong>.
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, color: 'var(--text-primary)', margin: '0 0 8px 0' }}>
                2. Guest Parking Near Building 90
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                Located adjacent to Building 90. Park in the visitor parking area and follow the campus walkway past the central engineering quad straight east to <strong>Building 64</strong>.
              </p>
            </div>
          </div>

          {/* Directions Map: Seamless integration into white background, 8px rounded corners, strictly no borders or shadows */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '14px',
                flexWrap: 'wrap',
                gap: '8px',
              }}
            >
              <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                Walking routes from parking lots to Building 64
              </span>
              <button
                type="button"
                onClick={() => setIsMapExpanded(!isMapExpanded)}
                className="findus-link"
              >
                {isMapExpanded ? <Minimize2 size={13} aria-hidden="true" /> : <Maximize2 size={13} aria-hidden="true" />}
                <span>{isMapExpanded ? 'Collapse Map' : 'Expand High-Res Map'}</span>
              </button>
            </div>

            <div
              style={{
                width: '100%',
                overflow: 'hidden',
                borderRadius: '10px',
                border: '1px solid var(--border-color)',
                maxHeight: isMapExpanded ? 'none' : '540px',
                transition: 'max-height 0.3s ease',
              }}
            >
              <OptimizedImage
                src="/images/bgu-building-64-directions.png"
                fallbackSrc="https://bsplab.weebly.com/uploads/5/4/8/6/54864235/5896195_orig.png"
                alt="Directions from guest parking near Ramot Gate and Building 90 to Building 64"
                containerClassName="w-full rounded-lg overflow-hidden bg-[var(--bg-card)]"
                className="w-full h-auto rounded-lg block object-contain"
              />
            </div>
            <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', margin: '12px 0 0 0' }}>
              Campus map showing red walking routes from Ramot Gate &amp; Building 90 parking lots directly to Building 64, Room 101.
            </p>
          </div>
        </motion.section>

        {/* Travel Options (Train & Campus Navigation) */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: MOTION_DURATIONS.medium, ease: EDITORIAL_EASE }}
          style={{ marginBottom: '56px' }}
        >
          <h2
            style={{
              fontSize: '23px',
              fontWeight: 500,
              color: 'var(--text-primary)',
              marginBottom: '24px',
              letterSpacing: '-0.01em',
            }}
          >
            Arriving by Public Transit
          </h2>

          <div className="findus-grid-3col">
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, color: 'var(--text-primary)', margin: '0 0 8px 0' }}>
                By Train (Direct Access)
              </h3>
              <p style={{ fontSize: '14px', lineHeight: 1.65, color: 'var(--text-secondary)', margin: 0 }}>
                Frequent direct Israel Railways trains run from Tel Aviv (Savidor / HaShalom / HaHagana) and Ben-Gurion Airport directly to <strong>Be&apos;er Sheva North &apos;Universita&apos; Station</strong>. A dedicated pedestrian skybridge connects the train platform directly into the Marcus Family campus.
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, color: 'var(--text-primary)', margin: '0 0 8px 0' }}>
                From Train to Building 64
              </h3>
              <p style={{ fontSize: '14px', lineHeight: 1.65, color: 'var(--text-secondary)', margin: 0 }}>
                After exiting the train skybridge onto campus, pass through the security turnstiles and walk southwest along the pedestrian pathways for approximately 4–5 minutes until reaching <strong>Building 64</strong>.
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, color: 'var(--text-primary)', margin: '0 0 8px 0' }}>
                Inside Building 64
              </h3>
              <p style={{ fontSize: '14px', lineHeight: 1.65, color: 'var(--text-secondary)', margin: 0 }}>
                Once inside Building 64, the Biomedical Signal Processing Laboratory is on the first floor. Proceed down the corridor to find Room 101 (Main Lab), Room 103 (Students), and Room 104 (Prof. Zigel).
              </p>
            </div>
          </div>
        </motion.section>

        {/* Footer Navigation */}
        <div className="subpage-footer-nav">
          <button className="subpage-prev-btn" onClick={() => onNavigate('media')}>
            <ArrowLeft size={16} />
            <span>In The Media</span>
          </button>
          <button className="subpage-next-btn" onClick={() => onNavigate('home')}>
            <span>Return to Home</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

