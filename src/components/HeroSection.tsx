import React, { useEffect, useRef, useState } from 'react';
import { ArrowRightLong } from './Icons';

interface HeroSectionProps {
  onPrimaryCta: () => void;
}

export function HeroSection({ onPrimaryCta }: HeroSectionProps) {
  const [isActivated, setIsActivated] = useState(false);
  const timerRef = useRef<number | null>(null);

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

  return (
    <section
      id="top"
      className="relative w-full min-h-[540px] bg-[#060341] overflow-hidden flex items-center"
    >
      {/* Full-bleed consulting team photo behind deep blue overlay */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <img
          src="/assets/aistudio/Reclaim_Your_Edge__Mastering_New_Skills_at_Any_Career_Stage_a031e66e.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(6, 3, 65, 0.90) 0%, rgba(8, 5, 68, 0.84) 50%, rgba(6, 3, 65, 0.74) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px] py-16 md:py-20">
        <div className="max-w-[780px]">
          <h1 className="text-[36px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.15] tracking-[-0.01em] text-[#FE9000] [text-wrap:balance]">
            Unlock Smarter Consulting &amp;
            <br className="hidden sm:inline" /> Strategic Advisory
          </h1>

          <p className="mt-5 text-[17px] sm:text-[20px] font-semibold leading-[1.48] text-white max-w-[660px]">
            Make informed decisions with expert guidance that strengthens your strategy and
            supports sustainable business growth.
          </p>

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
    </section>
  );
}
