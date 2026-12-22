import React from 'react';
import { GoldLineReveal, Reveal } from './Reveal';
import type { TicketSearchCriteria } from '../utils/ticketingLogic';

interface AirlineDealershipSectionProps {
  onSelectCarrierRoute: (criteria: TicketSearchCriteria, flightId: string) => void;
}

interface AirlineLogoPartner {
  code: string;
  name: string;
  logoSrc: string;
  logoClassName: string;
  origin: string;
  destination: string;
  flightId: string;
}

const AIRLINE_LOGOS: AirlineLogoPartner[] = [
  {
    code: 'SV',
    name: 'Saudi Airlines (Saudia)',
    logoSrc: '/assets/airlines/saudia.svg',
    logoClassName: 'h-11 sm:h-13 w-auto',
    origin: 'ISB',
    destination: 'JED',
    flightId: 'sv-isb-jed-direct',
  },
  {
    code: 'EY',
    name: 'Etihad Airways',
    logoSrc: '/assets/airlines/etihad.svg',
    logoClassName: 'h-10 sm:h-12 w-auto',
    origin: 'ISB',
    destination: 'AUH',
    flightId: 'ey-isb-auh-direct',
  },
  {
    code: 'PK',
    name: 'Pakistan International Airlines',
    logoSrc: '/assets/airlines/pia.svg',
    logoClassName: 'h-10 sm:h-12 w-auto',
    origin: 'ISB',
    destination: 'JED',
    flightId: 'pk-isb-jed-direct',
  },
  {
    code: 'QR',
    name: 'Qatar Airways',
    logoSrc: '/assets/airlines/qatar.svg',
    logoClassName: 'h-11 sm:h-13 w-auto',
    origin: 'ISB',
    destination: 'DOH',
    flightId: 'qr-isb-doh-direct',
  },
  {
    code: 'EK',
    name: 'Emirates',
    logoSrc: '/assets/airlines/emirates.svg',
    logoClassName: 'h-14 sm:h-16 w-auto',
    origin: 'ISB',
    destination: 'DXB',
    flightId: 'ek-isb-dxb-direct',
  },
];

export const AirlineDealershipSection: React.FC<AirlineDealershipSectionProps> = ({
  onSelectCarrierRoute,
}) => {
  const handleSelectCarrier = (carrier: AirlineLogoPartner) => {
    onSelectCarrierRoute(
      {
        origin: carrier.origin,
        destination: carrier.destination,
        tripType: 'return',
        departureDate: '2027-01-12',
        returnDate: '2027-02-02',
        adults: 2,
        children: 0,
        infants: 0,
        cabinClass: 'economy',
      },
      carrier.flightId
    );
  };

  return (
    <section
      id="airlines-dealership"
      aria-labelledby="airlines-dealership-heading"
      className="py-14 sm:py-18 bg-white border-t border-b border-[#0B3D2E]/12"
    >
      {/* Headline ON TOP of the running airline logos bulletin */}
      <div className="mx-auto max-w-7xl px-6 sm:px-8 text-center">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A227]">
            Authorized Partners
          </p>
          <h2
            id="airlines-dealership-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1C2220] leading-[1.15] text-balance"
          >
            Airlines Dealership — Saudi Airlines, Etihad Airways & International Carriers
          </h2>
          <GoldLineReveal className="mt-4 mx-auto max-w-[180px]" />
        </Reveal>
      </div>

      {/* Pure Official Airline Logos Marquee */}
      <div
        role="region"
        aria-label="Authorized Airlines Dealership Logos Bulletin"
        className="mt-10 border-t border-b border-[#0B3D2E]/10 bg-white overflow-hidden"
      >
        <div className="group relative py-9 sm:py-11">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 sm:w-28 bg-gradient-to-r from-white via-white/85 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 sm:w-28 bg-gradient-to-l from-white via-white/85 to-transparent"
          />

          <div className="animate-dealership-bulletin items-center">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1 ? true : undefined}
                className="flex items-center gap-16 sm:gap-24 pr-16 sm:pr-24 shrink-0"
              >
                {AIRLINE_LOGOS.map((carrier) => (
                  <button
                    key={`${dupIndex}-${carrier.code}`}
                    type="button"
                    tabIndex={dupIndex === 1 ? -1 : undefined}
                    onClick={() => handleSelectCarrier(carrier)}
                    aria-label={`View flights and book ${carrier.name}`}
                    title={`Click to inquire about ${carrier.name} flights`}
                    className="inline-flex items-center justify-center p-1 bg-transparent border-0 opacity-95 hover:opacity-100 hover:scale-[1.06] transition-[opacity,transform] duration-200 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#0B3D2E]"
                  >
                    <img
                      src={carrier.logoSrc}
                      alt={dupIndex === 0 ? `${carrier.name} logo` : ''}
                      loading="eager"
                      decoding="async"
                      className={`${carrier.logoClassName} max-w-none object-contain select-none pointer-events-none`}
                    />
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
