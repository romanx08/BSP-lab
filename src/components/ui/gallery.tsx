"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useInView } from "framer-motion";
import { ArrowRight, Users } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export type Direction = "left" | "right";

export interface GalleryPhoto {
  id: number | string;
  order: number;
  direction: Direction;
  src: string;
  alt?: string;
}

const DEFAULT_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 1,
    order: 0,
    direction: "left",
    src: "/images/gallery/lab-poster-banner.png",
    alt: "BSPLab research team on campus",
  },
  {
    id: 2,
    order: 1,
    direction: "left",
    src: "/images/gallery/embc-conference-delegation.jpg",
    alt: "BSPLab international conference delegation",
  },
  {
    id: 3,
    order: 2,
    direction: "right",
    src: "/images/gallery/lab-dinner-2024.jpg",
    alt: "BSPLab team celebratory dinner",
  },
  {
    id: 4,
    order: 3,
    direction: "right",
    src: "/images/gallery/poster-session.jpg",
    alt: "Research poster session",
  },
  {
    id: 5,
    order: 4,
    direction: "left",
    src: "/images/gallery/conference-presentation.jpg",
    alt: "Conference scientific keynote",
  },
];

export interface PhotoGalleryProps {
  photos?: GalleryPhoto[];
  animationDelay?: number;
  onAction?: () => void;
  actionLabel?: string;
  showHeader?: boolean;
  title?: string;
  subtitle?: string;
  className?: string;
}

const Y_OFFSETS = [15, 36, 8, 26, 48];

export const PhotoGallery = ({
  photos = DEFAULT_GALLERY_PHOTOS,
  animationDelay = 0.2,
  onAction,
  actionLabel = "Meet Our Team & Alumni",
  showHeader = false,
  title = "Welcome to Our Stories",
  subtitle = "A Journey Through Visual Stories",
  className,
}: PhotoGalleryProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [viewportWidth, setViewportWidth] = useState<number>(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isInView) return;
    const visibilityTimer = setTimeout(() => {
      setIsVisible(true);
    }, 60);

    const animationTimer = setTimeout(
      () => {
        setIsLoaded(true);
      },
      260
    );

    return () => {
      clearTimeout(visibilityTimer);
      clearTimeout(animationTimer);
    };
  }, [isInView]);

  // Responsive dimensions - bigger photo sizes and broader horizontal reach
  let photoSize = 310;
  let stepX = 235;
  let stageHeight = 440;

  if (viewportWidth < 640) {
    photoSize = 190;
    stepX = 58;
    stageHeight = 290;
  } else if (viewportWidth < 1024) {
    photoSize = 250;
    stepX = 145;
    stageHeight = 370;
  } else if (viewportWidth < 1280) {
    photoSize = 285;
    stepX = 195;
    stageHeight = 410;
  } else {
    photoSize = 320;
    stepX = 240;
    stageHeight = 460;
  }

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const photoVariants = {
    hidden: () => ({
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
    }),
    visible: (custom: { x: number; y: number; order: number }) => ({
      x: custom.x,
      y: custom.y,
      rotate: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 12,
        mass: 1,
        delay: custom.order * 0.12,
      },
    }),
  };

  return (
    <div ref={containerRef} className={cn("relative w-full overflow-hidden select-none", className)}>
      {showHeader && (
        <>
          <p className="my-2 text-center text-xs font-light uppercase tracking-widest text-slate-600 dark:text-slate-400">
            {subtitle}
          </p>
          <h3 className="z-20 mx-auto max-w-2xl text-center text-3xl font-light text-[var(--text-primary)] md:text-5xl mb-6">
            {title}
          </h3>
        </>
      )}

      {/* Interactive Photo Stage */}
      <div
        className="relative w-full flex items-center justify-center overflow-visible"
        style={{ height: `${stageHeight}px` }}
      >
        <motion.div
          className="relative mx-auto flex w-full max-w-7xl justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: isVisible ? 1 : 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <motion.div
            className="relative flex w-full justify-center"
            variants={containerVariants}
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
          >
            <div
              className="relative"
              style={{ width: `${photoSize}px`, height: `${photoSize}px` }}
            >
              {[...photos].reverse().map((photo) => {
                const xOffset = (photo.order - 2) * stepX;
                const rawY = Y_OFFSETS[photo.order] ?? 20;
                const yOffset = viewportWidth < 640 ? Math.round(rawY * 0.5) : rawY;

                return (
                  <motion.div
                    key={photo.id}
                    className="absolute left-0 top-0"
                    style={{ zIndex: 10 + (photo.order === 2 ? 40 : photo.order === 1 || photo.order === 3 ? 30 : 20) }}
                    variants={photoVariants}
                    custom={{
                      x: xOffset,
                      y: yOffset,
                      order: photo.order,
                    }}
                  >
                    <Photo
                      width={photoSize}
                      height={photoSize}
                      src={photo.src}
                      alt={photo.alt || "BSPLab research team photograph"}
                      direction={photo.direction}
                    />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Button to navigate to people's page */}
      {onAction && (
        <div className="flex w-full justify-center mt-6 pt-2">
          <Button
            onClick={onAction}
            size="lg"
            className="group inline-flex items-center gap-2 bg-[#6F9CAF] hover:bg-[#5E8B9E] text-white px-7 py-3 rounded-xl font-medium cursor-pointer shadow-sm hover:shadow-md transition-all text-sm"
          >
            <Users size={16} className="text-white/90" />
            <span>{actionLabel}</span>
            <ArrowRight size={15} className="ml-1 transition-transform duration-200 group-hover:translate-x-1" />
          </Button>
        </div>
      )}
    </div>
  );
};

function getRandomNumberInRange(min: number, max: number): number {
  if (min >= max) {
    throw new Error("Min value should be less than max value");
  }
  return Math.random() * (max - min) + min;
}

export const Photo = ({
  src,
  alt,
  className,
  direction = "left",
  width,
  height,
}: {
  src: string;
  alt: string;
  className?: string;
  direction?: Direction;
  width: number;
  height: number;
}) => {
  const [rotation, setRotation] = useState<number>(0);
  const x = useMotionValue(width / 2);
  const y = useMotionValue(height / 2);

  useEffect(() => {
    const randomRotation =
      getRandomNumberInRange(1, 4) * (direction === "left" ? -1 : 1);
    setRotation(randomRotation);
  }, [direction]);

  function handleMouse(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
  }

  const resetMouse = () => {
    x.set(width / 2);
    y.set(height / 2);
  };

  return (
    <motion.div
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      whileTap={{ scale: 1.12, zIndex: 9999 }}
      whileHover={{
        scale: 1.06,
        rotateZ: 2 * (direction === "left" ? -1 : 1),
        zIndex: 9999,
      }}
      whileDrag={{
        scale: 1.08,
        zIndex: 9999,
      }}
      initial={{ rotate: 0 }}
      animate={{ rotate: rotation }}
      style={{
        width,
        height,
        perspective: 500,
        transform: `rotate(0deg) rotateX(0deg) rotateY(0deg)`,
        zIndex: 1,
        WebkitTouchCallout: "none",
        WebkitUserSelect: "none",
        userSelect: "none",
        touchAction: "none",
      }}
      className={cn(
        className,
        "relative mx-auto shrink-0 cursor-grab active:cursor-grabbing select-none"
      )}
      onMouseMove={handleMouse}
      onMouseLeave={resetMouse}
      draggable={false}
      tabIndex={0}
    >
      <div className="relative h-full w-full overflow-hidden rounded-3xl shadow-lg border border-[var(--border-color)] bg-[var(--bg-card)]">
        <motion.img
          className="h-full w-full rounded-3xl object-cover pointer-events-none"
          src={src}
          alt={alt}
          draggable={false}
          loading="lazy"
        />
      </div>
    </motion.div>
  );
};

export default PhotoGallery;
