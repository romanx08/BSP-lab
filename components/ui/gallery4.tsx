"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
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
  onItemSelect?: (item: Gallery4Item) => void;
}

const Gallery4 = ({
  title = "Research Directions",
  description = "Explore computational biomedical engineering projects spanning acoustic diagnostics, cardiac signal processing, sleep polysomnography, and non-contact ambient health sensing.",
  items = [],
  onItemSelect,
}: Gallery4Props) => {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (!carouselApi) {
      return;
    }
    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
      setCurrentSlide(carouselApi.selectedScrollSnap());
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
            {items.map((item) => (
              <CarouselItem
                key={item.id}
                className="pl-6 basis-[88%] sm:basis-[380px] md:basis-[420px] lg:basis-[440px] shrink-0 grow-0"
                style={{ paddingLeft: "1.5rem" }}
              >
                <div
                  role="button"
                  tabIndex={0}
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
                  <div className="group relative h-[500px] md:h-[540px] w-full overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-lg hover:shadow-2xl transition-all duration-300">
                    {/* Background Medical Imagery */}
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 z-0"
                    />

                    {/* Dark gradient overlay positioned behind text and above image */}
                    <div
                      className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-t from-black/95 via-black/60 via-45% to-transparent"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(0, 0, 0, 0.96) 0%, rgba(0, 0, 0, 0.85) 35%, rgba(0, 0, 0, 0.55) 60%, rgba(0, 0, 0, 0.20) 80%, transparent 100%)",
                      }}
                    />

                    {/* Generous Internal Padding (p-6 sm:p-8) for Title, Summary & Action with pure white text */}
                    <div
                      className="gallery4-card-bottom absolute inset-x-0 bottom-0 z-10 flex flex-col items-start p-6 sm:p-8 text-white !text-white pointer-events-none"
                      style={{
                        padding: "1.75rem 2rem",
                        color: "#ffffff",
                        boxSizing: "border-box",
                      }}
                    >
                      <h3
                        className="gallery4-card-title text-xl sm:text-2xl font-bold leading-snug text-white !text-white line-clamp-2 mb-2.5 group-hover:text-blue-200 transition-colors pointer-events-auto"
                        style={{
                          color: "#ffffff",
                          textShadow: "0 2px 4px rgba(0, 0, 0, 0.9)",
                        }}
                      >
                        {item.title}
                      </h3>

                      <p
                        className="gallery4-card-desc text-xs sm:text-sm text-white/90 !text-white/90 line-clamp-2 leading-relaxed mb-6 pointer-events-auto"
                        style={{
                          color: "rgba(255, 255, 255, 0.92)",
                          textShadow: "0 1px 3px rgba(0, 0, 0, 0.85)",
                        }}
                      >
                        {item.description}
                      </p>

                      <div
                        className="gallery4-explore-link inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-300 !text-blue-300 group-hover:text-blue-200 group-hover:!text-blue-200 transition-colors pointer-events-auto"
                        style={{
                          color: "#93c5fd",
                        }}
                      >
                        <span style={{ color: "inherit" }}>
                          Explore Topic &amp; Clinical Impact
                        </span>
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1.5" />
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Carousel Pagination Dots with Clean, Balanced Spacing */}
        <div
          className="gallery4-dots-container flex justify-center items-center gap-2.5"
          style={{
            marginTop: "1.75rem",
            marginBottom: "0.75rem",
            paddingTop: "0",
            paddingBottom: "0",
          }}
        >
          {items.map((_, index) => (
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
