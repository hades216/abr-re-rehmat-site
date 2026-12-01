import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeftRight,
  CheckCircle2,
  Luggage,
  Plane,
  ShieldCheck,
} from 'lucide-react';
import { IslamicAccent } from '../components/IslamicAccent';
import { GoldLineReveal, Reveal } from '../components/Reveal';
import { AIRPORTS, getAirportByCode } from '../data/flightRoutes';
import { formatPkr } from '../utils/inquiryLogic';
import {
  computeTicketFareBreakdown,
  findMatchingFlights,
  validateTicketBooking,
  type CabinClass,
  type TicketSearchCriteria,
  type TripType,
} from '../utils/ticketingLogic';

interface TicketsPageProps {
  initialCriteria?: TicketSearchCriteria;
  initialFlightId?: string;
}

interface TicketConfirmation {
  referenceCode: string;
  passengerName: string;
  passportNumber: string;
  routeLabel: string;
  airline: string;
  flightNumber: string;
  tripType: TripType;
  cabinClass: CabinClass;
  departureDate: string;
  returnDate: string;
  travelersLabel: string;
  formattedTotal: string;
}

export const TicketsPage: React.FC<TicketsPageProps> = ({
  initialCriteria,
  initialFlightId,
}) => {
  const [tripType, setTripType] = useState<TripType>(
    initialCriteria?.tripType ?? 'return'
  );
  const [cabinClass, setCabinClass] = useState<CabinClass>(
    initialCriteria?.cabinClass ?? 'economy'
  );
  const [origin, setOrigin] = useState<string>(initialCriteria?.origin ?? 'ISB');
  const [destination, setDestination] = useState<string>(
    initialCriteria?.destination ?? 'JED'
  );
  const [departureDate, setDepartureDate] = useState<string>(
    initialCriteria?.departureDate ?? '2027-01-12'
  );
  const [returnDate, setReturnDate] = useState<string>(
    initialCriteria?.returnDate ?? '2027-02-02'
  );
  const [adults, setAdults] = useState<number>(initialCriteria?.adults ?? 2);
  const [children, setChildren] = useState<number>(initialCriteria?.children ?? 0);

  const matchingFlights = useMemo(
    () => findMatchingFlights(origin, destination),
    [origin, destination]
  );

  const [selectedFlightId, setSelectedFlightId] = useState<string>(
    initialFlightId ?? matchingFlights[0]?.id ?? ''
  );

  const [passengerName, setPassengerName] = useState('');
  const [passportNumber, setPassportNumber] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<TicketConfirmation | null>(null);

  const bookingPanelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (!matchingFlights.some((f) => f.id === selectedFlightId)) {
      setSelectedFlightId(matchingFlights[0]?.id ?? '');
    }
  }, [matchingFlights, selectedFlightId]);

  const selectedFlight =
    matchingFlights.find((f) => f.id === selectedFlightId) ?? matchingFlights[0];

  const fareBreakdown = selectedFlight
    ? computeTicketFareBreakdown(
        selectedFlight.baseOneWayEconomyPkr,
        tripType,
        cabinClass,
        adults,
        children
      )
    : null;

  const originAirport = getAirportByCode(origin);
  const destinationAirport = getAirportByCode(destination);

  const handleSelectFlight = (flightId: string) => {
    setSelectedFlightId(flightId);
    setConfirmation(null);
    bookingPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSwap = () => {
    setOrigin(destination);
    setDestination(origin);
  };

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');

    if (!selectedFlight) {
      setServerError('Please select a valid departure and destination route.');
      return;
    }

    const validation = validateTicketBooking({
      passengerName,
      passportNumber,
      email,
      phone,
      origin,
      destination,
      tripType,
      departureDate,
      returnDate: tripType === 'return' ? returnDate : '',
      adults,
      children,
      cabinClass,
      flightId: selectedFlight.id,
      airline: selectedFlight.airline,
      flightNumber: selectedFlight.flightNumber,
      notes,
    });

    if (!validation.valid || !validation.sanitized) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.sanitized),
      });

      const payload = await response.json();
      if (!response.ok) {
        if (payload?.errors && typeof payload.errors === 'object') {
          setErrors(payload.errors);
        }
        setServerError(
          payload?.message || 'Unable to process your ticket request right now.'
        );
        return;
      }

      setConfirmation({
        referenceCode: payload.referenceCode,
        passengerName: validation.sanitized.passengerName,
        passportNumber: validation.sanitized.passportNumber,
        routeLabel: `${originAirport?.city ?? origin} (${origin}) → ${
          destinationAirport?.city ?? destination
        } (${destination})`,
        airline: validation.sanitized.airline,
        flightNumber: validation.sanitized.flightNumber,
        tripType: validation.sanitized.tripType,
        cabinClass: validation.sanitized.cabinClass,
        departureDate: validation.sanitized.departureDate,
        returnDate: validation.sanitized.returnDate,
        travelersLabel: `${validation.sanitized.adults} ${
          validation.sanitized.adults === 1 ? 'Adult' : 'Adults'
        }${
          validation.sanitized.children > 0
            ? `, ${validation.sanitized.children} ${
                validation.sanitized.children === 1 ? 'Child' : 'Children'
              }`
            : ''
        }`,
        formattedTotal: formatPkr(validation.sanitized.totalFarePkr),
      });
    } catch {
      setServerError(
        'Connection interrupted while submitting your ticket booking. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F9F7F2] min-h-screen">
      {/* Page Banner */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-20 bg-[#0B3D2E] text-white border-b border-[#C9A227]/25 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src="/src/assets/images/saudi_airways_journey_1796154862969.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06241B]/95 via-[#0B3D2E]/88 to-[#06241B]/80" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
          <div className="max-w-3xl">
            <IslamicAccent tone="gold" className="mb-5" />
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-white leading-[1.1] text-balance">
              Book International & Umrah Air Tickets
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/85">
              Reserve confirmed Saudi Airways, Etihad Airways, PIA, Emirates, and Qatar Airways
              fares from Islamabad, Lahore, and Karachi to Jeddah, Madinah, Abu Dhabi, Riyadh, and
              worldwide destinations.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filter Panel */}
      <section className="py-10 sm:py-12 bg-white border-b border-[#0B3D2E]/10">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <div
                  role="group"
                  aria-label="Trip type"
                  className="inline-flex p-1 bg-[#F5F1E8] rounded-sm"
                >
                  {(['return', 'one-way'] as TripType[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setTripType(mode)}
                      className={`px-4 py-2 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                        tripType === mode
                          ? 'bg-[#0B3D2E] text-white'
                          : 'text-[#1C2220]/75 hover:text-[#0B3D2E]'
                      }`}
                    >
                      {mode === 'return' ? 'Return Flight' : 'One-Way'}
                    </button>
                  ))}
                </div>

                <div
                  role="group"
                  aria-label="Cabin class"
                  className="inline-flex p-1 bg-[#F5F1E8] rounded-sm"
                >
                  {(['economy', 'business'] as CabinClass[]).map((cabin) => (
                    <button
                      key={cabin}
                      type="button"
                      onClick={() => setCabinClass(cabin)}
                      className={`px-4 py-2 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                        cabinClass === cabin
                          ? 'bg-[#0B3D2E] text-white'
                          : 'text-[#1C2220]/75 hover:text-[#0B3D2E]'
                      }`}
                    >
                      {cabin === 'economy' ? 'Economy Class' : 'Business Class'}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-xs text-[#1C2220]/65">
                All ticket fares displayed in PKR inclusive of estimated taxes
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-3 space-y-1.5">
                <label
                  htmlFor="tickets-origin"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
                >
                  Origin Airport
                </label>
                <select
                  id="tickets-origin"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="w-full px-3.5 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm"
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
                  onClick={handleSwap}
                  aria-label="Swap origin and destination"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-sm border border-[#0B3D2E]/20 text-[#0B3D2E] hover:bg-[#F5F1E8] cursor-pointer"
                >
                  <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="md:col-span-3 space-y-1.5">
                <label
                  htmlFor="tickets-destination"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
                >
                  Destination Airport
                </label>
                <select
                  id="tickets-destination"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full px-3.5 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm"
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
                  htmlFor="tickets-depart"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
                >
                  Departure
                </label>
                <input
                  id="tickets-depart"
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="w-full px-3 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm tabular-nums"
                />
              </div>

              <div className="md:col-span-2 space-y-1.5">
                <label
                  htmlFor="tickets-return"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
                >
                  Return
                </label>
                <input
                  id="tickets-return"
                  type="date"
                  disabled={tripType === 'one-way'}
                  value={tripType === 'one-way' ? '' : returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full px-3 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm tabular-nums disabled:opacity-45"
                />
              </div>

              <div className="md:col-span-1 space-y-1.5">
                <label
                  htmlFor="tickets-adults"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
                >
                  Adults
                </label>
                <select
                  id="tickets-adults"
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                  className="w-full px-2.5 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm tabular-nums"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs">
              <div className="flex items-center gap-2">
                <label htmlFor="tickets-children" className="font-semibold text-[#0B3D2E]">
                  Children (2–11 yrs):
                </label>
                <select
                  id="tickets-children"
                  value={children}
                  onChange={(e) => setChildren(Number(e.target.value))}
                  className="px-3 py-1.5 bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm tabular-nums"
                >
                  {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Results + Reservation Panel */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Available Flights */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A227]">
                Available Sectors
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#1C2220]">
                {originAirport?.city ?? origin} ({origin}) to{' '}
                {destinationAirport?.city ?? destination} ({destination})
              </h2>
              <GoldLineReveal className="mt-4 max-w-xs" />
            </div>

            {matchingFlights.length === 0 ? (
              <div className="bg-white border border-[#0B3D2E]/12 rounded-sm p-8 text-sm text-[#1C2220]/75">
                Please choose different departure and destination airports to view available
                flight schedules and fares.
              </div>
            ) : (
              <div className="space-y-4">
                {matchingFlights.map((flight) => {
                  const isSelected = flight.id === selectedFlight?.id;
                  const fare = computeTicketFareBreakdown(
                    flight.baseOneWayEconomyPkr,
                    tripType,
                    cabinClass,
                    adults,
                    children
                  );

                  return (
                    <Reveal key={flight.id}>
                      <article
                        className={`bg-white rounded-sm p-6 sm:p-7 border transition-[border-color,box-shadow] duration-200 ${
                          isSelected
                            ? 'border-[#0B3D2E] shadow-[0_14px_36px_rgba(11,61,46,0.09)]'
                            : 'border-[#0B3D2E]/14 hover:border-[#0B3D2E]/35'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#0B3D2E]">
                              <span className="font-semibold uppercase tracking-wider">
                                {flight.airline}
                              </span>
                              <span aria-hidden="true" className="text-[#C9A227]">
                                ·
                              </span>
                              <span className="tabular-nums">{flight.flightNumber}</span>
                              {flight.umrahEligible && (
                                <>
                                  <span aria-hidden="true" className="text-[#C9A227]">
                                    ·
                                  </span>
                                  <span>Umrah Sector</span>
                                </>
                              )}
                            </div>

                            <div className="mt-3 flex items-baseline gap-4 tabular-nums">
                              <div>
                                <p className="font-display text-2xl font-semibold text-[#1C2220]">
                                  {flight.departureTime}
                                </p>
                                <p className="text-xs text-[#1C2220]/60">{flight.origin}</p>
                              </div>
                              <div className="text-xs text-[#1C2220]/55 px-2">
                                {flight.durationLabel} ·{' '}
                                {flight.stops === 0 ? 'Direct' : `1 Stop (${flight.stopCity})`}
                              </div>
                              <div>
                                <p className="font-display text-2xl font-semibold text-[#1C2220]">
                                  {flight.arrivalTime}
                                </p>
                                <p className="text-xs text-[#1C2220]/60">
                                  {flight.destination}
                                </p>
                              </div>
                            </div>

                            <div className="mt-4 flex items-center gap-2 text-xs text-[#1C2220]/70">
                              <Luggage
                                className="w-4 h-4 text-[#C9A227] shrink-0"
                                aria-hidden="true"
                              />
                              <span>
                                Baggage:{' '}
                                {cabinClass === 'business'
                                  ? flight.baggageBusiness
                                  : flight.baggageEconomy}
                              </span>
                            </div>
                          </div>

                          <div className="sm:text-right flex sm:flex-col items-center sm:items-end justify-between gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#0B3D2E]/10">
                            <div>
                              <p className="text-xs text-[#1C2220]/60 tabular-nums">
                                {fare.formattedPerAdult} / adult
                              </p>
                              <p className="font-display text-3xl font-semibold text-[#0B3D2E] tabular-nums">
                                {fare.formattedTotal}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleSelectFlight(flight.id)}
                              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                                isSelected
                                  ? 'bg-[#C9A227] text-[#0B3D2E]'
                                  : 'bg-[#0B3D2E] text-white hover:bg-[#114D3B]'
                              }`}
                            >
                              {isSelected ? 'Selected for Booking' : 'Select Flight'}
                            </button>
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column: Ticket Reservation Form */}
          <div ref={bookingPanelRef} className="lg:col-span-5 lg:sticky lg:top-24">
            {confirmation ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-white border border-[#0B3D2E]/15 rounded-sm p-8 shadow-[0_14px_40px_rgba(11,61,46,0.08)]"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-7 h-7 text-[#0B3D2E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A227]">
                      Ticket Booking Request Recorded
                    </p>
                    <h3 className="mt-1 font-display text-3xl font-semibold text-[#1C2220]">
                      Thank you, {confirmation.passengerName}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#1C2220]/75">
                      Our Islamabad ticketing desk has received your reservation details and
                      will issue your PNR hold and payment confirmation shortly.
                    </p>
                  </div>
                </div>

                <dl className="mt-6 pt-6 border-t border-[#0B3D2E]/10 space-y-4 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-[#1C2220]/60">Booking Reference</dt>
                    <dd className="font-semibold text-[#0B3D2E] tabular-nums">
                      {confirmation.referenceCode}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#1C2220]/60">Flight & Carrier</dt>
                    <dd className="font-medium text-[#1C2220]">
                      {confirmation.airline} · {confirmation.flightNumber}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#1C2220]/60">Sector</dt>
                    <dd className="font-medium text-[#1C2220]">{confirmation.routeLabel}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#1C2220]/60">Travel Dates</dt>
                    <dd className="tabular-nums text-[#1C2220]">
                      {confirmation.departureDate}
                      {confirmation.returnDate ? ` → ${confirmation.returnDate}` : ' (One-Way)'}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#1C2220]/60">Passport & Travelers</dt>
                    <dd className="tabular-nums text-[#1C2220]">
                      {confirmation.passportNumber} · {confirmation.travelersLabel}
                    </dd>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-[#0B3D2E]/10">
                    <dt className="font-semibold text-[#1C2220]">Estimated Total Fare</dt>
                    <dd className="font-display text-2xl font-semibold text-[#0B3D2E] tabular-nums">
                      {confirmation.formattedTotal}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => {
                    setConfirmation(null);
                    setPassengerName('');
                    setPassportNumber('');
                    setNotes('');
                  }}
                  className="mt-7 w-full py-3 px-5 text-xs font-semibold uppercase tracking-wider text-[#0B3D2E] border border-[#0B3D2E]/25 hover:bg-[#F5F1E8] rounded-sm transition-colors cursor-pointer"
                >
                  Book Another Ticket
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmitBooking}
                noValidate
                className="bg-white border border-[#0B3D2E]/14 rounded-sm p-7 sm:p-8 shadow-[0_14px_40px_rgba(11,61,46,0.06)] space-y-5"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
                  <Plane className="w-4 h-4" aria-hidden="true" />
                  <span>Passenger Ticketing Request</span>
                </div>

                {selectedFlight && fareBreakdown && (
                  <div className="p-4 bg-[#F5F1E8] border border-[#C9A227]/35 rounded-sm space-y-2 text-xs">
                    <div className="flex items-center justify-between font-semibold text-[#0B3D2E]">
                      <span>
                        {selectedFlight.airline} ({selectedFlight.flightNumber})
                      </span>
                      <span className="uppercase">{cabinClass}</span>
                    </div>
                    <div className="flex justify-between text-[#1C2220]/75 tabular-nums">
                      <span>
                        {selectedFlight.origin} → {selectedFlight.destination} ·{' '}
                        {tripType === 'return' ? 'Return' : 'One-Way'}
                      </span>
                      <span>
                        {adults} Adult{adults > 1 ? 's' : ''}
                        {children > 0 ? `, ${children} Child` : ''}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-[#0B3D2E]/10 flex items-baseline justify-between">
                      <span className="text-[#1C2220]/75">
                        Total (incl. estimated taxes)
                      </span>
                      <span className="font-display text-2xl font-semibold text-[#0B3D2E] tabular-nums">
                        {fareBreakdown.formattedTotal}
                      </span>
                    </div>
                  </div>
                )}

                {serverError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 bg-red-50 border border-red-200 rounded-sm text-xs text-red-900"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{serverError}</span>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label
                    htmlFor="ticket-passenger-name"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
                  >
                    Lead Passenger Name (As per Passport)
                  </label>
                  <input
                    id="ticket-passenger-name"
                    type="text"
                    required
                    placeholder="e.g., Ayesha Siddiqui"
                    value={passengerName}
                    onChange={(e) => setPassengerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm"
                  />
                  {errors.passengerName && (
                    <p className="text-xs text-red-700">{errors.passengerName}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="ticket-passport"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
                  >
                    Passport Number
                  </label>
                  <input
                    id="ticket-passport"
                    type="text"
                    required
                    placeholder="e.g., AB1234567"
                    value={passportNumber}
                    onChange={(e) => setPassportNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm uppercase tabular-nums"
                  />
                  {errors.passportNumber && (
                    <p className="text-xs text-red-700">{errors.passportNumber}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="ticket-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="ticket-phone"
                      type="tel"
                      required
                      placeholder="+92 300 5184120"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm tabular-nums"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-700">{errors.phone}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="ticket-email"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
                    >
                      Email Address
                    </label>
                    <input
                      id="ticket-email"
                      type="email"
                      required
                      placeholder="name@example.pk"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-700">{errors.email}</p>
                    )}
                  </div>
                </div>

                {(errors.returnDate || errors.departureDate || errors.destination) && (
                  <p className="text-xs text-red-700">
                    {errors.destination || errors.departureDate || errors.returnDate}
                  </p>
                )}

                <div className="space-y-1.5">
                  <label
                    htmlFor="ticket-notes"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
                  >
                    Seating or Meal Preference (Optional)
                  </label>
                  <textarea
                    id="ticket-notes"
                    rows={2}
                    placeholder="Muslim meal, wheelchair request, or adjoining family seats..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting || !selectedFlight}
                  className="w-full py-3.5 px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white bg-[#0B3D2E] hover:bg-[#114D3B] disabled:opacity-55 rounded-sm transition-colors cursor-pointer"
                >
                  {submitting ? 'Confirming Ticket Request...' : 'Request Ticket Reservation'}
                </button>

                <div className="flex items-start gap-2.5 pt-2 text-xs text-[#1C2220]/65">
                  <ShieldCheck className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    PNR reservation and e-ticket issuance are handled directly by our
                    Islamabad ticketing desk with transparent PKR pricing.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
