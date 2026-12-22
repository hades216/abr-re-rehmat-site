import React from 'react';
import { GoldLineReveal, Reveal } from './Reveal';
import type { TicketSearchCriteria } from '../utils/ticketingLogic';

interface AirlineDealershipSectionProps {
  onSelectCarrierRoute: (criteria: TicketSearchCriteria, flightId: string) => void;
}

interface AirlineLogoPartner {
  code: string;
  name: string;
  wordmark: string;
  subtitle: string;
  origin: string;
  destination: string;
  flightId: string;
  accentColor: string;
  wordmarkColor: string;
  wordmarkTracking: string;
  wordmarkUppercase?: boolean;
  wordmarkItalic?: boolean;
  renderBadge: () => React.ReactNode;
}

const AIRLINE_LOGOS: AirlineLogoPartner[] = [
  {
    code: 'SV',
    name: 'Saudi Airlines (Saudia)',
    wordmark: 'SAUDIA',
    subtitle: 'Saudi Airlines',
    origin: 'ISB',
    destination: 'JED',
    flightId: 'sv-isb-jed-direct',
    accentColor: '#006C35',
    wordmarkColor: '#005B2C',
    wordmarkTracking: 'tracking-[0.2em]',
    wordmarkUppercase: true,
    renderBadge: () => (
      <div
        aria-hidden="true"
        className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-[#007D3E] via-[#005E2E] to-[#003E1F] border border-[#C9A227]/85 shadow-[0_6px_16px_rgba(0,91,44,0.22)] shrink-0"
      >
        <span className="absolute inset-1 rounded-full border border-[#DFC36B]/45" />
        <span className="font-display text-[17px] font-semibold tracking-[0.06em] text-[#F7ECC8] leading-none">
          SV
        </span>
      </div>
    ),
  },
  {
    code: 'EY',
    name: 'Etihad Airways',
    wordmark: 'ETIHAD',
    subtitle: 'Airways',
    origin: 'ISB',
    destination: 'AUH',
    flightId: 'ey-isb-auh-direct',
    accentColor: '#A68324',
    wordmarkColor: '#1C2220',
    wordmarkTracking: 'tracking-[0.22em]',
    wordmarkUppercase: true,
    renderBadge: () => (
      <div
        aria-hidden="true"
        className="relative flex items-center justify-center w-12 h-12 shrink-0"
      >
        <div className="w-9 h-9 rotate-45 rounded-[3px] bg-gradient-to-br from-[#E6CD7A] via-[#C19A26] to-[#7D5E10] border border-[#F5E4AE]/70 shadow-[0_6px_16px_rgba(166,131,36,0.28)] flex items-center justify-center">
          <div className="w-7 h-7 border border-[#1C2220]/30 flex items-center justify-center">
            <span className="-rotate-45 font-display text-[15px] font-bold tracking-[0.04em] text-[#1C2220] leading-none">
              EY
            </span>
          </div>
        </div>
      </div>
    ),
  },
  {
    code: 'PK',
    name: 'Pakistan International Airlines',
    wordmark: 'PIA',
    subtitle: 'Pakistan International',
    origin: 'ISB',
    destination: 'JED',
    flightId: 'pk-isb-jed-direct',
    accentColor: '#0B5D3B',
    wordmarkColor: '#0B5D3B',
    wordmarkTracking: 'tracking-[0.18em]',
    wordmarkUppercase: true,
    renderBadge: () => (
      <div
        aria-hidden="true"
        className="relative flex items-center justify-center w-12 h-12 rounded-md bg-gradient-to-br from-[#0E7449] via-[#0B5D3B] to-[#063B25] border border-[#C9A227]/80 shadow-[0_6px_16px_rgba(11,93,59,0.24)] overflow-hidden shrink-0"
      >
        <span className="absolute -bottom-3 -right-3 w-8 h-8 rounded-full border-t-2 border-l-2 border-[#DFC36B]/85" />
        <span className="absolute inset-1 rounded-[3px] border border-white/20" />
        <span className="relative font-display text-[17px] font-semibold tracking-[0.06em] text-white leading-none">
          PK
        </span>
      </div>
    ),
  },
  {
    code: 'QR',
    name: 'Qatar Airways',
    wordmark: 'QATAR',
    subtitle: 'Airways',
    origin: 'ISB',
    destination: 'DOH',
    flightId: 'qr-isb-doh-direct',
    accentColor: '#5C0632',
    wordmarkColor: '#5C0632',
    wordmarkTracking: 'tracking-[0.2em]',
    wordmarkUppercase: true,
    renderBadge: () => (
      <div
        aria-hidden="true"
        className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-[#7B1349] via-[#5C0632] to-[#3B0320] border border-[#DFC36B]/75 shadow-[0_6px_16px_rgba(92,6,50,0.26)] shrink-0"
      >
        <span className="absolute inset-1 rounded-full border border-white/25" />
        <span className="font-display text-[17px] font-semibold tracking-[0.05em] text-white leading-none">
          QR
        </span>
      </div>
    ),
  },
  {
    code: 'EK',
    name: 'Emirates',
    wordmark: 'Emirates',
    subtitle: 'Fly Better',
    origin: 'ISB',
    destination: 'DXB',
    flightId: 'ek-isb-dxb-direct',
    accentColor: '#C8102E',
    wordmarkColor: '#B80E29',
    wordmarkTracking: 'tracking-[0.04em]',
    wordmarkUppercase: false,
    wordmarkItalic: true,
    renderBadge: () => (
      <div
        aria-hidden="true"
        className="relative flex items-center justify-center w-12 h-12 rounded-sm bg-gradient-to-br from-[#DC1B38] via-[#C8102E] to-[#8F0A20] border border-[#DFC36B]/65 shadow-[0_6px_16px_rgba(200,16,46,0.26)] shrink-0"
      >
        <span className="absolute inset-1 border border-white/30" />
        <span className="font-display text-[17px] font-semibold tracking-[0.06em] text-white leading-none">
          EK
        </span>
      </div>
    ),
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

      {/* Running Airline Partners Marquee */}
      <div
        role="region"
        aria-label="Authorized Airlines Dealership Logos Bulletin"
        className="mt-10 border-t border-b border-[#0B3D2E]/10 bg-gradient-to-b from-[#FCFBF8] via-white to-[#FCFBF8] overflow-hidden"
      >
        <div className="group relative py-8 sm:py-9">
          {/* Soft editorial edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-28 bg-gradient-to-r from-[#FCFBF8] via-[#FCFBF8]/80 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-28 bg-gradient-to-l from-[#FCFBF8] via-[#FCFBF8]/80 to-transparent"
          />

          <div className="animate-dealership-bulletin items-stretch">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1 ? true : undefined}
                className="flex items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6 shrink-0"
              >
                {AIRLINE_LOGOS.map((carrier) => (
                  <button
                    key={`${dupIndex}-${carrier.code}`}
                    type="button"
                    tabIndex={dupIndex === 1 ? -1 : undefined}
                    onClick={() => handleSelectCarrier(carrier)}
                    aria-label={`View flights and book ${carrier.name}`}
                    title={`Click to view ${carrier.name} fares`}
                    className="group/card relative flex flex-col justify-between min-w-[238px] sm:min-w-[264px] px-6 py-4 rounded-sm bg-white border border-[#0B3D2E]/12 hover:border-[#C9A227]/75 shadow-[0_2px_12px_rgba(11,61,46,0.03)] hover:shadow-[0_14px_30px_rgba(11,61,46,0.09)] hover:-translate-y-0.5 transition-[border-color,box-shadow,transform] duration-300 text-left cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B3D2E]"
                  >
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: carrier.accentColor }}
                      className="absolute inset-x-0 top-0 h-[2px] opacity-80 group-hover/card:opacity-100 transition-opacity"
                    />

                    <div className="flex items-center gap-4">
                      {carrier.renderBadge()}

                      <div className="min-w-0">
                        <p
                          style={{ color: carrier.wordmarkColor }}
                          className={`font-display text-[26px] leading-none font-bold ${carrier.wordmarkTracking} ${
                            carrier.wordmarkUppercase ? 'uppercase' : ''
                          } ${carrier.wordmarkItalic ? 'italic' : ''}`}
                        >
                          {carrier.wordmark}
                        </p>
                        <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5B6661] whitespace-nowrap">
                          {carrier.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3.5 pt-2.5 border-t border-[#0B3D2E]/8 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5B6661]/85 tabular-nums">
                      <span>IATA · {carrier.code}</span>
                      <span className="text-[#0B3D2E]/85">
                        {carrier.origin} → {carrier.destination}
                      </span>
                    </div>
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
