"use client";

import Image from "next/image";
import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { MediaSlide } from "@/data/portfolio";

interface ImageLightboxProps {
  slides: MediaSlide[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  contextLabel?: string;
}

export function ImageLightbox({
  slides,
  activeIndex,
  onClose,
  onNavigate,
  contextLabel,
}: ImageLightboxProps) {
  const current = slides[activeIndex];
  const hasMultiple = slides.length > 1;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (hasMultiple && event.key === "ArrowRight") {
        onNavigate((activeIndex + 1) % slides.length);
      } else if (hasMultiple && event.key === "ArrowLeft") {
        onNavigate((activeIndex - 1 + slides.length) % slides.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, hasMultiple, onClose, onNavigate, slides.length]);

  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      id="media-lightbox"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-border bg-card shadow-2xl"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6">
          <div className="min-w-0">
            {contextLabel && (
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-primary">
                {contextLabel}
              </p>
            )}
            <h3 className="truncate text-sm font-semibold text-foreground sm:text-base">
              {current.title}
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {hasMultiple && (
              <span className="tabular-nums-mono font-mono text-xs text-muted-foreground">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(slides.length).padStart(2, "0")}
              </span>
            )}
            <button
              type="button"
              id="lightbox-close"
              onClick={onClose}
              aria-label="Close image preview"
              className="inline-flex size-8 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:border-primary/60 hover:text-primary cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* Main Image Viewport */}
        <div className="relative flex min-h-[260px] flex-1 items-center justify-center bg-background/95 p-3 sm:min-h-[420px] sm:p-6">
          <div className="relative h-[55vh] w-full sm:h-[64vh]">
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="(max-width: 1024px) 95vw, 960px"
              className="object-contain"
              priority
            />
          </div>

          {hasMultiple && (
            <>
              <button
                type="button"
                id="lightbox-prev"
                onClick={() =>
                  onNavigate((activeIndex - 1 + slides.length) % slides.length)
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-md border border-border bg-card/90 text-foreground shadow-md backdrop-blur-sm transition-colors hover:border-primary hover:text-primary cursor-pointer"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                id="lightbox-next"
                onClick={() => onNavigate((activeIndex + 1) % slides.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-md border border-border bg-card/90 text-foreground shadow-md backdrop-blur-sm transition-colors hover:border-primary hover:text-primary cursor-pointer"
              >
                <ChevronRight className="size-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption & Slide Strip */}
        <div className="border-t border-border bg-card px-4 py-3 sm:px-6">
          <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {current.caption}
          </p>

          {hasMultiple && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {slides.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => onNavigate(idx)}
                  className={`rounded border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                    idx === activeIndex
                      ? "border-primary bg-primary/15 font-semibold text-primary"
                      : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")} &middot; {slide.title}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
