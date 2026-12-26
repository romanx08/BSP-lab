"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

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

const MORPH_TRANSITION = {
  type: "spring" as const,
  stiffness: 320,
  damping: 32,
  mass: 0.9,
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
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [snapCount, setSnapCount] = useState(items.length);

  useEffect(() => {
    if (!carouselApi) {
      return;
    }
    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
      setCurrentSlide(carouselApi.selectedScrollSnap());
      setSnapCount(carouselApi.scrollSnapList().length);
    };

    updateSelection();
    carouselApi.on("select", updateSelection);
    carouselApi.on("reInit", updateSelection);

    return () => {
      carouselApi.off("select", updateSelection);
      carouselApi.off("reInit", updateSelection);
    };
  }, [carouselApi]);

  return (
    <section aria-labelledby="research-directions-heading" className="py-4 md:py-6">
      {/* Editorial Section Header + Navigation Controls */}
      <div className="gallery4-header flex flex-col md:flex-row md:items-end justify-between gap-6 pb-7 border-b border-[var(--border-color)] mb-7">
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

        {/* Navigation Controls with Position Readout */}
        <div className="flex shrink-0 items-center gap-3 self-end md:self-auto">
          <span
            className="text-xs font-mono tabular-nums text-[var(--text-muted)] mr-1"
            aria-live="polite"
          >
            {Math.min(currentSlide + 1, Math.max(snapCount, 1))} / {Math.max(snapCount, 1)}
          </span>
          <Button
            size="icon"
            variant="outline"
            onClick={() => carouselApi?.scrollPrev()}
            disabled={!canScrollPrev}
            className="rounded-full border-[var(--border-medium)] bg-[#040d1d] text-[var(--text-primary)] hover:bg-[#081c3a] hover:border-[#6F9CAF] disabled:opacity-30 size-10 transition-colors focus-visible:ring-2 focus-visible:ring-[#6F9CAF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#010a1a]"
            title="Previous research direction"
            aria-label="Previous research direction"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </Button>
          <Button
            size="icon"
            variant="outline"
            onClick={() => carouselApi?.scrollNext()}
            disabled={!canScrollNext}
            className="rounded-full border-[var(--border-medium)] bg-[#040d1d] text-[var(--text-primary)] hover:bg-[#081c3a] hover:border-[#6F9CAF] disabled:opacity-30 size-10 transition-colors focus-visible:ring-2 focus-visible:ring-[#6F9CAF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#010a1a]"
            title="Next research direction"
            aria-label="Next research direction"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      {/* Quick-Jump Domain Index (scrolls to the corresponding plate) */}
      <nav
        aria-label="Research directions index"
        className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-7 text-xs sm:text-[13px]"
      >
        {items.map((item, idx) => {
          const targetSnap = Math.min(idx, Math.max(snapCount - 1, 0));
          const isCurrent = currentSlide === targetSnap && idx === currentSlide;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => carouselApi?.scrollTo(targetSnap)}
              className={`py-1.5 border-b-2 transition-colors cursor-pointer bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] rounded-xs ${
                isCurrent
                  ? "border-[#6F9CAF] text-[var(--text-primary)] font-medium"
                  : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {item.category || item.title}
            </button>
          );
        })}
      </nav>

      {/* Carousel Track */}
      <div
        className="gallery4-carousel-track w-full"
        style={{
          marginTop: "0",
          marginBottom: "0",
          paddingTop: "0",
        }}
      >
        <Carousel
          setApi={setCarouselApi}
          opts={{
            align: "start",
            loop: false,
            breakpoints: {
              "(max-width: 768px)": {
                dragFree: true,
              },
            },
          }}
        >
          <CarouselContent
            className="-ml-6 py-2"
            style={{ marginLeft: "-1.5rem" }}
          >
            {items.map((item) => {
              const isExpanded = activeItemId === item.id;
              const primaryModality = item.signalTypes?.[0];

              return (
                <CarouselItem
                  key={item.id}
                  className="pl-6 basis-[90%] sm:basis-[410px] md:basis-[450px] lg:basis-[470px] shrink-0 grow-0"
                  style={{ paddingLeft: "1.5rem" }}
                >
                  <div
                    ref={(el) => registerTriggerRef?.(item.id, el)}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isExpanded}
                    aria-haspopup="dialog"
                    aria-label={`Open research dossier: ${item.title}`}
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
                    className="group block rounded-lg cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#010a1a] h-full"
                  >
                    {isExpanded ? (
                      /* Fixed-size placeholder preserves carousel scroll position & prevents layout shift while expanded */
                      <div
                        aria-hidden="true"
                        className="h-[540px] md:h-[565px] w-full rounded-lg border border-white/[0.05] bg-[#040d1d]/30"
                      />
                    ) : (
                      <motion.div
                        layoutId={prefersReducedMotion ? undefined : `research-card-shell-${item.id}`}
                        transition={MORPH_TRANSITION}
                        className="group relative h-[540px] md:h-[565px] w-full overflow-hidden rounded-lg border border-[rgba(111,156,175,0.2)] hover:border-[rgba(111,156,175,0.48)] bg-[#040d1d] hover:bg-[#061226] transition-colors duration-200 flex flex-col"
                      >
                        {/* Publication Figure Plate */}
                        <motion.div
                          layoutId={prefersReducedMotion ? undefined : `research-card-figure-${item.id}`}
                          transition={MORPH_TRANSITION}
                          className={`relative w-full h-[235px] md:h-[255px] shrink-0 overflow-hidden border-b border-[rgba(111,156,175,0.16)] flex items-center justify-center p-3 ${
                            item.id === "breast-cancer-dbt" ? "bg-black" : "bg-white"
                          }`}
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="eager"
                            decoding="sync"
                            className="h-full w-full object-contain object-center"
                          />
                        </motion.div>

                        {/* Scientific Plate Body */}
                        <div className="gallery4-card-bottom flex-1 flex flex-col justify-between p-5 sm:p-6 text-[#f8fafc]">
                          <div className="space-y-3">
                            {item.category && (
                              <span className="block text-xs font-medium text-[#8EAFBF] tracking-normal">
                                {item.category}
                              </span>
                            )}

                            <motion.h3
                              layoutId={prefersReducedMotion ? undefined : `research-card-title-${item.id}`}
                              transition={MORPH_TRANSITION}
                              className="gallery4-card-title text-lg sm:text-[19px] font-semibold leading-[1.3] text-[#f8fafc] line-clamp-2 tracking-[-0.015em] m-0"
                            >
                              {item.title}
                            </motion.h3>

                            <p className="gallery4-card-desc text-[13.5px] text-[#cbd5e1] line-clamp-3 leading-[1.65] font-normal m-0">
                              {item.description}
                            </p>
                          </div>

                          {/* Structured Scientific Metadata & Attribution Footer */}
                          <div className="pt-4 mt-4 border-t border-[rgba(111,156,175,0.14)] space-y-3">
                            {primaryModality && (
                              <div className="flex items-baseline justify-between gap-4 text-xs">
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

                            <div className="pt-1 flex items-center justify-between text-[13px] font-medium text-[#8EAFBF] group-hover:text-[#f8fafc] transition-colors">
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
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>

        {/* Carousel Pagination Dots synced to actual scrollSnapList stops */}
        <div
          className="gallery4-dots-container flex justify-center items-center gap-2.5"
          style={{
            marginTop: "1.75rem",
            marginBottom: "0.75rem",
            paddingTop: "0",
            paddingBottom: "0",
          }}
        >
          {Array.from({ length: snapCount }).map((_, index) => (
            <button
              key={index}
              type="button"
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] ${
                currentSlide === index
                  ? "w-8 bg-[#f8fafc]"
                  : "w-2 bg-[#94a3b8] opacity-45 hover:opacity-80"
              }`}
              onClick={() => carouselApi?.scrollTo(index)}
              aria-label={`Go to research slide ${index + 1}`}
              aria-current={currentSlide === index ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export { Gallery4 };
