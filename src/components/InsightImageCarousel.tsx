import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';
import type { InsightImageSlide } from '../data/insightsData';

interface InsightImageCarouselProps {
  slides: InsightImageSlide[];
  intervalMs?: number;
  staggerMs?: number;
  aspectClassName?: string;
  roundedClassName?: string;
  showCaption?: boolean;
  onSlideClick?: () => void;
}

export function InsightImageCarousel({
  slides,
  intervalMs = 4800,
  staggerMs = 0,
  aspectClassName = 'aspect-[1186/949]',
  roundedClassName = 'rounded-[8px]',
  showCaption = false,
  onSlideClick,
}: InsightImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(staggerMs === 0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<number, boolean>>({});

  const touchStartX = useRef<number | null>(null);
  const activeIndexRef = useRef(0);
  const remainingRef = useRef(intervalMs);
  const lastStartRef = useRef<number>(Date.now());
  const timerRef = useRef<number | null>(null);

  const count = slides.length;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (staggerMs === 0) {
      setHasStarted(true);
      return;
    }
    const id = window.setTimeout(() => {
      setHasStarted(true);
    }, staggerMs);
    return () => window.clearTimeout(id);
  }, [staggerMs]);

  const goToSlide = useCallback(
    (nextIndex: number, dir: 'next' | 'prev') => {
      const current = activeIndexRef.current;
      if (nextIndex === current) return;
      setDirection(dir);
      setPrevIndex(current);
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
      remainingRef.current = intervalMs;
      lastStartRef.current = Date.now();
    },
    [intervalMs]
  );

  const goNext = useCallback(() => {
    if (count <= 1) return;
    goToSlide((activeIndex + 1) % count, 'next');
  }, [activeIndex, count, goToSlide]);

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    goToSlide((activeIndex - 1 + count) % count, 'prev');
  }, [activeIndex, count, goToSlide]);

  useEffect(() => {
    if (count <= 1 || prefersReducedMotion || !hasStarted) return;

    if (isPaused) {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      const elapsed = Date.now() - lastStartRef.current;
      remainingRef.current = Math.max(400, remainingRef.current - elapsed);
      return;
    }

    lastStartRef.current = Date.now();
    timerRef.current = window.setTimeout(() => {
      goNext();
    }, remainingRef.current);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [activeIndex, count, goNext, hasStarted, isPaused, prefersReducedMotion]);

  useEffect(() => {
    if (prevIndex === null) return;
    const clearId = window.setTimeout(() => setPrevIndex(null), 750);
    return () => window.clearTimeout(clearId);
  }, [prevIndex]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  if (count === 0) {
    return null;
  }

  const activeSlide = slides[activeIndex] ?? slides[0];
  const progressVars = {
    '--insight-interval': `${intervalMs}ms`,
  } as React.CSSProperties;

  return (
    <div
      className={`insight-carousel group relative w-full ${aspectClassName} ${roundedClassName} overflow-hidden bg-[#0A0836] select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE9000]`}
      data-paused={isPaused || !hasStarted ? 'true' : 'false'}
      style={progressVars}
      role="region"
      aria-roledescription="carousel"
      aria-label="Insight photography gallery"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slides stack */}
      {slides.map((slide, idx) => {
        const isActive = idx === activeIndex;
        const isExiting = idx === prevIndex && idx !== activeIndex;
        const isFailed = Boolean(failedSlides[idx]);

        const hiddenTranslate =
          direction === 'next' ? 'translate-x-5' : '-translate-x-5';
        const exitTranslate =
          direction === 'next' ? '-translate-x-5' : 'translate-x-5';

        const stateClass = isActive
          ? 'opacity-100 translate-x-0 z-20'
          : isExiting
            ? `opacity-0 ${exitTranslate} z-10`
            : `opacity-0 ${hiddenTranslate} z-0 pointer-events-none`;

        return (
          <div
            key={`${slide.src}-${idx}`}
            aria-hidden={!isActive}
            onClick={onSlideClick}
            className={`absolute inset-0 w-full h-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              onSlideClick ? 'cursor-pointer' : ''
            } ${stateClass}`}
          >
            {isFailed ? (
              <div className="w-full h-full bg-gradient-to-br from-[#060341] via-[#131059] to-[#231B6B] flex flex-col items-center justify-center px-6 text-center text-white/85">
                <ImageOff className="w-8 h-8 mb-3 text-[#FE9000]" aria-hidden="true" />
                <p className="text-[14px] font-medium max-w-[260px] leading-snug">
                  {slide.caption ?? slide.alt}
                </p>
              </div>
            ) : (
              <img
                src={slide.src}
                alt={slide.alt}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedSlides((prev) => ({ ...prev, [idx]: true }))
                }
                className={`w-full h-full object-cover object-center ${
                  isActive && !prefersReducedMotion ? 'animate-insight-zoom' : ''
                }`}
              />
            )}
          </div>
        );
      })}

      {/* Measured bottom scrim for crisp bar/caption legibility */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-24 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
        aria-hidden="true"
      />

      {/* Previous / Next Controls */}
      {count > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/45 hover:bg-[#FE9000] text-white backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/45 hover:bg-[#FE9000] text-white backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Optional subtle editorial caption (detail view) + progress bars */}
      <div className="absolute inset-x-0 bottom-0 z-30 px-4 pb-3.5 pt-2 flex flex-col gap-2">
        {showCaption && activeSlide?.caption && (
          <p
            key={`caption-${activeIndex}`}
            className="text-[13px] sm:text-[13.5px] font-medium text-white/95 leading-snug drop-shadow-sm transition-opacity duration-500"
          >
            {activeSlide.caption}
          </p>
        )}

        {count > 1 && (
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose image slide">
            {slides.map((_, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={`bar-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show image ${idx + 1} of ${count}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    goToSlide(idx, idx > activeIndex ? 'next' : 'prev');
                  }}
                  className="relative flex-1 py-2 -my-2 flex items-center cursor-pointer group/bar focus-visible:outline-none"
                >
                  <span className="block w-full h-[3px] rounded-full bg-white/35 overflow-hidden group-hover/bar:bg-white/55 transition-colors">
                    {isActive && (
                      <span
                        key={`fill-${activeIndex}-${hasStarted}`}
                        className="block w-full h-full bg-[#FE9000] rounded-full animate-insight-progress"
                      />
                    )}
                    {!isActive && idx < activeIndex && (
                      <span className="block w-full h-full bg-white/80 rounded-full" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
