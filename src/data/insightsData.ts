export interface InsightSectionBlock {
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface InsightCaseStudy {
  title: string;
  context: string;
  intervention: string;
  outcome: string;
}

export interface InsightImageSlide {
  src: string;
  alt: string;
  caption?: string;
}

export interface InsightTopic {
  id: string;
  serviceMatch: string;
  image: string;
  imageAlt: string;
  gallery: InsightImageSlide[];
  title: string;
  subtitle: string;
  paragraphs: string[];
  boldLines?: string[];
  ctaLabel: string;
  overviewLead: string;
  sections: InsightSectionBlock[];
  keyHighlights: string[];
  whoBenefits: string[];
  caseStudy: InsightCaseStudy;
}

export const INSIGHT_TOPICS: InsightTopic[] = [
  {
    id: 'strategy',
    serviceMatch: 'Strategic & Management Consulting',
    image: '/assets/images/insight-strategy.jpg',
    imageAlt: 'Executive team reviewing financial scoreboard in boardroom',
    gallery: [
      {
        src: '/assets/images/insight-strategy.jpg',
        alt: 'Executive team reviewing financial scoreboard in boardroom',
        caption: 'Translating strategic goals into clear operational scorecards',
      },
      {
        src: '/src/assets/images/insight_strategy_boardroom_ng_1798127308601.jpg',
        alt: 'Nigerian management consultants and directors reviewing growth strategy in a Lagos boardroom',
        caption: 'Leadership alignment and governance planning sessions',
      },
      {
        src: '/src/assets/images/process_analysis_review_ng_1797857008290.jpg',
        alt: 'Advisory specialists examining performance charts and financial reports',
        caption: 'Evidence-led performance reviews and resource allocation',
      },
    ],
    title: 'Strategic & Management Consulting',
    subtitle: 'Turning Strategic Thinking into Sustainable Performance.',
    paragraphs: [
      'Many organisations have ambitions but struggle with execution, operational inefficiencies, weak structures and complex business decisions.',
      'At YUSFOOK, we bridge the gap between strategy and execution through research-driven insights, sound management practices and practical business solutions.',
    ],
    boldLines: ['Think Strategically. Manage Effectively. Grow Sustainably.'],
    ctaLabel: 'SEE CASE STUDIES',
    overviewLead:
      'Turning Strategic Thinking into Sustainable Performance. We help businesses and institutions strengthen their operations, improve performance, manage resources and build systems for sustainable growth.',
    sections: [
      {
        heading: 'Bridging Strategy and Execution',
        body: [
          'Many organisations have ambitions but struggle with execution, operational inefficiencies, weak structures and complex business decisions.',
          'At YUSFOOK, we bridge the gap between strategy and execution through research-driven insights, sound management practices and practical business solutions.',
          'We help businesses and institutions strengthen their operations, improve performance, manage resources and build systems for sustainable growth.',
        ],
      },
      {
        heading: 'What We Enable',
        body: [],
        bullets: [
          'Strategic Planning: Business strategy, growth planning and organisational direction.',
          'Management Consulting: Improving organisational structures, processes and performance.',
          'Financial & Business Advisory: Strengthening financial decisions, resource allocation and business sustainability.',
          'Performance Management: Developing systems for accountability, efficiency and measurable results.',
          'Risk & Governance: Strengthening internal controls, compliance and institutional resilience.',
        ],
      },
      {
        heading: 'Our Impact',
        body: [
          'Supporting SDG 8 – Decent Work and Economic Growth through productive enterprises, improved organisational performance and sustainable business development.',
          'Think Strategically. Manage Effectively. Grow Sustainably.',
        ],
      },
    ],
    keyHighlights: [
      'Strategic Planning & Direction',
      'Management Consulting & Structure',
      'Financial & Business Advisory',
      'Performance, Risk & Governance',
    ],
    whoBenefits: [
      'Mid-to-large companies scaling across multiple departments or branches',
      'Boards and executive teams restructuring underperforming business units',
      'Institutions transitioning from founder-led management to formal governance',
    ],
    caseStudy: {
      title: 'Restoring Multi-Branch Operational Coherence',
      context:
        'A regional commercial distribution group had an ambitious 3-year expansion plan, yet branch managers worked from conflicting targets and monthly reporting arrived three weeks late.',
      intervention:
        'Yusfook redesigned the management reporting structure, clarified branch-level authority limits, and instituted weekly operational scorecards tied to cash conversion and margin targets.',
      outcome:
        'Within two quarters, reporting turnaround dropped from 21 days to 48 hours, inventory leakage fell significantly, and leadership gained real-time visibility across all operating units.',
    },
  },
  {
    id: 'yuscoop',
    serviceMatch: 'YUSCOOP – Cooperative Finance',
    image: '/assets/images/insight-yuscoop.jpg',
    imageAlt: 'Two business partners shaking hands on cooperative agreement',
    gallery: [
      {
        src: '/assets/images/insight-yuscoop.jpg',
        alt: 'Two business partners shaking hands on cooperative agreement',
        caption: 'Building trust-backed cooperative financing agreements',
      },
      {
        src: '/src/assets/images/insight_yuscoop_meeting_ng_1798127308939.jpg',
        alt: 'Nigerian cooperative society members smiling and discussing shared growth plans',
        caption: 'Collective savings and community-driven empowerment',
      },
      {
        src: '/src/assets/images/hero_slide_coop_ng_1798015128699.jpg',
        alt: 'Cooperative management team reconciling financial schedules and member reports',
        caption: 'Structured oversight and transparent member records',
      },
    ],
    title: 'YUSCOOP – Cooperative Finance',
    subtitle: 'Collective Strength. Shared Opportunities. Sustainable Empowerment.',
    paragraphs: [
      'Access to finance remains a challenge for individuals, entrepreneurs and small businesses. Conventional financing structures often leave many underserved.',
      'YUSCOOP promotes a cooperative approach to finance, bringing people together to build financial capacity, access structured financing opportunities and support one another through collective participation.',
    ],
    boldLines: ['Together, We Finance Possibilities.', 'YUSCOOP – Collective Finance. Shared Progress.'],
    ctaLabel: 'SEE CASE STUDIES',
    overviewLead:
      'Through cooperative savings, accessible financing solutions and responsible financial management, we encourage financial inclusion, shared responsibility and community empowerment.',
    sections: [
      {
        heading: 'Cooperative Finance Built for Shared Progress',
        body: [
          'Access to finance remains a challenge for individuals, entrepreneurs and small businesses. Conventional financing structures often leave many underserved.',
          'YUSCOOP promotes a cooperative approach to finance, bringing people together to build financial capacity, access structured financing opportunities and support one another through collective participation.',
          'Through cooperative savings, accessible financing solutions and responsible financial management, we encourage financial inclusion, shared responsibility and community empowerment.',
        ],
      },
      {
        heading: 'What We Enable',
        body: [],
        bullets: [
          'Cooperative Savings: Encouraging collective financial discipline and participation.',
          'Accessible Financing: Creating alternative financing opportunities for members.',
          'Community Empowerment: Using collective strength to expand economic opportunities.',
          'Financial Inclusion: Supporting access to financial services for underserved individuals and businesses.',
          'Responsible Finance: Promoting transparency, accountability and sustainable financial practices.',
        ],
      },
      {
        heading: 'Our Impact',
        body: [
          'Advancing SDG 8 – Decent Work and Economic Growth and SDG 10 – Reduced Inequalities through inclusive financial opportunities and collective economic empowerment.',
          'Together, We Finance Possibilities.',
          'YUSCOOP – Collective Finance. Shared Progress.',
        ],
      },
    ],
    keyHighlights: [
      'Cooperative Savings & Discipline',
      'Accessible Member Financing',
      'Community Empowerment & Inclusion',
      'Responsible, Transparent Finance',
    ],
    whoBenefits: [
      'Workplace & staff cooperative thrift and credit societies',
      'Trade associations and market unions pooling capital for member growth',
      'Community investment clubs seeking formal structure and fiduciary protection',
    ],
    caseStudy: {
      title: 'Rebuilding Member Confidence in a 400-Member Cooperative',
      context:
        'A multi-purpose cooperative society managing significant member contributions faced declining monthly deposits due to delayed loan reconciliations and unclear surplus reporting.',
      intervention:
        'Yusfook implemented the YUSCOOP governance framework—reconciling historical member balances, establishing formal loan committee thresholds, and introducing quarterly member statements.',
      outcome:
        'Member confidence rebounded immediately, inactive contributors resumed regular savings, and loan delinquency dropped sharply under clear repayment tracking.',
    },
  },
  {
    id: 'real-estate',
    serviceMatch: 'Flexible Real estate banking',
    image: '/src/assets/images/insight_land_handover_ng_1798127306850.jpg',
    imageAlt: 'Nigerian property advisor handing official land deed documents to a buyer on open green farmland',
    gallery: [
      {
        src: '/src/assets/images/insight_land_handover_ng_1798127306850.jpg',
        alt: 'Nigerian property advisor handing official land deed documents to a buyer on open green farmland',
        caption: 'Verified land documentation handover on cleared farmland plots',
      },
      {
        src: '/src/assets/images/insight_real_estate_clean_ng_1798015146169.jpg',
        alt: 'Nigerian property advisor handing house keys to a smiling couple outside modern duplexes',
        caption: 'Flexible home ownership pathways through Buy Now Build Pay Later',
      },
      {
        src: '/src/assets/images/hero_slide_realestate_ng_1798015130292.jpg',
        alt: 'Real estate advisors reviewing residential estate plans overlooking modern apartment buildings',
        caption: 'Developer liquidity and structured residential project financing',
      },
    ],
    title: 'Flexible Real Estate Banking',
    subtitle: 'Making Property Ownership and Development More Accessible.',
    paragraphs: [
      'Traditional property financing often creates barriers through high upfront costs, rigid payment structures and limited financing options.',
      'At YUSFOOK, we rethink real estate financing by creating flexible pathways that connect property ownership, development and sustainable financing.',
    ],
    boldLines: [
      'Own. Build. Pay Flexibly.',
      'YUSFOOK – Sustainable Real Estate Banking That Works.',
    ],
    ctaLabel: 'SEE CASE STUDIES',
    overviewLead:
      'Buy Now Build Pay Later — enabling individuals to access property, developers to improve cash flow, and asset owners to unlock property value through structured and flexible payment solutions.',
    sections: [
      {
        heading: 'Buy Now Build Pay Later',
        body: [
          'Traditional property financing often creates barriers through high upfront costs, rigid payment structures and limited financing options.',
          'At YUSFOOK, we rethink real estate financing by creating flexible pathways that connect property ownership, development and sustainable financing.',
          'Our approach enables individuals to access property, developers to improve cash flow, and asset owners to unlock property value through structured and flexible payment solutions.',
          'We are making real estate more accessible, inclusive and financially sustainable.',
        ],
      },
      {
        heading: 'What We Enable',
        body: [],
        bullets: [
          'Flexible Property Ownership: Payment structures aligned with individual financial capacity.',
          'Buy-Build-Pay-Later: Alternative pathways to property acquisition and development.',
          'Real Estate Financing: Sustainable financing solutions for property-related needs.',
          'Asset Utilisation: Unlocking value from underutilised properties.',
          'Structured Property Transactions: Supporting transparency, documentation and responsible ownership.',
        ],
      },
      {
        heading: 'Our Impact',
        body: [
          'Advancing SDG 11 – Sustainable Cities and Communities through more inclusive access to housing and sustainable urban development.',
          'Own. Build. Pay Flexibly.',
          'YUSFOOK – Sustainable Real Estate Banking That Works.',
        ],
      },
    ],
    keyHighlights: [
      'Buy Now Build Pay Later',
      'Flexible Property Ownership',
      'Developer Liquidity & Asset Utilisation',
      'SDG 11 Sustainable Cities & Communities',
    ],
    whoBenefits: [
      'Estate developers seeking structured off-taker and milestone financing',
      'Land and asset owners looking to unlock value from under-utilized properties',
      'Aspiring homeowners and cooperative members seeking achievable entry into housing',
    ],
    caseStudy: {
      title: 'Unlocking Stalled Residential Units Through Phased Off-Take',
      context:
        'A residential developer held partially completed units due to front-loaded capital strain, while qualified prospective occupants could not meet a 100% lump-sum purchase requirement.',
      intervention:
        'Yusfook structured a phased Buy Now – Build – Pay Later arrangement backed by verified documentation, milestone completion schedules, and structured monthly off-taker inflows.',
      outcome:
        'Construction resumed to full completion, developer cash flow stabilized, and working families secured homes through manageable, predictable payment commitments.',
    },
  },
  {
    id: 'incubation',
    serviceMatch: 'Incubation Center & Knowledge Platform',
    image: '/assets/images/insight-incubation.jpg',
    imageAlt: 'Founders and learners collaborating over books and research materials',
    gallery: [
      {
        src: '/assets/images/insight-incubation.jpg',
        alt: 'Founders and learners collaborating over books and research materials',
        caption: 'Research-backed learning and structured enterprise discovery',
      },
      {
        src: '/src/assets/images/insight_incubation_mentors_ng_1798127308345.jpg',
        alt: 'Nigerian mentor guiding young startup founders with laptops inside an innovation hub',
        caption: 'Hands-on mentorship connecting founders with industry expertise',
      },
      {
        src: '/src/assets/images/process_needs_workshop_ng_1797857005498.jpg',
        alt: 'Two Nigerian entrepreneurs and advisors mapping out business plans together',
        caption: 'Turning early concepts into sustainable, investment-ready ventures',
      },
    ],
    title: 'Incubation Centre & Knowledge Platform',
    subtitle: 'Where Ideas Meet Evidence, Knowledge and Opportunity.',
    paragraphs: [
      'Great ideas need the right knowledge, research, guidance and support to become sustainable ventures.',
      'At YUSFOOK, we bridge the gap between ideas and execution by providing access to research, professional expertise, mentorship and practical learning.',
    ],
    boldLines: ['Have an idea? Let’s build something meaningful.'],
    ctaLabel: 'SEE RESEARCH & CASE STUDIES',
    overviewLead:
      'We empower individuals, startups and emerging businesses to develop innovative ideas, make informed decisions and build sustainable solutions.',
    sections: [
      {
        heading: 'Where Ideas Meet Evidence, Knowledge and Opportunity',
        body: [
          'Great ideas need the right knowledge, research, guidance and support to become sustainable ventures.',
          'At YUSFOOK, we bridge the gap between ideas and execution by providing access to research, professional expertise, mentorship and practical learning.',
          'We empower individuals, startups and emerging businesses to develop innovative ideas, make informed decisions and build sustainable solutions.',
        ],
      },
      {
        heading: 'What We Enable',
        body: [],
        bullets: [
          'Research & Evidence: Data-driven insights and research support.',
          'Innovation & Enterprise: Developing and strengthening business ideas.',
          'Mentorship: Professional guidance and knowledge sharing.',
          'Capacity Development: Building skills and institutional capabilities.',
          'Strategic Partnerships: Connecting people, businesses and institutions.',
        ],
      },
      {
        heading: 'Our Vision',
        body: [
          'To create a knowledge-driven ecosystem where ideas become innovation, innovation creates opportunities, and knowledge drives sustainable development.',
          'Have an idea? Let’s build something meaningful.',
        ],
      },
    ],
    keyHighlights: [
      'Research & Evidence Support',
      'Innovation & Enterprise Development',
      'Mentorship & Capacity Building',
      'Strategic Partnerships Ecosystem',
    ],
    whoBenefits: [
      'Early-stage startups turning prototypes into revenue-generating businesses',
      'Young entrepreneurs needing practical financial and operational skills',
      'Institutional innovation programs seeking structured cohort delivery',
    ],
    caseStudy: {
      title: 'Transforming Early Concepts Into Investment-Ready Ventures',
      context:
        'A cohort of early-stage founders possessed strong technical concepts but lacked financial records, clear pricing models, and go-to-market validation.',
      intervention:
        'Through Yusfook’s Incubation Centre, founders completed structured customer discovery, built 12-month unit-economics projections, and refined their pitch under mentor reviews.',
      outcome:
        'Participating ventures launched pilot commercial sales with disciplined bookkeeping and met institutional partner requirements for growth funding.',
    },
  },
  {
    id: 'advisory',
    serviceMatch: 'Business Advisory',
    image: '/assets/images/insight-advisory.jpg',
    imageAlt: 'Business advisor discussing operational growth with client',
    gallery: [
      {
        src: '/assets/images/insight-advisory.jpg',
        alt: 'Business advisor discussing operational growth with client',
        caption: 'Practical guidance for businesses scaling beyond informal systems',
      },
      {
        src: '/src/assets/images/insight_advisory_sme_ng_1798127307543.jpg',
        alt: 'Nigerian business advisor reviewing financial visibility plans with an entrepreneur',
        caption: 'Strengthening cash-flow visibility and internal controls',
      },
      {
        src: '/src/assets/images/hero_about_ng_1797857737131.jpg',
        alt: 'Executive team collaborating around a boardroom table overlooking Lagos',
        caption: 'Building resilient governance and delegated leadership',
      },
    ],
    title: 'Business Advisory',
    subtitle: 'When businesses grow faster than their structure',
    paragraphs: [
      'Many of the businesses that we engage with are operationally active but structurally weak. Common challenges include unclear visibility, founder-dependent decision-making, poor documentation and reactive growth.',
      'Over the years, we have supported 800+ businesses across different sectors; many of which were profitable on paper but struggling with sustainability, compliance or scalability.',
    ],
    boldLines: [
      'Our advisory work typically begins at the point where informal systems begin to fail.',
    ],
    ctaLabel: 'SEE CASE STUDIES',
    overviewLead:
      'Having supported 800+ businesses across sectors, we help owners replace reactive firefighting with financial clarity, compliance readiness, and delegated execution.',
    sections: [
      {
        heading: 'Recognizing When Growth Outstrips Structure',
        body: [
          'A business can generate healthy sales yet remain fragile underneath. When cash flow lives in the founder’s head, tax and regulatory filings lag behind, and staff lack documented workflows, every expansion multiplies operational risk.',
          'Our Business Advisory practice works side-by-side with founders and management teams to formalize the core spine of the enterprise without slowing commercial momentum.',
        ],
      },
      {
        heading: 'Core Advisory Deliverables',
        body: [
          'We focus on practical, sustainable fixes tailored to the scale and sector of each business.',
        ],
        bullets: [
          'Separation of personal and business finances with clear cash-flow forecasting',
          'Standardized accounting, inventory, and internal control workflows',
          'Regulatory, tax, and corporate governance compliance cleanup',
          'Succession and delegation frameworks reducing single-founder dependency',
        ],
      },
    ],
    keyHighlights: [
      '800+ Businesses Supported Across Sectors',
      'Cash-Flow & Margin Visibility',
      'Compliance & Risk Remediation',
      'Founder-to-System Transition',
    ],
    whoBenefits: [
      'Profitable SMEs struggling with cash-flow visibility or operational bottlenecks',
      'Family-owned businesses preparing for expansion, credit access, or succession',
      'Service and retail enterprises seeking tighter internal controls and margins',
    ],
    caseStudy: {
      title: 'Eliminating Cash-Flow Blind Spots for a Growing Enterprise',
      context:
        'An expanding multi-service business was consistently busy with client orders yet frequently faced unexpected working-capital crunches and delayed supplier settlements.',
      intervention:
        'Yusfook instituted weekly cash-flow tracking, separated operating accounts from owner drawings, and restructured receivable collection timelines.',
      outcome:
        'Working capital stabilized within 90 days, supplier terms improved, and leadership gained clear monthly profit-and-loss visibility across every service line.',
    },
  },
  {
    id: 'digital-ajo',
    serviceMatch: 'Digital Ajo – The YUSCIRCLE',
    image: '/assets/images/insight-digital-ajo.jpg',
    imageAlt: 'Piggy bank and savings jar representing structured rotational savings',
    gallery: [
      {
        src: '/assets/images/insight-digital-ajo.jpg',
        alt: 'Piggy bank and savings jar representing structured rotational savings',
        caption: 'Disciplined rotational savings built around clear rules',
      },
      {
        src: '/src/assets/images/insight_ajo_digital_ng_1798127308897.jpg',
        alt: 'Three smiling Nigerian professionals checking their digital savings circle together on a smartphone',
        caption: 'Digital transparency and accountability in every YUSCIRCLE payout',
      },
      {
        src: '/src/assets/images/process_impl_teamwork_ng_1797857008109.jpg',
        alt: 'Team reviewing structured contribution milestones and payout calendars',
        caption: 'Organised savings cycles and predictable community payouts',
      },
    ],
    title: 'Digital Ajo – The YUSCIRCLE',
    subtitle: 'Collective Savings. Shared Opportunities. Financial Empowerment.',
    paragraphs: [
      'Saving towards financial goals can be challenging without structure and consistency.',
      'The YUSCIRCLE brings the traditional Ajo concept into a structured digital environment, enabling members to contribute collectively and access their scheduled savings payouts.',
    ],
    boldLines: [
      'Save Together. Grow Together. Progress Together.',
      'YUSCIRCLE – A Smarter Way to Do Ajo.',
    ],
    ctaLabel: 'JOIN A CIRCLE',
    overviewLead:
      'Built around collective participation, transparency and financial discipline, YUSCIRCLE creates an organised approach to savings and shared financial support.',
    sections: [
      {
        heading: 'Redefining Community Savings Through Structure',
        body: [
          'Saving towards financial goals can be challenging without structure and consistency.',
          'The YUSCIRCLE brings the traditional Ajo concept into a structured digital environment, enabling members to contribute collectively and access their scheduled savings payouts.',
          'Built around collective participation, transparency and financial discipline, YUSCIRCLE creates an organised approach to savings and shared financial support.',
          'We are redefining community savings through technology, structure and collective responsibility.',
        ],
      },
      {
        heading: 'What We Enable',
        body: [],
        bullets: [
          'Digital Savings Cycles: Structured contribution and payout arrangements.',
          'Collective Financial Support: Members support one another through shared participation.',
          'Flexible Contribution Plans: Different contribution levels to accommodate members.',
          'Structured Management: Organised cycles, payment tracking and accountability.',
          'Community Empowerment: Turning collective financial strength into individual opportunities.',
        ],
      },
      {
        heading: 'Our Impact',
        body: [
          'Supporting SDG 8 – Decent Work and Economic Growth and SDG 10 – Reduced Inequalities through inclusive financial participation.',
          'Save Together. Grow Together. Progress Together.',
          'YUSCIRCLE – A Smarter Way to Do Ajo.',
        ],
      },
    ],
    keyHighlights: [
      'Digital Savings Cycles & Payouts',
      'Flexible Contribution Plans',
      'Structured Tracking & Accountability',
      'SDG 8 & SDG 10 Inclusive Savings',
    ],
    whoBenefits: [
      'Individuals building disciplined savings toward rent, tuition, or personal milestones',
      'Market traders and small business owners raising periodic inventory capital',
      'Workplace colleagues and associations seeking a structured, trustworthy group circle',
    ],
    caseStudy: {
      title: 'Zero-Dispute Cycles Across Structured Savings Circles',
      context:
        'Traders and young professionals wanted the discipline of rotational savings but hesitated to join informal groups after past experiences with poor record-keeping and late payouts.',
      intervention:
        'Under Digital Ajo, circles were organized with verified onboarding, standardized digital ledgers, automated reminders, and transparent payout calendars.',
      outcome:
        'Members completed full savings cycles on schedule with 100% ledger clarity, turning informal group thrift into a dependable wealth-building habit.',
    },
  },
];
