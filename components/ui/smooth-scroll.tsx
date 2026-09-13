'use client';
import { ReactLenis } from 'lenis/react';
import React, { forwardRef } from 'react';
import { ArrowDown, ArrowUp, ChevronRight, Activity, HeartPulse, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { CardDecorator } from '@/components/ui/features-1';

export interface SmoothScrollProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'default' | 'lab';
  onNavigate?: (page: any) => void;
}

const Component = forwardRef<HTMLElement, SmoothScrollProps>(({ variant = 'default', onNavigate, ...props }, ref) => {
  if (variant === 'lab') {
    return (
      <ReactLenis root>
        <main ref={ref} {...props} className="relative w-full bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
          <article>
            {/* Section 1: Intro / Lab Overview (Compatible with Light & Dark Mode) */}
            <section className="min-h-screen w-full bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col items-center justify-center sticky top-0 px-6 py-20 z-10 transition-colors duration-300">
              <div className="max-w-4xl mx-auto text-center flex flex-col items-center justify-center w-full" style={{ textAlign: 'center' }}>
                <p className="text-xs uppercase tracking-[0.25em] text-[var(--text-muted)] font-medium mb-6 text-center" style={{ textAlign: 'center' }}>
                  Biomedical Signal Processing Research Lab
                </p>

                <h2 className="text-4xl sm:text-6xl md:text-7xl font-light tracking-tight text-[var(--text-primary)] leading-[118%] mb-8 sm:mb-10 text-center" style={{ textAlign: 'center' }}>
                  Pioneering Next-Gen <br className="hidden sm:inline" />
                  <span className="font-semibold text-[var(--text-primary)]">
                    Clinical Signal Intelligence
                  </span>
                </h2>

                <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed mb-14 sm:mb-16 font-normal text-center" style={{ textAlign: 'center' }}>
                  Advancing computer-based diagnostic systems, physiological waveform decoding, and non-contact ambient patient monitoring.
                </p>

                <div className="flex flex-col items-center justify-center gap-3 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">
                  <span className="text-[11px] tracking-[0.2em] uppercase font-medium text-center" style={{ textAlign: 'center' }}>Scroll to explore vision</span>
                  <ArrowDown size={16} className="animate-bounce text-[var(--text-primary)]" />
                </div>
              </div>
            </section>

            {/* Section 2: Vision of the Lab (Tactile Elevated Card in Light & Dark Mode) */}
            <section className="bg-[var(--bg-card)] text-[var(--text-primary)] flex flex-col items-center justify-center min-h-screen sticky top-0 rounded-t-3xl shadow-[0_-24px_50px_rgba(0,0,0,0.06)] dark:shadow-[0_-24px_60px_rgba(0,0,0,0.5)] overflow-hidden px-6 py-16 sm:py-20 z-20 border-t border-[var(--border-color)] transition-colors duration-300">
              <div className="max-w-4xl mx-auto w-full text-center flex flex-col items-center justify-center" style={{ textAlign: 'center' }}>
                {/* Vision Heading & Centered Paragraph */}
                <div className="text-center mb-8 sm:mb-10 flex flex-col items-center justify-center w-full" style={{ textAlign: 'center' }}>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--text-muted)] mb-3 text-center" style={{ textAlign: 'center' }}>
                    Our Vision
                  </p>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[var(--text-primary)] leading-[118%] mb-4 sm:mb-5 text-center" style={{ textAlign: 'center' }}>
                    Turning Complex Bio-Signals <br className="hidden sm:inline" />
                    Into Clinical Decisions
                  </h2>
                  <p className="text-[var(--text-secondary)] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed text-center" style={{ textAlign: 'center' }}>
                    Revolutionizing medical diagnostics through mathematical signal modeling, advanced acoustic processing, and physiological machine learning—enabling automated, accurate detection of conditions outside hospital walls.
                  </p>
                </div>

                {/* 3 Core Pillars - Refined, compact cards with equal spacing and fixed icons */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 w-full items-stretch text-center" style={{ textAlign: 'center' }}>
                  <Card className="group flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-5 sm:p-6 text-center shadow-xs hover:border-[var(--border-strong)] transition-all duration-200 h-full">
                    <CardHeader className="p-0 pb-3 flex flex-col items-center text-center">
                      <CardDecorator className="mb-3">
                        <Activity className="size-5 text-[var(--text-primary)]" strokeWidth={2} aria-hidden />
                      </CardDecorator>

                      <h3 className="font-semibold text-[15px] sm:text-base text-[var(--text-primary)] tracking-tight">
                        Sleep &amp; Acoustic Diagnostics
                      </h3>
                    </CardHeader>

                    <CardContent className="p-0 flex-1 flex items-center justify-center">
                      <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                        Pioneering non-contact audio analysis of snoring and breathing sounds to accurately screen for Obstructive Sleep Apnea (OSA) without full-night polysomnography wires.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="group flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-5 sm:p-6 text-center shadow-xs hover:border-[var(--border-strong)] transition-all duration-200 h-full">
                    <CardHeader className="p-0 pb-3 flex flex-col items-center text-center">
                      <CardDecorator className="mb-3">
                        <HeartPulse className="size-5 text-[var(--text-primary)]" strokeWidth={2} aria-hidden />
                      </CardDecorator>

                      <h3 className="font-semibold text-[15px] sm:text-base text-[var(--text-primary)] tracking-tight">
                        Cardiac &amp; Voice Biomarkers
                      </h3>
                    </CardHeader>

                    <CardContent className="p-0 flex-1 flex items-center justify-center">
                      <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                        Decoding micro-fluctuations in ECG morphology and speech phonation patterns to forecast heart failure exacerbation, arrhythmias, and neurological disorders.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="group flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-5 sm:p-6 text-center shadow-xs hover:border-[var(--border-strong)] transition-all duration-200 h-full">
                    <CardHeader className="p-0 pb-3 flex flex-col items-center text-center">
                      <CardDecorator className="mb-3">
                        <Sparkles className="size-5 text-[var(--text-primary)]" strokeWidth={2} aria-hidden />
                      </CardDecorator>

                      <h3 className="font-semibold text-[15px] sm:text-base text-[var(--text-primary)] tracking-tight">
                        Powered By AI &amp; Sensing
                      </h3>
                    </CardHeader>

                    <CardContent className="p-0 flex-1 flex items-center justify-center">
                      <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                        Continuous vital sign tracking using optical, RF radar, and passive room sensors that protect vulnerable patients seamlessly without wearable attachments.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>

            {/* Section 3: Overall Lab Description & Direct Actions (Spacious & Centered) */}
            <section className="min-h-screen w-full bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col items-center justify-center sticky top-0 px-6 py-20 z-30 rounded-t-3xl border-t border-[var(--border-color)] shadow-[0_-24px_50px_rgba(0,0,0,0.08)] dark:shadow-[0_-24px_60px_rgba(0,0,0,0.6)] transition-colors duration-300">
              <div className="max-w-4xl mx-auto text-center flex flex-col items-center justify-center px-4 w-full" style={{ textAlign: 'center' }}>
                <p className="text-xs uppercase tracking-[0.25em] text-[var(--text-muted)] font-medium mb-6 text-center" style={{ textAlign: 'center' }}>
                  About BSPLab • Ben-Gurion University of the Negev
                </p>

                <h2 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-tight text-[var(--text-primary)] leading-[118%] mb-8 sm:mb-10 text-center" style={{ textAlign: 'center' }}>
                  Where Signal Processing <br className="hidden sm:inline" />
                  <span className="font-semibold text-[var(--text-primary)]">Meets Clinical Practice</span>
                </h2>

                {/* Spaced out from title above and from buttons below */}
                <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed mb-12 sm:mb-16 font-normal text-center" style={{ textAlign: 'center' }}>
                  Led by <strong>Prof. Yaniv Zigel</strong> in the Department of Biomedical Engineering, our interdisciplinary team works hand-in-hand with clinical teams at Soroka University Medical Center to take algorithms from mathematical derivation to clinical trials and real-world deployment.
                </p>

                {onNavigate && (
                  <div className="flex flex-wrap items-center justify-center gap-5 mb-14">
                    <button
                      type="button"
                      onClick={() => onNavigate('research')}
                      className="btn-primary"
                    >
                      <span className="mr-2">Explore 8 Research Directions</span>
                      <ChevronRight size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('people')}
                      className="btn-secondary"
                    >
                      <span>Meet The Team &amp; Alumni</span>
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] text-xs uppercase tracking-[0.15em] font-medium transition-colors cursor-pointer"
                >
                  <ArrowUp size={14} />
                  <span>Back to top</span>
                </button>
              </div>
            </section>
          </article>
        </main>
      </ReactLenis>
    );
  }

  // Default verbatim component (Fully light & dark mode compatible)
  return (
    <ReactLenis root>
      <main ref={ref} {...props} className="bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
        <article>
          <section className="text-[var(--text-primary)] h-screen w-full bg-[var(--bg-primary)] grid place-content-center sticky top-0 transition-colors duration-300">
            <h1 className="2xl:text-7xl text-6xl px-8 font-light text-center tracking-tight leading-[120%] text-[var(--text-primary)]" style={{ textAlign: 'center' }}>
              Clinical Signal Intelligence <br />
              <span className="font-semibold">Scroll to explore</span>
            </h1>
          </section>

          <section className="bg-[var(--bg-card)] text-[var(--text-primary)] grid place-content-center h-screen sticky top-0 rounded-t-3xl overflow-hidden border-t border-[var(--border-color)] shadow-[0_-24px_50px_rgba(0,0,0,0.06)] dark:shadow-[0_-24px_60px_rgba(0,0,0,0.5)] transition-colors duration-300">
            <h1 className="2xl:text-7xl text-4xl px-8 font-semibold text-center tracking-tight leading-[120%] text-[var(--text-primary)]" style={{ textAlign: 'center' }}>
              Mathematical Rigor.<br />Real-World Healthcare.
            </h1>
          </section>

          <section className="text-[var(--text-primary)] h-screen w-full bg-[var(--bg-primary)] grid place-content-center sticky top-0 rounded-t-3xl border-t border-[var(--border-color)] shadow-[0_-24px_50px_rgba(0,0,0,0.08)] dark:shadow-[0_-24px_60px_rgba(0,0,0,0.6)] transition-colors duration-300">
            <h1 className="2xl:text-7xl text-5xl px-8 font-semibold text-center tracking-tight leading-[120%] text-[var(--text-primary)]" style={{ textAlign: 'center' }}>
              BSPLab • Ben-Gurion University
            </h1>
          </section>
        </article>
      </main>
    </ReactLenis>
  );
});

Component.displayName = 'Component';

export default Component;
