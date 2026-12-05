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
import { OptimizedImage } from "@/components/ui/optimized-image";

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

        {/* Navigation Arrow Controls - clean, restrained editorial controls */}
        <div className="flex shrink-0 gap-2 items-center self-end sm:self-auto sm:pb-1">
          <Button
            size="icon"
            variant="outline"
            onClick={() => {
              carouselApi?.scrollPrev();
            }}
            disabled={!canScrollPrev}
            className="rounded-md border border-white/[0.12] bg-transparent hover:bg-white/[0.06] text-white/80 hover:text-white disabled:opacity-25 size-9 shadow-none transition-colors"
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
            className="rounded-md border border-white/[0.12] bg-transparent hover:bg-white/[0.06] text-white/80 hover:text-white disabled:opacity-25 size-9 shadow-none transition-colors"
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
            {items.map((item, index) => (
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
                  className="group block rounded-lg cursor-pointer select-none focus:outline-none focus-visible:ring-1 focus-visible:ring-white/40 h-full"
                >
                  <div className="group relative h-[520px] md:h-[550px] w-full overflow-hidden rounded-lg border border-white/[0.1] hover:border-white/25 bg-[var(--bg-card)] transition-colors duration-300 flex flex-col">
                    {/* Editorial Eyebrow Header: Topic Index & Category */}
                    <div className="px-5 py-3.5 flex items-center justify-between text-xs border-b border-white/[0.08] bg-[#040d1d]">
                      {item.index && (
                        <span className="font-mono text-[11px] tracking-widest text-[#6F9CAF] uppercase">
                          Topic {item.index}
                        </span>
                      )}
                      {item.category && (
                        <span className="text-[11px] font-normal tracking-wide text-white/65">
                          {item.category}
                        </span>
                      )}
                    </div>

                    {/* Publication Figure Frame (Uncropped, full axis & label legibility) */}
                    <div
                      className={`relative w-full h-[230px] md:h-[250px] shrink-0 overflow-hidden border-b border-white/[0.08] flex items-center justify-center p-2.5 ${
                        item.id === "breast-cancer-dbt" ? "bg-black" : "bg-white"
                      }`}
                    >
                      <OptimizedImage
                        src={item.image}
                        alt={item.title}
                        containerClassName="h-full w-full flex items-center justify-center"
                        className="h-full w-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        priority={index < 2}
                      />
                    </div>

                    {/* Scientific Summary & Attribution Block */}
                    <div className="gallery4-card-bottom flex-1 flex flex-col justify-between p-5 sm:p-6 text-white bg-[#040d1d]">
                      <div>
                        <h3 className="gallery4-card-title text-lg sm:text-[19px] font-semibold leading-snug text-white line-clamp-2 mb-2.5 tracking-tight">
                          {item.title}
                        </h3>

                        <p className="gallery4-card-desc text-xs sm:text-[13px] text-white/75 line-clamp-3 leading-relaxed font-normal m-0">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-3 mt-3 border-t border-white/[0.07] space-y-2">
                        {item.figureSource && (
                          <p className="font-mono text-[10px] text-white/45 truncate m-0" title={item.figureSource}>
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
              className={`h-1 rounded-xs transition-all duration-300 ${
                currentSlide === index
                  ? "w-6 bg-white/80"
                  : "w-2 bg-white/20 hover:bg-white/40"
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
