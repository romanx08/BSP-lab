"use client"

import React, { useRef, useState, useEffect } from "react"
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion"
import { cn } from "@/lib/utils"
import { X, ArrowRight } from "lucide-react"

// Defines the structure for each image item in the gallery
export type ImageItem = {
  id: number | string
  title?: string
  desc?: string
  url: string
  span: string // Tailwind CSS grid span classes (e.g., "md:col-span-2")
}

// Defines the props for the main gallery component
export interface InteractiveImageBentoGalleryProps {
  imageItems: ImageItem[]
  title?: string
  description?: string
  className?: string
  onAction?: () => void
  actionLabel?: string
}

// Animation variants for the container to stagger children
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

// Animation variants for each gallery item
const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
}

// Modal component for displaying the selected image
const ImageModal = ({
  item,
  onClose,
}: {
  item: ImageItem
  onClose: () => void
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="relative w-full max-w-5xl rounded-2xl overflow-hidden bg-[var(--bg-card)] border border-[var(--border-color)] shadow-2xl p-3 sm:p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative overflow-hidden rounded-xl bg-black/40 flex items-center justify-center max-h-[75vh]">
          <img
            src={item.url}
            alt={item.title}
            className="h-auto max-h-[75vh] w-full rounded-lg object-contain"
          />
        </div>
        {(item.title || item.desc) && (
          <div className="mt-4 px-2 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
            <div>
              {item.title && (
                <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
              )}
              {item.desc && (
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {item.desc}
                </p>
              )}
            </div>
            <span className="text-xs font-mono text-[#6F9CAF] uppercase tracking-wider shrink-0">
              BSPLab Archive
            </span>
          </div>
        )}
      </motion.div>
      <button
        onClick={onClose}
        className="absolute right-5 top-5 z-[10000] rounded-full bg-white/10 hover:bg-white/20 p-2 text-white/90 transition-colors"
        aria-label="Close image view"
      >
        <X size={24} />
      </button>
    </motion.div>
  )
}

// Main gallery component
export const InteractiveImageBentoGallery: React.FC<
  InteractiveImageBentoGalleryProps
> = ({
  imageItems,
  title,
  description,
  className,
  onAction,
  actionLabel,
}) => {
  const [selectedItem, setSelectedItem] = useState<ImageItem | null>(null)
  const [dragConstraint, setDragConstraint] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const targetRef = useRef<HTMLDivElement>(null)

  // Calculate the draggable area constraint
  useEffect(() => {
    const calculateConstraints = () => {
      if (gridRef.current && containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth
        const gridWidth = gridRef.current.scrollWidth
        // The '- 32' provides some padding at the end
        const newConstraint = Math.min(0, containerWidth - gridWidth - 32)
        setDragConstraint(newConstraint)
      }
    }

    calculateConstraints()
    const timer = setTimeout(calculateConstraints, 200)
    window.addEventListener("resize", calculateConstraints)
    return () => {
      clearTimeout(timer)
      window.removeEventListener("resize", calculateConstraints)
    }
  }, [imageItems])

  // Framer Motion scroll animations
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  })
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.2], [30, 0])

  return (
    <div
      ref={targetRef}
      className={cn("relative w-full overflow-hidden", className)}
    >
      {(title || description) && (
        <motion.div
          style={{ opacity, y }}
          className="container mx-auto px-4 text-center mb-8"
        >
          {title && (
            <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {title}
            </h2>
          )}
          {description && (
            <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--text-secondary)]">
              {description}
            </p>
          )}
        </motion.div>
      )}

      {/* Drag hint badge */}
      <div className="flex items-center justify-end px-4 md:px-8 mb-3 text-xs font-mono text-[var(--text-muted)] tracking-wider">
        <span className="hidden sm:inline">← Drag horizontally to explore gallery →</span>
        <span className="sm:hidden">← Swipe to explore →</span>
      </div>

      <div
        ref={containerRef}
        className="relative w-full cursor-grab active:cursor-grabbing select-none"
      >
        <motion.div
          className="w-max"
          drag="x"
          dragConstraints={{ left: dragConstraint, right: 0 }}
          dragElastic={0.05}
        >
          <motion.div
            ref={gridRef}
            className="grid auto-cols-[18rem] sm:auto-cols-[20rem] md:auto-cols-[21rem] grid-flow-col-dense grid-rows-1 md:grid-rows-2 h-[340px] md:h-[500px] gap-4 px-4 md:px-8 pb-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {imageItems.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className={cn(
                  "group relative flex h-full w-full cursor-pointer items-end overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 shadow-sm transition-all duration-300 ease-in-out hover:shadow-xl hover:border-[#6F9CAF]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] focus-visible:ring-offset-2",
                  item.span,
                )}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                onClick={() => setSelectedItem(item)}
                onKeyDown={(e) => e.key === "Enter" && setSelectedItem(item)}
                tabIndex={0}
                aria-label={item.title ? `View ${item.title}` : `View photo ${item.id}`}
              >
                <img
                  src={item.url}
                  alt={item.title || "BSPLab research group photo"}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {(item.title || item.desc) ? (
                  <>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-95" />
                    <div className="relative z-10 translate-y-1 transition-all duration-300 group-hover:translate-y-0">
                      {item.title && (
                        <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight leading-snug">
                          {item.title}
                        </h3>
                      )}
                      {item.desc && (
                        <p className="mt-1.5 text-xs sm:text-sm text-white/80 line-clamp-2 leading-relaxed">
                          {item.desc}
                        </p>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                )}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {onAction && actionLabel && (
        <div className="mt-8 flex justify-center">
          <button
            onClick={onAction}
            className="group relative inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)] text-sm font-medium text-[var(--text-primary)] transition-all duration-200 hover:border-[#6F9CAF]/60 shadow-sm hover:shadow"
          >
            <span>{actionLabel}</span>
            <ArrowRight size={16} className="text-[#6F9CAF] transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      )}

      <AnimatePresence>
        {selectedItem && (
          <ImageModal item={selectedItem} onClose={() => setSelectedItem(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}

export default InteractiveImageBentoGallery
