/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';

export interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackSrc?: string;
  containerClassName?: string;
  skeletonClassName?: string;
  priority?: boolean;
  variant?: 'default' | 'editorial';
  interactive?: boolean;
  onLoaded?: () => void;
  onFailed?: () => void;
}

/**
 * Optimizes Unsplash and external image URLs for fast web delivery
 */
export function getOptimizedImageUrl(url: string, width = 800, quality = 75): string {
  if (!url) return '';
  if (url.includes('images.unsplash.com')) {
    try {
      const parsed = new URL(url);
      parsed.searchParams.set('auto', 'format');
      parsed.searchParams.set('fit', 'crop');
      if (!parsed.searchParams.has('w') || parseInt(parsed.searchParams.get('w') || '1200', 10) > width) {
        parsed.searchParams.set('w', width.toString());
      }
      parsed.searchParams.set('q', quality.toString());
      return parsed.toString();
    } catch {
      return url;
    }
  }
  return url;
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  fallbackSrc,
  className = '',
  containerClassName = '',
  skeletonClassName = '',
  priority = false,
  variant = 'default',
  interactive = false,
  loading,
  decoding = 'async',
  style,
  onLoaded,
  onFailed,
  onError,
  onLoad,
  ...props
}) => {
  const [currentSrc, setCurrentSrc] = useState<string>(() => getOptimizedImageUrl(src));
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Synchronize when src prop changes
  useEffect(() => {
    const optimized = getOptimizedImageUrl(src);
    setCurrentSrc(optimized);
    setIsLoaded(false);
    setHasError(false);
  }, [src]);

  // Check if image is already cached by the browser
  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
      onLoaded?.();
    }
  }, [currentSrc, onLoaded]);

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setIsLoaded(true);
    setHasError(false);
    onLoad?.(e);
    onLoaded?.();
  };

  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      setHasError(true);
      onError?.(e);
      onFailed?.();
    }
  };

  return (
    <div
      className={`relative overflow-hidden ${containerClassName}`}
      style={{ display: style?.display === 'inline' ? 'inline-block' : 'block' }}
    >
      {/* Shimmer skeleton while loading */}
      {!isLoaded && !hasError && (
        <div
          className={`absolute inset-0 z-0 pointer-events-none image-skeleton-shimmer ${skeletonClassName}`}
          aria-hidden="true"
        />
      )}

      {/* Fallback visual state if image cannot be loaded */}
      {hasError ? (
        <div
          className="w-full h-full flex flex-col items-center justify-center bg-[var(--bg-tertiary)] text-[var(--text-muted)] p-3 text-center select-none"
          style={{ minHeight: '80px' }}
        >
          <svg
            className="w-8 h-8 opacity-40 mb-1.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
            />
          </svg>
          <span className="text-[11px] font-medium opacity-60 tracking-wider uppercase truncate max-w-[120px]">
            {alt || 'Image'}
          </span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={currentSrc}
          alt={alt}
          loading={priority ? 'eager' : loading || 'lazy'}
          decoding={decoding}
          referrerPolicy="no-referrer"
          onLoad={handleLoad}
          onError={handleError}
          className={`
            ${
              variant === 'editorial'
                ? `transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.015]'
                  }`
                : `transition-opacity duration-300 ease-out ${
                    isLoaded ? 'opacity-100' : 'opacity-0'
                  }`
            }
            ${interactive ? 'hover:scale-[1.02] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]' : ''}
            ${className}
          `}
          style={{
            ...style,
          }}
          {...props}
        />
      )}
    </div>
  );
};

export default OptimizedImage;
