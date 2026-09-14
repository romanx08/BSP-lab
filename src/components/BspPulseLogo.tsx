import React from 'react';

interface BspPulseLogoProps {
  size?: number;
  className?: string;
}

export const BspPulseLogo: React.FC<BspPulseLogoProps> = ({
  size = 32,
  className = '',
}) => {
  return (
    <img
      src="/images/bsp-pulse-logo.png?v=2"
      alt="BSPLab Pulse Logo"
      style={{ width: `${size}px`, height: `${size}px` }}
      className={`object-contain drop-shadow-[0_0_8px_rgba(254,76,11,0.4)] transition-transform duration-300 ${className}`}
    />
  );
};
