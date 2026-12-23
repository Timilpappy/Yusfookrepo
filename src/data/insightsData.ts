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

export interface InsightTopic {
  id: string;
  serviceMatch: string;
  image: string;
  imageAlt: string;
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
    title: 'Strategic & Management Consulting',
    subtitle: 'When strategy exists but execution breaks down',
    paragraphs: [
      'Many organizations often invest time in strategy documents that never translate into action. We frequently encounter misalignment between leadership intent, operational capacity and governance structures.',
      'Our consulting engagements focus on restoring execution discipline by clarifying priorities, redefining accountability and rebuilding operational coherence.',
    ],
    ctaLabel: 'SEE CASE STUDIES',
    overviewLead:
      'A strategy only creates value when teams know what to execute, how decisions are governed, and which metrics prove progress every week.',
    sections: [
      {
        heading: 'Why Good Strategies Stall in Practice',
        body: [
          'Across growing enterprises and established institutions, strategic plans frequently fail not because the vision is flawed, but because day-to-day operations remain disconnected from executive priorities.',
          'Departments operate in silos, reporting rhythms are inconsistent, and key initiatives lack clear ownership—leaving leadership frustrated by slow follow-through despite heavy planning investment.',
        ],
      },
      {
        heading: 'The Yusfook Execution Framework',
        body: [
          'We translate high-level strategic goals into practical operating blueprints with clear accountability lines, governance checkpoints, and measurable departmental KPIs.',
        ],
        bullets: [
          'Diagnostic audit of leadership alignment, org roles, and decision bottlenecks',
          '90-day and annual execution roadmaps tied directly to operational budgets',
          'Departmental KPI scorecards and structured executive review cadences',
          'Governance charters and SOP documentation so standards outlast individuals',
        ],
      },
    ],
    keyHighlights: [
      'Leadership & Departmental Alignment',
      'Operational Governance & SOP Design',
      'KPI Scorecards & Execution Cadence',
      'Resource & Capital Allocation Discipline',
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
    title: 'YUSCOOP – Cooperative Finance',
    subtitle: 'When collective savings lack structure and trust',
    paragraphs: [
      'Many cooperatives and associations manage significant pooled funds without adequate governance, records or risk controls. This exposes members to loss and erodes trust.',
      'Through YUSCOOP, we have supported structured cooperative systems that prioritise transparency, accountability and member confidence.',
    ],
    ctaLabel: 'SEE CASE STUDIES',
    overviewLead:
      'YUSCOOP provides cooperatives, trade unions, and member associations with the institutional controls, transparent ledgers, and credit discipline needed to protect and grow pooled capital.',
    sections: [
      {
        heading: 'Everything You Need to Know About YUSCOOP',
        body: [
          'Collective savings and cooperative societies remain one of the most resilient vehicles for community wealth creation and affordable member credit. However, as membership and pooled funds grow, informal notebooks, single-signatory accounts, and undocumented loan approvals introduce severe risk.',
          'YUSCOOP – Cooperative Finance bridges the gap between community solidarity and modern financial governance. We help cooperatives formalize their bylaws, reconcile member equity, institute dual-control treasury workflows, and manage member lending responsibly.',
        ],
      },
      {
        heading: 'Core Pillars of YUSCOOP Cooperative Structure',
        body: [
          'Every YUSCOOP engagement equips executive committees and members with verifiable systems so every naira contributed, lent, or reinvested is fully accounted for.',
        ],
        bullets: [
          'Standardized member ledger architecture tracking savings, shares, and dividend entitlements',
          'Clear credit underwriting rules, guarantor verification, and repayment monitoring',
          'Separation of duties and multi-signature treasury governance to eliminate fund misuse',
          'Periodic audit-ready financial statements shared transparently with all members',
          'Structured surplus allocation for member dividends, reserves, and group investments',
        ],
      },
    ],
    keyHighlights: [
      'Auditable Member Contribution & Loan Ledgers',
      'Transparent Credit & Risk Controls',
      'Cooperative Bylaws & Governance Setup',
      'Member Dividend & Surplus Management',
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
    image: '/src/assets/images/insight_real_estate_clean_ng_1798015146169.jpg',
    imageAlt: 'Nigerian property advisor handing house keys to a smiling couple outside modern duplexes',
    title: 'Flexible Real Estate Banking',
    subtitle: 'When housing systems exclude instead of enable',
    paragraphs: [
      'In many urban markets, housing remains inaccessible because financing structures are rigid and front-loaded. Developers face stalled cash flow, asset owners struggle with under-utilized properties, and occupants are locked out by high entry costs.',
      'Our flexible real estate banking approach restructures access to housing by aligning payments with real income capacity, improving documentation and reducing financial pressure; making decent housing achievable without breaking the bank.',
    ],
    boldLines: [
      'This directly supports SDG 11 by promoting inclusive, affordable and sustainable urban living.',
      'Buy Now – Build – Pay Later',
    ],
    ctaLabel: 'SEE CASE STUDIES',
    overviewLead:
      'Under our Buy Now – Build – Pay Later model, we align land acquisition, phased construction capital, and occupant repayment schedules with real cash-flow capacity.',
    sections: [
      {
        heading: 'Breaking the Rigid Housing Finance Bottleneck',
        body: [
          'Traditional property acquisition demands heavy lump-sum upfront deposits that exclude creditworthy earners, while developers battle high financing costs that freeze promising sites mid-construction.',
          'Yusfook’s Flexible Real Estate Banking structures phased capital partnerships between landowners, developers, and verified off-takers—turning idle plots and stalled structures into completed, livable homes.',
        ],
      },
      {
        heading: 'How Buy Now – Build – Pay Later Works',
        body: [
          'Our transaction architecture protects every stakeholder through verified title documentation, milestone-based construction disbursements, and predictable repayment plans.',
        ],
        bullets: [
          'Title verification and structured documentation before capital commitment',
          'Milestone-linked development financing that keeps builders funded to completion',
          'Income-aligned installment plans tailored to salaried professionals and business owners',
          'Direct alignment with UN SDG 11 for inclusive, safe, and sustainable urban communities',
        ],
      },
    ],
    keyHighlights: [
      'Buy Now – Build – Pay Later Structure',
      'Milestone-Driven Developer Liquidity',
      'Income-Aligned Occupant Payment Plans',
      'SDG 11 Sustainable Urban Housing Alignment',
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
    title: 'Incubation Centre & Knowledge Platform',
    subtitle: 'When ideas exist but evidence and structure are missing',
    paragraphs: [
      'We often meet talented people and promising startups with great ideas, but they lack access to reliable data, practical learning, and experienced mentors. Without that support, many strong ideas struggle to create real impact.',
      'With the right structure, research, and hands-on guidance, early ventures can turn ambition into measurable, lasting growth.',
    ],
    ctaLabel: 'SEE RESEARCH & CASE STUDIES',
    overviewLead:
      'Our Incubation Centre & Knowledge Platform equips founders, students, and emerging builders with real market data, practical venture training, and seasoned advisory.',
    sections: [
      {
        heading: 'Closing the Gap Between Idea and Market Viability',
        body: [
          'Ambition alone rarely survives early market friction. Founders often build products or launch services without validating unit economics, customer willingness to pay, or regulatory requirements.',
          'Yusfook’s Incubation Centre combines structured business modeling, field research, and practitioner-led mentorship so early-stage builders test assumptions early and scale with evidence.',
        ],
      },
      {
        heading: 'What Founders Gain Inside the Platform',
        body: [
          'Participants move through practical, milestone-based modules focused on real operational readiness rather than abstract theory.',
        ],
        bullets: [
          'Applied market research and customer discovery sprints backed by real local data',
          'Financial modeling, pricing design, and basic compliance setup from day one',
          'One-on-one mentorship with experienced operators, finance leads, and sector advisors',
          'Investment and partner readiness reviews to connect viable ventures with capital',
        ],
      },
    ],
    keyHighlights: [
      'Data-Backed Market Validation',
      'Practical Venture Curriculum',
      'Dedicated Operator Mentorship',
      'Investor & Partner Readiness',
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
    title: 'Digital Ajo – The YUSCIRCLE',
    subtitle: 'When traditional savings systems need transparency',
    paragraphs: [
      'Digital Ajo (Adashe, Isusu) brings structured record-keeping, verified member accountability, and transparent payout schedules to traditional rotational savings—so every circle runs on trust backed by clear rules.',
    ],
    boldLines: [
      'Our insights here focus on modernising informal finance without losing its social foundation.',
    ],
    ctaLabel: 'JOIN A CIRCLE',
    overviewLead:
      'Digital Ajo (Adashe, Isusu) brings structured record-keeping, verified member accountability, and transparent payout schedules to traditional rotational savings—so every circle runs on trust backed by clear rules.',
    sections: [
      {
        heading: 'Modernizing Rotational Savings Without Losing Community Trust',
        body: [
          'For generations, Ajo and rotational savings circles have helped individuals, traders, and salaried workers accumulate lump-sum capital for business inventory, school fees, rent, and asset purchases without predatory interest.',
          'Yet traditional paper-card and verbal arrangements break down when records go missing, contribution dates slip, or payout order disputes arise. Digital Ajo preserves the social solidarity of rotational savings while eliminating the friction and vulnerability of informal tracking.',
        ],
      },
      {
        heading: 'How Joining a Digital Ajo Circle Works',
        body: [
          'Whether you are joining an existing vetted circle or organizing one for your workplace, trade group, or community, every circle operates with clear structure from day one.',
        ],
        bullets: [
          'Verified member onboarding with clear circle terms, contribution amounts, and cycle dates',
          'Real-time digital contribution logs visible to members—no lost cards or disputed entries',
          'Predictable, transparent rotational payout calendar agreed before the cycle begins',
          'Dedicated coordination and support from Yusfook to keep circles disciplined and accountable',
        ],
      },
    ],
    keyHighlights: [
      'Transparent Digital Contribution Records',
      'Verified Circle Rules & Payout Schedules',
      'Zero Paper-Card Losses or Guesswork',
      'Built for Traders, Professionals & Groups',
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
