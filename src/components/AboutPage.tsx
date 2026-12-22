import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Compass,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import {
  AnalyticsChartIcon,
  ArrowRightLong,
  HandshakeIcon,
  RocketSolidIcon,
  SearchMagnifierIcon,
  SproutFocusIcon,
  TargetBullseyeIcon,
} from './Icons';

interface AboutPageProps {
  onConsultationClick: () => void;
  onNavigateToSolutions: () => void;
  onNavigateToStructure: () => void;
  onReadInsight: (topicId: string) => void;
}

const IMPACT_STATS = [
  { value: '820K', label: 'SESSION COMPLETED' },
  { value: '6+', label: 'CORE PRACTICE AREAS' },
  { value: '10', label: 'EXPERT CONSULTANTS' },
  { value: '87%', label: 'HAPPY CLIENTS' },
];

const CORE_VALUES = [
  {
    id: 'transparency',
    title: 'Transparency & Integrity',
    description:
      'Every engagement, cooperative ledger, and financial projection is built on clear documentation and verifiable accountability.',
    icon: <SearchMagnifierIcon />,
  },
  {
    id: 'execution',
    title: 'Accountable Execution',
    description:
      'We bridge the gap between strategy documents and daily operations so plans translate into measurable progress.',
    icon: <AnalyticsChartIcon />,
  },
  {
    id: 'innovation',
    title: 'Practical Innovation',
    description:
      'From Digital Ajo to flexible real estate banking, we adapt modern financial governance to local economic realities.',
    icon: <HandshakeIcon />,
  },
  {
    id: 'sustainability',
    title: 'Enduring Sustainability',
    description:
      'We design business, financial, and social systems built to thrive years after initial advisory support concludes.',
    icon: <SproutFocusIcon />,
  },
];

const PRACTICE_PILLARS = [
  {
    id: 'strategy',
    kicker: 'SDG 9 · Institutional Strength',
    title: 'Consulting & Business Advisory',
    description:
      'Helping SMEs, corporate bodies, and leadership teams replace founder-dependent habits with documented governance, cash-flow clarity, and execution discipline.',
    linkLabel: 'Explore Strategy & Advisory',
    topicId: 'strategy',
    icon: <Compass className="w-6 h-6 text-[#1D63DC]" aria-hidden="true" />,
  },
  {
    id: 'yuscoop',
    kicker: 'SDG 9 · Inclusive Finance',
    title: 'YUSCOOP & Digital Ajo',
    description:
      'Equipping cooperatives, associations, and rotational savings circles with auditable member ledgers, credit controls, and trust-backed governance.',
    linkLabel: 'Explore YUSCOOP Finance',
    topicId: 'yuscoop',
    icon: <ShieldCheck className="w-6 h-6 text-[#1D63DC]" aria-hidden="true" />,
  },
  {
    id: 'real-estate',
    kicker: 'SDG 11 · Sustainable Cities',
    title: 'Real Estate Banking & Incubation',
    description:
      'Unlocking accessible housing through Buy Now – Build – Pay Later structures while mentoring founders inside our Incubation Centre & Knowledge Platform.',
    linkLabel: 'Explore Real Estate Banking',
    topicId: 'real-estate',
    icon: <Building2 className="w-6 h-6 text-[#1D63DC]" aria-hidden="true" />,
  },
];

const WHY_PARTNER_POINTS = [
  'Integrated multidisciplinary team spanning strategy, finance, HR, and technical systems',
  'Proven experience supporting 800+ businesses, cooperatives, and property initiatives',
  'Transparent work process from initial discovery through projection modeling and rollout',
  'Headquartered in Ogbomosho, Oyo State, serving clients and institutions across Nigeria',
];

export function AboutPage({
  onConsultationClick,
  onNavigateToSolutions,
  onNavigateToStructure,
  onReadInsight,
}: AboutPageProps) {
  const [activeValueId, setActiveValueId] = useState<string>('transparency');

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full min-h-[430px] bg-[#060341] overflow-hidden flex items-center">
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <img
            src="/src/assets/images/hero_about_ng_1797857737131.jpg"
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
          <div className="max-w-[880px]">
            <h1 className="text-[40px] sm:text-[50px] font-bold leading-[1.15] text-[#FE9000] mb-6">
              About Us
            </h1>

            <p className="text-[16.5px] sm:text-[18px] font-semibold leading-[1.58] text-white max-w-[820px]">
              YusFook Consulting &amp; Associates LTD is an innovative company that is attempting
              to turn the financial and management consulting business, Advisory and Real estate
              banking on its head.
            </p>

            <p className="mt-5 text-[16.5px] sm:text-[18px] font-semibold leading-[1.58] text-white max-w-[860px]">
              YusFook Consulting &amp; Associates LTD provide small-medium to large-size companies,
              corporate bodies, individuals, etc. with diverse services covering the subjects
              Financial and Management Consultancy, Advisory and flexible Real Estate banking.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story & Identity Split */}
      <section className="w-full bg-[#FCFCFD] py-[76px] md:py-[92px] border-b border-[#ECECEF]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[13px] font-bold uppercase tracking-[0.04em] text-[#B86200]">
                WHO WE ARE · REG. NO. 1756630
              </p>
              <h2 className="text-[30px] sm:text-[36px] font-bold text-[#020320] leading-[1.2] [text-wrap:balance]">
                Building Business, Financial &amp; Social Systems That Endure
              </h2>
              <p className="text-[16px] leading-[1.68] text-[#3F3F48]">
                Many organizations, cooperatives, and property developers do not fail for lack of
                effort—they stall when growth outpaces governance, records, and capital structure.
                Yusfook Consulting &amp; Associates Ltd exists to bridge that gap.
              </p>
              <p className="text-[16px] leading-[1.68] text-[#3F3F48]">
                Headquartered in Ogbomosho, Oyo State, our team partners with business owners,
                cooperative societies, startups, and corporate institutions to turn complex
                operational challenges into structured, sustainable growth.
              </p>

              <ul className="pt-2 space-y-2.5">
                {WHY_PARTNER_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14.5px] font-medium text-[#020320]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#FE9000] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onNavigateToSolutions}
                  className="bg-[#FE9000] hover:bg-[#E58100] text-white font-semibold text-[13px] tracking-[0.04em] rounded-[14px] px-6 py-3.5 inline-flex items-center gap-3 transition-colors cursor-pointer"
                >
                  <span>EXPLORE SOLUTIONS</span>
                  <ArrowRightLong className="w-5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onNavigateToStructure}
                  className="bg-[#020320] hover:bg-[#0B0D42] text-white font-semibold text-[13px] tracking-[0.04em] rounded-[14px] px-6 py-3.5 inline-flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <Layers className="w-4 h-4 text-[#FE9000]" aria-hidden="true" />
                  <span>VIEW OUR STRUCTURE</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border-[7px] border-[#02032A] rounded-[28px] bg-white p-4 sm:p-5 shadow-[0_12px_32px_rgba(2,3,42,0.08)]">
                <div className="aspect-[4/3] w-full rounded-[16px] overflow-hidden bg-neutral-100">
                  <img
                    src="/assets/aistudio/Reclaim_Your_Edge__Mastering_New_Skills_at_Any_Career_Stage_a031e66e.jpg"
                    alt="Yusfook consulting team collaborating with leadership on strategy and growth"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="pt-4 px-1 flex flex-wrap items-center justify-between gap-2 text-[13.5px] font-semibold text-[#3F3F48]">
                  <span>Ogbomosho, Oyo State, Nigeria</span>
                  <span className="text-[#B86200]">800+ Businesses &amp; Institutions Supported</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & Our Vision Cards */}
      <section className="w-full bg-white py-[76px] md:py-[92px]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px]">
          <div className="text-center max-w-[660px] mx-auto mb-12">
            <h2 className="text-[22px] md:text-[24px] font-bold uppercase tracking-[0.03em] text-[#FE9000] mb-3">
              PURPOSE &amp; DIRECTION
            </h2>
            <p className="text-[16px] font-medium text-[#3F3F48]">
              Guided by clarity of purpose and a long-term commitment to institutional trust.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-9 lg:gap-12 items-stretch">
            {/* Our Mission */}
            <article className="bg-white border border-black/10 rounded-[24px] px-8 sm:px-11 py-10 shadow-[0_8px_24px_rgba(2,3,32,0.08)] flex flex-col">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h3 className="text-[22px] sm:text-[24px] font-bold text-[#020320]">
                  Our Mission
                </h3>
                <span className="shrink-0">
                  <RocketSolidIcon />
                </span>
              </div>
              <p className="text-[16px] sm:text-[17px] font-semibold leading-[1.6] text-[#4E4E56]">
                Our Mission is to help our clients achieve their objectives by providing innovative
                and best in class service. We help our customers to see the world differently,
                unlock insights discover opportunities, infused the courage to act and act and
                achieve the result that bridge “What is with can be”
              </p>
            </article>

            {/* Our Vision */}
            <article className="bg-white border border-black/10 rounded-[24px] px-8 sm:px-11 py-10 shadow-[0_8px_24px_rgba(2,3,32,0.08)] flex flex-col">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h3 className="text-[22px] sm:text-[24px] font-bold text-[#020320]">
                  Our Vision
                </h3>
                <span className="shrink-0">
                  <TargetBullseyeIcon />
                </span>
              </div>
              <p className="text-[18px] sm:text-[20px] font-semibold leading-[1.58] text-[#4E4E56]">
                To be number one, among the best known consulting firms in Nigeria; serving diverse
                clients. Helping our clients create a sustainable future.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Metrics & SDG Commitment Section */}
      <section className="w-full bg-[#02032A] text-white py-[76px] md:py-[92px]">
        <div className="max-w-[1160px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center mb-14">
            {IMPACT_STATS.map((stat, idx) => (
              <div key={`${stat.label}-${idx}`}>
                <div className="text-[32px] sm:text-[36px] font-bold tabular-nums leading-tight text-white">
                  {stat.value}
                </div>
                <div className="mt-2 text-[13.5px] sm:text-[15.5px] font-semibold uppercase tracking-[0.02em] text-white">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-[900px] mb-12">
            <h2 className="text-[26px] sm:text-[31px] font-bold text-white mb-5">
              Everything we do supports:
            </h2>

            <ul className="list-disc pl-6 space-y-2.5 text-[16.5px] sm:text-[18px] font-medium text-white/95 mb-8">
              <li>SDG 9: Building strong institutions, innovation and economic systems</li>
              <li>SDG 11: Enabling inclusive, sustainable cities and communities</li>
            </ul>

            <p className="text-[20px] sm:text-[23px] font-bold leading-[1.45] text-white max-w-[760px]">
              Our services are not about short-term fixes; It is about building systems; business,
              financial and social that endure.
            </p>
          </div>

          {/* How Our Practices Deliver SDG Impact */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {PRACTICE_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="bg-white rounded-[20px] p-7 text-[#020320] flex flex-col shadow-lg"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="w-11 h-11 rounded-[12px] bg-[#EEF4FF] flex items-center justify-center">
                    {pillar.icon}
                  </span>
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.04em] text-[#B86200]">
                    {pillar.kicker}
                  </span>
                </div>
                <h3 className="text-[19px] font-bold text-[#020320] mb-2.5">{pillar.title}</h3>
                <p className="text-[14.5px] leading-[1.6] text-[#3F3F48] mb-5">
                  {pillar.description}
                </p>
                <button
                  type="button"
                  onClick={() => onReadInsight(pillar.topicId)}
                  className="mt-auto inline-flex items-center gap-2 text-[13.5px] font-bold text-[#FE9000] hover:text-[#B86200] transition-colors cursor-pointer"
                >
                  <span>{pillar.linkLabel}</span>
                  <ArrowRightLong className="w-4 h-3" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="w-full bg-[#FCFCFD] py-[82px] md:py-[96px] border-b border-[#ECECEF]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[148px]">
          <div className="text-center max-w-[680px] mx-auto mb-12">
            <h2 className="text-[24px] md:text-[26px] font-bold uppercase tracking-[0.03em] text-[#FE9000] mb-3">
              OUR CORE VALUES
            </h2>
            <p className="text-[16px] font-medium leading-[1.55] text-[#3F3F48]">
              The operating standards that guide every advisory engagement, cooperative ledger, and
              financing structure we build.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CORE_VALUES.map((val) => {
              const isActive = activeValueId === val.id;
              return (
                <button
                  key={val.id}
                  type="button"
                  onClick={() => setActiveValueId(val.id)}
                  className={`text-left bg-white rounded-[22px] px-8 sm:px-11 py-9 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE9000] ${
                    isActive
                      ? 'border-[3px] border-[#FE9000] shadow-lg'
                      : 'border-[3px] border-[#E8E8EE] hover:border-[#FE9000]/60 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <h3 className="text-[20px] sm:text-[22px] font-bold text-[#020320] leading-[1.25]">
                      {val.title}
                    </h3>
                    <span className="shrink-0">{val.icon}</span>
                  </div>
                  <p className="text-[16px] sm:text-[17px] font-medium leading-[1.58] text-[#3F3F48]">
                    {val.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={onConsultationClick}
              className="bg-[#FE9000] hover:bg-[#E58100] text-white font-semibold text-[13px] tracking-[0.04em] rounded-[14px] px-8 py-4 inline-flex items-center gap-3.5 shadow-sm transition-colors cursor-pointer"
            >
              <span>PARTNER WITH YUSFOOK</span>
              <ArrowRightLong className="w-5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
