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
  duration: 0.34,
  ease: [0.22, 1, 0.36, 1] as const,
};

const Gallery4 = ({
  title = "Research Directions",
  description = "Explore computational biomedical engineering projects spanning acoustic diagnostics, cardiac signal processing, sleep polysomnography, and non-contact ambient health sensing.",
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
    <section className="py-6 md:py-10">
      {/* Header Block with Title, Description, and Prev/Next Navigation Controls */}
      <div className="gallery4-header flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
        <div className="flex flex-col gap-2.5 max-w-3xl">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
            {title}
          </h2>
          <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
            {description}
          </p>
        </div>

        {/* Navigation Arrow Controls - neatly aligned and balanced with title */}
        <div className="flex shrink-0 gap-3 items-center self-end sm:self-auto sm:pb-1">
          <Button
            size="icon"
            variant="outline"
            onClick={() => {
              carouselApi?.scrollPrev();
            }}
            disabled={!canScrollPrev}
            className="rounded-full border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--bg-tertiary)] disabled:opacity-30 size-10 shadow-sm transition-all"
            title="Previous research topic"
            aria-label="Previous slide"
          >
            <ArrowLeft className="size-4" />
          </Button>
          <Button
            size="icon"
            variant="outline"
            onClick={() => {
              carouselApi?.scrollNext();
            }}
            disabled={!canScrollNext}
            className="rounded-full border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--bg-tertiary)] disabled:opacity-30 size-10 shadow-sm transition-all"
            title="Next research topic"
            aria-label="Next slide"
          >
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>

      {/* Carousel Track with Balanced Spacing */}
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
          {/* Negative margin on container paired with padding on items creates distinct 24px gutters */}
          <CarouselContent
            className="-ml-6 py-2"
            style={{ marginLeft: "-1.5rem" }}
          >
            {items.map((item) => {
              const isExpanded = activeItemId === item.id;

              return (
              <CarouselItem
                key={item.id}
                className="pl-6 basis-[88%] sm:basis-[380px] md:basis-[420px] lg:basis-[440px] shrink-0 grow-0"
                style={{ paddingLeft: "1.5rem" }}
              >
                <div
                  ref={(el) => registerTriggerRef?.(item.id, el)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  aria-haspopup="dialog"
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
                  className="group block rounded-2xl cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--btn-primary-bg)] h-full"
                >
                  {/* Keep tile mounted (invisible while expanded) to prevent 1-frame remount/image flash on close */}
                  <motion.div
                    initial={false}
                    layoutId={
                      prefersReducedMotion || isExpanded
                        ? undefined
                        : `research-card-shell-${item.id}`
                    }
                    transition={MORPH_TRANSITION}
                    style={{
                      borderRadius: 12,
                      opacity: isExpanded ? 0 : 1,
                      pointerEvents: isExpanded ? "none" : "auto",
                    }}
                    className="group relative h-[480px] md:h-[510px] w-full overflow-hidden border border-white/[0.1] hover:border-white/25 bg-[#040d1d] shadow-lg flex flex-col will-change-transform"
                  >
                    {/* Uncropped Publication Figure Frame */}
                    <motion.div
                      initial={false}
                      layoutId={
                        prefersReducedMotion || isExpanded
                          ? undefined
                          : `research-card-figure-${item.id}`
                      }
                      transition={MORPH_TRANSITION}
                      className={`relative w-full h-[230px] md:h-[250px] shrink-0 overflow-hidden border-b border-white/[0.08] flex items-center justify-center p-2.5 ${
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

                    {/* Scientific Summary & Attribution Block */}
                    <div className="gallery4-card-bottom flex-1 flex flex-col justify-between p-5 sm:p-6 text-white bg-[#040d1d]">
                      <div>
                        <motion.h3
                          initial={false}
                          layout="position"
                          layoutId={
                            prefersReducedMotion || isExpanded
                              ? undefined
                              : `research-card-title-${item.id}`
                          }
                          transition={MORPH_TRANSITION}
                          className="gallery4-card-title text-lg sm:text-[19px] font-semibold leading-snug text-white line-clamp-2 mb-2.5 tracking-tight"
                        >
                          {item.title}
                        </motion.h3>

                        <p className="gallery4-card-desc text-xs sm:text-[13px] text-white/75 line-clamp-3 leading-relaxed font-normal m-0">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-3 mt-3 border-t border-white/[0.07] space-y-2">
                        {item.figureSource && (
                          <p
                            className="font-mono text-[10px] text-white/45 truncate m-0"
                            title={item.figureSource}
                          >
                            Figure: {item.figureSource}
                          </p>
                        )}
                        <div className="gallery4-explore-link inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#8EAFBF] group-hover:text-white transition-colors">
                          <span className="underline underline-offset-4 decoration-[#6F9CAF]/40 group-hover:decoration-white transition-colors">
                            Read research dossier
                          </span>
                          <ArrowRight className="size-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1.5 text-[#6F9CAF] group-hover:text-white" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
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
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? "w-8 bg-[var(--text-primary)]"
                  : "w-2 bg-[var(--text-muted)] opacity-40 hover:opacity-75"
              }`}
              onClick={() => carouselApi?.scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export { Gallery4 };
