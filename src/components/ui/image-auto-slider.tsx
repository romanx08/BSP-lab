import React from 'react';
import { OptimizedImage } from './optimized-image';

export interface ImageAutoSliderProps {
  images?: string[];
  className?: string;
  itemClassName?: string;
  speed?: number; // duration in seconds
}

export const Component: React.FC<ImageAutoSliderProps> = ({
  images: customImages,
  className,
  itemClassName,
  speed = 55,
}) => {
  // Images for the infinite scroll - using Unsplash URLs as default
  const defaultImages = [
    "https://cdn.21st.dev/assets/mirror/0b/0b2eee3635f20ec932fa27ae8db24eb760045aee6dd53c6cd05b01799761b6fb.jpg",
    "https://cdn.21st.dev/assets/mirror/a0/a0e1a6affa10f9d1304e1ec7a0a074efa2e5befddbe5f55ec1674ca4606a7272.jpg",
    "https://cdn.21st.dev/assets/mirror/c5/c50a953b2534eeb024de5eb84901abda556e6a8faa74bb6c13983557f14f02e2.jpg",
    "https://cdn.21st.dev/assets/mirror/2c/2c3bda48c0009be1f143cfed1b28a012de388bcd39d662df550ec1d28966b864.jpg",
    "https://cdn.21st.dev/assets/mirror/df/df5b37ca7d83d93ddbece6430932d006f89d70704f4cf14c91bc724b9653ec9f.jpg",
    "https://cdn.21st.dev/assets/mirror/fe/fe0e5e4058e6fc722507077aa70c1e0fd48ee254ab0bae5512902dc6729ff155.jpg",
    "https://cdn.21st.dev/assets/mirror/6f/6ff6818c9f0e9b6b28eb7f16f650538626b00cf3b10c36eac6840d280c799636.jpg",
    "https://cdn.21st.dev/assets/mirror/97/971ee8523c7efc71ed5323f0b7c386b7b09dde6af9bae9bedd7288ca7a787b40.jpg"
  ];

  const images = customImages && customImages.length > 0 ? customImages : defaultImages;

  // Duplicate images for seamless loop
  const duplicatedImages = [...images, ...images];

  return (
    <>
      <style>{`
        @keyframes scroll-right {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .infinite-scroll {
          animation: scroll-right ${speed}s linear infinite;
        }

        .infinite-scroll:hover {
          animation-play-state: paused;
        }

        .scroll-container {
          mask: linear-gradient(
            90deg,
            transparent 0%,
            black 6%,
            black 94%,
            transparent 100%
          );
          -webkit-mask: linear-gradient(
            90deg,
            transparent 0%,
            black 6%,
            black 94%,
            transparent 100%
          );
        }

        .image-item {
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), filter 0.35s ease, box-shadow 0.35s ease;
        }

        .image-item:hover {
          transform: scale(1.03);
          filter: brightness(1.04);
        }
      `}</style>
      
      <div className={`w-full relative overflow-hidden flex items-center justify-center ${className ? className : 'py-8 bg-transparent'}`}>
        {/* Scrolling images container */}
        <div className="relative z-10 w-full flex items-center justify-center py-3 sm:py-5">
          <div className="scroll-container w-full max-w-6xl">
            <div className="infinite-scroll flex gap-4 sm:gap-6 w-max">
              {duplicatedImages.map((image, index) => (
                <div
                  key={index}
                  className={`image-item flex-shrink-0 w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-xl overflow-hidden border border-[var(--border-color)] bg-[var(--bg-secondary)] shadow-sm hover:shadow-md hover:border-[var(--border-strong)] transition-all ${itemClassName ?? ''}`}
                >
                  <OptimizedImage
                    src={image}
                    alt={`Gallery image ${(index % images.length) + 1}`}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover"
                    fallbackSrc="https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=400&q=75"
                    priority={index < 3}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export const ImageAutoSlider = Component;
export default Component;
