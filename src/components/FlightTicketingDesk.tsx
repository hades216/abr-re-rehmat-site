import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, ArrowRight, Plane } from 'lucide-react';
import { AIRPORTS, type FlightRouteOption } from '../data/flightRoutes';
import {
  computeTicketFareBreakdown,
  findMatchingFlights,
  type CabinClass,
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
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);

  const matchingFlights = useMemo(
    () => findMatchingFlights(origin, destination).slice(0, 3),
    [origin, destination]
  );

  const currentCriteria: TicketSearchCriteria = {
    origin,
    destination,
    tripType,
    departureDate,
    returnDate,
    adults,
    children,
    cabinClass,
  };

  const handleSwapAirports = () => {
    setOrigin(destination);
    setDestination(origin);
  };

  const handleSubmitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (origin === destination) return;
    onSearchAndBook(currentCriteria, matchingFlights[0]?.id);
  };

  const renderPreviewRow = (flight: FlightRouteOption) => {
    const fare = computeTicketFareBreakdown(
      flight.baseOneWayEconomyPkr,
      tripType,
      cabinClass,
      adults,
      children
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
              Est. Total ({adults + children}{' '}
              {adults + children === 1 ? 'Traveler' : 'Travelers'})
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
              {(['return', 'one-way'] as TripType[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setTripType(mode)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                    tripType === mode
                      ? 'bg-[#0B3D2E] text-white'
                      : 'text-[#1C2220]/75 hover:text-[#0B3D2E]'
                  }`}
                >
                  {mode === 'return' ? 'Return' : 'One-Way'}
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

        {/* Passengers + Submit Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="home-ticket-adults"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
              >
                Adults
              </label>
              <select
                id="home-ticket-adults"
                value={adults}
                onChange={(e) => setAdults(Number(e.target.value))}
                className="px-3.5 py-2.5 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm tabular-nums"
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
                Children
              </label>
              <select
                id="home-ticket-children"
                value={children}
                onChange={(e) => setChildren(Number(e.target.value))}
                className="px-3.5 py-2.5 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm tabular-nums"
              >
                {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Child' : 'Children'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={origin === destination}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B3D2E] bg-[#C9A227] hover:bg-[#DFC36B] disabled:opacity-50 rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Search All Flights & Book</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {origin === destination && (
          <p className="text-xs text-red-700">
            Please choose a destination airport different from your departure airport.
          </p>
        )}
      </form>

      {/* Live Matching Fares Preview */}
      {matchingFlights.length > 0 && (
        <div className="border-t border-[#0B3D2E]/12 bg-[#FCFBF8] divide-y divide-[#0B3D2E]/10">
          {matchingFlights.map(renderPreviewRow)}
        </div>
      )}
    </div>
  );
};
