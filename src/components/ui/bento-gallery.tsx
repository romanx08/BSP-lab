"use client"

import React, { useRef, useState, useEffect } from "react"
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  useMotionValue,
  useMotionValueEvent,
  animate,
} from "framer-motion"
import { cn } from "@/lib/utils"
import { X, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"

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
      staggerChildren: 0.06,
    },
  },
}

// Animation variants for each gallery item - smooth editorial ease without spring bounce or scale jitter
const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.2, 0.0, 0.0, 1.0] },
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
  const [trackWidth, setTrackWidth] = useState(360)
  const [loopDistance, setLoopDistance] = useState(0)
  const isPausedRef = useRef(false)
  const isDraggingRef = useRef(false)

  const speed = 26 // Calm, scholarly drift: 26px/second
  const x = useMotionValue(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const targetRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  // Measure loop distance (width of one complete grid + gap)
  useEffect(() => {
    const updateMetrics = () => {
      if (gridRef.current) {
        const w = gridRef.current.scrollWidth
        const gap = 16 // gap-4 is 16px
        setLoopDistance(w + gap)
      }
      if (trackRef.current) {
        setTrackWidth(trackRef.current.offsetWidth)
      }
    }

    updateMetrics()
    const timer = setTimeout(updateMetrics, 200)
    window.addEventListener("resize", updateMetrics)
    return () => {
      clearTimeout(timer)
      window.removeEventListener("resize", updateMetrics)
    }
  }, [imageItems])

  // Native pointer/mouse hover pause listeners on container
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const onEnter = () => { isPausedRef.current = true }
    const onLeave = () => {
      if (!isDraggingRef.current) isPausedRef.current = false
    }

    el.addEventListener("mouseenter", onEnter)
    el.addEventListener("mouseleave", onLeave)
    el.addEventListener("pointerenter", onEnter)
    el.addEventListener("pointerleave", onLeave)
    el.addEventListener("pointerdown", onEnter)
    el.addEventListener("pointerup", onLeave)

    return () => {
      el.removeEventListener("mouseenter", onEnter)
      el.removeEventListener("mouseleave", onLeave)
      el.removeEventListener("pointerenter", onEnter)
      el.removeEventListener("pointerleave", onLeave)
      el.removeEventListener("pointerdown", onEnter)
      el.removeEventListener("pointerup", onLeave)
    }
  }, [])

  // Continuous infinite auto-scroll loop
  useEffect(() => {
    let animId: number
    let lastTime = performance.now()

    const tick = (now: number) => {
      const delta = Math.min(now - lastTime, 100)
      lastTime = now

      if (!isPausedRef.current && !isDraggingRef.current && loopDistance > 0) {
        const moveBy = (speed * delta) / 1000
        let nextX = x.get() - moveBy
        if (nextX <= -loopDistance) {
          nextX += loopDistance
        }
        x.set(nextX)
      }
      animId = requestAnimationFrame(tick)
    }

    animId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animId)
  }, [loopDistance, speed, x])

  const isScrubbingRef = useRef(false)
  const [isScrubbing, setIsScrubbing] = useState(false)
  const grabOffsetRef = useRef(0)
  const cleanupDragRef = useRef<(() => void) | null>(null)

  // Dynamic thumb width: proportional to viewport vs full reel
  const thumbRatio = loopDistance > 0 ? Math.min(1, trackWidth / loopDistance) : 0.25
  const thumbWidth = Math.max(56, Math.min(trackWidth * 0.75, trackWidth * thumbRatio))

  // Continuous portal thumb transforms
  // thumbX maps [0, -loopDistance] -> [0, trackWidth]
  const thumbX = useTransform(x, (val) => {
    if (!loopDistance || trackWidth <= 0) return 0
    const normalized = ((-val % loopDistance) + loopDistance) % loopDistance
    return (normalized / loopDistance) * trackWidth
  })

  // Left clone thumb: emerges from the left edge as primary thumb enters the right portal
  const leftCloneThumbX = useTransform(x, (val) => {
    if (!loopDistance || trackWidth <= 0) return -9999
    const normalized = ((-val % loopDistance) + loopDistance) % loopDistance
    return (normalized / loopDistance) * trackWidth - trackWidth
  })

  // Right clone thumb: emerges from the right edge if dragging backwards into the left portal
  const rightCloneThumbX = useTransform(x, (val) => {
    if (!loopDistance || trackWidth <= 0) return 9999
    const normalized = ((-val % loopDistance) + loopDistance) % loopDistance
    return (normalized / loopDistance) * trackWidth + trackWidth
  })

  const pause = () => { isPausedRef.current = true }
  const resume = () => {
    if (!isDraggingRef.current && !isScrubbingRef.current) {
      isPausedRef.current = false
    }
  }

  // Cleanup drag listeners on unmount
  useEffect(() => {
    return () => {
      cleanupDragRef.current?.()
    }
  }, [])

  // Drag & scrub handler for scrollbar track and thumb (supporting continuous portal wrap)
  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!trackRef.current || loopDistance <= 0 || trackWidth <= 0) return
    if (e.button !== 0) return // Only primary mouse button or touch

    e.preventDefault()
    e.stopPropagation()

    isScrubbingRef.current = true
    isDraggingRef.current = true
    setIsScrubbing(true)
    pause()

    const track = trackRef.current
    const trackRect = track.getBoundingClientRect()
    const currentX = thumbX.get()
    const clickX = e.clientX - trackRect.left

    // Check if clicked inside primary thumb or either clone thumb segment
    const insidePrimary = clickX >= currentX && clickX <= currentX + thumbWidth
    const leftClonePos = currentX - trackWidth
    const insideLeftClone = clickX >= leftClonePos && clickX <= leftClonePos + thumbWidth
    const rightClonePos = currentX + trackWidth
    const insideRightClone = clickX >= rightClonePos && clickX <= rightClonePos + thumbWidth

    if (insidePrimary) {
      grabOffsetRef.current = clickX - currentX
    } else if (insideLeftClone) {
      grabOffsetRef.current = clickX - leftClonePos
    } else if (insideRightClone) {
      grabOffsetRef.current = clickX - rightClonePos
    } else {
      // Clicked on track outside thumb: center thumb on click position
      grabOffsetRef.current = thumbWidth / 2
      const rawThumbX = clickX - grabOffsetRef.current
      const normalizedThumbX = ((rawThumbX % trackWidth) + trackWidth) % trackWidth
      const ratio = normalizedThumbX / trackWidth
      const targetX = -ratio * loopDistance
      x.set(targetX)
    }

    const handlePointerMove = (moveEvent: PointerEvent) => {
      if (!isScrubbingRef.current || !trackRef.current || trackWidth <= 0) return
      const currentTrackRect = trackRef.current.getBoundingClientRect()
      const rawThumbX = moveEvent.clientX - currentTrackRect.left - grabOffsetRef.current
      const normalizedThumbX = ((rawThumbX % trackWidth) + trackWidth) % trackWidth
      const ratio = normalizedThumbX / trackWidth
      const targetX = -ratio * loopDistance
      x.set(targetX)
    }

    const handlePointerUp = () => {
      isScrubbingRef.current = false
      isDraggingRef.current = false
      setIsScrubbing(false)
      window.removeEventListener("pointermove", handlePointerMove)
      window.removeEventListener("pointerup", handlePointerUp)
      window.removeEventListener("pointercancel", handlePointerUp)
      cleanupDragRef.current = null
      resume()
    }

    cleanupDragRef.current = handlePointerUp
    window.addEventListener("pointermove", handlePointerMove)
    window.addEventListener("pointerup", handlePointerUp)
    window.addEventListener("pointercancel", handlePointerUp)
  }

  const handleScrollLeft = () => {
    pause()
    const current = x.get()
    const target = current + 360
    animate(x, target, {
      duration: 0.45,
      ease: [0.2, 0.0, 0.0, 1.0],
      onComplete: () => {
        let cur = x.get()
        if (loopDistance > 0) {
          while (cur > 0) cur -= loopDistance
          while (cur <= -loopDistance) cur += loopDistance
          x.set(cur)
        }
        resume()
      },
    })
  }

  const handleScrollRight = () => {
    pause()
    const current = x.get()
    const target = current - 360
    animate(x, target, {
      duration: 0.45,
      ease: [0.2, 0.0, 0.0, 1.0],
      onComplete: () => {
        let cur = x.get()
        if (loopDistance > 0) {
          while (cur > 0) cur -= loopDistance
          while (cur <= -loopDistance) cur += loopDistance
          x.set(cur)
        }
        resume()
      },
    })
  }

  // Framer Motion scroll animations for optional header
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  })
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.2], [30, 0])

  // Card renderer
  const renderCard = (item: ImageItem, setIdx: number) => (
    <motion.div
      key={`${item.id}-set-${setIdx}`}
      className={cn(
        "group relative flex h-full w-full cursor-pointer items-end overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 shadow-sm transition-[border-color,box-shadow] duration-200 ease-out hover:shadow-xl hover:border-[#6F9CAF]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] focus-visible:ring-offset-2 transform-gpu [backface-visibility:hidden] [-webkit-backface-visibility:hidden]",
        item.span,
      )}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.25, ease: [0.2, 0.0, 0.0, 1.0] }}
      onClick={() => setSelectedItem(item)}
      onKeyDown={(e) => e.key === "Enter" && setSelectedItem(item)}
      tabIndex={0}
      aria-label={item.title ? `View ${item.title}` : `View photo ${item.id}`}
    >
      <img
        src={item.url}
        alt={item.title || "BSPLab research group photo"}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 transform-gpu [backface-visibility:hidden] [-webkit-backface-visibility:hidden]"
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
  )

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


      <div
        ref={containerRef}
        className="relative w-full cursor-grab active:cursor-grabbing select-none overflow-hidden"
        onMouseEnter={pause}
        onMouseLeave={resume}
        onPointerDown={pause}
        onPointerUp={resume}
      >
        <motion.div
          className="flex items-center gap-4 w-max select-none pb-4"
          style={{ x }}
          drag="x"
          dragElastic={0}
          dragMomentum={false}
          onDragStart={() => {
            isDraggingRef.current = true
            pause()
          }}
          onDrag={() => {
            let cur = x.get()
            if (loopDistance > 0) {
              if (cur <= -loopDistance) cur += loopDistance
              else if (cur > 0) cur -= loopDistance
              x.set(cur)
            }
          }}
          onDragEnd={() => {
            let cur = x.get()
            if (loopDistance > 0) {
              while (cur > 0) cur -= loopDistance
              while (cur <= -loopDistance) cur += loopDistance
              x.set(cur)
            }
            isDraggingRef.current = false
            resume()
          }}
        >
          {/* Primary Set */}
          <div
            ref={gridRef}
            className="grid auto-cols-[18rem] sm:auto-cols-[20rem] md:auto-cols-[21rem] grid-flow-col-dense grid-rows-1 md:grid-rows-2 h-[340px] md:h-[500px] gap-4"
          >
            {imageItems.map((item) => renderCard(item, 0))}
          </div>

          {/* Duplicate Set 1 (Seamless loop continuation) */}
          <div
            className="grid auto-cols-[18rem] sm:auto-cols-[20rem] md:auto-cols-[21rem] grid-flow-col-dense grid-rows-1 md:grid-rows-2 h-[340px] md:h-[500px] gap-4"
            aria-hidden="true"
          >
            {imageItems.map((item) => renderCard(item, 1))}
          </div>

          {/* Duplicate Set 2 (Ultra-wide display buffer) */}
          <div
            className="grid auto-cols-[18rem] sm:auto-cols-[20rem] md:auto-cols-[21rem] grid-flow-col-dense grid-rows-1 md:grid-rows-2 h-[340px] md:h-[500px] gap-4"
            aria-hidden="true"
          >
            {imageItems.map((item) => renderCard(item, 2))}
          </div>
        </motion.div>
      </div>

      {/* Desktop Scrollbar Controls */}
      <div
        className="hidden md:flex items-center justify-between max-w-xl mx-auto mt-6 px-4 select-none"
        onMouseEnter={pause}
        onMouseLeave={resume}
      >
        <button
          onClick={handleScrollLeft}
          aria-label="Previous photos"
          className="w-8 h-8 flex items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)] hover:border-[#6F9CAF] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all shadow-sm active:scale-95 cursor-pointer shrink-0"
        >
          <ChevronLeft size={16} />
        </button>

        {/* Scrollbar Track */}
        <div
          ref={trackRef}
          onPointerDown={handleTrackPointerDown}
          className={cn(
            "relative flex-1 mx-4 py-3 touch-none select-none group",
            isScrubbing ? "cursor-grabbing" : "cursor-pointer"
          )}
          title="Drag thumb or click track to scrub through reel"
        >
          {/* Groove with overflow-hidden for seamless portal clipping */}
          <div className="relative w-full h-2.5 bg-[var(--border-color)]/60 group-hover:bg-[var(--border-color)]/90 rounded-full overflow-hidden transition-colors">
            {/* Left Clone Thumb (gradually emerges from left as primary enters right) */}
            <motion.div
              style={{ x: leftCloneThumbX, width: thumbWidth }}
              className={cn(
                "absolute top-0 bottom-0 rounded-full shadow-sm pointer-events-none transition-colors duration-200",
                isScrubbing ? "bg-[#9fc3d3] shadow-md" : "bg-[#6F9CAF] hover:bg-[#8bb4c7]"
              )}
            />

            {/* Primary Thumb */}
            <motion.div
              style={{ x: thumbX, width: thumbWidth }}
              className={cn(
                "absolute top-0 bottom-0 rounded-full shadow-sm transition-colors duration-200",
                isScrubbing ? "bg-[#9fc3d3] shadow-md cursor-grabbing" : "bg-[#6F9CAF] hover:bg-[#8bb4c7] cursor-grab active:cursor-grabbing"
              )}
            />

            {/* Right Clone Thumb (gradually emerges from right on reverse drag) */}
            <motion.div
              style={{ x: rightCloneThumbX, width: thumbWidth }}
              className={cn(
                "absolute top-0 bottom-0 rounded-full shadow-sm pointer-events-none transition-colors duration-200",
                isScrubbing ? "bg-[#9fc3d3] shadow-md" : "bg-[#6F9CAF] hover:bg-[#8bb4c7]"
              )}
            />
          </div>
        </div>

        <button
          onClick={handleScrollRight}
          aria-label="Next photos"
          className="w-8 h-8 flex items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)] hover:border-[#6F9CAF] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all shadow-sm active:scale-95 cursor-pointer shrink-0"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {onAction && actionLabel && (
        <div className="mt-8 flex justify-center">
          <button
            onClick={onAction}
            className="btn-secondary"
          >
            <span>{actionLabel}</span>
            <ArrowRight size={15} className="ml-1 text-[#6F9CAF]" />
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
