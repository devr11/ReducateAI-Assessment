"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Slide = {
  src: string;
  alt: string;
};

export default function SwiperCarousel({
  slides,
  className,
  imageClassName,
  autoplayMs = 4000,
  controls = false,
}: {
  slides: Slide[];
  className?: string;
  imageClassName?: string;
  autoplayMs?: number;
  controls?: boolean;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selected, setSelected] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    const timer = window.setInterval(() => emblaApi.scrollNext(), autoplayMs);
    return () => {
      window.clearInterval(timer);
      emblaApi.off("select", onSelect);
    };
  }, [autoplayMs, emblaApi]);

  return (
    <div className={cn("relative", className)}>
      <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide) => (
            <div className="min-w-0 flex-[0_0_100%]" key={slide.src}>
              <div className={cn("relative h-[440px] overflow-hidden rounded-2xl", imageClassName)}>
                <Image src={slide.src} alt={slide.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" priority={selected === 0} />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/72 via-primary/10 to-transparent" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((slide, index) => (
          <button
            aria-label={`Go to slide ${index + 1}`}
            className={cn("h-2 rounded-full bg-white/55 transition-all", selected === index ? "w-9 bg-accent" : "w-2")}
            key={slide.src}
            onClick={() => emblaApi?.scrollTo(index)}
          />
        ))}
      </div>
      {controls && (
        <>
          <button aria-label="Previous slide" onClick={scrollPrev} className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-accent text-white shadow-glow">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button aria-label="Next slide" onClick={scrollNext} className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-accent text-white shadow-glow">
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}
    </div>
  );
}
