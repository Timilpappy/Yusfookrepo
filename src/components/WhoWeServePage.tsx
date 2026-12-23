import React, { useState } from 'react';
import {
  AnalyticsChartIcon,
  ArrowRightLong,
  HandshakeIcon,
  SearchMagnifierIcon,
  ServiceAdvisoryIcon,
  ServiceCoopIcon,
  ServiceDigitalAjoIcon,
  ServiceIncubationIcon,
  ServiceRealEstateIcon,
  ServiceStrategyIcon,
  SproutFocusIcon,
} from './Icons';

interface WhoWeServePageProps {
  onSelectService: (serviceTitle: string) => void;
}

interface ClientSegment {
  id: string;
  category: 'Businesses' | 'Communities' | 'Real Estate';
  title: string;
  serviceMatch: string;
  description: string;
  focusAreas: string[];
  icon: React.ReactNode;
}

const CLIENT_SEGMENTS: ClientSegment[] = [
  {
    id: 'smes',
    category: 'Businesses',
    title: 'Growing SMEs & Founders',
    serviceMatch: 'Business Advisory',
    description:
      'Operationally active businesses outgrowing founder-led decision-making that need clear documentation, financial visibility, and scalable systems.',
    focusAreas: ['Financial Visibility', 'Governance Structure', 'Scalable Operations'],
    icon: <ServiceAdvisoryIcon />,
  },
  {
    id: 'corporates',
    category: 'Businesses',
    title: 'Corporate Bodies & Institutions',
    serviceMatch: 'Strategic & Management Consulting',
    description:
      'Mid-to-large organizations bridging the gap between leadership strategy documents and disciplined day-to-day execution across teams.',
    focusAreas: ['Execution Discipline', 'Leadership Alignment', 'Governance Controls'],
    icon: <ServiceStrategyIcon />,
  },
  {
    id: 'cooperatives',
    category: 'Communities',
    title: 'Cooperatives & Associations',
    serviceMatch: 'YUSCOOP – Cooperative Finance',
    description:
      'Member-funded cooperatives and trade associations seeking structured ledgers, transparent reporting, and stronger safeguards for pooled capital.',
    focusAreas: ['Pooled Fund Controls', 'Member Transparency', 'Risk Governance'],
    icon: <ServiceCoopIcon />,
  },
  {
    id: 'developers',
    category: 'Real Estate',
    title: 'Developers, Asset Owners & Occupants',
    serviceMatch: 'Flexible Real estate banking',
    description:
      'Real estate stakeholders unlocking stalled projects and accessible urban housing through income-aligned, flexible financing structures.',
    focusAreas: ['Buy Now – Build – Pay Later', 'Cash Flow Alignment', 'SDG 11 Housing'],
    icon: <ServiceRealEstateIcon />,
  },
  {
    id: 'startups',
    category: 'Businesses',
    title: 'Startups & Emerging Builders',
    serviceMatch: 'Incubation Center & Knowledge Platform',
    description:
      'Promising founders turning early ideas into sustainable ventures through practical learning, structured data, and hands-on mentorship.',
    focusAreas: ['Market Validation', 'Practical Learning', 'Venture Mentorship'],
    icon: <ServiceIncubationIcon />,
  },
  {
    id: 'ajo-circles',
    category: 'Communities',
    title: 'Rotational Savings Circles',
    serviceMatch: 'Digital Ajo – The YUSCIRCLE',
    description:
      'Traditional savings groups modernizing record-keeping and contribution tracking so members build wealth with clarity and trust.',
    focusAreas: ['Digital Record-Keeping', 'Group Accountability', 'Scalable Trust'],
    icon: <ServiceDigitalAjoIcon />,
  },
];

const INFLECTION_MOMENTS = [
  {
    id: 'growth',
    title: 'Growth Outpaces Informal Systems',
    description:
      'Revenue and demand are increasing, yet operations still depend on undocumented habits, verbal tracking, and reactive decisions.',
    icon: <AnalyticsChartIcon />,
  },
  {
    id: 'trust',
    title: 'Pooled Funds Require Accountability',
    description:
      'Cooperatives and savings groups handle growing member capital and need auditable records, transparent rules, and clear risk controls.',
    icon: <SearchMagnifierIcon />,
  },
  {
    id: 'housing',
    title: 'Rigid Financing Stalls Property Goals',
    description:
      'Developers face stalled liquidity and families face high entry barriers when real estate structures ignore real income capacity.',
    icon: <HandshakeIcon />,
  },
  {
    id: 'sustainability',
    title: 'Short-Term Fixes Stop Working',
    description:
      'Leadership wants enduring business, financial, and social systems built for long-term stability rather than temporary relief.',
    icon: <SproutFocusIcon />,
  },
];

const CATEGORIES: Array<'All' | ClientSegment['category']> = [
  'All',
  'Businesses',
  'Communities',
  'Real Estate',
];

export function WhoWeServePage({ onSelectService }: WhoWeServePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ClientSegment['category']>('All');
  const [activeMoment, setActiveMoment] = useState<string>('trust');

  const visibleSegments =
    selectedCategory === 'All'
      ? CLIENT_SEGMENTS
      : CLIENT_SEGMENTS.filter((item) => item.category === selectedCategory);

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full min-h-[410px] bg-[#060341] overflow-hidden flex items-center">
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <img
            src="/src/assets/images/hero_who_we_serve_ng_1797857007291.jpg"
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

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px] py-14 md:py-16">
          <div className="max-w-[920px]">
            <h1 className="text-[40px] sm:text-[50px] font-bold leading-[1.15] text-[#FE9000] mb-5">
              Defined by real decision
            </h1>

            <p className="text-[16.5px] sm:text-[18px] font-semibold leading-[1.58] text-white max-w-[880px]">
              YUSFOOK CONSULTING AND ASSOCIATES LTD works with people and organizations at moments
              where informal approaches stop working. Our clients usually come to us when growth,
              complexity or accountability makes business-as-usual no longer sustainable.
            </p>
          </div>
        </div>
      </section>

      {/* Client Segments Grid */}
      <section className="w-full bg-white py-[76px] md:py-[92px]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px]">
          <div className="text-center max-w-[700px] mx-auto mb-10">
            <h2 className="text-[22px] md:text-[24px] font-bold uppercase tracking-[0.03em] text-[#FE9000] mb-3">
              WHO WE SERVE
            </h2>
            <p className="text-[16px] md:text-[17px] font-medium leading-[1.55] text-[#3F3F48]">
              From growing enterprises to member cooperatives and urban housing partners, we tailor
              our advisory and financial structures to each client’s operational reality.
            </p>
          </div>

          {/* Interactive Segment Filter */}
          <div className="flex justify-center mb-12">
            <div
              role="tablist"
              aria-label="Filter client segments"
              className="inline-flex flex-wrap items-center justify-center gap-1.5 bg-[#EBEBEB] p-1.5 rounded-[14px]"
            >
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-5 py-2.5 text-[14px] font-semibold rounded-[10px] transition-all duration-150 cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#020320] text-white shadow-sm'
                        : 'text-[#3F3F48] hover:text-[#020320]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {visibleSegments.map((segment) => (
              <article
                key={segment.id}
                className="bg-white border border-[#E2E2EA] rounded-[20px] px-8 py-9 flex flex-col shadow-[0_6px_22px_rgba(2,3,32,0.05)] hover:border-[#FE9000] transition-colors duration-150"
              >
                <div className="mb-4 flex items-center justify-between gap-4">
                  <span>{segment.icon}</span>
                  <span className="text-[12.5px] font-semibold uppercase tracking-[0.04em] text-[#B86200]">
                    {segment.category}
                  </span>
                </div>

                <h3 className="text-[20px] font-bold text-[#020320] leading-[1.3] mb-3">
                  {segment.title}
                </h3>

                <p className="text-[14.5px] leading-[1.6] text-[#3F3F48] mb-5">
                  {segment.description}
                </p>

                <p className="text-[13px] font-semibold text-[#020320]/75 mb-6">
                  {segment.focusAreas.join(' · ')}
                </p>

                <div className="mt-auto">
                  <button
                    type="button"
                    onClick={() => onSelectService(segment.serviceMatch)}
                    className="w-full h-[48px] bg-[#FE9000] hover:bg-[#E58100] text-white font-semibold text-[12.5px] tracking-[0.04em] rounded-[12px] inline-flex items-center justify-center gap-3 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>GET CONSULTATION</span>
                    <ArrowRightLong className="w-5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Moments When Clients Reach Out */}
      <section className="w-full bg-[#02032A] py-[82px] md:py-[96px]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[148px]">
          <h2 className="text-center text-[24px] md:text-[26px] font-bold uppercase tracking-[0.03em] text-[#FE9000] mb-4">
            WHEN CLIENTS COME TO US
          </h2>
          <p className="max-w-[660px] mx-auto text-center text-[15.5px] md:text-[16px] font-medium leading-[1.58] text-white mb-14">
            Whether you lead an expanding company, manage pooled cooperative funds, or finance
            property development, we step in when informal systems reach their limit.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {INFLECTION_MOMENTS.map((moment) => {
              const isActive = activeMoment === moment.id;
              return (
                <button
                  key={moment.id}
                  type="button"
                  onClick={() => setActiveMoment(moment.id)}
                  className={`text-left bg-white rounded-[22px] px-8 sm:px-11 py-9 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE9000] ${
                    isActive
                      ? 'border-[3px] border-[#FE9000] shadow-xl'
                      : 'border-[3px] border-transparent hover:border-[#FE9000]/50 shadow-lg'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <h3 className="text-[20px] sm:text-[22px] font-bold text-[#020320] leading-[1.25]">
                      {moment.title}
                    </h3>
                    <span className="shrink-0">{moment.icon}</span>
                  </div>
                  <p className="text-[16px] sm:text-[17px] font-medium leading-[1.58] text-[#3F3F48]">
                    {moment.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
