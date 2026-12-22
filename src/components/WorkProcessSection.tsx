import React, { useEffect, useState } from 'react';

interface ProcessStep {
  id: string;
  stepNumber: string;
  kicker: string;
  title: string;
  description: string;
  outcome: string;
  images: Array<{ src: string; alt: string }>;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'understanding',
    stepNumber: '01',
    kicker: 'Discovery & Alignment',
    title: 'Understanding Your Needs',
    description:
      'We begin by listening closely to your goals and assessing your challenges.',
    outcome: 'Stakeholder Interviews · Operational Audit',
    images: [
      {
        src: '/assets/images/process-understanding.jpg',
        alt: 'Nigerian consultant listening closely during client discovery session',
      },
      {
        src: '/src/assets/images/process_needs_discovery_1797591654216.jpg',
        alt: 'Nigerian business advisor taking notes while consulting with client leadership',
      },
      {
        src: '/src/assets/images/process_needs_workshop_ng_1797857005498.jpg',
        alt: 'Nigerian advisors reviewing strategic goals and operational checklists together',
      },
      {
        src: '/src/assets/images/hero_who_we_serve_ng_1797857007291.jpg',
        alt: 'Nigerian business leaders and cooperative executives in an alignment session',
      },
    ],
  },
  {
    id: 'analysis',
    stepNumber: '02',
    kicker: 'Modeling & Forecasting',
    title: 'Analysis & Projection',
    description: 'We develop a detailed projection report to clarify your options.',
    outcome: 'Financial Projections · Scenario Clarity',
    images: [
      {
        src: '/assets/images/process-analysis.jpg',
        alt: 'Nigerian advisors reviewing financial analysis and projection data on tablet',
      },
      {
        src: '/src/assets/images/process_analysis_review_ng_1797857008290.jpg',
        alt: 'Nigerian strategy advisors reviewing printed financial charts and growth projections',
      },
      {
        src: '/assets/images/insight-strategy.jpg',
        alt: 'Nigerian leadership team examining executive financial scoreboard metrics',
      },
      {
        src: '/assets/images/insight-incubation.jpg',
        alt: 'Nigerian analysts and founders studying research reports together',
      },
    ],
  },
  {
    id: 'implementation',
    stepNumber: '03',
    kicker: 'Execution & Scale',
    title: 'Solution Implementation',
    description: 'We design and support actionable steps that align with sustainable growth',
    outcome: 'Guided Rollout · Enduring Systems',
    images: [
      {
        src: '/src/assets/images/process_impl_teamwork_ng_1797857008109.jpg',
        alt: 'Nigerian consulting team aligning launch milestones and rollout timelines',
      },
      {
        src: '/assets/aistudio/Reclaim_Your_Edge__Mastering_New_Skills_at_Any_Career_Stage_a031e66e.jpg',
        alt: 'Nigerian consultants and client leads executing rollout plan together',
      },
      {
        src: '/src/assets/images/process_impl_handshake_ng_1797857007908.jpg',
        alt: 'Nigerian executives shaking hands on strategic implementation plan',
      },
      {
        src: '/assets/images/insight-yuscoop.jpg',
        alt: 'Nigerian business partners sealing a collaborative implementation agreement',
      },
    ],
  },
];

function ProcessCard({ step, cardIndex }: { step: ProcessStep; cardIndex: number }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || isPaused) return;

    let intervalId: number | undefined;
    const startDelay = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % step.images.length);
      }, 3600);
    }, cardIndex * 850);

    return () => {
      window.clearTimeout(startDelay);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [cardIndex, isPaused, step.images.length]);

  return (
    <article
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="group border-[7px] border-[#02032A] hover:border-[#FE9000] rounded-[28px] bg-white p-5 sm:p-6 flex flex-col shadow-[0_10px_28px_rgba(2,3,42,0.08)] transition-all duration-200 hover:-translate-y-1"
    >
      {/* Multi-image crossfading viewport */}
      <div className="relative w-full aspect-square rounded-[16px] overflow-hidden bg-[#02032A]">
        {step.images.map((img, idx) => {
          const isVisible = idx === activeSlide;
          return (
            <img
              key={img.src}
              src={img.src}
              alt={img.alt}
              aria-hidden={!isVisible}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out ${
                isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
              referrerPolicy="no-referrer"
            />
          );
        })}

        {/* Subtle bottom contrast scrim for slide indicators */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/50 to-transparent"
        />

        {/* Slide indicator bars */}
        <div className="absolute inset-x-0 bottom-3 z-10 flex items-center justify-center gap-1.5">
          {step.images.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`View image ${idx + 1} for ${step.title}`}
              className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                idx === activeSlide
                  ? 'w-5 bg-[#FE9000]'
                  : 'w-2 bg-white/65 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Card Body */}
      <div className="pt-5 flex flex-col flex-1">
        <p className="text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#B86200] mb-1.5">
          Step {step.stepNumber} · {step.kicker}
        </p>

        <h3 className="text-[22px] lg:text-[23px] font-bold text-[#020320] leading-[1.25] tracking-[-0.01em] mb-2.5">
          {step.title}
        </h3>

        <p className="text-[14.5px] leading-[1.58] text-[#3F3F48] font-normal mb-4">
          {step.description}
        </p>

        <p className="mt-auto pt-3 border-t border-[#ECECEF] text-[13px] font-semibold text-[#020320]/75">
          {step.outcome}
        </p>
      </div>
    </article>
  );
}

export function WorkProcessSection() {
  return (
    <section id="work-process" className="w-full bg-white py-[84px] md:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px]">
        <div className="text-center max-w-[680px] mx-auto mb-12">
          <h2 className="text-[24px] md:text-[26px] font-bold uppercase tracking-[0.03em] text-[#FE9000] mb-3">
            OUR WORK PROCESS
          </h2>
          <p className="text-[16px] font-medium leading-[1.55] text-[#3F3F48]">
            A structured three-stage advisory process designed to turn clarity into measurable,
            long-term execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
          {PROCESS_STEPS.map((step, idx) => (
            <ProcessCard key={step.id} step={step} cardIndex={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
