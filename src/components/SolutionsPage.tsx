import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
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

interface SolutionsPageProps {
  onSelectService: (serviceTitle: string) => void;
  onReadCaseStudy: (topicId: string) => void;
}

type SolutionCategory =
  | 'All Solutions'
  | 'Strategy & Advisory'
  | 'Cooperative & Savings'
  | 'Real Estate & Incubation';

interface SolutionItem {
  id: string;
  insightTopicId: string;
  serviceMatch: string;
  category: Exclude<SolutionCategory, 'All Solutions'>;
  title: string;
  bottleneck: string;
  solution: string;
  deliverables: string[];
  icon: React.ReactNode;
}

const SOLUTIONS: SolutionItem[] = [
  {
    id: 'strategy',
    insightTopicId: 'strategy',
    serviceMatch: 'Strategic & Management Consulting',
    category: 'Strategy & Advisory',
    title: 'Strategic & Management Consulting',
    bottleneck:
      'Strategy documents sit unused while leadership intent, operational capacity, and governance remain misaligned.',
    solution:
      'We translate executive goals into clear departmental roadmaps, authority limits, and weekly execution scorecards.',
    deliverables: [
      'Organizational & governance diagnostic',
      '90-day & annual execution roadmaps',
      'Departmental KPI & reporting cadence',
    ],
    icon: <ServiceStrategyIcon />,
  },
  {
    id: 'yuscoop',
    insightTopicId: 'yuscoop',
    serviceMatch: 'YUSCOOP – Cooperative Finance',
    category: 'Cooperative & Savings',
    title: 'YUSCOOP – Cooperative Finance',
    bottleneck:
      'Pooled cooperative funds lack auditable records, formal risk controls, and clear lending governance.',
    solution:
      'We establish structured member ledgers, multi-signatory treasury workflows, and transparent credit underwriting.',
    deliverables: [
      'Member savings & share ledger system',
      'Loan committee rules & risk controls',
      'Audit-ready financial reporting',
    ],
    icon: <ServiceCoopIcon />,
  },
  {
    id: 'real-estate',
    insightTopicId: 'real-estate',
    serviceMatch: 'Flexible Real estate banking',
    category: 'Real Estate & Incubation',
    title: 'Flexible Real Estate Banking',
    bottleneck:
      'Rigid, front-loaded housing finance stalls developer cash flow and locks out creditworthy occupants.',
    solution:
      'Through Buy Now – Build – Pay Later, we align development capital and occupant payments with real income capacity.',
    deliverables: [
      'Verified title & transaction structuring',
      'Milestone-linked developer financing',
      'Income-aligned occupant payment plans',
    ],
    icon: <ServiceRealEstateIcon />,
  },
  {
    id: 'incubation',
    insightTopicId: 'incubation',
    serviceMatch: 'Incubation Center & Knowledge Platform',
    category: 'Real Estate & Incubation',
    title: 'Incubation Centre & Knowledge Platform',
    bottleneck:
      'Promising startups and founders struggle without reliable market data, practical training, or seasoned mentors.',
    solution:
      'We guide early ventures through evidence-based market validation, financial modeling, and operator mentorship.',
    deliverables: [
      'Customer discovery & market research',
      'Unit-economics & pricing modeling',
      '1-on-1 mentorship & partner readiness',
    ],
    icon: <ServiceIncubationIcon />,
  },
  {
    id: 'advisory',
    insightTopicId: 'advisory',
    serviceMatch: 'Business Advisory',
    category: 'Strategy & Advisory',
    title: 'Business Advisory',
    bottleneck:
      'Operationally active businesses suffer from unclear cash-flow visibility, founder dependency, and reactive decisions.',
    solution:
      'Drawing on work with 800+ businesses, we formalize accounting, cash forecasting, and delegated operations.',
    deliverables: [
      'Weekly cash-flow & margin visibility',
      'SOPs & internal control workflows',
      'Tax, regulatory & succession readiness',
    ],
    icon: <ServiceAdvisoryIcon />,
  },
  {
    id: 'digital-ajo',
    insightTopicId: 'digital-ajo',
    serviceMatch: 'Digital Ajo – The YUSCIRCLE',
    category: 'Cooperative & Savings',
    title: 'Digital Ajo – The YUSCIRCLE',
    bottleneck:
      'Informal rotational savings circles face lost paper cards, missed contributions, and payout disputes.',
    solution:
      'We modernize traditional Ajo with verified member onboarding, transparent digital records, and reliable payout calendars.',
    deliverables: [
      'Vetted circle formation & member rules',
      'Real-time digital contribution tracking',
      'Predictable rotational payout schedules',
    ],
    icon: <ServiceDigitalAjoIcon />,
  },
];

const DELIVERY_STEPS = [
  {
    id: 'diagnostic',
    title: '01. Operational & Financial Diagnostic',
    description:
      'We examine where unclear strategy, cash-flow blind spots, or weak controls are holding back performance before proposing any intervention.',
    icon: <SearchMagnifierIcon />,
  },
  {
    id: 'architecture',
    title: '02. Tailored System Architecture',
    description:
      'We design practical governance models, cooperative ledgers, or flexible financing structures aligned directly with your real capacity.',
    icon: <AnalyticsChartIcon />,
  },
  {
    id: 'rollout',
    title: '03. Guided Implementation & Training',
    description:
      'Our team works alongside yours to put documentation, digital tools, and accountability routines into daily operation.',
    icon: <HandshakeIcon />,
  },
  {
    id: 'endure',
    title: '04. Long-Term Viability & SDG Impact',
    description:
      'Every solution is built to endure—supporting stronger institutions (SDG 9) and inclusive, sustainable communities (SDG 11).',
    icon: <SproutFocusIcon />,
  },
];

const FILTER_TABS: SolutionCategory[] = [
  'All Solutions',
  'Strategy & Advisory',
  'Cooperative & Savings',
  'Real Estate & Incubation',
];

export function SolutionsPage({ onSelectService, onReadCaseStudy }: SolutionsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<SolutionCategory>('All Solutions');
  const [activeStepId, setActiveStepId] = useState<string>('architecture');

  const visibleSolutions =
    selectedCategory === 'All Solutions'
      ? SOLUTIONS
      : SOLUTIONS.filter((item) => item.category === selectedCategory);

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full min-h-[430px] bg-[#060341] overflow-hidden flex items-center">
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <img
            src="/src/assets/images/process_needs_discovery_1797591654216.jpg"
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
            <h1 className="text-[38px] sm:text-[48px] font-bold leading-[1.15] text-[#FE9000] mb-5">
              Practical solutions. Real outcomes.
              <br />
              Sustainable impact.
            </h1>

            <p className="text-[16.5px] sm:text-[18px] font-semibold leading-[1.58] text-white max-w-[880px]">
              At YUSFOOK CONSULTING AND ASSOCIATES LTD, we work with people and organizations facing
              practical challenges; unclear strategy, unstable finances, rigid systems, limited
              access to capital, and weak structures that slow growth.
            </p>

            <p className="mt-5 text-[16.5px] sm:text-[18px] font-semibold leading-[1.58] text-white max-w-[860px]">
              Our role is to step in, simplify complexity, and build solutions that work today and
              remain viable tomorrow.
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Solutions Showcase */}
      <section className="w-full bg-white py-[76px] md:py-[92px]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px]">
          <div className="text-center max-w-[740px] mx-auto mb-10">
            <h2 className="text-[22px] md:text-[24px] font-bold uppercase tracking-[0.03em] text-[#FE9000] mb-3">
              OUR SOLUTIONS
            </h2>
            <p className="text-[16px] md:text-[17px] font-medium leading-[1.55] text-[#3F3F48]">
              Explore how each Yusfook practice turns operational bottlenecks into durable systems.
            </p>
          </div>

          <div className="flex justify-center mb-12">
            <div
              role="tablist"
              aria-label="Filter solutions by category"
              className="inline-flex flex-wrap items-center justify-center gap-1.5 bg-[#EBEBEB] p-1.5 rounded-[14px]"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = selectedCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(tab)}
                    className={`px-5 py-2.5 text-[13.5px] font-semibold rounded-[10px] transition-all duration-150 cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#020320] text-white shadow-sm'
                        : 'text-[#3F3F48] hover:text-[#020320]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {visibleSolutions.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-[#E2E2EA] rounded-[20px] p-7 sm:p-9 shadow-[0_6px_22px_rgba(2,3,32,0.05)] hover:border-[#FE9000] transition-colors duration-150 flex flex-col"
              >
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span>{item.icon}</span>
                  <span className="text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#B86200]">
                    {item.category}
                  </span>
                </div>

                <h3 className="text-[22px] font-bold text-[#020320] leading-[1.25] mb-5">
                  {item.title}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pb-5 border-b border-[#ECECEF]">
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.04em] text-[#5B5B66] mb-1.5">
                      The Challenge
                    </p>
                    <p className="text-[14px] leading-[1.6] text-[#3F3F48]">{item.bottleneck}</p>
                  </div>
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.04em] text-[#B86200] mb-1.5">
                      Our Solution
                    </p>
                    <p className="text-[14px] leading-[1.6] text-[#020320] font-medium">
                      {item.solution}
                    </p>
                  </div>
                </div>

                <ul className="pt-5 pb-7 space-y-2">
                  {item.deliverables.map((del) => (
                    <li
                      key={del}
                      className="flex items-start gap-2.5 text-[14px] font-medium text-[#2B2B35]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#FE9000] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectService(item.serviceMatch)}
                    className="flex-1 h-[48px] bg-[#FE9000] hover:bg-[#E58100] text-white font-semibold text-[12.5px] tracking-[0.04em] rounded-[12px] inline-flex items-center justify-center gap-3 transition-colors cursor-pointer whitespace-nowrap px-5"
                  >
                    <span>GET CONSULTATION</span>
                    <ArrowRightLong className="w-5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onReadCaseStudy(item.insightTopicId)}
                    className="h-[48px] bg-[#F3F3F6] hover:bg-[#E7E7EE] text-[#020320] font-semibold text-[13px] rounded-[12px] inline-flex items-center justify-center px-5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {item.id === 'digital-ajo' ? 'Join a Circle' : 'Read Case Study'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How We Deliver Sustainable Solutions */}
      <section className="w-full bg-[#02032A] py-[82px] md:py-[96px]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[148px]">
          <h2 className="text-center text-[24px] md:text-[26px] font-bold uppercase tracking-[0.03em] text-[#FE9000] mb-4">
            HOW OUR SOLUTIONS WORK
          </h2>
          <p className="max-w-[680px] mx-auto text-center text-[15.5px] md:text-[16px] font-medium leading-[1.58] text-white mb-14">
            We combine diagnostic clarity, structured capital design, and hands-on execution so
            your organization builds systems that endure.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DELIVERY_STEPS.map((step) => {
              const isActive = activeStepId === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStepId(step.id)}
                  className={`text-left bg-white rounded-[22px] px-8 sm:px-11 py-9 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE9000] ${
                    isActive
                      ? 'border-[3px] border-[#FE9000] shadow-xl'
                      : 'border-[3px] border-transparent hover:border-[#FE9000]/50 shadow-lg'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <h3 className="text-[20px] sm:text-[21px] font-bold text-[#020320] leading-[1.25]">
                      {step.title}
                    </h3>
                    <span className="shrink-0">{step.icon}</span>
                  </div>
                  <p className="text-[16px] sm:text-[17px] font-medium leading-[1.58] text-[#3F3F48]">
                    {step.description}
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
