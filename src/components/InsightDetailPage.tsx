import React from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { ArrowRightLong } from './Icons';
import { INSIGHT_TOPICS, InsightTopic } from '../data/insightsData';
import { ConsultationSection } from './ConsultationSection';
import { InsightImageCarousel } from './InsightImageCarousel';

interface InsightDetailPageProps {
  topic: InsightTopic;
  onBackToInsights: () => void;
  onSelectTopic: (topicId: string) => void;
  onRequestConsultation: (serviceMatch: string) => void;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

export function InsightDetailPage({
  topic,
  onBackToInsights,
  onSelectTopic,
  onRequestConsultation,
  nameInputRef,
}: InsightDetailPageProps) {
  const isDigitalAjo = topic.id === 'digital-ajo';

  return (
    <>
      {/* Hero Banner */}
      <section className="relative w-full bg-[#09063E] overflow-hidden py-14 md:py-20">
        <div className="absolute inset-0 pointer-events-none select-none">
          <img
            src={topic.image}
            alt=""
            aria-hidden="true"
            className="absolute right-0 top-0 h-full w-[42%] object-cover object-center opacity-20"
            referrerPolicy="no-referrer"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #09063E 0%, #09063E 52%, rgba(9, 6, 62, 0.85) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px]">
          <button
            type="button"
            onClick={onBackToInsights}
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-white/85 hover:text-[#FE9000] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Insights</span>
          </button>

          <div className="max-w-[900px]">
            <h1 className="text-[34px] sm:text-[46px] font-bold leading-[1.16] text-[#FE9000] mb-3">
              {topic.title}
            </h1>
            <p className="text-[18px] sm:text-[21px] font-bold text-white/95 mb-4">
              {topic.subtitle}
            </p>
            <p className="text-[16px] sm:text-[17.5px] font-medium leading-[1.6] text-white/90 max-w-[820px]">
              {topic.overviewLead}
            </p>
          </div>
        </div>
      </section>

      {/* Main Write-Up & Sidebar */}
      <section className="w-full bg-[#FCFCFD] py-[64px] md:py-[84px]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Main Editorial Write-Up */}
            <div className="lg:col-span-8 space-y-10">
              <div className="bg-white border border-[#ECECEF] rounded-[18px] p-6 sm:p-8 shadow-[0_6px_24px_rgba(2,3,32,0.04)]">
                <div className="mb-7">
                  <InsightImageCarousel
                    key={topic.id}
                    slides={topic.gallery}
                    intervalMs={5000}
                    aspectClassName="aspect-[16/9]"
                    roundedClassName="rounded-[12px]"
                    showCaption
                  />
                </div>

                <div className="space-y-8">
                  {topic.sections.map((sec, idx) => (
                    <div key={idx} className="space-y-3.5">
                      <h2 className="text-[22px] sm:text-[25px] font-bold text-[#020320] leading-[1.25]">
                        {sec.heading}
                      </h2>
                      {sec.body.map((paragraph, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-[15.5px] sm:text-[16px] leading-[1.7] text-[#2B2B35]"
                        >
                          {paragraph}
                        </p>
                      ))}
                      {sec.bullets && (
                        <ul className="pt-2 space-y-3">
                          {sec.bullets.map((bullet, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-3 text-[15.5px] leading-[1.6] text-[#2B2B35]"
                            >
                              <CheckCircle2
                                className="w-5 h-5 text-[#FE9000] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Case Study Block */}
              <article className="bg-white border border-[#E2E2EA] rounded-[18px] p-7 sm:p-9 shadow-[0_6px_24px_rgba(2,3,32,0.04)]">
                <p className="text-[13px] font-bold uppercase tracking-[0.04em] text-[#B86200] mb-2">
                  CASE STUDY HIGHLIGHT
                </p>
                <h2 className="text-[22px] sm:text-[25px] font-bold text-[#020320] mb-6">
                  {topic.caseStudy.title}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 border-t border-[#ECECEF]">
                  <div className="pt-4">
                    <h3 className="text-[14px] font-bold uppercase tracking-[0.03em] text-[#020320] mb-2">
                      Context
                    </h3>
                    <p className="text-[14.5px] leading-[1.6] text-[#3F3F48]">
                      {topic.caseStudy.context}
                    </p>
                  </div>
                  <div className="pt-4">
                    <h3 className="text-[14px] font-bold uppercase tracking-[0.03em] text-[#020320] mb-2">
                      Intervention
                    </h3>
                    <p className="text-[14.5px] leading-[1.6] text-[#3F3F48]">
                      {topic.caseStudy.intervention}
                    </p>
                  </div>
                  <div className="pt-4">
                    <h3 className="text-[14px] font-bold uppercase tracking-[0.03em] text-[#FE9000] mb-2">
                      Outcome
                    </h3>
                    <p className="text-[14.5px] leading-[1.6] text-[#020320] font-medium">
                      {topic.caseStudy.outcome}
                    </p>
                  </div>
                </div>
              </article>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Key Highlights & Who It's For */}
              <div className="bg-white border border-[#E2E2EA] rounded-[18px] p-7 shadow-sm">
                <h3 className="text-[18px] font-bold text-[#020320] mb-4">
                  Everything You Get
                </h3>
                <ul className="space-y-2.5 mb-7">
                  {topic.keyHighlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-[14.5px] font-medium text-[#2B2B35]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#FE9000] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="text-[16px] font-bold text-[#020320] pt-5 border-t border-[#ECECEF] mb-3">
                  Who This Is Built For
                </h3>
                <ul className="space-y-2 text-[14px] leading-[1.55] text-[#3F3F48]">
                  {topic.whoBenefits.map((who, idx) => (
                    <li key={idx}>· {who}</li>
                  ))}
                </ul>

                {!isDigitalAjo && (
                  <button
                    type="button"
                    onClick={() => onRequestConsultation(topic.serviceMatch)}
                    className="mt-7 w-full h-[50px] bg-[#FE9000] hover:bg-[#E58100] text-white font-semibold text-[12.5px] tracking-[0.04em] rounded-[14px] flex items-center justify-center gap-3 transition-colors cursor-pointer"
                  >
                    <span>GET CONSULTATION</span>
                    <ArrowRightLong className="w-5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Other Case Studies & Topics */}
              <div className="bg-[#02032A] text-white rounded-[18px] p-7">
                <h3 className="text-[16px] font-bold text-[#FE9000] uppercase tracking-[0.03em] mb-4">
                  Explore All Insights
                </h3>
                <div className="space-y-2">
                  {INSIGHT_TOPICS.map((item) => {
                    const isCurrent = item.id === topic.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectTopic(item.id)}
                        className={`w-full text-left px-4 py-3 rounded-[10px] text-[14px] font-semibold transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-[#FE9000] text-white'
                            : 'bg-white/5 text-white/85 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {item.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Embedded Request a Consultation Form inside Join a Circle (Digital Ajo) */}
      {isDigitalAjo && (
        <div className="border-t border-[#ECECEF]">
          <ConsultationSection
            preselectedService="Digital Ajo – The YUSCIRCLE"
            nameInputRef={nameInputRef}
          />
        </div>
      )}
    </>
  );
}
