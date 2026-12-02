import React from 'react';
import {
  ArrowRight,
  Building,
  Compass,
  Hotel,
  Landmark,
  Plane,
  ShieldCheck,
} from 'lucide-react';
import { TRAVEL_SERVICES, type ServiceCategoryId } from '../data/companyInfo';
import { GoldLineReveal, Reveal } from './Reveal';

interface ServicesShowcaseProps {
  onSelectService: (serviceId: ServiceCategoryId) => void;
}

const SERVICE_ICONS: Record<ServiceCategoryId, React.ReactNode> = {
  'air-ticket': <Plane className="w-5 h-5 text-[#C9A227]" aria-hidden="true" />,
  'umrah-packages': <Landmark className="w-5 h-5 text-[#C9A227]" aria-hidden="true" />,
  'hotel-booking': <Hotel className="w-5 h-5 text-[#C9A227]" aria-hidden="true" />,
  'tour-packages': <Compass className="w-5 h-5 text-[#C9A227]" aria-hidden="true" />,
  'travel-insurance': <ShieldCheck className="w-5 h-5 text-[#C9A227]" aria-hidden="true" />,
  ziyarats: <Building className="w-5 h-5 text-[#C9A227]" aria-hidden="true" />,
};

export const ServicesShowcase: React.FC<ServicesShowcaseProps> = ({ onSelectService }) => {
  return (
    <section
      id="our-services"
      aria-labelledby="services-showcase-heading"
      className="py-20 sm:py-24 bg-white border-t border-b border-[#0B3D2E]/10"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A227]">
            Comprehensive Travel Desk
          </p>
          <h2
            id="services-showcase-heading"
            className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#1C2220] leading-[1.15] text-balance"
          >
            Six Core Services Under One Roof
          </h2>
          <GoldLineReveal className="mt-5 max-w-xs" />
          <p className="mt-5 text-base leading-relaxed text-[#1C2220]/75">
            From confirmed airline tickets and Umrah departures to worldwide hotel bookings,
            tour packages, embassy-approved travel insurance, and guided Ziyarats.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {TRAVEL_SERVICES.map((service, idx) => (
            <Reveal key={service.id} delayMs={(idx % 3) * 60}>
              <article className="h-full flex flex-col justify-between bg-[#F9F7F2] border border-[#0B3D2E]/14 hover:border-[#0B3D2E]/35 rounded-sm p-7 transition-[border-color,transform] duration-200 hover:-translate-y-0.5">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-sm bg-[#0B3D2E] flex items-center justify-center shrink-0">
                      {SERVICE_ICONS[service.id]}
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
                      {service.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-semibold text-[#1C2220]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#1C2220]/75">
                    {service.description}
                  </p>

                  <ul className="mt-5 pt-5 border-t border-[#0B3D2E]/10 space-y-2 text-xs text-[#1C2220]/80">
                    {service.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C9A227] shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-[#0B3D2E]/10">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B3D2E] hover:text-[#C9A227] transition-colors cursor-pointer"
                  >
                    <span>{service.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
