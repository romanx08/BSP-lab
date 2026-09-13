import React from 'react';

interface BguLogoProps {
  size?: number;
  className?: string;
}

export const BguLogo: React.FC<BguLogoProps> = ({ size = 38, className = '' }) => {
  // Exact flame paths extracted from Ben-Gurion University monument vector geometry
  const p70 = "m 129.10581,13.227879 c 0,0 -0.93594,0.374335 -1.49877,0.748671 -0.84424,0.561661 -2.06159,1.497657 -2.06159,1.497657 0.84424,-3.182324 0.93594,-6.9263098 -1.49876,-9.0791327 4.59116,-6e-7 4.59116,-6e-7 4.59116,-6e-7 -0.0949,2.6209794 -10e-6,4.5864773 0.46796,6.8328053";
  const p68 = "m 129.57379,6.3950735 c 3.93663,-5e-7 3.93663,-5e-7 3.93663,-5e-7 -1.0308,2.0593185 -0.9391,4.773487 -0.0949,6.92631 1.3122,2.714484 5.15398,4.305646 5.05912,7.768801 -0.18656,4.679982 -4.77773,9.079134 -8.61951,11.232589 2.81099,-5.4296 -12.64781,-12.075078 -0.46795,-18.252403 0,0 0.37628,0.935997 0.65453,1.497342 0.28141,0.561661 0.84424,1.310647 0.84424,1.310647 -7.30729,3.369335 0.74937,8.236642 0.18654,13.384464 1.78018,-1.965498 4.59116,-6.083819 4.30975,-8.891808 -0.28141,-2.807989 -2.90267,-3.931311 -4.30974,-5.990313 -1.49876,-2.152823 -1.78017,-5.9903136 -1.49875,-8.9856285";
  const p66 = "m 138.85097,6.3950723 c -3.0007,1.6849834 -2.71929,4.9608127 -0.93911,7.4879707 -2.0616,1.029502 -2.0616,1.029502 -2.0616,1.029502 -2.62126,-1.778172 -2.80781,-6.177323 -1.12248,-8.5174722 z";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 500 500"
      className={className}
      aria-label="Ben-Gurion University of the Negev Emblem"
      style={{ display: 'block', flexShrink: 0 }}
      shapeRendering="geometricPrecision"
    >
      {/* Outer circular badge: subtle muted border, no bright neon glow */}
      <circle cx="250" cy="250" r="236" fill="#04142b" stroke="rgba(111, 156, 175, 0.28)" strokeWidth="12" />

      {/* Inner solid circular field: understated institutional dark navy */}
      <circle cx="250" cy="250" r="180" fill="#071e3d" />

      {/* Center Flame Symbol: refined warm off-white / silver */}
      <g transform="translate(250, 250) scale(10, -10) translate(-131.45, -18.75)">
        <path d={p70} fill="#cbd5e1" stroke="none" />
        <path d={p68} fill="#cbd5e1" stroke="none" />
        <path d={p66} fill="#cbd5e1" stroke="none" />
      </g>
    </svg>
  );
};
