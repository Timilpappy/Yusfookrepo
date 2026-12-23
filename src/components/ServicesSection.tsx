import React from 'react';
import {
  ServiceAdvisoryIcon,
  ServiceCoopIcon,
  ServiceDigitalAjoIcon,
  ServiceIncubationIcon,
  ServiceRealEstateIcon,
  ServiceStrategyIcon,
} from './Icons';

export const SERVICES_LIST = [
  {
    id: 'strategy',
    title: 'Strategic & Management Consulting',
    description:
      'Many organizations often invest time in strategy documents that never translate into action. We frequently encounter misalignment between leadership intent, operational capacity and governance structures.',
    icon: <ServiceStrategyIcon />,
  },
  {
    id: 'yuscoop',
    title: 'YUSCOOP – Cooperative Finance',
    description:
      'Many cooperatives and associations manage significant pooled funds without adequate governance, records or risk controls. This exposes members to loss and erodes trust.',
    icon: <ServiceCoopIcon />,
  },
  {
    id: 'real-estate',
    title: 'Flexible Real estate banking',
    description:
      'In many urban markets, housing remains inaccessible because financing structures are rigid and front-loaded. Developers face stalled cash flow, asset owners struggle with under-utilized properties, and occupants are locked out by high entry costs.',
    icon: <ServiceRealEstateIcon />,
  },
  {
    id: 'incubation',
    title: 'Incubation Center & Knowledge Platform',
    description:
      'We often meet talented people and promising startups with great ideas, but they lack access to reliable data, practical learning, and experienced mentors. Without that support, many strong ideas struggle to create real impact.',
    icon: <ServiceIncubationIcon />,
  },
  {
    id: 'advisory',
    title: 'Business Advisory',
    description:
      'Many of the businesses that we engage with are operationally active but structurally weak. Common challenges include unclear visibility, founder-dependent decision-making, poor documentation and reactive growth.',
    icon: <ServiceAdvisoryIcon />,
  },
  {
    id: 'digital-ajo',
    title: 'Digital Ajo – The YUSCIRCLE',
    description:
      'Digital Ajo (Adashe, Isusu) brings structured record-keeping, verified member accountability, and transparent payout schedules to traditional rotational savings—so every circle runs on trust backed by clear rules.',
    icon: <ServiceDigitalAjoIcon />,
  },
];

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="w-full bg-[#020320] py-[82px] md:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px]">
        <h2 className="text-center text-[24px] md:text-[26px] font-bold uppercase tracking-[0.03em] text-[#FE9000] mb-12 md:mb-14">
          OUR SERVICES
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {SERVICES_LIST.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService?.(service.title)}
              className="bg-white rounded-[20px] px-8 py-9 text-center flex flex-col items-center shadow-lg transition-transform duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE9000]"
            >
              <div className="mb-4 flex items-center justify-center">{service.icon}</div>
              <h3 className="text-[18.5px] font-bold text-[#020320] leading-[1.3] mb-3.5 max-w-[260px]">
                {service.title}
              </h3>
              <p className="text-[13.5px] leading-[1.58] text-[#2B2B35] font-normal">
                {service.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
