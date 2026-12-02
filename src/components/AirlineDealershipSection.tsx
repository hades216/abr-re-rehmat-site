import React from 'react';
import { GoldLineReveal, Reveal } from './Reveal';
import type { TicketSearchCriteria } from '../utils/ticketingLogic';

interface AirlineDealershipSectionProps {
  onSelectCarrierRoute: (criteria: TicketSearchCriteria, flightId: string) => void;
}

interface AirlineLogoPartner {
  code: string;
  name: string;
  origin: string;
  destination: string;
  flightId: string;
  renderLogo: () => React.ReactNode;
}

const AIRLINE_LOGOS: AirlineLogoPartner[] = [
  {
    code: 'SV',
    name: 'Saudi Airlines (Saudia)',
    origin: 'ISB',
    destination: 'JED',
    flightId: 'sv-isb-jed-direct',
    renderLogo: () => (
      <svg
        viewBox="0 0 210 52"
        className="h-10 sm:h-11 w-auto"
        role="img"
        aria-label="Saudi Airlines (Saudia) logo"
      >
        {/* Crossed swords & palm emblem */}
        <g fill="none" stroke="#006C35" strokeWidth="1.8" strokeLinecap="round">
          <path d="M22 33 C22 23, 22 15, 22 10" />
          <path d="M22 14 C17 11, 13 12, 10 15" />
          <path d="M22 14 C27 11, 31 12, 34 15" />
          <path d="M22 18 C17 17, 13 19, 11 22" />
          <path d="M22 18 C27 17, 31 19, 33 22" />
          <path d="M12 37 L32 25" stroke="#C9A227" strokeWidth="1.9" />
          <path d="M32 37 L12 25" stroke="#C9A227" strokeWidth="1.9" />
        </g>
        <text
          x="46"
          y="29"
          fill="#006C35"
          fontFamily="Georgia, 'Cormorant Garamond', serif"
          fontWeight="700"
          fontSize="20"
          letterSpacing="3"
        >
          SAUDIA
        </text>
        <text
          x="46"
          y="42"
          fill="#5B6661"
          fontFamily="sans-serif"
          fontWeight="600"
          fontSize="8.5"
          letterSpacing="1.6"
        >
          SAUDI AIRLINES
        </text>
      </svg>
    ),
  },
  {
    code: 'EY',
    name: 'Etihad Airways',
    origin: 'ISB',
    destination: 'AUH',
    flightId: 'ey-isb-auh-direct',
    renderLogo: () => (
      <svg
        viewBox="0 0 205 52"
        className="h-10 sm:h-11 w-auto"
        role="img"
        aria-label="Etihad Airways logo"
      >
        {/* Faceted golden wing / falcon crest */}
        <g transform="translate(8, 10)">
          <polygon points="16,0 32,9 26,28 16,32 6,28 0,9" fill="#C9A227" />
          <polygon points="16,0 32,9 16,17" fill="#B08918" />
          <polygon points="16,17 26,28 16,32 6,28" fill="#8D6C10" />
          <path d="M10 14 L22 14 L16 24 Z" fill="#FFFFFF" opacity="0.9" />
        </g>
        <text
          x="50"
          y="28"
          fill="#1C2220"
          fontFamily="Georgia, 'Cormorant Garamond', serif"
          fontWeight="700"
          fontSize="19"
          letterSpacing="3.4"
        >
          ETIHAD
        </text>
        <text
          x="51"
          y="41"
          fill="#9A7918"
          fontFamily="sans-serif"
          fontWeight="600"
          fontSize="8.5"
          letterSpacing="3.2"
        >
          AIRWAYS
        </text>
      </svg>
    ),
  },
  {
    code: 'PK',
    name: 'Pakistan International Airlines',
    origin: 'ISB',
    destination: 'JED',
    flightId: 'pk-isb-jed-direct',
    renderLogo: () => (
      <svg
        viewBox="0 0 215 52"
        className="h-10 sm:h-11 w-auto"
        role="img"
        aria-label="Pakistan International Airlines logo"
      >
        {/* Tail fin + gold flag ribbon */}
        <g transform="translate(8, 9)">
          <path d="M4 34 L18 4 L30 4 L22 34 Z" fill="#0B5D3B" />
          <path d="M2 27 C11 23, 21 23, 33 17 L31 21 C20 27, 11 27, 3 31 Z" fill="#C9A227" />
        </g>
        <text
          x="48"
          y="29"
          fill="#0B5D3B"
          fontFamily="Georgia, 'Cormorant Garamond', serif"
          fontWeight="700"
          fontSize="21"
          letterSpacing="3"
        >
          PIA
        </text>
        <text
          x="48"
          y="42"
          fill="#5B6661"
          fontFamily="sans-serif"
          fontWeight="600"
          fontSize="8"
          letterSpacing="1.2"
        >
          PAKISTAN INTERNATIONAL
        </text>
      </svg>
    ),
  },
  {
    code: 'QR',
    name: 'Qatar Airways',
    origin: 'ISB',
    destination: 'DOH',
    flightId: 'qr-isb-doh-direct',
    renderLogo: () => (
      <svg
        viewBox="0 0 210 52"
        className="h-10 sm:h-11 w-auto"
        role="img"
        aria-label="Qatar Airways logo"
      >
        {/* Oryx circular medallion */}
        <g transform="translate(22, 26)">
          <circle r="15" fill="#5C0632" />
          <path
            d="M-6 7 C-4 -1, 0 -6, 6 -9 M-2 8 C1 1, 5 -3, 9 -5 M-7 7 Q0 4, 5 7"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </g>
        <text
          x="46"
          y="28"
          fill="#5C0632"
          fontFamily="Georgia, 'Cormorant Garamond', serif"
          fontWeight="700"
          fontSize="18"
          letterSpacing="2.4"
        >
          QATAR
        </text>
        <text
          x="46"
          y="41"
          fill="#5B6661"
          fontFamily="sans-serif"
          fontWeight="600"
          fontSize="8.5"
          letterSpacing="2.8"
        >
          AIRWAYS
        </text>
      </svg>
    ),
  },
  {
    code: 'EK',
    name: 'Emirates',
    origin: 'ISB',
    destination: 'DXB',
    flightId: 'ek-isb-dxb-direct',
    renderLogo: () => (
      <svg
        viewBox="0 0 185 52"
        className="h-10 sm:h-11 w-auto"
        role="img"
        aria-label="Emirates logo"
      >
        {/* Red calligraphy crest */}
        <rect x="8" y="9" width="32" height="34" rx="2" fill="#D71921" />
        <path
          d="M14 29 C19 20, 29 19, 34 24 M15 33 C21 29, 27 31, 33 29 M22 15 L22 25"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <text
          x="49"
          y="33"
          fill="#D71921"
          fontFamily="Georgia, 'Cormorant Garamond', serif"
          fontWeight="700"
          fontSize="22"
          letterSpacing="1"
        >
          Emirates
        </text>
      </svg>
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
      className="py-14 sm:py-16 bg-white border-t border-b border-[#0B3D2E]/12"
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

      {/* Running Airline Logos-Only Bulletin (No Green Background) */}
      <div
        role="region"
        aria-label="Authorized Airlines Dealership Logos Bulletin"
        className="mt-9 border-t border-b border-[#0B3D2E]/10 bg-white overflow-hidden"
      >
        <div className="group relative py-6">
          <div className="animate-dealership-bulletin items-center">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1 ? true : undefined}
                className="flex items-center gap-12 sm:gap-16 pr-12 sm:pr-16 shrink-0"
              >
                {AIRLINE_LOGOS.map((carrier) => (
                  <button
                    key={`${dupIndex}-${carrier.code}`}
                    type="button"
                    tabIndex={dupIndex === 1 ? -1 : undefined}
                    onClick={() => handleSelectCarrier(carrier)}
                    aria-label={`View flights and book ${carrier.name}`}
                    title={`Click to view ${carrier.name} fares`}
                    className="inline-flex items-center justify-center px-3 py-1.5 opacity-90 hover:opacity-100 hover:scale-[1.04] transition-[opacity,transform] duration-200 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B3D2E]"
                  >
                    {carrier.renderLogo()}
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
