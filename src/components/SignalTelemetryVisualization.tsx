import React from 'react';

interface SignalTelemetryProps {
  topicId: string;
}

export const SignalTelemetryVisualization: React.FC<SignalTelemetryProps> = ({ topicId }) => {
  if (topicId === 'autism-speech') {
    return (
      <div className="space-y-2 py-4">
        <div className="flex items-baseline justify-between text-xs text-white/50 pb-1">
          <span className="font-serif italic text-white/70">
            Acoustic Signal Telemetry — Clinical Speech Waveform &amp; Fundamental Pitch Contour (F₀)
          </span>
          <span className="font-mono text-[11px] text-white/40">
            Schematic Illustration • Clinical ADOS-2 Audio Analysis
          </span>
        </div>

        <div className="w-full bg-[#020817] border border-white/[0.08] p-4 sm:p-5 rounded-sm">
          <svg
            viewBox="0 0 800 240"
            className="w-full h-auto text-white"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Acoustic speech waveform and pitch contour telemetry"
          >
            {/* Background Grid Lines (Whisper-thin hairlines) */}
            <line x1="60" y1="20" x2="780" y2="20" stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
            <line x1="60" y1="65" x2="780" y2="65" stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
            <line x1="60" y1="110" x2="780" y2="110" stroke="rgba(255,255,255,0.08)" />
            <line x1="60" y1="155" x2="780" y2="155" stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
            <line x1="60" y1="200" x2="780" y2="200" stroke="rgba(255,255,255,0.08)" />

            {/* Time vertical markers */}
            <line x1="60" y1="15" x2="60" y2="205" stroke="rgba(255,255,255,0.06)" />
            <line x1="240" y1="15" x2="240" y2="205" stroke="rgba(255,255,255,0.04)" strokeDasharray="2 2" />
            <line x1="420" y1="15" x2="420" y2="205" stroke="rgba(255,255,255,0.04)" strokeDasharray="2 2" />
            <line x1="600" y1="15" x2="600" y2="205" stroke="rgba(255,255,255,0.04)" strokeDasharray="2 2" />
            <line x1="780" y1="15" x2="780" y2="205" stroke="rgba(255,255,255,0.06)" />

            {/* Axis Labels */}
            <text x="52" y="24" textAnchor="end" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="monospace">+1.0</text>
            <text x="52" y="68" textAnchor="end" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="monospace">s(t)</text>
            <text x="52" y="113" textAnchor="end" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="monospace">-1.0</text>
            <text x="52" y="160" textAnchor="end" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="monospace">350Hz</text>
            <text x="52" y="203" textAnchor="end" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="monospace">F₀</text>

            {/* Track 1: Speech Acoustic Pressure Waveform s(t) */}
            <path
              d="M 60 65 
                 Q 80 65, 95 65 
                 Q 105 30, 115 95 
                 Q 125 40, 135 88 
                 Q 145 25, 155 105 
                 Q 165 35, 175 90 
                 Q 185 50, 195 78 
                 Q 205 60, 220 65 
                 L 270 65 
                 Q 280 45, 290 85 
                 Q 300 20, 310 110 
                 Q 320 30, 330 98 
                 Q 340 38, 350 92 
                 Q 360 48, 370 80 
                 Q 380 60, 400 65 
                 L 470 65 
                 Q 485 52, 495 78 
                 Q 505 35, 515 95 
                 Q 525 22, 535 108 
                 Q 545 32, 555 96 
                 Q 565 42, 575 88 
                 Q 585 55, 595 74 
                 Q 605 62, 625 65 
                 L 690 65 
                 Q 700 40, 710 90 
                 Q 720 28, 730 102 
                 Q 740 45, 750 85 
                 Q 760 60, 780 65"
              stroke="rgba(255, 255, 255, 0.75)"
              strokeWidth="1.25"
              fill="none"
              strokeLinejoin="round"
            />

            {/* Track 2: Extracted Fundamental Frequency (F0 Pitch Contour) */}
            <path
              d="M 95 185 
                 C 130 145, 160 170, 205 152 
                 M 275 168 
                 C 310 135, 340 162, 385 148 
                 M 480 180 
                 C 515 138, 545 165, 605 142 
                 M 695 172 
                 C 725 140, 750 160, 775 150"
              stroke="#6F9CAF"
              strokeWidth="1.75"
              strokeLinecap="round"
              fill="none"
            />

            {/* Scientific Callout Annotations */}
            <g>
              {/* Vocalization Burst 1 */}
              <rect x="95" y="16" width="115" height="14" fill="rgba(255,255,255,0.06)" rx="1" />
              <text x="100" y="27" fill="rgba(255,255,255,0.6)" fontSize="9" fontFamily="monospace">
                Vocal Segment 01
              </text>

              {/* Pitch Instability Marker */}
              <circle cx="310" cy="135" r="3" fill="#6F9CAF" />
              <line x1="310" y1="135" x2="310" y2="120" stroke="rgba(111, 156, 175, 0.5)" strokeWidth="0.75" />
              <text x="315" y="123" fill="#8EAFBF" fontSize="9" fontFamily="monospace">
                ΔF₀ Pitch Variation (ASD Marker)
              </text>

              {/* Turn-Taking Silence Gap */}
              <line x1="400" y1="75" x2="470" y2="75" stroke="rgba(255,255,255,0.3)" strokeWidth="0.75" />
              <text x="408" y="87" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">
                Pause Δt: 580ms
              </text>
            </g>

            {/* Time Axis Labels at Bottom */}
            <text x="60" y="222" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="monospace">0.0s</text>
            <text x="240" y="222" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="monospace">0.8s</text>
            <text x="420" y="222" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="monospace">1.6s</text>
            <text x="600" y="222" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="monospace">2.4s</text>
            <text x="780" y="222" textAnchor="end" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="monospace">3.2s</text>
          </svg>

          {/* Quiet Methodological Annotation Below Signal */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 mt-3 border-t border-white/[0.06] text-[11px] text-white/50">
            <div>
              <span className="font-mono text-white/35 block uppercase tracking-wider text-[10px]">Acoustic Features</span>
              60 extracted prosodic metrics: F₀ variance, jitter, shimmer, formant ratios.
            </div>
            <div>
              <span className="font-mono text-white/35 block uppercase tracking-wider text-[10px]">Neural Regression</span>
              CNN trained directly on acoustic spectrograms; RMSE 4.65 vs ADOS scores.
            </div>
            <div>
              <span className="font-mono text-white/35 block uppercase tracking-wider text-[10px]">Speech Enhancement</span>
              Multi-channel dereverberation applied to clean clinical playroom acoustics.
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (topicId === 'sleep-research') {
    return (
      <div className="space-y-2 py-4">
        <div className="flex items-baseline justify-between text-xs text-white/50 pb-1">
          <span className="font-serif italic text-white/70">
            Acoustic Telemetry — Nocturnal Tracheal Snore Audio &amp; In-Lab Polysomnography Validation
          </span>
          <span className="font-mono text-[11px] text-white/40">
            Soroka Sleep-Wake Disorders Unit • Gold Standard PSG Sync
          </span>
        </div>

        <div className="w-full bg-[#020817] border border-white/[0.08] p-4 sm:p-5 rounded-sm">
          <svg
            viewBox="0 0 800 200"
            className="w-full h-auto text-white"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Nocturnal tracheal snore acoustic waveform and SpO2 telemetry"
          >
            {/* Grid Lines */}
            <line x1="60" y1="20" x2="780" y2="20" stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
            <line x1="60" y1="70" x2="780" y2="70" stroke="rgba(255,255,255,0.08)" />
            <line x1="60" y1="120" x2="780" y2="120" stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
            <line x1="60" y1="170" x2="780" y2="170" stroke="rgba(255,255,255,0.08)" />

            <text x="52" y="74" textAnchor="end" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="monospace">Snore</text>
            <text x="52" y="174" textAnchor="end" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="monospace">SpO₂</text>

            {/* Tracheal Snore Acoustic Bursts */}
            <path
              d="M 60 70 
                 L 120 70 
                 Q 130 35, 140 105 
                 Q 150 25, 160 115 
                 Q 170 45, 180 95 
                 L 280 70 
                 Q 290 30, 300 110 
                 Q 310 20, 320 120 
                 Q 330 40, 340 100 
                 L 440 70 
                 L 580 70 
                 Q 590 32, 600 108 
                 Q 610 22, 620 118 
                 Q 630 42, 640 98 
                 L 780 70"
              stroke="rgba(255, 255, 255, 0.75)"
              strokeWidth="1.2"
              fill="none"
            />

            {/* SpO2 Desaturation Curve */}
            <path
              d="M 60 145 
                 L 300 145 
                 C 340 145, 380 185, 430 185 
                 C 470 185, 500 145, 540 145 
                 L 780 145"
              stroke="#6F9CAF"
              strokeWidth="1.6"
              fill="none"
            />

            <text x="440" y="196" fill="#8EAFBF" fontSize="9" fontFamily="monospace">
              Apnea Event: SpO₂ Desaturation to 84% (AHI Event Detected)
            </text>
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 mt-3 border-t border-white/[0.06] text-[11px] text-white/50">
            <div>
              <span className="font-mono text-white/35 block uppercase tracking-wider text-[10px]">Acoustic Beamforming</span>
              Contactless microphone array eliminates uncomfortable electrode wiring.
            </div>
            <div>
              <span className="font-mono text-white/35 block uppercase tracking-wider text-[10px]">Clinical Correlation</span>
              Snore spectral features match in-lab PSG Apnea-Hypopnea Index (AHI).
            </div>
            <div>
              <span className="font-mono text-white/35 block uppercase tracking-wider text-[10px]">Hospital Validation</span>
              Evaluated on 250 overnight PSG studies at Soroka Medical Center (Scientific Reports, 2018).
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (topicId === 'heart-ecg') {
    return (
      <div className="space-y-2 py-4">
        <div className="flex items-baseline justify-between text-xs text-white/50 pb-1">
          <span className="font-serif italic text-white/70">
            Electrophysiology Telemetry — 12-Lead ECG Signal Separation &amp; P-Wave Morphology
          </span>
          <span className="font-mono text-[11px] text-white/40">
            Fs = 1000 Hz • Lead II Rhythm Strip • Atrial Activity Extraction
          </span>
        </div>

        <div className="w-full bg-[#020817] border border-white/[0.08] p-4 sm:p-5 rounded-sm">
          <svg
            viewBox="0 0 800 180"
            className="w-full h-auto text-white"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="ECG physiological rhythm strip and P-wave extraction"
          >
            <line x1="60" y1="30" x2="780" y2="30" stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
            <line x1="60" y1="90" x2="780" y2="90" stroke="rgba(255,255,255,0.08)" />
            <line x1="60" y1="150" x2="780" y2="150" stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />

            <text x="52" y="94" textAnchor="end" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="monospace">ECG</text>

            {/* Standard 12-lead ECG Beat Trace with highlighted P-wave */}
            <path
              d="M 60 90 
                 L 110 90 
                 Q 125 78, 140 90 
                 L 155 90 
                 L 165 102 
                 L 175 22 
                 L 185 118 
                 L 195 90 
                 L 220 90 
                 Q 245 68, 270 90 
                 L 350 90 
                 Q 365 78, 380 90 
                 L 395 90 
                 L 405 102 
                 L 415 22 
                 L 425 118 
                 L 435 90 
                 L 460 90 
                 Q 485 68, 510 90 
                 L 590 90 
                 Q 605 78, 620 90 
                 L 635 90 
                 L 645 102 
                 L 655 22 
                 L 665 118 
                 L 675 90 
                 L 700 90 
                 Q 725 68, 750 90 
                 L 780 90"
              stroke="rgba(255, 255, 255, 0.75)"
              strokeWidth="1.25"
              fill="none"
            />

            {/* Annotated P-Wave Feature Window */}
            <rect x="115" y="70" width="30" height="28" fill="rgba(111, 156, 175, 0.12)" stroke="rgba(111, 156, 175, 0.4)" strokeWidth="0.75" />
            <text x="123" y="62" fill="#8EAFBF" fontSize="9" fontFamily="monospace">
              P-Wave
            </text>

            <text x="175" y="16" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">
              QRS Complex
            </text>
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 mt-3 border-t border-white/[0.06] text-[11px] text-white/50">
            <div>
              <span className="font-mono text-white/35 block uppercase tracking-wider text-[10px]">Atrial Separation</span>
              Extracts subtle atrial repolarization hidden beneath high-amplitude QRS waves.
            </div>
            <div>
              <span className="font-mono text-white/35 block uppercase tracking-wider text-[10px]">Arrhythmia Detection</span>
              Atrial fibrillation &amp; flutter early warning via P-wave morphology shifts.
            </div>
            <div>
              <span className="font-mono text-white/35 block uppercase tracking-wider text-[10px]">Clinical Accuracy</span>
              Validated against invasive catheterization electrograms at Soroka Cardiology.
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Fallback for other topics: General physiological signal telemetry
  return (
    <div className="space-y-2 py-4">
      <div className="flex items-baseline justify-between text-xs text-white/50 pb-1">
        <span className="font-serif italic text-white/70">
          Physiological Signal Acquisition &amp; Mathematical Processing Trace
        </span>
        <span className="font-mono text-[11px] text-white/40">
          Biomedical Signal Processing Laboratory • Soroka Clinical Telemetry
        </span>
      </div>

      <div className="w-full bg-[#020817] border border-white/[0.08] p-4 sm:p-5 rounded-sm">
        <svg
          viewBox="0 0 800 140"
          className="w-full h-auto text-white"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Physiological waveform telemetry"
        >
          <line x1="60" y1="20" x2="780" y2="20" stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
          <line x1="60" y1="70" x2="780" y2="70" stroke="rgba(255,255,255,0.08)" />
          <line x1="60" y1="120" x2="780" y2="120" stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />

          <text x="52" y="74" textAnchor="end" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="monospace">x(t)</text>

          <path
            d="M 60 70 
               Q 100 30, 140 70 
               Q 180 110, 220 70 
               Q 260 20, 300 70 
               Q 340 120, 380 70 
               Q 420 40, 460 70 
               Q 500 100, 540 70 
               Q 580 15, 620 70 
               Q 660 125, 700 70 
               L 780 70"
            stroke="rgba(255, 255, 255, 0.75)"
            strokeWidth="1.2"
            fill="none"
          />
        </svg>

        <div className="pt-3 mt-3 border-t border-white/[0.06] text-[11px] text-white/50 flex flex-wrap justify-between gap-2">
          <span>Mathematical signal modeling, non-stationary filtering, and pattern recognition.</span>
          <span className="font-mono text-white/35">BGU Biomedical Engineering</span>
        </div>
      </div>
    </div>
  );
};

export default SignalTelemetryVisualization;
