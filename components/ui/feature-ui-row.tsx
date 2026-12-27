"use client"

import * as React from "react"
import { motion, useInView, useReducedMotion } from "motion/react"
import { ArrowRight, Check } from "lucide-react"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const

/* ---------- odometer ---------- */

function Reel({ digit, lh, delay }: { digit: number; lh: number; delay: number }) {
  return (
    <span className="inline-block overflow-hidden align-top" style={{ height: lh }}>
      <motion.span
        className="flex flex-col"
        initial={{ y: 0 }}
        animate={{ y: -digit * lh }}
        transition={{ duration: 1.6, ease: EDITORIAL_EASE, delay }}
      >
        {Array.from({ length: 10 }).map((_, d) => (
          <span key={d} className="block" style={{ height: lh, lineHeight: `${lh}px` }}>
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  )
}

function Odometer({ value, size, run, suffix }: { value: number; size: number; run: boolean; suffix?: string }) {
  const lh = Math.round(size * 1.05)
  const chars = String(value).split("")
  return (
    <span
      className="inline-flex tabular-nums"
      style={{ fontSize: size, height: lh, lineHeight: `${lh}px` }}
      role="img"
      aria-label={`${value}${suffix ?? ""}`}
    >
      <span aria-hidden className="inline-flex select-none">
        {chars.map((c, i) => (
          <Reel key={i} digit={run ? Number(c) : 0} lh={lh} delay={0.4 + i * 0.08} />
        ))}
        {suffix && <span>{suffix}</span>}
      </span>
    </span>
  )
}

/* ---------- visuals ---------- */

export interface ChecklistVisualProps {
  title: string
  rows: { label: string; value: string }[]
  stat: { value: number; suffix?: string; label: string }
}

export function ChecklistVisual({ title, rows, stat }: ChecklistVisualProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  return (
    <div ref={ref} className="relative mt-14 w-[min(380px,78vw)]">
      <motion.div
        className="absolute -right-1 -top-20 z-10 rounded-[4px] border border-white/10 bg-[#0b1424] px-5 py-4 text-white md:-right-10"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.42, 0, 0, 1], delay: 0.2 }}
      >
        <div className="font-serif font-light">
          <Odometer value={stat.value} size={44} run={inView} suffix={stat.suffix} />
        </div>
        <p className="mt-1 text-[13px] text-white/60">{stat.label}</p>
      </motion.div>

      <motion.div
        className="rounded-[4px] border border-white/15 bg-white/[0.06] p-2"
        initial={{ opacity: 0, y: 60 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.95, ease: [0.42, 0, 0, 1] }}
      >
        <div className="rounded-[4px] bg-white p-4">
          <p className="pb-3 text-[14px] text-[#0b1424]">{title}</p>
          <ul>
            {rows.map((r, i) => (
              <motion.li
                key={r.label}
                className="flex items-center justify-between gap-4 border-t border-black/[0.07] py-2.5 text-[13px]"
                initial={{ opacity: 0, y: 14 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.42, 0, 0, 1], delay: 0.35 + i * 0.09 }}
              >
                <span className="flex items-center gap-2 text-black/70">
                  <motion.span
                    className="grid size-4 place-items-center rounded-full bg-[#0b1424] text-white"
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ type: "spring", bounce: 0.5, duration: 0.5, delay: 0.9 + i * 0.25 }}
                  >
                    <Check className="size-2.5" strokeWidth={3} />
                  </motion.span>
                  {r.label}
                </span>
                <span className="text-black">{r.value}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  )
}

export interface TimelineVisualProps {
  title: string
  stages: { label: string; years: number }[]
  total: number
  note: string
}

export function TimelineVisual({ title, stages, total, note }: TimelineVisualProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  let acc = 0
  return (
    <motion.div
      ref={ref}
      className="w-[min(440px,80vw)] rounded-[4px] border border-white/15 bg-[#0b1424] p-5 text-white"
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.95, ease: [0.42, 0, 0, 1] }}
    >
      <div className="flex items-baseline justify-between text-[14px]">
        <span>{title}</span>
        <span className="text-white/50">{total} years</span>
      </div>
      <div className="mt-4 flex h-10 overflow-hidden rounded-[4px] bg-white/10">
        {stages.map((s, i) => {
          const start = acc
          acc += s.years
          return (
            <motion.div
              key={s.label}
              className={cn(
                "flex h-full items-center px-3 text-[12px]",
                i === 0 ? "bg-white text-[#0b1424]" : "bg-[#c9d6ff] text-[#0b1424]"
              )}
              style={{ width: `${(s.years / total) * 100}%`, transformOrigin: "left" }}
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.9, ease: [0.42, 0, 0, 1], delay: 0.4 + (start / total) * 1.2 }}
            >
              <span className="truncate">{s.label}</span>
            </motion.div>
          )
        })}
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-white/40 tabular-nums">
        {Array.from({ length: total + 1 }).map((_, i) => (
          <span key={i}>{i}</span>
        ))}
      </div>
      <motion.p
        className="mt-4 flex items-center gap-2 text-[13px] text-white/70"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1.8, duration: 0.6 }}
      >
        <span className="rounded-[4px] bg-[#f2b24c] px-1.5 py-0.5 text-[11px] text-[#0b1424]">Then</span>
        {note}
      </motion.p>
    </motion.div>
  )
}

/* ---------- row ---------- */

export interface FeatureUIRowCta {
  label: string
  href?: string
  onClick?: () => void
  ariaLabel?: string
}

export interface FeatureUIRowProps {
  id?: string
  eyebrow: string
  title: string
  body: string
  cta?: FeatureUIRowCta
  ctaRef?: React.Ref<HTMLButtonElement>
  /** Single visual surface element or custom content rendered inside the standardized 55% figure frame */
  visual: React.ReactNode
  onVisualClick?: () => void
  visualAriaLabel?: string
  /** Surface tone of the single image plate */
  visualSurface?: "light" | "dark"
  /** Put the visual on the left on desktop/tablet while maintaining an exact 55/45 image-to-text ratio */
  reverse?: boolean
  onActivate?: () => void
  className?: string
}

export function FeatureUIRow({
  id,
  eyebrow,
  title,
  body,
  cta,
  ctaRef,
  visual,
  onVisualClick,
  visualAriaLabel,
  visualSurface = "light",
  reverse = false,
  onActivate,
  className,
}: FeatureUIRowProps) {
  const prefersReducedMotion = useReducedMotion()
  const rowRef = React.useRef<HTMLElement>(null)
  const inView = useInView(rowRef, { once: true, amount: 0.14 })

  const textTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.52, ease: EDITORIAL_EASE }

  const visualTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.58, delay: 0.06, ease: EDITORIAL_EASE }

  return (
    <article
      id={id}
      ref={rowRef}
      onMouseEnter={onActivate}
      onFocusCapture={onActivate}
      className={cn(
        "grid w-full grid-cols-1 items-center gap-7 md:gap-11 lg:gap-14",
        // Exact 55/45 image-to-text split regardless of which side the image appears on
        reverse
          ? "md:grid-cols-[minmax(0,55fr)_minmax(0,45fr)]"
          : "md:grid-cols-[minmax(0,45fr)_minmax(0,55fr)]",
        className
      )}
    >
      {/* Text Column (45% on md+, stacks below image on mobile for consistent figure-plate rhythm) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={inView || prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={textTransition}
        className={cn(
          "order-2 flex w-full flex-col justify-center",
          reverse ? "md:order-2" : "md:order-1"
        )}
      >
        <p className="flex items-center gap-2.5 text-[11.5px] font-mono uppercase tracking-[0.14em] text-[#8EAFBF] m-0">
          <span className="h-px w-4 bg-[#6F9CAF]/60 shrink-0" aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>

        <h2 className="mt-3.5 text-[clamp(23px,2.35vw,31px)] font-light leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)] m-0">
          {title}
        </h2>

        <p className="mt-3.5 text-[15px] leading-[1.72] text-[var(--text-secondary)] m-0">
          {body}
        </p>

        {cta && (
          <div className="mt-5">
            {cta.onClick ? (
              <button
                ref={ctaRef}
                type="button"
                onClick={cta.onClick}
                aria-label={cta.ariaLabel || `${cta.label}: ${title}`}
                className="group inline-flex items-center gap-2 bg-transparent border-0 p-0 py-1 text-[14px] font-medium text-[var(--text-primary)] hover:text-[#8EAFBF] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#010a1a] rounded-[2px]"
              >
                <span className="underline underline-offset-[5px] decoration-[rgba(111,156,175,0.45)] group-hover:decoration-[#8EAFBF] transition-colors duration-200">
                  {cta.label}
                </span>
                <ArrowRight
                  className="size-3.5 text-[#8EAFBF] transition-transform duration-200 ease-out group-hover:translate-x-1"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
            ) : (
              <a
                href={cta.href || "#"}
                aria-label={cta.ariaLabel || `${cta.label}: ${title}`}
                className="group inline-flex items-center gap-2 py-1 text-[14px] font-medium text-[var(--text-primary)] hover:text-[#8EAFBF] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#010a1a] rounded-[2px]"
              >
                <span className="underline underline-offset-[5px] decoration-[rgba(111,156,175,0.45)] group-hover:decoration-[#8EAFBF] transition-colors duration-200">
                  {cta.label}
                </span>
                <ArrowRight
                  className="size-3.5 text-[#8EAFBF] transition-transform duration-200 ease-out group-hover:translate-x-1"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        )}
      </motion.div>

      {/* Single Refined Scientific Figure Container (Exact 55% width, standardized 16:10 aspect ratio) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={inView || prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={visualTransition}
        role={onVisualClick ? "button" : undefined}
        tabIndex={onVisualClick ? 0 : undefined}
        aria-label={onVisualClick ? visualAriaLabel || `Explore research: ${title}` : undefined}
        onClick={onVisualClick}
        onKeyDown={
          onVisualClick
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  onVisualClick()
                }
              }
            : undefined
        }
        className={cn(
          "group order-1 relative w-full aspect-[16/10] overflow-hidden rounded-[4px] border border-[rgba(111,156,175,0.22)] p-3 sm:p-3.5 flex items-center justify-center transition-colors duration-200",
          visualSurface === "dark" ? "bg-[#030710]" : "bg-white",
          onVisualClick &&
            "cursor-pointer hover:border-[rgba(142,175,191,0.52)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#010a1a]",
          reverse ? "md:order-1" : "md:order-2"
        )}
      >
        {visual}
      </motion.div>
    </article>
  )
}

export default FeatureUIRow
