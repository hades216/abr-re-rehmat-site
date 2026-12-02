import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, ArrowRight, Plane, Plus, Trash2 } from 'lucide-react';
import { AIRPORTS, type FlightRouteOption } from '../data/flightRoutes';
import {
  computeMultiCityFareBreakdown,
  computeTicketFareBreakdown,
  DEFAULT_MULTI_CITY_LEGS,
  findMatchingFlights,
  formatTravelersSummary,
  type CabinClass,
  type MultiCityLeg,
  type TicketSearchCriteria,
  type TripType,
} from '../utils/ticketingLogic';

interface FlightTicketingDeskProps {
  onSearchAndBook: (criteria: TicketSearchCriteria, selectedFlightId?: string) => void;
}

export const FlightTicketingDesk: React.FC<FlightTicketingDeskProps> = ({
  onSearchAndBook,
}) => {
  const [tripType, setTripType] = useState<TripType>('return');
  const [cabinClass, setCabinClass] = useState<CabinClass>('economy');
  const [origin, setOrigin] = useState<string>('ISB');
  const [destination, setDestination] = useState<string>('JED');
  const [departureDate, setDepartureDate] = useState<string>('2027-01-12');
  const [returnDate, setReturnDate] = useState<string>('2027-02-02');
  const [multiCityLegs, setMultiCityLegs] = useState<MultiCityLeg[]>(DEFAULT_MULTI_CITY_LEGS);
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);
  const [infants, setInfants] = useState<number>(0);

  const matchingFlights = useMemo(
    () => (tripType === 'multi-city' ? [] : findMatchingFlights(origin, destination).slice(0, 3)),
    [origin, destination, tripType]
  );

  const multiCityPreview = useMemo(() => {
    if (tripType !== 'multi-city') return null;
    const resolvedLegs = multiCityLegs.map((leg) => {
      const options = findMatchingFlights(leg.origin, leg.destination);
      const flight = options[0] ?? null;
      return { leg, flight };
    });
    const allValid = resolvedLegs.every((item) => item.flight !== null);
    const totalFare = allValid
      ? computeMultiCityFareBreakdown(
          resolvedLegs.map((item) => item.flight!.baseOneWayEconomyPkr),
          cabinClass,
          adults,
          children,
          infants
        )
      : null;
    return { resolvedLegs, allValid, totalFare };
  }, [tripType, multiCityLegs, cabinClass, adults, children, infants]);

  const hasInvalidSingleRoute = tripType !== 'multi-city' && origin === destination;
  const hasInvalidMultiRoute =
    tripType === 'multi-city' &&
    multiCityLegs.some((leg) => !leg.origin || !leg.destination || leg.origin === leg.destination);

  const currentCriteria: TicketSearchCriteria = {
    origin: tripType === 'multi-city' ? multiCityLegs[0]?.origin ?? 'ISB' : origin,
    destination:
      tripType === 'multi-city'
        ? multiCityLegs[multiCityLegs.length - 1]?.destination ?? 'JED'
        : destination,
    tripType,
    departureDate:
      tripType === 'multi-city' ? multiCityLegs[0]?.departureDate ?? departureDate : departureDate,
    returnDate,
    adults,
    children,
    infants,
    cabinClass,
    multiCityLegs: tripType === 'multi-city' ? multiCityLegs : undefined,
  };

  const handleAdultsChange = (nextAdults: number) => {
    setAdults(nextAdults);
    if (infants > nextAdults) {
      setInfants(nextAdults);
    }
  };

  const handleSwapAirports = () => {
    setOrigin(destination);
    setDestination(origin);
  };

  const handleUpdateLeg = (
    index: number,
    patch: Partial<Pick<MultiCityLeg, 'origin' | 'destination' | 'departureDate'>>
  ) => {
    setMultiCityLegs((prev) =>
      prev.map((leg, i) => (i === index ? { ...leg, ...patch } : leg))
    );
  };

  const handleSwapLeg = (index: number) => {
    setMultiCityLegs((prev) =>
      prev.map((leg, i) =>
        i === index ? { ...leg, origin: leg.destination, destination: leg.origin } : leg
      )
    );
  };

  const handleAddLeg = () => {
    if (multiCityLegs.length >= 4) return;
    const lastLeg = multiCityLegs[multiCityLegs.length - 1];
    const nextOrigin = lastLeg?.destination || 'JED';
    const nextDest = nextOrigin === 'ISB' ? 'DXB' : 'ISB';
    setMultiCityLegs((prev) => [
      ...prev,
      {
        id: `leg-${prev.length + 1}-${Date.now()}`,
        origin: nextOrigin,
        destination: nextDest,
        departureDate: '2027-01-28',
      },
    ]);
  };

  const handleRemoveLeg = (index: number) => {
    if (multiCityLegs.length <= 2) return;
    setMultiCityLegs((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (hasInvalidSingleRoute || hasInvalidMultiRoute) return;
    onSearchAndBook(currentCriteria, matchingFlights[0]?.id);
  };

  const travelersLabel = formatTravelersSummary(adults, children, infants);

  const renderPreviewRow = (flight: FlightRouteOption) => {
    const fare = computeTicketFareBreakdown(
      flight.baseOneWayEconomyPkr,
      tripType,
      cabinClass,
      adults,
      children,
      infants
    );
    return (
      <div
        key={flight.id}
        className="py-4 px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F9F7F2] transition-colors"
      >
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#0B3D2E] tabular-nums">
            <span className="font-semibold">{flight.airline}</span>
            <span aria-hidden="true" className="text-[#C9A227]">
              ·
            </span>
            <span>{flight.flightNumber}</span>
            <span aria-hidden="true" className="text-[#C9A227]">
              ·
            </span>
            <span>{flight.stops === 0 ? 'Direct' : `1 Stop (${flight.stopCity})`}</span>
            <span aria-hidden="true" className="text-[#C9A227]">
              ·
            </span>
            <span>{flight.durationLabel}</span>
          </div>
          <p className="text-xs text-[#1C2220]/65 tabular-nums">
            {flight.origin} {flight.departureTime} → {flight.destination} {flight.arrivalTime}{' '}
            · Baggage:{' '}
            {cabinClass === 'business' ? flight.baggageBusiness : flight.baggageEconomy}
          </p>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
          <div className="text-left sm:text-right">
            <p className="text-[11px] uppercase tracking-wider text-[#1C2220]/55">
              Est. Total ({travelersLabel})
            </p>
            <p className="font-display text-2xl font-semibold text-[#0B3D2E] tabular-nums">
              {fare.formattedTotal}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSearchAndBook(currentCriteria, flight.id)}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs font-semibold uppercase tracking-wider text-white bg-[#0B3D2E] hover:bg-[#114D3B] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Book Ticket</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white border border-[#0B3D2E]/14 rounded-sm shadow-[0_16px_44px_rgba(11,61,46,0.06)] overflow-hidden">
      <form onSubmit={handleSubmitSearch} className="p-6 sm:p-9 space-y-6">
        {/* Top Controls: Trip Type & Cabin */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#0B3D2E]/10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B3D2E]">
            <Plane className="w-4 h-4 text-[#C9A227]" aria-hidden="true" />
            <span>International & Umrah Air Ticketing Desk</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Select trip type"
              className="inline-flex p-1 bg-[#F5F1E8] rounded-sm"
            >
              {(
                [
                  { id: 'return', label: 'Return' },
                  { id: 'one-way', label: 'One-Way' },
                  { id: 'multi-city', label: 'Multi-City' },
                ] as { id: TripType; label: string }[]
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setTripType(mode.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                    tripType === mode.id
                      ? 'bg-[#0B3D2E] text-white'
                      : 'text-[#1C2220]/75 hover:text-[#0B3D2E]'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label="Select cabin class"
              className="inline-flex p-1 bg-[#F5F1E8] rounded-sm"
            >
              {(['economy', 'business'] as CabinClass[]).map((cabin) => (
                <button
                  key={cabin}
                  type="button"
                  onClick={() => setCabinClass(cabin)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                    cabinClass === cabin
                      ? 'bg-[#0B3D2E] text-white'
                      : 'text-[#1C2220]/75 hover:text-[#0B3D2E]'
                  }`}
                >
                  {cabin === 'economy' ? 'Economy' : 'Business'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Route & Dates Grid */}
        {tripType === 'multi-city' ? (
          <div className="space-y-3">
            {multiCityLegs.map((leg, idx) => (
              <div
                key={leg.id}
                className="p-4 bg-[#FCFBF8] border border-[#0B3D2E]/12 rounded-sm grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
              >
                <div className="md:col-span-3 space-y-1">
                  <label
                    htmlFor={`home-mc-origin-${idx}`}
                    className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
                  >
                    Flight {idx + 1} · From
                  </label>
                  <select
                    id={`home-mc-origin-${idx}`}
                    value={leg.origin}
                    onChange={(e) => handleUpdateLeg(idx, { origin: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#0B3D2E]/20 rounded-sm text-[#1C2220]"
                  >
                    {AIRPORTS.map((airport) => (
                      <option key={airport.code} value={airport.code}>
                        {airport.city} ({airport.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-1 flex justify-center pb-0.5">
                  <button
                    type="button"
                    onClick={() => handleSwapLeg(idx)}
                    aria-label={`Swap Flight ${idx + 1} airports`}
                    className="w-9 h-9 inline-flex items-center justify-center rounded-sm border border-[#0B3D2E]/20 text-[#0B3D2E] hover:bg-[#F5F1E8] cursor-pointer"
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="md:col-span-4 space-y-1">
                  <label
                    htmlFor={`home-mc-dest-${idx}`}
                    className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
                  >
                    To
                  </label>
                  <select
                    id={`home-mc-dest-${idx}`}
                    value={leg.destination}
                    onChange={(e) => handleUpdateLeg(idx, { destination: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#0B3D2E]/20 rounded-sm text-[#1C2220]"
                  >
                    {AIRPORTS.map((airport) => (
                      <option key={airport.code} value={airport.code}>
                        {airport.city} ({airport.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-3 space-y-1">
                  <label
                    htmlFor={`home-mc-date-${idx}`}
                    className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
                  >
                    Departure Date
                  </label>
                  <input
                    id={`home-mc-date-${idx}`}
                    type="date"
                    value={leg.departureDate}
                    onChange={(e) => handleUpdateLeg(idx, { departureDate: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#0B3D2E]/20 rounded-sm tabular-nums"
                  />
                </div>

                <div className="md:col-span-1 flex justify-end pb-0.5">
                  {multiCityLegs.length > 2 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveLeg(idx)}
                      aria-label={`Remove Flight ${idx + 1}`}
                      className="w-9 h-9 inline-flex items-center justify-center rounded-sm border border-[#0B3D2E]/20 text-[#1C2220]/65 hover:text-red-700 hover:border-red-300 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {multiCityLegs.length < 4 && (
              <button
                type="button"
                onClick={handleAddLeg}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0B3D2E] border border-[#0B3D2E]/25 hover:bg-[#F5F1E8] rounded-sm transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Flight Leg</span>
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-3 space-y-1.5">
              <label
                htmlFor="home-ticket-origin"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
              >
                Departure From
              </label>
              <select
                id="home-ticket-origin"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full px-3.5 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm text-[#1C2220] focus:outline-none focus:border-[#0B3D2E]"
              >
                {AIRPORTS.map((airport) => (
                  <option key={airport.code} value={airport.code}>
                    {airport.city} ({airport.code})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-1 flex justify-center pb-1">
              <button
                type="button"
                onClick={handleSwapAirports}
                aria-label="Swap departure and destination airports"
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm border border-[#0B3D2E]/20 text-[#0B3D2E] hover:bg-[#F5F1E8] transition-colors cursor-pointer"
              >
                <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="md:col-span-3 space-y-1.5">
              <label
                htmlFor="home-ticket-destination"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
              >
                Destination
              </label>
              <select
                id="home-ticket-destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-3.5 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm text-[#1C2220] focus:outline-none focus:border-[#0B3D2E]"
              >
                {AIRPORTS.map((airport) => (
                  <option key={airport.code} value={airport.code}>
                    {airport.city} ({airport.code})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2 space-y-1.5">
              <label
                htmlFor="home-ticket-depart"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
              >
                Departure Date
              </label>
              <input
                id="home-ticket-depart"
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="w-full px-3 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm text-[#1C2220] tabular-nums focus:outline-none focus:border-[#0B3D2E]"
              />
            </div>

            <div className="md:col-span-3 space-y-1.5">
              <label
                htmlFor="home-ticket-return"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
              >
                Return Date
              </label>
              <input
                id="home-ticket-return"
                type="date"
                disabled={tripType === 'one-way'}
                value={tripType === 'one-way' ? '' : returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full px-3 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm text-[#1C2220] tabular-nums disabled:opacity-45 focus:outline-none focus:border-[#0B3D2E]"
              />
            </div>
          </div>
        )}

        {/* Passengers (Adult, Child, Infant) + Submit Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="home-ticket-adults"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
              >
                Adults (12+ yrs)
              </label>
              <select
                id="home-ticket-adults"
                value={adults}
                onChange={(e) => handleAdultsChange(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm tabular-nums"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Adult' : 'Adults'}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="home-ticket-children"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
              >
                Children (2–11 yrs)
              </label>
              <select
                id="home-ticket-children"
                value={children}
                onChange={(e) => setChildren(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm tabular-nums"
              >
                {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Child' : 'Children'}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="home-ticket-infants"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
              >
                Infants (Under 2 yrs)
              </label>
              <select
                id="home-ticket-infants"
                value={infants}
                onChange={(e) => setInfants(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm tabular-nums"
              >
                {[0, 1, 2, 3, 4]
                  .filter((n) => n <= adults)
                  .map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Infant' : 'Infants'}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={hasInvalidSingleRoute || hasInvalidMultiRoute}
            className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B3D2E] bg-[#C9A227] hover:bg-[#DFC36B] disabled:opacity-50 rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Search All Flights & Book</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {(hasInvalidSingleRoute || hasInvalidMultiRoute) && (
          <p className="text-xs text-red-700">
            Please ensure each flight sector has different departure and destination airports.
          </p>
        )}
      </form>

      {/* Live Matching Fares Preview */}
      {tripType === 'multi-city' && multiCityPreview && multiCityPreview.allValid && (
        <div className="border-t border-[#0B3D2E]/12 bg-[#FCFBF8] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]">
              Multi-City Route Estimate ({multiCityLegs.length} Sectors)
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#1C2220]/75 tabular-nums">
              {multiCityPreview.resolvedLegs.map(({ leg, flight }, idx) => (
                <span key={leg.id}>
                  Leg {idx + 1}: {leg.origin} → {leg.destination} ({flight?.airline}{' '}
                  {flight?.flightNumber})
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
            <div className="text-left sm:text-right">
              <p className="text-[11px] uppercase tracking-wider text-[#1C2220]/55">
                Combined Est. ({travelersLabel})
              </p>
              <p className="font-display text-2xl font-semibold text-[#0B3D2E] tabular-nums">
                {multiCityPreview.totalFare?.formattedTotal}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSearchAndBook(currentCriteria)}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs font-semibold uppercase tracking-wider text-white bg-[#0B3D2E] hover:bg-[#114D3B] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Continue Booking</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {tripType !== 'multi-city' && matchingFlights.length > 0 && (
        <div className="border-t border-[#0B3D2E]/12 bg-[#FCFBF8] divide-y divide-[#0B3D2E]/10">
          {matchingFlights.map(renderPreviewRow)}
        </div>
      )}
    </div>
  );
};
