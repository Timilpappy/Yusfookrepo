import React, { useState } from 'react';
import {
  Briefcase,
  Building2,
  Cpu,
  Megaphone,
  ShieldCheck,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';
import { ArrowRightLong } from './Icons';

interface StructurePageProps {
  onConsultationClick: () => void;
}

interface OrgNodeInfo {
  id: string;
  tier: string;
  role: string;
  department?: string;
  reportsTo: string;
  mandate: string;
}

const ORG_NODES: Record<string, OrgNodeInfo> = {
  'board-1': {
    id: 'board-1',
    tier: 'Board of Directors',
    role: 'Board Chairman',
    reportsTo: 'Shareholders & Stakeholders',
    mandate: 'Sets long-term corporate direction, fiduciary standards, and institutional sustainability.',
  },
  'board-2': {
    id: 'board-2',
    tier: 'Board of Directors',
    role: 'Director, Strategy & Growth',
    reportsTo: 'Board of Directors',
    mandate: 'Oversees multi-year expansion, market positioning, and strategic partnership approvals.',
  },
  'board-3': {
    id: 'board-3',
    tier: 'Board of Directors',
    role: 'Director, Finance & Risk',
    reportsTo: 'Board of Directors',
    mandate: 'Monitors capital adequacy, cooperative risk controls, and real estate portfolio governance.',
  },
  'board-4': {
    id: 'board-4',
    tier: 'Board of Directors',
    role: 'Director, Governance & Impact',
    reportsTo: 'Board of Directors',
    mandate: 'Ensures ethical compliance, SDG 9 & SDG 11 alignment, and transparent stakeholder reporting.',
  },
  'group-md': {
    id: 'group-md',
    tier: 'Executive Management',
    role: 'Group Managing Director / CEO',
    reportsTo: 'Board of Directors',
    mandate:
      'Integrates Operation Unit output into company-wide strategy and leads executive decision-making across all practice areas.',
  },
  'partner-1': {
    id: 'partner-1',
    tier: 'Associate Partners',
    role: 'Partner, Consulting & Advisory',
    reportsTo: 'Group MD / CEO',
    mandate:
      'Leads Strategic & Management Consulting and Business Advisory engagements with full quality assurance.',
  },
  'partner-2': {
    id: 'partner-2',
    tier: 'Associate Partners',
    role: 'Partner, Cooperative & Digital Finance',
    reportsTo: 'Group MD / CEO',
    mandate:
      'Supervises YUSCOOP and Digital Ajo governance, member risk controls, and cooperative financial architecture.',
  },
  'partner-3': {
    id: 'partner-3',
    tier: 'Associate Partners',
    role: 'Partner, Real Estate & Incubation',
    reportsTo: 'Group MD / CEO',
    mandate:
      'Directs Flexible Real Estate Banking transactions and the Incubation Centre & Knowledge Platform.',
  },
  'fin-1': {
    id: 'fin-1',
    tier: 'Operations — Finances',
    department: 'Finances',
    role: 'Finance Lead',
    reportsTo: 'Associate Partners',
    mandate: 'Oversees corporate budgeting, liquidity planning, and financial control frameworks.',
  },
  'fin-2': {
    id: 'fin-2',
    tier: 'Operations — Finances',
    department: 'Finances',
    role: 'Treasury & Risk Analyst',
    reportsTo: 'Finance Lead',
    mandate: 'Manages cooperative fund reconciliations, risk monitoring, and disbursement controls.',
  },
  'fin-3': {
    id: 'fin-3',
    tier: 'Operations — Finances',
    department: 'Finances',
    role: 'Accounts & Ledger Officer',
    reportsTo: 'Finance Lead',
    mandate: 'Maintains auditable client, YUSCOOP, and Digital Ajo transaction ledgers.',
  },
  'fin-4': {
    id: 'fin-4',
    tier: 'Operations — Finances',
    department: 'Finances',
    role: 'Audit & Compliance Officer',
    reportsTo: 'Finance Lead',
    mandate: 'Conducts periodic internal audits and ensures statutory regulatory compliance.',
  },
  'mkt-1': {
    id: 'mkt-1',
    tier: 'Operations — Marketing',
    department: 'Marketing',
    role: 'Marketing Lead',
    reportsTo: 'Associate Partners',
    mandate: 'Drives brand visibility, client acquisition campaigns, and partner communications.',
  },
  'mkt-2': {
    id: 'mkt-2',
    tier: 'Operations — Marketing',
    department: 'Marketing',
    role: 'Insights & Content Strategist',
    reportsTo: 'Marketing Lead',
    mandate: 'Documents case studies, research briefs, and public thought leadership.',
  },
  'mkt-3': {
    id: 'mkt-3',
    tier: 'Operations — Marketing',
    department: 'Marketing',
    role: 'Client Relations Officer',
    reportsTo: 'Marketing Lead',
    mandate: 'Coordinates client onboarding, consultation intake, and stakeholder engagement.',
  },
  'hr-1': {
    id: 'hr-1',
    tier: 'Operations — Human Resources',
    department: 'Human Resources',
    role: 'HR & People Lead',
    reportsTo: 'Associate Partners',
    mandate: 'Guides workforce planning, talent retention, and organizational culture.',
  },
  'hr-2': {
    id: 'hr-2',
    tier: 'Operations — Human Resources',
    department: 'Human Resources',
    role: 'Talent Acquisition Specialist',
    reportsTo: 'HR & People Lead',
    mandate: 'Recruits and vets analysts, advisors, and domain specialists across practice units.',
  },
  'hr-3': {
    id: 'hr-3',
    tier: 'Operations — Human Resources',
    department: 'Human Resources',
    role: 'Learning & Development Lead',
    reportsTo: 'HR & People Lead',
    mandate: 'Coordinates internal training and Incubation Centre knowledge programs.',
  },
  'hr-4': {
    id: 'hr-4',
    tier: 'Operations — Human Resources',
    department: 'Human Resources',
    role: 'Operations Coordinator',
    reportsTo: 'HR & People Lead',
    mandate: 'Aligns cross-departmental schedules, deliverables, and office administration.',
  },
  'hr-5': {
    id: 'hr-5',
    tier: 'Operations — Human Resources',
    department: 'Human Resources',
    role: 'People & Welfare Officer',
    reportsTo: 'HR & People Lead',
    mandate: 'Supports team wellbeing, performance reviews, and workplace standards.',
  },
  'tech-1': {
    id: 'tech-1',
    tier: 'Operations — Technical',
    department: 'Technical',
    role: 'Technical Lead',
    reportsTo: 'Associate Partners',
    mandate: 'Architects digital platforms, Digital Ajo systems, and operational analytics tools.',
  },
  'tech-2': {
    id: 'tech-2',
    tier: 'Operations — Technical',
    department: 'Technical',
    role: 'Systems & Data Specialist',
    reportsTo: 'Technical Lead',
    mandate: 'Maintains software infrastructure, data security, and automated reporting pipelines.',
  },
};

const DEPARTMENTS = [
  {
    id: 'finances',
    title: 'Finances Department',
    summary:
      'Manages corporate treasury, cooperative ledger reconciliations, budgeting, and compliance controls across every client engagement.',
    icon: <Wallet className="w-6 h-6 text-[#1D63DC]" />,
    nodeIds: ['fin-1', 'fin-2', 'fin-3', 'fin-4'],
  },
  {
    id: 'marketing',
    title: 'Marketing Department',
    summary:
      'Leads strategic communications, brand positioning, client consultation intake, and case study publishing.',
    icon: <Megaphone className="w-6 h-6 text-[#1D63DC]" />,
    nodeIds: ['mkt-1', 'mkt-2', 'mkt-3'],
  },
  {
    id: 'hr',
    title: 'Human Resources Department',
    summary:
      'Oversees recruitment, capability building, cross-unit coordination, and performance standards for the consulting workforce.',
    icon: <Users className="w-6 h-6 text-[#1D63DC]" />,
    nodeIds: ['hr-1', 'hr-2', 'hr-3', 'hr-4', 'hr-5'],
  },
  {
    id: 'technical',
    title: 'Technical Department',
    summary:
      'Builds and maintains digital record-keeping systems, financial projection models, and technical infrastructure.',
    icon: <Cpu className="w-6 h-6 text-[#1D63DC]" />,
    nodeIds: ['tech-1', 'tech-2'],
  },
];

const GOVERNANCE_TIERS = [
  {
    title: 'Board of Directors',
    subtitle: 'Fiduciary Oversight',
    description:
      'Provides strategic governance, institutional accountability, and long-term capital stewardship aligned with sustainable impact.',
    icon: <Building2 className="w-6 h-6 text-[#FE9000]" />,
  },
  {
    title: 'Group Managing Director',
    subtitle: 'Executive Integration',
    description:
      'Translates board direction into firm-wide execution and integrates output from every Operation department into unified strategy.',
    icon: <Briefcase className="w-6 h-6 text-[#FE9000]" />,
  },
  {
    title: 'Associate Partners',
    subtitle: 'Practice & Quality Control',
    description:
      'Supervise day-to-day Operation units, uphold advisory standards, and deliver hands-on technical guidance to client teams.',
    icon: <UserCheck className="w-6 h-6 text-[#FE9000]" />,
  },
];

interface ChartBoxProps {
  nodeId: string;
  selectedId: string;
  onSelect: (id: string) => void;
  size?: 'md' | 'sm';
}

function ChartBox({ nodeId, selectedId, onSelect, size = 'md' }: ChartBoxProps) {
  const node = ORG_NODES[nodeId];
  const isSelected = selectedId === nodeId;
  const dims = size === 'sm' ? 'w-[122px] sm:w-[132px] min-h-[104px] p-3' : 'w-[136px] sm:w-[148px] min-h-[112px] p-3.5';

  return (
    <button
      type="button"
      onClick={() => onSelect(nodeId)}
      className={`relative text-left bg-[#020320] text-white rounded-[4px] ${dims} flex flex-col justify-between transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FE9000] ${
        isSelected
          ? 'ring-2 ring-[#FE9000] shadow-[0_10px_24px_rgba(254,144,0,0.22)] -translate-y-0.5'
          : 'hover:bg-[#0B0D42] shadow-md'
      }`}
    >
      <span className="text-[10.5px] font-semibold uppercase tracking-[0.04em] text-[#FE9000] leading-tight pr-3">
        {node.department ?? node.tier.split(' ')[0]}
      </span>
      <span className="text-[12.5px] font-bold text-white leading-[1.28] mt-1.5 pr-3">
        {node.role}
      </span>

      {/* Signature orange accent tab on the right edge matching the Figma org chart */}
      <span
        aria-hidden="true"
        className={`absolute -right-3 top-1/2 -translate-y-1/2 h-[14px] w-[26px] transition-colors ${
          isSelected ? 'bg-[#FFB03B]' : 'bg-[#FE9000]'
        }`}
      />
    </button>
  );
}

export function StructurePage({ onConsultationClick }: StructurePageProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('group-md');
  const activeNode = ORG_NODES[selectedNodeId] ?? ORG_NODES['group-md'];

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full min-h-[390px] bg-[#060341] overflow-hidden flex items-center">
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <img
            src="/src/assets/images/hero_structure_ng_1797857009331.jpg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center scale-[1.18]"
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
          <div className="max-w-[960px]">
            <h1 className="text-[34px] sm:text-[46px] font-bold leading-[1.15] text-[#FE9000] uppercase mb-5">
              THE OPERATION OF YUSFOOK CONSULTING AND ASSOCIATES LTD.
            </h1>

            <p className="text-[16.5px] sm:text-[18px] font-semibold leading-[1.58] text-white max-w-[900px]">
              The Operation Unit represents the core workforce of YUSFOOK CONSULTING AND ASSOCIATES
              LTD. These are the stakeholders who carry out day-to-day activities, support client
              engagements, and ensure that the company’s strategic and consulting objectives are
              executed effectively.
            </p>
          </div>
        </div>
      </section>

      {/* Operational Leadership & 4 Core Departments */}
      <section className="w-full bg-white py-[72px] md:py-[88px]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px]">
          <p className="max-w-[820px] mx-auto text-center text-[18px] sm:text-[21px] font-medium leading-[1.5] text-[#020320] mb-14">
            The Operation team functions under the supervision of the Associate Partners and the
            Executive Management, providing the operational strength that powers the firm.
          </p>

          {/* 3-Tier Governance Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-16">
            {GOVERNANCE_TIERS.map((tier) => (
              <div
                key={tier.title}
                className="bg-[#02032A] text-white rounded-[18px] p-7 sm:p-8 flex flex-col"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#FE9000]">
                    {tier.subtitle}
                  </span>
                  {tier.icon}
                </div>
                <h2 className="text-[20px] font-bold text-white mb-2.5">{tier.title}</h2>
                <p className="text-[14.5px] leading-[1.6] text-white/85">{tier.description}</p>
              </div>
            ))}
          </div>

          {/* 4 Core Operation Units */}
          <div className="text-center mb-10">
            <h2 className="text-[22px] md:text-[24px] font-bold uppercase tracking-[0.03em] text-[#FE9000] mb-2">
              CORE OPERATION DEPARTMENTS
            </h2>
            <p className="text-[15.5px] font-medium text-[#3F3F48]">
              Four specialized functional units keep client delivery disciplined, auditable, and
              built to scale.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept.id}
                type="button"
                onClick={() => {
                  setSelectedNodeId(dept.nodeIds[0]);
                  document.getElementById('org-chart')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-left bg-white border border-[#E2E2EA] hover:border-[#FE9000] rounded-[18px] p-7 shadow-[0_6px_20px_rgba(2,3,32,0.04)] transition-all duration-150 cursor-pointer flex flex-col"
              >
                <div className="mb-4">
                  <span className="w-11 h-11 rounded-[12px] bg-[#EEF4FF] flex items-center justify-center">
                    {dept.icon}
                  </span>
                </div>
                <h3 className="text-[18px] font-bold text-[#020320] mb-2.5">{dept.title}</h3>
                <p className="text-[14px] leading-[1.6] text-[#3F3F48]">{dept.summary}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Organizational Chart Section */}
      <section id="org-chart" className="w-full bg-[#FCFCFD] border-t border-[#ECECEF] py-[76px] md:py-[92px]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px]">
          <div className="text-center max-w-[780px] mx-auto mb-10">
            <p className="text-[16px] sm:text-[17.5px] font-medium leading-[1.6] text-[#020320]">
              At YUSFOOK CONSULTING AND ASSOCIATES LTD,
              <br />
              we serve clients who are no longer asking “Can this work?” they are asking “Can this
              last?”
              <br />
              ...towards a sustainable future.
            </p>
            <h2 className="mt-8 text-[24px] sm:text-[28px] font-bold uppercase tracking-[0.02em] text-[#020320]">
              YUSFOOK CONSULTING AND ASSOCIATES LTD.
            </h2>
            <p className="mt-2 text-[14px] font-medium text-[#5B5B66]">
              Select any position in the chart below to view its reporting line and mandate.
            </p>
          </div>

          {/* Interactive Role Inspector */}
          <div className="max-w-[820px] mx-auto mb-12 bg-white border border-[#FE9000] rounded-[16px] px-6 py-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.03em] text-[#B86200] mb-1">
                <span>{activeNode.tier}</span>
                <span aria-hidden="true">·</span>
                <span>Reports to: {activeNode.reportsTo}</span>
              </div>
              <h3 className="text-[19px] font-bold text-[#020320]">{activeNode.role}</h3>
              <p className="text-[14.5px] text-[#3F3F48] mt-1">{activeNode.mandate}</p>
            </div>
            <button
              type="button"
              onClick={onConsultationClick}
              className="shrink-0 bg-[#FE9000] hover:bg-[#E58100] text-white text-[12px] font-semibold tracking-[0.04em] rounded-[12px] px-5 py-3 inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
            >
              <span>CONSULT TEAM</span>
              <ArrowRightLong className="w-4 h-3" />
            </button>
          </div>

          {/* Org Chart Diagram (Matches Figma Chart Structure) */}
          <div className="overflow-x-auto pb-4">
            <div className="min-w-[820px] max-w-[980px] mx-auto flex flex-col items-center">
              {/* Tier 1: BOARD OF DIRECTORS */}
              <div className="bg-[#020320] text-white font-bold text-[15px] uppercase tracking-[0.04em] px-8 py-2.5 rounded-[4px]">
                BOARD OF DIRECTORS
              </div>

              {/* Connector Lines from Board to 4 Directors & Down to Group MD */}
              <div className="relative w-[680px] h-8">
                <div className="absolute left-1/2 top-0 bottom-0 w-[3px] -translate-x-1/2 bg-[#020320]" />
                <div className="absolute left-[74px] right-[74px] top-4 h-[3px] bg-[#020320]" />
                <div className="absolute left-[74px] top-4 bottom-0 w-[3px] bg-[#020320]" />
                <div className="absolute left-[256px] top-4 bottom-0 w-[3px] bg-[#020320]" />
                <div className="absolute right-[256px] top-4 bottom-0 w-[3px] bg-[#020320]" />
                <div className="absolute right-[74px] top-4 bottom-0 w-[3px] bg-[#020320]" />
              </div>

              <div className="flex items-start justify-center gap-10">
                <ChartBox nodeId="board-1" selectedId={selectedNodeId} onSelect={setSelectedNodeId} />
                <ChartBox nodeId="board-2" selectedId={selectedNodeId} onSelect={setSelectedNodeId} />
                <ChartBox nodeId="board-3" selectedId={selectedNodeId} onSelect={setSelectedNodeId} />
                <ChartBox nodeId="board-4" selectedId={selectedNodeId} onSelect={setSelectedNodeId} />
              </div>

              {/* Spine down to GROUP MD */}
              <div className="w-[3px] h-10 bg-[#020320]" />

              {/* Tier 2: GROUP MD */}
              <div className="bg-[#020320] text-white font-bold text-[15px] uppercase tracking-[0.04em] px-16 py-2.5 rounded-[4px]">
                GROUP MD
              </div>
              <div className="w-[3px] h-5 bg-[#020320]" />
              <ChartBox nodeId="group-md" selectedId={selectedNodeId} onSelect={setSelectedNodeId} />

              {/* Spine down to ASSOCIATE PARTNERS */}
              <div className="w-[3px] h-10 bg-[#020320]" />

              {/* Tier 3: ASSOCIATE PARTNERS */}
              <div className="bg-[#020320] text-white font-bold text-[15px] uppercase tracking-[0.04em] px-10 py-2.5 rounded-[4px]">
                ASSOCIATE PARTNERS
              </div>

              <div className="relative w-[500px] h-8">
                <div className="absolute left-1/2 top-0 bottom-0 w-[3px] -translate-x-1/2 bg-[#020320]" />
                <div className="absolute left-[74px] right-[74px] top-4 h-[3px] bg-[#020320]" />
                <div className="absolute left-[74px] top-4 bottom-0 w-[3px] bg-[#020320]" />
                <div className="absolute right-[74px] top-4 bottom-0 w-[3px] bg-[#020320]" />
              </div>

              <div className="flex items-start justify-center gap-10">
                <ChartBox nodeId="partner-1" selectedId={selectedNodeId} onSelect={setSelectedNodeId} />
                <ChartBox nodeId="partner-2" selectedId={selectedNodeId} onSelect={setSelectedNodeId} />
                <ChartBox nodeId="partner-3" selectedId={selectedNodeId} onSelect={setSelectedNodeId} />
              </div>

              {/* Spine down to OPERATIONS */}
              <div className="w-[3px] h-10 bg-[#020320]" />

              {/* Tier 4: OPERATIONS */}
              <div className="bg-[#020320] text-white font-bold text-[15px] uppercase tracking-[0.04em] px-14 py-2.5 rounded-[4px]">
                OPERATIONS
              </div>

              <div className="relative w-[680px] h-9">
                <div className="absolute left-1/2 top-0 h-4 w-[3px] -translate-x-1/2 bg-[#020320]" />
                <div className="absolute left-[66px] right-[66px] top-4 h-[3px] bg-[#020320]" />
                <div className="absolute left-[66px] top-4 bottom-0 w-[3px] bg-[#020320]" />
                <div className="absolute left-[256px] top-4 bottom-0 w-[3px] bg-[#020320]" />
                <div className="absolute right-[256px] top-4 bottom-0 w-[3px] bg-[#020320]" />
                <div className="absolute right-[66px] top-4 bottom-0 w-[3px] bg-[#020320]" />
              </div>

              {/* 4 Operational Department Columns matching Figma counts (4, 3, 5, 2) */}
              <div className="grid grid-cols-4 gap-12 items-start">
                {[
                  { label: 'FINANCES', nodes: ['fin-1', 'fin-2', 'fin-3', 'fin-4'] },
                  { label: 'MARKETING', nodes: ['mkt-1', 'mkt-2', 'mkt-3'] },
                  { label: 'HUMAN RESOURCES', nodes: ['hr-1', 'hr-2', 'hr-3', 'hr-4', 'hr-5'] },
                  { label: 'TECHNICAL', nodes: ['tech-1', 'tech-2'] },
                ].map((col) => (
                  <div key={col.label} className="flex flex-col items-center">
                    <div className="bg-[#020320] text-white font-bold text-[11px] uppercase tracking-[0.04em] px-4 py-1.5 rounded-[3px] mb-4 whitespace-nowrap">
                      {col.label}
                    </div>
                    <div className="flex flex-col items-center gap-6">
                      {col.nodes.map((nid) => (
                        <ChartBox
                          key={nid}
                          nodeId={nid}
                          selectedId={selectedNodeId}
                          onSelect={setSelectedNodeId}
                          size="sm"
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Reporting Structure Within Operation Units */}
      <section className="w-full bg-[#02032A] text-white py-[76px] md:py-[88px]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px]">
          <div className="flex items-center gap-3 mb-8">
            <ShieldCheck className="w-7 h-7 text-[#FE9000] shrink-0" aria-hidden="true" />
            <h2 className="text-[24px] sm:text-[28px] font-bold uppercase tracking-[0.02em] text-white">
              2. REPORTING STRUCTURE WITHIN OPERATION UNITS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            <div className="bg-white/5 border border-white/10 rounded-[16px] p-7">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#FE9000] mb-2">
                01. Departmental Accountability
              </p>
              <p className="text-[16.5px] font-semibold leading-[1.55] text-white">
                All Operation departments report to their respective Associate Partners or
                departmental heads
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[16px] p-7">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#FE9000] mb-2">
                02. Quality &amp; Oversight
              </p>
              <p className="text-[16.5px] font-semibold leading-[1.55] text-white">
                Associate Partners provide leadership, quality control, and technical guidance
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[16px] p-7">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#FE9000] mb-2">
                03. Executive Integration
              </p>
              <p className="text-[16.5px] font-semibold leading-[1.55] text-white">
                The Managing Director/CEO integrates the Operation output into company-wide
                strategy
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
