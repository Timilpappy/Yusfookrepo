import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Compass,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Target,
  TrendingUp,
  User,
} from 'lucide-react';
import { ArrowRightLong } from './Icons';

const COMPANY_EMAIL = 'info@yusfookltd.com';

interface CareersPageProps {
  onBackHome: () => void;
}

type RoleDepartment =
  | 'All Roles'
  | 'Consulting & Advisory'
  | 'Finance'
  | 'Operations & Tech';

interface OpenRole {
  id: string;
  title: string;
  department: Exclude<RoleDepartment, 'All Roles'>;
  location: string;
  type: string;
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

interface SubSectionLink {
  id: string;
  label: string;
}

const SUB_SECTIONS: SubSectionLink[] = [
  { id: 'careers-overview', label: 'Careers' },
  { id: 'work-with-us', label: 'Work with us' },
  { id: 'grow-with-us', label: 'Grow with us' },
  { id: 'how-we-hire', label: 'How we hire' },
  { id: 'explore-opportunities', label: 'Explore opportunities' },
  { id: 'apply-now', label: 'Apply now' },
];

export const OPEN_ROLES: OpenRole[] = [
  {
    id: 'business-advisory-analyst',
    title: 'Business Advisory Analyst',
    department: 'Consulting & Advisory',
    location: 'Ogbomosho / Hybrid',
    type: 'Full-Time',
    experience: '1–3 years',
    summary:
      'Support growing SMEs and corporate clients with operational diagnostics, financial visibility models, and practical execution roadmaps.',
    responsibilities: [
      'Conduct operational and cash-flow diagnostics across client engagements',
      'Prepare structured projection reports, KPI scorecards, and SOP documentation',
      'Facilitate discovery workshops and progress check-ins with business owners',
    ],
    requirements: [
      'Background in Finance, Accounting, Economics, Business Administration, or related field',
      'Strong analytical, spreadsheet modeling, and written communication skills',
      'Curiosity about helping informal and growing Nigerian businesses formalize',
    ],
  },
  {
    id: 'yuscoop-finance-officer',
    title: 'Cooperative Finance Officer (YUSCOOP)',
    department: 'Finance',
    location: 'Ogbomosho / Field',
    type: 'Full-Time',
    experience: '2–4 years',
    summary:
      'Help cooperatives, trade unions, and member societies maintain auditable ledgers, disciplined credit controls, and transparent financial reporting.',
    responsibilities: [
      'Onboard cooperative societies onto standardized YUSCOOP governance frameworks',
      'Reconcile member savings, share equity, loan repayments, and surplus allocations',
      'Train executive committees on multi-signatory controls and periodic audit readiness',
    ],
    requirements: [
      'Hands-on experience with cooperative societies, microfinance, or thrift accounting',
      'High integrity, attention to detail, and comfort working directly with community groups',
      'Ability to simplify financial records for non-technical stakeholders',
    ],
  },
  {
    id: 'digital-ajo-coordinator',
    title: 'Digital Ajo Coordinator (The YUSCIRCLE)',
    department: 'Finance',
    location: 'Ogbomosho / Remote',
    type: 'Full-Time',
    experience: '1–2 years',
    summary:
      'Coordinate verified rotational savings circles (Adashe, Isusu), member onboarding, payout calendars, and day-to-day circle accountability.',
    responsibilities: [
      'Verify and onboard circle participants with clear rules and contribution schedules',
      'Maintain transparent digital contribution logs and track cycle payouts accurately',
      'Serve as a trusted point of contact resolving questions quickly and fairly',
    ],
    requirements: [
      'Strong organizational discipline and responsive customer/member communication',
      'Familiarity with digital spreadsheets, tracking tools, and mobile financial workflows',
      'Fluency in English; proficiency in Yoruba, Hausa, or Igbo is an added advantage',
    ],
  },
  {
    id: 'portfolio-manager',
    title: 'Portfolio Manager',
    department: 'Finance',
    location: 'Ogbomosho / Hybrid',
    type: 'Full-Time',
    experience: '3–6 years',
    summary:
      'Oversee investment and financing portfolios across client advisory, real estate structures, and pooled financial programmes to balance growth, liquidity, and risk.',
    responsibilities: [
      'Monitor portfolio performance, asset allocation, and return benchmarks regularly',
      'Assess credit, market, and concentration risks across active financing commitments',
      'Prepare transparent performance reports and strategic rebalancing recommendations',
    ],
    requirements: [
      'Proven experience in portfolio management, asset management, or corporate finance',
      'Strong quantitative analysis, risk modeling, and stakeholder reporting skills',
      'Relevant degree or professional certification (e.g., CFA, ICAN, ACCA) is a plus',
    ],
  },
  {
    id: 'researcher',
    title: 'Researcher',
    department: 'Consulting & Advisory',
    location: 'Ogbomosho / Hybrid',
    type: 'Full-Time',
    experience: '1–4 years',
    summary:
      'Generate evidence-based market, economic, and sector research powering client strategies, published case studies, and the Incubation Centre & Knowledge Platform.',
    responsibilities: [
      'Design and execute field surveys, stakeholder interviews, and desk research studies',
      'Synthesize quantitative and qualitative data into clear executive briefs and reports',
      'Support consulting teams and incubated ventures with reliable market evidence',
    ],
    requirements: [
      'Strong background in Economics, Statistics, Development Studies, or Business Research',
      'Sharp analytical writing, data visualization, and critical thinking skills',
      'Comfort turning complex findings into practical recommendations for decision-makers',
    ],
  },
  {
    id: 'real-estate-financing-associate',
    title: 'Real Estate Financing Associate',
    department: 'Consulting & Advisory',
    location: 'Ogbomosho / Lagos',
    type: 'Full-Time',
    experience: '2–5 years',
    summary:
      'Structure Buy Now Build Pay Later transactions connecting landowners, developers, and aspiring occupants with achievable payment plans.',
    responsibilities: [
      'Evaluate property feasibility, milestone budgets, and off-taker affordability models',
      'Coordinate title verification and transaction documentation with legal partners',
      'Build lasting partnerships with developers, estate agents, and housing cooperatives',
    ],
    requirements: [
      'Experience in real estate finance, mortgage advisory, estate development, or banking',
      'Strong negotiation, documentation, and stakeholder management skills',
      'Commitment to inclusive, sustainable urban housing aligned with SDG 11',
    ],
  },
  {
    id: 'incubation-programme-associate',
    title: 'Incubation Programme Associate',
    department: 'Consulting & Advisory',
    location: 'Ogbomosho / Hybrid',
    type: 'Full-Time',
    experience: '1–3 years',
    summary:
      'Run cohort learning sprints, market research activities, and mentor pairing inside the Yusfook Incubation Centre & Knowledge Platform.',
    responsibilities: [
      'Design and coordinate practical workshops for early-stage founders and students',
      'Guide participants through customer discovery, pricing, and basic bookkeeping',
      'Track venture milestones and document real outcomes into published case studies',
    ],
    requirements: [
      'Passion for entrepreneurship, applied research, and capacity building',
      'Strong facilitation, event coordination, and structured writing ability',
      'Experience supporting startups, hubs, or community learning programs is a plus',
    ],
  },
  {
    id: 'fullstack-systems-specialist',
    title: 'Systems & Software Specialist',
    department: 'Operations & Tech',
    location: 'Hybrid / Remote (Nigeria)',
    type: 'Full-Time / Contract',
    experience: '2–4 years',
    summary:
      'Build and maintain the digital ledgers, client portals, reporting tools, and web platforms that power Digital Ajo, YUSCOOP, and advisory delivery.',
    responsibilities: [
      'Develop clean, reliable web applications and internal operational dashboards',
      'Safeguard data integrity, access controls, and automated financial reporting workflows',
      'Collaborate directly with operations and finance leads to simplify manual processes',
    ],
    requirements: [
      'Practical proficiency with TypeScript, React, Node.js, and modern web APIs',
      'Careful focus on security, clean UX, and maintainable code',
      'Portfolio or examples of real systems shipped for business or community users',
    ],
  },
];

const WORK_PILLARS = [
  {
    id: 'impact',
    title: 'Meaningful Real-World Impact',
    description:
      'Every project strengthens real businesses, protects pooled community savings, or unlocks achievable housing aligned with SDG 9 and SDG 11.',
    icon: <Target className="w-6 h-6 text-[#1D63DC]" aria-hidden="true" />,
  },
  {
    id: 'mentorship',
    title: 'Direct Access to Leadership',
    description:
      'Collaborate directly alongside Associate Partners and seasoned practitioners where thoughtful ideas are heard early and strong execution earns ownership.',
    icon: <GraduationCap className="w-6 h-6 text-[#1D63DC]" aria-hidden="true" />,
  },
  {
    id: 'multidisciplinary',
    title: 'Cross-Functional Exposure',
    description:
      'Work across strategy, cooperative finance, real estate structuring, venture incubation, and technology rather than staying siloed in one narrow task.',
    icon: <Sparkles className="w-6 h-6 text-[#1D63DC]" aria-hidden="true" />,
  },
  {
    id: 'culture',
    title: 'Transparent, People-First Culture',
    description:
      'We hold ourselves to the same honesty, documentation discipline, and mutual respect that we build for our clients and partner cooperatives.',
    icon: <HeartHandshake className="w-6 h-6 text-[#1D63DC]" aria-hidden="true" />,
  },
];

const GROWTH_PATHWAYS = [
  {
    id: 'learning',
    title: 'Structured Learning & Research',
    description:
      'Regular internal workshops, case debriefs, and knowledge-sharing sessions backed by real field data from 800+ businesses and cooperatives.',
    icon: <BookOpen className="w-6 h-6 text-[#FE9000]" aria-hidden="true" />,
  },
  {
    id: 'mobility',
    title: 'Clear Career Progression',
    description:
      'Advance intentionally from Analyst or Coordinator to Unit Lead, Senior Consultant, and Associate Partner with transparent performance reviews.',
    icon: <TrendingUp className="w-6 h-6 text-[#FE9000]" aria-hidden="true" />,
  },
  {
    id: 'ownership',
    title: 'Multi-Practice Mobility',
    description:
      'Broaden your expertise by rotating across Consulting, YUSCOOP, Digital Ajo – The YUSCIRCLE, Real Estate Banking, and the Incubation Centre.',
    icon: <Compass className="w-6 h-6 text-[#FE9000]" aria-hidden="true" />,
  },
];

const HIRING_STEPS = [
  {
    step: '01',
    title: 'Submit Application',
    description:
      'Choose a role below (or send a general application) and tell us what excites you about building with Yusfook.',
  },
  {
    step: '02',
    title: 'Introductory Chat',
    description:
      'A focused 25-minute conversation with our HR and hiring lead to discuss your experience, strengths, and career goals.',
  },
  {
    step: '03',
    title: 'Practical Case Task',
    description:
      'A short, real-world scenario tied to the role so we can see how you structure problems and communicate clearly.',
  },
  {
    step: '04',
    title: 'Final Review & Offer',
    description:
      'Meet the supervising Associate Partner, align on growth expectations, and join the Yusfook team.',
  },
];

const FILTER_TABS: RoleDepartment[] = [
  'All Roles',
  'Consulting & Advisory',
  'Finance',
  'Operations & Tech',
];

const GENERAL_ROLE_OPTION = 'General / Spontaneous Application';

export function CareersPage({ onBackHome }: CareersPageProps) {
  const [activeSectionId, setActiveSectionId] = useState<string>('careers-overview');
  const [selectedDept, setSelectedDept] = useState<RoleDepartment>('All Roles');
  const [expandedRoleId, setExpandedRoleId] = useState<string>('business-advisory-analyst');

  // Application form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [website, setWebsite] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  // Sync active sidebar item as the visitor scrolls
  useEffect(() => {
    const sections = SUB_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: '-120px 0px -55% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const visibleRoles =
    selectedDept === 'All Roles'
      ? OPEN_ROLES
      : OPEN_ROLES.filter((item) => item.department === selectedDept);

  const handleApplyForRole = (roleTitle: string) => {
    setRole(roleTitle);
    setSubmitted(false);
    setError(null);
    setFallbackMailto(null);
    scrollToSection('apply-now');
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const buildMailtoUrl = (data: {
    fullName: string;
    email: string;
    phone: string;
    role: string;
    portfolioUrl: string;
    coverNote: string;
  }) => {
    const subject = `Job Application: ${data.role} — ${data.fullName}`;
    const body = [
      `Applicant Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || 'Not provided'}`,
      `Role: ${data.role}`,
      `LinkedIn / CV / Portfolio: ${data.portfolioUrl || 'Not provided'}`,
      '',
      'Cover Note:',
      data.coverNote,
    ].join('\n');
    return `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFallbackMailto(null);
    setSubmitted(false);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedUrl = portfolioUrl.trim();
    const trimmedNote = coverNote.trim();

    if (!trimmedName) {
      setError('Please enter your full name.');
      nameInputRef.current?.focus();
      return;
    }

    const emailRegex = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!role) {
      setError('Please select the role you are applying for.');
      return;
    }

    if (trimmedUrl) {
      try {
        const parsed = new URL(trimmedUrl);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          setError('Please enter a valid http:// or https:// link for your CV or LinkedIn.');
          return;
        }
      } catch {
        setError('Please enter a valid http:// or https:// link for your CV or LinkedIn.');
        return;
      }
    }

    if (!trimmedNote) {
      setError('Please share a brief note about your experience and why you want to join Yusfook.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/career-application', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          role,
          portfolioUrl: trimmedUrl,
          coverNote: trimmedNote,
          website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        configured?: boolean;
        error?: string;
      };

      if (response.ok && data.ok) {
        setSubmitted(true);
        setFullName('');
        setEmail('');
        setPhone('');
        setRole('');
        setPortfolioUrl('');
        setCoverNote('');
        setWebsite('');
        return;
      }

      if (data.configured === false) {
        if (website.trim().length > 0) {
          setSubmitted(true);
          return;
        }

        const fsResponse = await fetch(`https://formsubmit.co/ajax/${COMPANY_EMAIL}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            phone: trimmedPhone || 'Not provided',
            role,
            portfolio_or_cv: trimmedUrl || 'Not provided',
            cover_note: trimmedNote,
            _subject: `Job Application: ${role} — ${trimmedName}`,
            _replyto: trimmedEmail,
            _template: 'table',
            _captcha: 'false',
          }),
        });

        const fsData = (await fsResponse.json().catch(() => ({}))) as {
          success?: boolean | string;
          message?: string;
        };

        const isSuccess = fsData.success === true || fsData.success === 'true';
        const needsActivation =
          typeof fsData.message === 'string' && /activat/i.test(fsData.message);

        if (fsResponse.ok && isSuccess) {
          setSubmitted(true);
          setFullName('');
          setEmail('');
          setPhone('');
          setRole('');
          setPortfolioUrl('');
          setCoverNote('');
          setWebsite('');
          return;
        }

        if (needsActivation) {
          setError(
            `One-time setup sent: check the inbox (and spam folder) for ${COMPANY_EMAIL} and click "Activate Form". After that, every application arrives automatically.`
          );
          setFallbackMailto(
            buildMailtoUrl({
              fullName: trimmedName,
              email: trimmedEmail,
              phone: trimmedPhone,
              role,
              portfolioUrl: trimmedUrl,
              coverNote: trimmedNote,
            })
          );
          return;
        }

        setError(
          fsData.message ||
            `We could not send your application right now. Please email it directly to ${COMPANY_EMAIL} below.`
        );
        setFallbackMailto(
          buildMailtoUrl({
            fullName: trimmedName,
            email: trimmedEmail,
            phone: trimmedPhone,
            role,
            portfolioUrl: trimmedUrl,
            coverNote: trimmedNote,
          })
        );
        return;
      }

      setError(
        data.error ||
          `We could not submit your application right now. Please email ${COMPANY_EMAIL} directly.`
      );
      setFallbackMailto(
        buildMailtoUrl({
          fullName: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          role,
          portfolioUrl: trimmedUrl,
          coverNote: trimmedNote,
        })
      );
    } catch {
      setError(
        'Unable to reach the mail service right now. You can send your application directly via your email app below.'
      );
      setFallbackMailto(
        buildMailtoUrl({
          fullName: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          role,
          portfolioUrl: trimmedUrl,
          coverNote: trimmedNote,
        })
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-white">
      {/* Mobile / Tablet Subsection Bar */}
      <div className="lg:hidden sticky top-[96px] z-30 bg-white border-b border-[#E2E2EA] px-5 py-3.5 shadow-sm">
        <div className="flex items-center justify-between gap-4 mb-2.5">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#B86200] hover:text-[#020320] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back</span>
          </button>
          <span className="text-[16px] font-bold text-[#020320]">Careers</span>
        </div>

        <nav
          aria-label="Careers subsections"
          className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1"
        >
          {SUB_SECTIONS.map((item) => {
            const isActive = activeSectionId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`px-3.5 py-2 rounded-[8px] text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#020320] text-white'
                    : 'bg-[#F3F3F6] text-[#22222A] hover:text-[#FE9000]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Desktop Two-Column Split Matching Reference Careers Navigation Layout */}
      <div className="w-full max-w-[1440px] mx-auto flex items-stretch">
        {/* Left White Sticky Sub-Navigation Rail */}
        <aside
          aria-label="Careers navigation"
          className="hidden lg:block w-[300px] xl:w-[330px] shrink-0 bg-white border-r border-[#E4E4EC]"
        >
          <div className="sticky top-[116px] px-8 xl:px-10 py-10 max-h-[calc(100vh-116px)] overflow-y-auto">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#B86200] hover:text-[#020320] transition-colors cursor-pointer mb-6"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('careers-overview')}
              className="w-full flex items-center justify-between gap-3 border border-dashed border-[#BFC0CC] hover:border-[#FE9000] px-4 py-3.5 mb-7 text-left transition-colors cursor-pointer group"
            >
              <span className="text-[30px] xl:text-[34px] font-bold tracking-[-0.02em] text-[#020320] leading-none">
                Careers
              </span>
              <ChevronRight
                className="w-6 h-6 text-[#9A9BA8] group-hover:text-[#FE9000] group-hover:translate-x-0.5 transition-all shrink-0"
                aria-hidden="true"
              />
            </button>

            <nav className="flex flex-col space-y-1">
              {SUB_SECTIONS.map((item) => {
                const isActive = activeSectionId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`group flex items-center justify-between text-left py-3 px-2.5 rounded-[8px] text-[15.5px] font-bold transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#FE9000] bg-[#FFF6EA]'
                        : 'text-[#020320] hover:text-[#FE9000] hover:bg-[#FAFAFC]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#FE9000] shrink-0"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="mt-10 pt-6 border-t border-[#ECECEF]">
              <button
                type="button"
                onClick={() => handleApplyForRole(GENERAL_ROLE_OPTION)}
                className="w-full bg-[#020320] hover:bg-[#FE9000] text-white font-semibold text-[12.5px] tracking-[0.04em] rounded-[12px] px-5 py-3.5 inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
              >
                <span>JOIN OUR TEAM</span>
                <ArrowRightLong className="w-4 h-3" />
              </button>
            </div>
          </div>
        </aside>

        {/* Right Main Content Column */}
        <div className="flex-1 min-w-0">
          {/* 1. Careers Overview / Hero */}
          <section
            id="careers-overview"
            className="scroll-mt-[120px] relative w-full min-h-[470px] bg-[#060341] overflow-hidden flex items-center"
          >
            <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
              <img
                src="/src/assets/images/hero_careers_ng_1798108027937.jpg"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(6, 3, 65, 0.90) 0%, rgba(8, 5, 68, 0.80) 55%, rgba(6, 3, 65, 0.65) 100%)',
                }}
              />
            </div>

            <div className="relative z-10 w-full px-6 sm:px-10 xl:px-16 py-16 md:py-20">
              <div className="max-w-[780px]">
                <h1 className="text-[34px] sm:text-[44px] xl:text-[50px] font-bold leading-[1.15] text-[#FE9000] mb-4 [text-wrap:balance]">
                  Join Our Sustainability Movement
                </h1>

                <p className="text-[18px] sm:text-[21px] font-bold leading-[1.4] text-white mb-5">
                  Be part of a team shaping a more sustainable future.
                </p>

                <div className="space-y-4 text-[15.5px] sm:text-[17px] font-medium leading-[1.62] text-white/95 max-w-[740px]">
                  <p>
                    At YUSFOOK Consulting &amp; Associates Ltd, we believe in creating solutions
                    that bridge the gap between what is and what can be. We are building a
                    forward-thinking organisation driven by innovation, collaboration, excellence
                    and sustainable impact.
                  </p>
                  <p>
                    We welcome passionate, creative and result-oriented individuals who are ready
                    to challenge conventional thinking, develop new possibilities and contribute to
                    meaningful change.
                  </p>
                  <p className="font-bold text-[#FE9000]">
                    Your talent. Your ideas. Your impact. Together, we can make a difference.
                  </p>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('explore-opportunities')}
                    className="bg-white hover:bg-[#FFF8DC] text-[#020320] font-semibold text-[13px] tracking-[0.04em] rounded-[14px] px-7 py-4 inline-flex items-center gap-3.5 shadow-md transition-colors cursor-pointer"
                  >
                    <span>EXPLORE OPPORTUNITIES</span>
                    <ArrowRightLong className="w-5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('apply-now')}
                    className="bg-[#FE9000] hover:bg-[#E58100] text-white font-semibold text-[13px] tracking-[0.04em] rounded-[14px] px-7 py-4 inline-flex items-center gap-3 shadow-md transition-colors cursor-pointer"
                  >
                    <span>APPLY NOW</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Work with us */}
          <section
            id="work-with-us"
            className="scroll-mt-[120px] w-full bg-[#02032A] text-white px-6 sm:px-10 xl:px-16 py-16 md:py-20"
          >
            <div className="max-w-[700px] mb-10">
              <p className="text-[13px] font-bold uppercase tracking-[0.04em] text-[#FE9000] mb-2">
                WORK WITH US
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-bold leading-[1.2] text-white mb-3">
                A Culture Built on Trust, Structure, and Real Impact
              </h2>
              <p className="text-[15.5px] leading-[1.6] text-white/85">
                Every team member at Yusfook Consulting &amp; Associates Ltd contributes directly to
                financial, business, and social systems people can depend on for decades.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {WORK_PILLARS.map((pillar) => (
                <article
                  key={pillar.id}
                  className="bg-white rounded-[18px] p-7 text-[#020320] shadow-lg flex flex-col"
                >
                  <div className="w-11 h-11 rounded-[12px] bg-[#EEF4FF] flex items-center justify-center mb-4">
                    {pillar.icon}
                  </div>
                  <h3 className="text-[19px] font-bold text-[#020320] mb-2">{pillar.title}</h3>
                  <p className="text-[14.5px] leading-[1.6] text-[#3F3F48]">{pillar.description}</p>
                </article>
              ))}
            </div>
          </section>

          {/* 3. Grow with us */}
          <section
            id="grow-with-us"
            className="scroll-mt-[120px] w-full bg-white px-6 sm:px-10 xl:px-16 py-16 md:py-20 border-b border-[#ECECEF]"
          >
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-center">
              <div className="xl:col-span-6 space-y-5">
                <p className="text-[13px] font-bold uppercase tracking-[0.04em] text-[#B86200]">
                  GROW WITH US
                </p>
                <h2 className="text-[28px] sm:text-[34px] font-bold leading-[1.2] text-[#020320]">
                  Develop Deeper Craft Across Diverse Advisory Practices
                </h2>
                <p className="text-[15.5px] leading-[1.65] text-[#3F3F48]">
                  Whether you are refining financial modeling, leading cooperative governance, or
                  shipping digital systems, Yusfook invests in your long-term growth through hands-on
                  mentorship and real client responsibility.
                </p>

                <div className="space-y-4 pt-2">
                  {GROWTH_PATHWAYS.map((pathway) => (
                    <div
                      key={pathway.id}
                      className="flex items-start gap-4 bg-[#FAFAFC] border border-[#ECECEF] rounded-[14px] p-4"
                    >
                      <span className="shrink-0 mt-0.5">{pathway.icon}</span>
                      <div>
                        <h3 className="text-[16px] font-bold text-[#020320]">{pathway.title}</h3>
                        <p className="text-[14px] leading-[1.55] text-[#3F3F48] mt-1">
                          {pathway.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="xl:col-span-6">
                <div className="border-[6px] border-[#02032A] rounded-[24px] bg-white p-3.5 shadow-[0_12px_30px_rgba(2,3,42,0.08)]">
                  <div className="aspect-[4/3] w-full rounded-[14px] overflow-hidden bg-neutral-100">
                    <img
                      src="/src/assets/images/process_impl_teamwork_ng_1797857008109.jpg"
                      alt="Nigerian consulting team collaborating around project timelines and laptops"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <p className="pt-3.5 px-1 text-[13.5px] font-semibold text-[#3F3F48]">
                    Collaborative learning across Consulting, YUSCOOP, Real Estate &amp; Tech
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 4. How we hire */}
          <section
            id="how-we-hire"
            className="scroll-mt-[120px] w-full bg-[#FCFCFD] px-6 sm:px-10 xl:px-16 py-16 md:py-20 border-b border-[#ECECEF]"
          >
            <div className="max-w-[660px] mb-10">
              <p className="text-[13px] font-bold uppercase tracking-[0.04em] text-[#B86200] mb-2">
                HOW WE HIRE
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-bold leading-[1.2] text-[#020320] mb-3">
                A Clear, Four-Step Hiring Process
              </h2>
              <p className="text-[15.5px] leading-[1.6] text-[#3F3F48]">
                Respectful, transparent, and focused on real problem-solving from first application
                to onboarding.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {HIRING_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white border border-[#E2E2EA] rounded-[16px] p-6 flex flex-col"
                >
                  <span className="text-[26px] font-bold tabular-nums text-[#FE9000] mb-2">
                    {item.step}
                  </span>
                  <h3 className="text-[18px] font-bold text-[#020320] mb-1.5">{item.title}</h3>
                  <p className="text-[14px] leading-[1.6] text-[#3F3F48]">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Explore opportunities */}
          <section
            id="explore-opportunities"
            className="scroll-mt-[120px] w-full bg-white px-6 sm:px-10 xl:px-16 py-16 md:py-20 border-b border-[#ECECEF]"
          >
            <div className="mb-8">
              <p className="text-[13px] font-bold uppercase tracking-[0.04em] text-[#B86200] mb-2">
                EXPLORE OPPORTUNITIES
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-bold leading-[1.2] text-[#020320] mb-3">
                Open Positions
              </h2>
              <p className="text-[15.5px] leading-[1.6] text-[#3F3F48] max-w-[660px]">
                Find where your strengths match our mission across consulting, cooperative finance,
                real estate, and technology.
              </p>
            </div>

            <div className="mb-8">
              <div
                role="tablist"
                aria-label="Filter open roles by department"
                className="inline-flex flex-wrap items-center gap-1.5 bg-[#EBEBEB] p-1.5 rounded-[14px]"
              >
                {FILTER_TABS.map((tab) => {
                  const isSelected = selectedDept === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedDept(tab)}
                      className={`px-4 py-2 text-[13px] font-semibold rounded-[10px] transition-all duration-150 cursor-pointer whitespace-nowrap ${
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

            <div className="space-y-4">
              {visibleRoles.map((roleItem) => {
                const isExpanded = expandedRoleId === roleItem.id;
                return (
                  <article
                    key={roleItem.id}
                    className={`bg-white rounded-[18px] border transition-colors duration-150 overflow-hidden ${
                      isExpanded ? 'border-[#FE9000]' : 'border-[#E2E2EA] hover:border-[#FE9000]/60'
                    }`}
                  >
                    <div className="p-6 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                      <div className="space-y-2">
                        <p className="text-[12px] font-bold uppercase tracking-[0.04em] text-[#B86200]">
                          {roleItem.department}
                        </p>
                        <h3 className="text-[20px] font-bold text-[#020320] leading-[1.25]">
                          {roleItem.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13.5px] font-medium text-[#5B5B66]">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-[#FE9000]" aria-hidden="true" />
                            <span>{roleItem.location}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-4 h-4 text-[#FE9000]" aria-hidden="true" />
                            <span>{roleItem.type}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Briefcase className="w-4 h-4 text-[#FE9000]" aria-hidden="true" />
                            <span>{roleItem.experience}</span>
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setExpandedRoleId(isExpanded ? '' : roleItem.id)}
                          aria-expanded={isExpanded}
                          className="h-[44px] px-4 rounded-[12px] bg-[#F3F3F6] hover:bg-[#E7E7EE] text-[#020320] text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>{isExpanded ? 'Hide Details' : 'Details'}</span>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleApplyForRole(roleItem.title)}
                          className="h-[44px] px-5 rounded-[12px] bg-[#FE9000] hover:bg-[#E58100] text-white text-[12.5px] font-semibold tracking-[0.04em] inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>APPLY NOW</span>
                          <ArrowRightLong className="w-4 h-3" />
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="px-6 pb-7 pt-2 border-t border-[#ECECEF] bg-[#FAFAFC] space-y-5">
                        <p className="text-[14.5px] leading-[1.62] text-[#2B2B35] pt-3">
                          {roleItem.summary}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#020320] mb-2.5">
                              What You’ll Do
                            </h4>
                            <ul className="space-y-2">
                              {roleItem.responsibilities.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-[13.5px] leading-[1.55] text-[#3F3F48]"
                                >
                                  <CheckCircle2
                                    className="w-4 h-4 text-[#FE9000] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#020320] mb-2.5">
                              What We’re Looking For
                            </h4>
                            <ul className="space-y-2">
                              {roleItem.requirements.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-[13.5px] leading-[1.55] text-[#3F3F48]"
                                >
                                  <CheckCircle2
                                    className="w-4 h-4 text-[#1D63DC] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          {/* 6. Apply now */}
          <section
            id="apply-now"
            className="scroll-mt-[120px] w-full bg-[#F6F6FA] px-6 sm:px-10 xl:px-16 py-16 md:py-20"
          >
            <div className="mb-8 max-w-[680px]">
              <p className="text-[13px] font-bold uppercase tracking-[0.04em] text-[#B86200] mb-2">
                APPLY NOW
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-bold leading-[1.2] text-[#020320] mb-3">
                Submit Your Application
              </h2>
              <p className="text-[15.5px] leading-[1.6] text-[#3F3F48]">
                Select an open position or send a general application. Our hiring team reviews every
                submission at <strong className="text-[#020320]">{COMPANY_EMAIL}</strong> within 5
                business days.
              </p>
            </div>

            <div className="bg-white border border-[#BDBDC7] rounded-[24px] p-6 sm:p-9 shadow-sm max-w-[820px]">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Hidden honeypot for spam bots */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="career-website">Website</label>
                  <input
                    id="career-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="relative">
                    <input
                      ref={nameInputRef}
                      type="text"
                      value={fullName}
                      maxLength={120}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (submitted) setSubmitted(false);
                        if (error) setError(null);
                      }}
                      placeholder="Full Name"
                      aria-label="Full Name"
                      className="w-full h-[54px] bg-[#EBEBEB] rounded-[14px] pl-5 pr-12 text-[15px] font-medium text-[#020320] placeholder-[#5B5B66] focus:outline-2 focus:outline-[#FE9000]"
                    />
                    <User
                      className="w-5 h-5 text-[#111118] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      maxLength={200}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (submitted) setSubmitted(false);
                        if (error) setError(null);
                      }}
                      placeholder="Email Address"
                      aria-label="Email Address"
                      className="w-full h-[54px] bg-[#EBEBEB] rounded-[14px] pl-5 pr-12 text-[15px] font-medium text-[#020320] placeholder-[#5B5B66] focus:outline-2 focus:outline-[#FE9000]"
                    />
                    <Mail
                      className="w-5 h-5 text-[#111118] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="relative">
                    <input
                      type="tel"
                      value={phone}
                      maxLength={40}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number (Optional)"
                      aria-label="Phone Number"
                      className="w-full h-[54px] bg-[#EBEBEB] rounded-[14px] pl-5 pr-12 text-[15px] font-medium text-[#020320] placeholder-[#5B5B66] focus:outline-2 focus:outline-[#FE9000]"
                    />
                    <Phone
                      className="w-5 h-5 text-[#111118] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="relative">
                    <select
                      value={role}
                      onChange={(e) => {
                        setRole(e.target.value);
                        if (submitted) setSubmitted(false);
                        if (error) setError(null);
                      }}
                      aria-label="Role Applying For"
                      className={`w-full h-[54px] bg-[#EBEBEB] rounded-[14px] pl-5 pr-12 text-[15px] font-medium appearance-none cursor-pointer focus:outline-2 focus:outline-[#FE9000] ${
                        role ? 'text-[#020320]' : 'text-[#5B5B66]'
                      }`}
                    >
                      <option value="">Select Role</option>
                      {OPEN_ROLES.map((item) => (
                        <option key={item.id} value={item.title} className="text-[#020320]">
                          {item.title}
                        </option>
                      ))}
                      <option value={GENERAL_ROLE_OPTION} className="text-[#020320]">
                        {GENERAL_ROLE_OPTION}
                      </option>
                    </select>
                    <ChevronDown
                      className="w-5 h-5 text-[#111118] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="relative">
                  <input
                    type="url"
                    value={portfolioUrl}
                    maxLength={500}
                    onChange={(e) => {
                      setPortfolioUrl(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Link to CV, LinkedIn, or Portfolio (Optional, https://...)"
                    aria-label="Link to CV, LinkedIn, or Portfolio"
                    className="w-full h-[54px] bg-[#EBEBEB] rounded-[14px] pl-5 pr-12 text-[15px] font-medium text-[#020320] placeholder-[#5B5B66] focus:outline-2 focus:outline-[#FE9000]"
                  />
                  <Globe2
                    className="w-5 h-5 text-[#111118] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <textarea
                    value={coverNote}
                    maxLength={4000}
                    onChange={(e) => {
                      setCoverNote(e.target.value);
                      if (submitted) setSubmitted(false);
                      if (error) setError(null);
                    }}
                    placeholder="Tell us briefly about your background and why you’d like to work at Yusfook..."
                    aria-label="Cover Note"
                    className="w-full h-[132px] bg-[#EBEBEB] rounded-[14px] p-5 text-[15px] font-medium text-[#020320] placeholder-[#5B5B66] resize-none focus:outline-2 focus:outline-[#FE9000]"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="text-[14px] font-medium text-amber-900 bg-amber-50 border border-amber-200 rounded-[12px] px-4 py-3 space-y-2.5"
                  >
                    <p>{error}</p>
                    {fallbackMailto && (
                      <a
                        href={fallbackMailto}
                        className="inline-flex items-center gap-2 font-semibold text-[#020320] underline underline-offset-2 hover:text-[#B86200]"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Send application directly to {COMPANY_EMAIL}</span>
                      </a>
                    )}
                  </div>
                )}

                {submitted && (
                  <p
                    role="status"
                    className="text-[14px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-[12px] px-4 py-3"
                  >
                    Thank you for applying! Your application has been sent to {COMPANY_EMAIL}—our
                    team will review it and reach out soon.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-[54px] bg-[#FE9000] hover:bg-[#E58100] disabled:opacity-70 disabled:cursor-not-allowed active:scale-[0.995] text-white font-semibold text-[13px] tracking-[0.04em] rounded-[14px] flex items-center justify-center gap-3.5 shadow-sm transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE9000]"
                >
                  <span>{isSubmitting ? 'SUBMITTING APPLICATION...' : 'SUBMIT APPLICATION'}</span>
                  {!isSubmitting && <ArrowRightLong className="w-6 h-3.5" />}
                </button>
              </form>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
