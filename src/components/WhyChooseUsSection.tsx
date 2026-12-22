import React, { useState } from 'react';
import {
  AnalyticsChartIcon,
  HandshakeIcon,
  SearchMagnifierIcon,
  SproutFocusIcon,
} from './Icons';

const PILLARS = [
  {
    id: 'client-centered',
    title: 'Client-Centered Approach',
    description:
      'We take time to understand your needs and tailor our support to fit you, ensuring your experience feels personal, thoughtful, and effective.',
    icon: <HandshakeIcon />,
  },
  {
    id: 'transparent',
    title: 'Transparent Processes',
    description:
      'We keep every step clear and straight forward, giving you full visibility so you always understand what’s happening and why it matters.',
    icon: <SearchMagnifierIcon />,
  },
  {
    id: 'results',
    title: 'Results That Matter',
    description:
      'We focus on delivering measurable outcomes progress you can track, value you can feel, and results that truly support your future.',
    icon: <AnalyticsChartIcon />,
  },
  {
    id: 'sustainable',
    title: 'Sustainable Focus',
    description:
      'Every solution is designed with long-term stability in mind, helping you build lasting growth rather than quick, short-term results.',
    icon: <SproutFocusIcon />,
  },
];

export function WhyChooseUsSection() {
  const [activeId, setActiveId] = useState<string>('transparent');

  return (
    <section id="why-choose-us" className="w-full bg-[#02032A] py-[88px] md:py-[100px]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[148px]">
        <h2 className="text-center text-[24px] md:text-[26px] font-bold uppercase tracking-[0.03em] text-[#FE9000] mb-4">
          WHY CHOOSE US
        </h2>
        <p className="max-w-[660px] mx-auto text-center text-[15.5px] md:text-[16px] font-medium leading-[1.58] text-white mb-14">
          Whether you need business advisory, investment guidance, or real-estate credit support,
          our team is ready to assist you. Tell us what you need help with, and we’ll respond with
          the best solution tailored to your goals.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PILLARS.map((pillar) => {
            const isActive = activeId === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveId(pillar.id)}
                className={`text-left bg-white rounded-[22px] px-8 sm:px-11 py-9 sm:py-10 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE9000] ${
                  isActive
                    ? 'border-[3px] border-[#FE9000] shadow-xl'
                    : 'border-[3px] border-transparent hover:border-[#FE9000]/50 shadow-lg'
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-5">
                  <h3 className="text-[20px] sm:text-[22px] font-bold text-[#020320] leading-[1.25]">
                    {pillar.title}
                  </h3>
                  <span className="shrink-0">{pillar.icon}</span>
                </div>
                <p className="text-[16px] sm:text-[17.5px] font-medium leading-[1.58] text-[#3F3F48]">
                  {pillar.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
