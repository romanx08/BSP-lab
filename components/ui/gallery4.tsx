"use client";

import React, { useState, useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export interface Gallery4Item {
  id: string;
  title: string;
  description: string;
  href?: string;
  image: string;
  figureSource?: string;
  category?: string;
  index?: string;
  badge?: string;
  signalTypes?: string[];
  cohortSummary?: string;
  onClick?: () => void;
}

export interface Gallery4Props {
  title?: string;
  description?: string;
  items?: Gallery4Item[];
  activeItemId?: string | null;
  onItemSelect?: (item: Gallery4Item) => void;
  registerTriggerRef?: (id: string, el: HTMLDivElement | null) => void;
}

export const CARD_MORPH_TRANSITION = {
  type: "spring" as const,
  stiffness: 380,
  damping: 35,
  mass: 0.85,
};

const Gallery4 = ({
  title = "Research Directions",
  description = "Peer-reviewed biomedical signal processing and medical imaging studies.",
  items = [],
  activeItemId = null,
  onItemSelect,
  registerTriggerRef,
}: Gallery4Props) => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const visibleItems = useMemo(() => {
    if (selectedCategory === "all") return items;
    return items.filter((item) => item.id === selectedCategory);
  }, [items, selectedCategory]);

  const isSingleFocus = visibleItems.length === 1;

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section aria-labelledby="research-directions-heading" className="py-2 md:py-4">
      {/* Section Header + Interactive Domain Filter Tabs */}
      <div className="flex flex-col gap-6 pb-6 mb-7 border-b border-[var(--border-color)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2
              id="research-directions-heading"
              className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] m-0"
            >
              {title}
            </h2>
            <p className="text-sm md:text-[15px] text-[var(--text-secondary)] leading-relaxed m-0">
              {description}
            </p>
          </div>
          <span className="text-xs font-mono text-[var(--text-muted)] shrink-0">
            {visibleItems.length} of {items.length} directions
          </span>
        </div>

        {/* Dynamic Domain Filter Bar with Animated Active Indicator */}
        <nav
          aria-label="Filter research directions"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`relative px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] ${
              selectedCategory === "all"
                ? "text-[#010a1a] font-medium"
                : "text-[#cbd5e1] hover:text-[#f8fafc] bg-[#040d1d] border border-[rgba(111,156,175,0.18)] hover:border-[rgba(111,156,175,0.4)]"
            }`}
          >
            {selectedCategory === "all" && (
              <motion.span
                layoutId="research-filter-pill"
                transition={prefersReducedMotion ? { duration: 0.1 } : CARD_MORPH_TRANSITION}
                className="absolute inset-0 rounded-full bg-[#8EAFBF]"
                style={{ zIndex: 0 }}
              />
            )}
            <span className="relative z-10">All directions</span>
          </button>

          {items.map((item) => {
            const isSelected = selectedCategory === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedCategory(item.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] ${
                  isSelected
                    ? "text-[#010a1a] font-medium"
                    : "text-[#cbd5e1] hover:text-[#f8fafc] bg-[#040d1d] border border-[rgba(111,156,175,0.18)] hover:border-[rgba(111,156,175,0.4)]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="research-filter-pill"
                    transition={prefersReducedMotion ? { duration: 0.1 } : CARD_MORPH_TRANSITION}
                    className="absolute inset-0 rounded-full bg-[#8EAFBF]"
                    style={{ zIndex: 0 }}
                  />
                )}
                <span className="relative z-10">{item.category || item.title}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Dynamic Asymmetric Bento Grid (2 Featured Plates + 3 Compact Plates, or 1 Wide Spotlight) */}
      <div
        className={`grid grid-cols-1 gap-6 ${
          isSingleFocus ? "lg:grid-cols-12" : "md:grid-cols-6 lg:grid-cols-12"
        }`}
      >
        {visibleItems.map((item, idx) => {
          const isExpanded = activeItemId === item.id;
          const isFeaturedRow = !isSingleFocus && idx < 2;
          const primaryModality = item.signalTypes?.[0];
          const isDimmed = hoveredId !== null && hoveredId !== item.id && !activeItemId;

          const colSpanClass = isSingleFocus
            ? "lg:col-span-12"
            : isFeaturedRow
            ? "md:col-span-3 lg:col-span-6"
            : "md:col-span-2 lg:col-span-4";

          const cardMinHeight = isSingleFocus
            ? "min-h-[380px]"
            : isFeaturedRow
            ? "min-h-[540px] h-full"
            : "min-h-[520px] h-full";

          return (
            <div key={item.id} className={colSpanClass}>
              <div
                ref={(el) => registerTriggerRef?.(item.id, el)}
                role="button"
                tabIndex={0}
                aria-expanded={isExpanded}
                aria-haspopup="dialog"
                aria-label={`Open research dossier: ${item.title}`}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onPointerMove={handleCardPointerMove}
                onClick={() => {
                  if (item.onClick) {
                    item.onClick();
                  } else if (onItemSelect) {
                    onItemSelect(item);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (item.onClick) item.onClick();
                    else if (onItemSelect) onItemSelect(item);
                  }
                }}
                className="group block rounded-xl cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#010a1a] h-full"
              >
                {isExpanded ? (
                  /* Fixed-size placeholder preserves grid geometry while modal is expanded */
                  <div
                    aria-hidden="true"
                    className={`${cardMinHeight} w-full rounded-xl border border-white/[0.06] bg-[#040d1d]/30`}
                  />
                ) : (
                  <motion.div
                    layoutId={prefersReducedMotion ? undefined : `research-card-shell-${item.id}`}
                    transition={prefersReducedMotion ? { duration: 0.12 } : CARD_MORPH_TRANSITION}
                    style={{ willChange: "transform" }}
                    className={`relative ${cardMinHeight} w-full overflow-hidden rounded-xl border border-[rgba(111,156,175,0.2)] hover:border-[rgba(142,175,191,0.55)] bg-[#040d1d] transition-[border-color,transform,opacity,background-color] duration-250 ease-out hover:-translate-y-1.5 hover:bg-[#061329] flex ${
                      isSingleFocus ? "flex-col lg:flex-row" : "flex-col"
                    } ${isDimmed ? "opacity-80" : "opacity-100"}`}
                  >
                    {/* Subtle Cursor-Tracked Illumination (Pure CSS, Zero Re-renders) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
                      style={{
                        background:
                          "radial-gradient(420px circle at var(--mx, 50%) var(--my, 35%), rgba(111, 156, 175, 0.12), transparent 65%)",
                      }}
                    />

                    {/* Uncropped Scientific Figure Stage */}
                    <motion.div
                      layoutId={prefersReducedMotion ? undefined : `research-card-figure-${item.id}`}
                      transition={prefersReducedMotion ? { duration: 0.12 } : CARD_MORPH_TRANSITION}
                      style={{ willChange: "transform" }}
                      className={`relative shrink-0 overflow-hidden flex items-center justify-center p-3 ${
                        isSingleFocus
                          ? "w-full lg:w-[52%] h-[260px] lg:h-auto lg:min-h-[380px] border-b lg:border-b-0 lg:border-r border-[rgba(111,156,175,0.16)]"
                          : isFeaturedRow
                          ? "w-full h-[240px] lg:h-[260px] border-b border-[rgba(111,156,175,0.16)]"
                          : "w-full h-[210px] lg:h-[225px] border-b border-[rgba(111,156,175,0.16)]"
                      } ${item.id === "breast-cancer-dbt" ? "bg-black" : "bg-white"}`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-contain object-center transition-transform duration-300 ease-out group-hover:scale-[1.025]"
                      />
                    </motion.div>

                    {/* Scientific Plate Content */}
                    <div className="relative z-20 flex-1 min-w-0 flex flex-col justify-between p-5 sm:p-6 text-[#f8fafc]">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          {item.category && (
                            <span className="text-xs font-medium text-[#8EAFBF]">
                              {item.category}
                            </span>
                          )}
                          <ArrowUpRight
                            size={15}
                            aria-hidden="true"
                            className="text-[#6F9CAF] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0"
                          />
                        </div>

                        <h3
                          className={`font-semibold leading-[1.3] text-[#f8fafc] tracking-[-0.015em] m-0 ${
                            isSingleFocus
                              ? "text-xl sm:text-2xl"
                              : isFeaturedRow
                              ? "text-lg sm:text-[19px] line-clamp-2"
                              : "text-[16.5px] sm:text-[17.5px] line-clamp-2"
                          }`}
                        >
                          {item.title}
                        </h3>

                        <p
                          className={`text-[13.5px] text-[#cbd5e1] leading-[1.65] font-normal m-0 ${
                            isSingleFocus ? "line-clamp-5" : "line-clamp-3"
                          }`}
                        >
                          {item.description}
                        </p>
                      </div>

                      {/* Structured Scientific Metadata & Attribution Footer */}
                      <div className="pt-4 mt-4 border-t border-[rgba(111,156,175,0.14)] space-y-2.5">
                        {primaryModality && (
                          <div className="flex items-baseline justify-between gap-3 text-xs">
                            <span className="text-[#94a3b8] shrink-0">Primary signal</span>
                            <span className="text-[#e2e8f0] text-right truncate" title={primaryModality}>
                              {primaryModality}
                            </span>
                          </div>
                        )}

                        {item.figureSource && (
                          <p
                            className="text-[11.5px] text-[#94a3b8] font-serif italic truncate m-0"
                            title={item.figureSource}
                          >
                            Figure: {item.figureSource}
                          </p>
                        )}

                        <div className="pt-0.5 flex items-center justify-between text-[13px] font-medium text-[#8EAFBF] group-hover:text-[#f8fafc] transition-colors">
                          <span className="underline underline-offset-4 decoration-[#6F9CAF]/50 group-hover:decoration-[#f8fafc] transition-colors">
                            Open study dossier
                          </span>
                          <span className="text-xs font-mono text-[#94a3b8] group-hover:text-[#cbd5e1] transition-colors">
                            Protocol &amp; results
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export { Gallery4 };
