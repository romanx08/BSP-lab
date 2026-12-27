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
  domain?: string;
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
  title,
  description,
  items = [],
  activeItemId = null,
  onItemSelect,
  registerTriggerRef,
}: Gallery4Props) => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedDomain, setSelectedDomain] = useState<string>("all");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const domains = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const item of items) {
      const d = item.domain || item.category;
      if (d && !seen.has(d)) {
        seen.add(d);
        list.push(d);
      }
    }
    return list;
  }, [items]);

  const visibleItems = useMemo(() => {
    if (selectedDomain === "all") return items;
    return items.filter((item) => (item.domain || item.category) === selectedDomain);
  }, [items, selectedDomain]);

  const isSingleFocus = visibleItems.length === 1;

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section aria-label="Research Directions" className="py-1">
      {/* Optional Title/Description (omitted when page header already introduces the grid) */}
      {(title || description) && (
        <div className="flex flex-col gap-2 max-w-2xl mb-6">
          {title && (
            <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] m-0">
              {title}
            </h2>
          )}
          {description && (
            <p className="text-sm md:text-[15px] text-[var(--text-secondary)] leading-relaxed m-0">
              {description}
            </p>
          )}
        </div>
      )}

      {/* Minimal Domain Filter Bar */}
      {domains.length > 1 && (
        <nav
          aria-label="Filter research directions"
          className="flex flex-wrap items-center gap-2 mb-7"
        >
          <button
            type="button"
            aria-pressed={selectedDomain === "all"}
            onClick={() => setSelectedDomain("all")}
            className={`relative px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] ${
              selectedDomain === "all"
                ? "text-[#010a1a] font-medium"
                : "text-[#cbd5e1] hover:text-[#f8fafc] bg-[#040d1d] border border-[rgba(111,156,175,0.18)] hover:border-[rgba(111,156,175,0.4)]"
            }`}
          >
            {selectedDomain === "all" && (
              <motion.span
                layoutId="research-filter-pill"
                transition={prefersReducedMotion ? { duration: 0.1 } : CARD_MORPH_TRANSITION}
                className="absolute inset-0 rounded-full bg-[#8EAFBF]"
                style={{ zIndex: 0 }}
              />
            )}
            <span className="relative z-10">All</span>
          </button>

          {domains.map((domain) => {
            const isSelected = selectedDomain === domain;
            return (
              <button
                key={domain}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedDomain(domain)}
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
                <span className="relative z-10">{domain}</span>
              </button>
            );
          })}
        </nav>
      )}

      {/* Clean Responsive Bento Grid: 1 col mobile, 2 cols tablet, 2+3 bento desktop */}
      <div
        className={`grid grid-cols-1 gap-5 sm:gap-6 ${
          isSingleFocus ? "lg:grid-cols-12" : "md:grid-cols-2 lg:grid-cols-12"
        }`}
      >
        {visibleItems.map((item, idx) => {
          const isExpanded = activeItemId === item.id;
          const isAllFive = visibleItems.length === 5;
          const isFeaturedRow = isAllFive && idx < 2;
          const isLastOddOnTablet = isAllFive && idx === 4;
          const isDimmed = hoveredId !== null && hoveredId !== item.id && !activeItemId;

          const colSpanClass = isSingleFocus
            ? "lg:col-span-12"
            : isAllFive
            ? isFeaturedRow
              ? "lg:col-span-6"
              : isLastOddOnTablet
              ? "md:col-span-2 lg:col-span-4"
              : "lg:col-span-4"
            : visibleItems.length === 2
            ? "lg:col-span-6"
            : "lg:col-span-4";

          const cardMinHeight = isSingleFocus
            ? "min-h-[300px]"
            : "h-full";

          const isDarkFigure = item.id === "breast-cancer-dbt";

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
                  <div
                    aria-hidden="true"
                    className={`${cardMinHeight} min-h-[360px] w-full rounded-xl border border-white/[0.06] bg-[#040d1d]/30`}
                  />
                ) : (
                  <motion.div
                    layoutId={prefersReducedMotion ? undefined : `research-card-shell-${item.id}`}
                    transition={prefersReducedMotion ? { duration: 0.12 } : CARD_MORPH_TRANSITION}
                    style={{ willChange: "transform" }}
                    className={`relative ${cardMinHeight} w-full overflow-hidden rounded-xl border border-[rgba(111,156,175,0.18)] hover:border-[rgba(142,175,191,0.5)] bg-[#040d1d] transition-[border-color,transform,opacity,background-color] duration-250 ease-out hover:-translate-y-1 hover:bg-[#061329] flex ${
                      isSingleFocus ? "flex-col lg:flex-row" : "flex-col"
                    } ${isDimmed ? "opacity-80" : "opacity-100"}`}
                  >
                    {/* Subtle Cursor-Tracked Illumination */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
                      style={{
                        background:
                          "radial-gradient(380px circle at var(--mx, 50%) var(--my, 35%), rgba(111, 156, 175, 0.1), transparent 65%)",
                      }}
                    />

                    {/* Soft Inset Figure Stage (avoids harsh edge-to-edge white glare) */}
                    <motion.div
                      layoutId={prefersReducedMotion ? undefined : `research-card-figure-${item.id}`}
                      transition={prefersReducedMotion ? { duration: 0.12 } : CARD_MORPH_TRANSITION}
                      style={{ willChange: "transform" }}
                      className={`relative shrink-0 p-3 pb-0 ${
                        isSingleFocus
                          ? "w-full lg:w-[50%] lg:p-4 lg:pr-0"
                          : "w-full"
                      }`}
                    >
                      <div
                        className={`w-full overflow-hidden rounded-lg flex items-center justify-center p-3.5 border border-[rgba(111,156,175,0.12)] ${
                          isSingleFocus
                            ? "h-[230px] lg:h-full lg:min-h-[280px]"
                            : isFeaturedRow
                            ? "h-[210px] lg:h-[235px]"
                            : "h-[190px] lg:h-[200px]"
                        } ${isDarkFigure ? "bg-[#050912]" : "bg-[#f1f5f9]"}`}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="eager"
                          decoding="async"
                          className="h-full w-full object-contain object-center transition-transform duration-300 ease-out group-hover:scale-[1.025]"
                        />
                      </div>
                    </motion.div>

                    {/* Minimalist Card Body */}
                    <div className="relative z-20 flex-1 min-w-0 flex flex-col justify-between p-5 text-[#f8fafc] gap-2.5">
                      <div className="flex items-center justify-between gap-3">
                        {item.category && (
                          <span className="text-[11.5px] font-medium tracking-wide text-[#8EAFBF]">
                            {item.category}
                          </span>
                        )}
                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className="text-[#8EAFBF] opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0"
                        />
                      </div>

                      <div className="space-y-2">
                        <h3
                          className={`font-semibold leading-[1.3] text-[#f8fafc] tracking-[-0.015em] m-0 ${
                            isSingleFocus
                              ? "text-xl sm:text-2xl"
                              : isFeaturedRow
                              ? "text-[18px] sm:text-[19px]"
                              : "text-[16.5px] sm:text-[17px]"
                          }`}
                        >
                          {item.title}
                        </h3>

                        <p className="text-[13.5px] text-[#94a3b8] leading-[1.6] font-normal m-0">
                          {item.description}
                        </p>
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
