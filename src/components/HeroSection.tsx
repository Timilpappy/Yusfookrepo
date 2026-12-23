import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ArrowRightLong } from './Icons';

interface HeroSectionProps {
  onPrimaryCta: () => void;
}

interface HeroSlide {
  id: string;
  image: string;
  headlineLine1: string;
  headlineLine2: string;
  description: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'advisory',
    image:
      '/assets/aistudio/Reclaim_Your_Edge__Mastering_New_Skills_at_Any_Career_Stage_a031e66e.jpg',
    headlineLine1: 'Unlock Smarter Consulting &',
    headlineLine2: 'Strategic Advisory',
    description:
      'Make informed decisions with expert guidance that strengthens your strategy, business advisory systems, and sustainable growth.',
  },
  {
    id: 'cooperative',
    image: '/src/assets/images/hero_slide_coop_ng_1798015128699.jpg',
    headlineLine1: 'YUSCOOP & Digital Ajo –',
    headlineLine2: 'The YUSCIRCLE',
    description:
      'Structured record-keeping, verified accountability, and transparent governance for cooperative finance and rotational savings (Adashe, Isusu).',
  },
  {
    id: 'realestate',
    image: '/src/assets/images/hero_slide_realestate_ng_1798015130292.jpg',
    headlineLine1: 'Flexible Real Estate Banking &',
    headlineLine2: 'Venture Incubation',
    description:
      'Making housing achievable through Buy Now – Build – Pay Later while equipping startups and founders with data, structure, and mentorship.',
  },
];

export function HeroSection({ onPrimaryCta }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isActivated, setIsActivated] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || isPaused) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, [isPaused]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleClick = () => {
    setIsActivated(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      onPrimaryCta();
      timerRef.current = window.setTimeout(() => {
        setIsActivated(false);
      }, 450);
    }, 220);
  };

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="top"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Yusfook Consulting highlights"
      className="relative w-full min-h-[540px] md:min-h-[580px] bg-[#060341] overflow-hidden flex items-center"
    >
      {/* Crossfading full-bleed sharp background images behind deep blue overlay */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => {
          const isVisible = idx === activeIndex;
          return (
            <img
              key={slide.id}
              src={slide.image}
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-out ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
              referrerPolicy="no-referrer"
            />
          );
        })}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(6, 3, 65, 0.90) 0%, rgba(8, 5, 68, 0.80) 52%, rgba(6, 3, 65, 0.68) 100%)',
          }}
        />
      </div>

      {/* Main Slide Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px] pt-16 pb-24 md:py-24">
        <div className="max-w-[780px] min-h-[250px] sm:min-h-[280px] flex flex-col justify-center">
          <div key={currentSlide.id} className="transition-opacity duration-500 ease-out">
            <h1 className="text-[36px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.15] tracking-[-0.01em] text-[#FE9000] [text-wrap:balance]">
              {currentSlide.headlineLine1}
              <br className="hidden sm:inline" /> {currentSlide.headlineLine2}
            </h1>

            <p className="mt-5 text-[17px] sm:text-[20px] font-semibold leading-[1.48] text-white max-w-[660px]">
              {currentSlide.description}
            </p>
          </div>

          <div className="mt-10 flex items-center">
            <button
              type="button"
              onClick={handleClick}
              className={`group font-semibold text-[13px] tracking-[0.04em] rounded-[14px] px-8 py-4 inline-flex items-center gap-4 shadow-md transition-all duration-300 ease-out cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] ${
                isActivated
                  ? 'bg-[#FACC15] text-[#020320] scale-[0.98] shadow-[0_0_0_5px_rgba(250,204,21,0.32)]'
                  : 'bg-white text-[#020320] hover:bg-[#FFF8DC] active:bg-[#FACC15] active:scale-[0.98]'
              }`}
            >
              <span>GET CONSULTATION</span>
              <ArrowRightLong className="w-6 h-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Carousel Controls */}
      <div className="absolute inset-x-0 bottom-6 z-20 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px] flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5" role="tablist" aria-label="Hero slides">
          {HERO_SLIDES.map((slide, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Show slide ${idx + 1}: ${slide.headlineLine1} ${slide.headlineLine2}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE9000] ${
                  isSelected
                    ? 'w-9 bg-[#FE9000]'
                    : 'w-3 bg-white/50 hover:bg-white/80'
                }`}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Previous slide"
            className="w-10 h-10 rounded-full bg-white/15 hover:bg-[#FE9000] text-white flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE9000]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next slide"
            className="w-10 h-10 rounded-full bg-white/15 hover:bg-[#FE9000] text-white flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE9000]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
