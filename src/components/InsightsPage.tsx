import { ArrowRightLong } from './Icons';
import { INSIGHT_TOPICS } from '../data/insightsData';
import { InsightImageCarousel } from './InsightImageCarousel';

interface InsightsPageProps {
  onSelectTopic: (topicId: string) => void;
}

export function InsightsPage({ onSelectTopic }: InsightsPageProps) {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full min-h-[380px] bg-[#060341] overflow-hidden flex items-center">
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <img
            src="/assets/images/insight-strategy.jpg"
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
          <div className="max-w-[920px]">
            <h1 className="text-[38px] sm:text-[48px] font-bold leading-[1.15] text-[#FE9000] mb-4">
              Experience translated into evidence.
            </h1>

            <p className="text-[16.5px] sm:text-[18px] font-semibold leading-[1.58] text-white max-w-[880px]">
              At YUSFOOK CONSULTING AND ASSOCIATES LTD., our insights are drawn from real work, real
              decisions, and real outcomes. Across our operations, we document recurring problems
              faced by businesses, communities and institutions; and how structured intervention
              changes results.
            </p>
          </div>
        </div>
      </section>

      {/* 2x3 Insight Cards Grid */}
      <section className="w-full bg-[#FCFCFD] py-[64px] md:py-[88px]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-12 items-stretch">
            {INSIGHT_TOPICS.map((card, cardIdx) => (
              <article
                key={card.id}
                className="bg-white border border-[#ECECEF] rounded-[12px] p-6 sm:p-8 shadow-[0_6px_24px_rgba(2,3,32,0.05)] flex flex-col"
              >
                <InsightImageCarousel
                  slides={card.gallery}
                  intervalMs={4800}
                  staggerMs={cardIdx * 750}
                  aspectClassName="aspect-[1186/949]"
                  roundedClassName="rounded-[8px]"
                  onSlideClick={() => onSelectTopic(card.id)}
                />

                <h2 className="text-[22px] sm:text-[24px] font-bold text-[#020320] leading-[1.25] mt-6 mb-1.5">
                  <button
                    type="button"
                    onClick={() => onSelectTopic(card.id)}
                    className="text-left hover:text-[#FE9000] transition-colors cursor-pointer"
                  >
                    {card.title}
                  </button>
                </h2>

                <p className="text-[15.5px] sm:text-[16.5px] font-bold text-[#B86200] leading-[1.35] mb-4">
                  {card.subtitle}
                </p>

                <div className="space-y-3.5 text-[15px] leading-[1.6] text-[#2B2B35] font-normal">
                  {card.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  {card.boldLines && (
                    <div className="pt-0.5 space-y-1">
                      {card.boldLines.map((line, idx) => (
                        <p key={idx} className="font-bold text-[#020320]">
                          {line}
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-auto pt-7">
                  <button
                    type="button"
                    onClick={() => onSelectTopic(card.id)}
                    className="w-full h-[54px] bg-[#FE9000] hover:bg-[#E58100] active:scale-[0.995] text-white font-semibold text-[13px] tracking-[0.04em] rounded-[14px] flex items-center justify-center gap-3.5 shadow-sm transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE9000]"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRightLong className="w-6 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
