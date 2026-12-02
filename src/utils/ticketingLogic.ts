import {
  AIRPORTS,
  SCHEDULED_FLIGHTS,
  type FlightRouteOption,
} from '../data/flightRoutes.ts';
import { formatPkr } from './inquiryLogic.ts';

export type TripType = 'return' | 'one-way' | 'multi-city';
export type CabinClass = 'economy' | 'business';

export interface MultiCityLeg {
  id: string;
  origin: string;
  destination: string;
  departureDate: string;
  flightId?: string;
}

export interface SanitizedMultiCityLeg {
  id: string;
  origin: string;
  destination: string;
  departureDate: string;
  flightId: string;
  airline: string;
  flightNumber: string;
}

export interface TicketSearchCriteria {
  origin: string;
  destination: string;
  tripType: TripType;
  departureDate: string;
  returnDate: string;
  adults: number;
  children: number;
  infants: number;
  cabinClass: CabinClass;
  multiCityLegs?: MultiCityLeg[];
}

export interface TicketFareBreakdown {
  perAdultPkr: number;
  perChildPkr: number;
  perInfantPkr: number;
  subtotalPkr: number;
  taxesAndFeesPkr: number;
  totalPkr: number;
  formattedPerAdult: string;
  formattedTotal: string;
}

export interface TicketBookingInput {
  passengerName: string;
  passportNumber: string;
  email: string;
  phone: string;
  origin: string;
  destination: string;
  tripType: string;
  departureDate: string;
  returnDate?: string;
  adults: number;
  children: number;
  infants?: number;
  cabinClass: string;
  flightId: string;
  airline: string;
  flightNumber: string;
  multiCityLegs?: MultiCityLeg[];
  notes?: string;
}

export interface SanitizedTicketBooking {
  passengerName: string;
  passportNumber: string;
  email: string;
  phone: string;
  origin: string;
  destination: string;
  tripType: TripType;
  departureDate: string;
  returnDate: string;
  adults: number;
  children: number;
  infants: number;
  cabinClass: CabinClass;
  flightId: string;
  airline: string;
  flightNumber: string;
  multiCityLegs?: SanitizedMultiCityLeg[];
  notes: string;
  totalFarePkr: number;
}

export interface TicketValidationResult {
  valid: boolean;
  errors: Record<string, string>;
  sanitized?: SanitizedTicketBooking;
}

export const DEFAULT_MULTI_CITY_LEGS: MultiCityLeg[] = [
  { id: 'leg-1', origin: 'ISB', destination: 'DXB', departureDate: '2027-01-12' },
  { id: 'leg-2', origin: 'DXB', destination: 'JED', departureDate: '2027-01-16' },
];

export function computeTicketFareBreakdown(
  baseOneWayEconomyPkr: number,
  tripType: TripType,
  cabinClass: CabinClass,
  adults: number,
  children: number,
  infants = 0
): TicketFareBreakdown {
  const safeAdults = Math.min(9, Math.max(1, Math.trunc(adults || 1)));
  const safeChildren = Math.min(6, Math.max(0, Math.trunc(children || 0)));
  const safeInfants = Math.min(safeAdults, Math.min(4, Math.max(0, Math.trunc(infants || 0))));

  const cabinMultiplier = cabinClass === 'business' ? 2.45 : 1;
  const tripMultiplier = tripType === 'return' ? 1.85 : 1;

  const perAdultPkr = Math.round(baseOneWayEconomyPkr * cabinMultiplier * tripMultiplier);
  const perChildPkr = Math.round(perAdultPkr * 0.75);
  const perInfantPkr = Math.round(perAdultPkr * 0.15);

  const subtotalPkr =
    perAdultPkr * safeAdults + perChildPkr * safeChildren + perInfantPkr * safeInfants;
  const taxesAndFeesPkr = Math.round(subtotalPkr * 0.08);
  const totalPkr = subtotalPkr + taxesAndFeesPkr;

  return {
    perAdultPkr,
    perChildPkr,
    perInfantPkr,
    subtotalPkr,
    taxesAndFeesPkr,
    totalPkr,
    formattedPerAdult: formatPkr(perAdultPkr),
    formattedTotal: formatPkr(totalPkr),
  };
}

export function computeMultiCityFareBreakdown(
  baseLegOneWayEconomyPkrList: number[],
  cabinClass: CabinClass,
  adults: number,
  children: number,
  infants = 0
): TicketFareBreakdown {
  const combinedBase = baseLegOneWayEconomyPkrList.reduce(
    (sum, fare) => sum + (Number.isFinite(fare) && fare > 0 ? fare : 0),
    0
  );
  return computeTicketFareBreakdown(
    combinedBase,
    'multi-city',
    cabinClass,
    adults,
    children,
    infants
  );
}

export function findMatchingFlights(origin: string, destination: string): FlightRouteOption[] {
  if (!origin || !destination || origin === destination) {
    return [];
  }

  const directMatches = SCHEDULED_FLIGHTS.filter(
    (flight) => flight.origin === origin && flight.destination === destination
  );

  if (directMatches.length > 0) {
    return directMatches;
  }

  const isSaudiDest = ['JED', 'MED', 'RUH'].includes(destination);
  const isGulfDest = ['DXB', 'AUH', 'DOH'].includes(destination);
  const baseFare = isSaudiDest ? 116000 : isGulfDest ? 88000 : 162000;

  return [
    {
      id: `sv-${origin.toLowerCase()}-${destination.toLowerCase()}-conn`,
      airline: isSaudiDest ? 'Saudi Airways' : 'Qatar Airways',
      airlineCode: isSaudiDest ? 'SV' : 'QR',
      flightNumber: isSaudiDest ? 'SV 731' : 'QR 635',
      origin,
      destination,
      stops: 1,
      stopCity: isSaudiDest ? 'Riyadh / Jeddah' : 'Doha',
      durationLabel: isSaudiDest ? '7h 45m' : '8h 20m',
      departureTime: '03:45 PKT',
      arrivalTime: '11:30 Local',
      baggageEconomy: '2 × 23 kg + 7 kg Cabin',
      baggageBusiness: '2 × 32 kg + 9 kg Cabin',
      baseOneWayEconomyPkr: baseFare,
      umrahEligible: destination === 'JED' || destination === 'MED',
    },
    {
      id: `pk-${origin.toLowerCase()}-${destination.toLowerCase()}-conn`,
      airline: 'Pakistan International Airlines',
      airlineCode: 'PK',
      flightNumber: 'PK 745',
      origin,
      destination,
      stops: 1,
      stopCity: 'Islamabad',
      durationLabel: isSaudiDest ? '8h 15m' : '9h 10m',
      departureTime: '13:10 PKT',
      arrivalTime: '21:25 Local',
      baggageEconomy: '2 × 20 kg + 7 kg Cabin',
      baggageBusiness: '2 × 30 kg + 7 kg Cabin',
      baseOneWayEconomyPkr: Math.round(baseFare * 0.94),
      umrahEligible: destination === 'JED' || destination === 'MED',
    },
  ];
}

export function formatTravelersSummary(
  adults: number,
  children: number,
  infants = 0
): string {
  const parts: string[] = [`${adults} ${adults === 1 ? 'Adult' : 'Adults'}`];
  if (children > 0) {
    parts.push(`${children} ${children === 1 ? 'Child' : 'Children'}`);
  }
  if (infants > 0) {
    parts.push(`${infants} ${infants === 1 ? 'Infant' : 'Infants'}`);
  }
  return parts.join(', ');
}

export function validateTicketBooking(
  input: Partial<TicketBookingInput>
): TicketValidationResult {
  const errors: Record<string, string> = {};

  const passengerName = (input.passengerName ?? '').trim();
  if (passengerName.length < 3 || passengerName.length > 100) {
    errors.passengerName = 'Please enter the lead passenger name as per passport.';
  }

  const passportNumber = (input.passportNumber ?? '').trim().toUpperCase();
  if (!/^[A-Z0-9]{6,12}$/.test(passportNumber)) {
    errors.passportNumber = 'Please enter a valid passport number (6–12 letters/digits).';
  }

  const email = (input.email ?? '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const phone = (input.phone ?? '').trim();
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone or WhatsApp number (10–15 digits).';
  }

  const validCodes = new Set(AIRPORTS.map((a) => a.code));
  const tripType: TripType =
    input.tripType === 'one-way'
      ? 'one-way'
      : input.tripType === 'multi-city'
        ? 'multi-city'
        : 'return';
  const cabinClass: CabinClass = input.cabinClass === 'business' ? 'business' : 'economy';

  const adults = Number(input.adults);
  const children = Number(input.children ?? 0);
  const infants = Number(input.infants ?? 0);

  if (!Number.isInteger(adults) || adults < 1 || adults > 9) {
    errors.adults = 'Adults must be between 1 and 9.';
  }
  if (!Number.isInteger(children) || children < 0 || children > 6) {
    errors.children = 'Children must be between 0 and 6.';
  }
  if (!Number.isInteger(infants) || infants < 0 || infants > 4) {
    errors.infants = 'Infants must be between 0 and 4.';
  } else if (Number.isInteger(adults) && infants > adults) {
    errors.infants = 'Number of lap infants cannot exceed accompanying adults.';
  }

  if (tripType === 'multi-city') {
    const rawLegs = Array.isArray(input.multiCityLegs) ? input.multiCityLegs : [];
    if (rawLegs.length < 2 || rawLegs.length > 4) {
      errors.multiCityLegs = 'Multi-city itineraries require between 2 and 4 flight legs.';
      return { valid: false, errors };
    }

    const sanitizedLegs: SanitizedMultiCityLeg[] = [];
    const legFares: number[] = [];
    let prevDate = '';

    rawLegs.forEach((leg, index) => {
      const legOrigin = (leg.origin ?? '').trim().toUpperCase();
      const legDest = (leg.destination ?? '').trim().toUpperCase();
      const legDate = (leg.departureDate ?? '').trim();

      if (!validCodes.has(legOrigin) || !validCodes.has(legDest) || legOrigin === legDest) {
        errors.multiCityLegs = `Flight ${index + 1} requires distinct departure and destination airports.`;
        return;
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(legDate)) {
        errors.multiCityLegs = `Flight ${index + 1} requires a valid departure date.`;
        return;
      }
      if (prevDate && legDate < prevDate) {
        errors.multiCityLegs = `Flight ${index + 1} date cannot be earlier than Flight ${index}.`;
        return;
      }
      prevDate = legDate;

      const matching = findMatchingFlights(legOrigin, legDest);
      const picked = matching.find((f) => f.id === leg.flightId) ?? matching[0];
      if (!picked) {
        errors.multiCityLegs = `No available carrier schedule found for Flight ${index + 1}.`;
        return;
      }

      legFares.push(picked.baseOneWayEconomyPkr);
      sanitizedLegs.push({
        id: leg.id || `leg-${index + 1}`,
        origin: legOrigin,
        destination: legDest,
        departureDate: legDate,
        flightId: picked.id,
        airline: picked.airline,
        flightNumber: picked.flightNumber,
      });
    });

    if (Object.keys(errors).length > 0 || sanitizedLegs.length < 2) {
      return { valid: false, errors };
    }

    const breakdown = computeMultiCityFareBreakdown(
      legFares,
      cabinClass,
      adults,
      children,
      infants
    );

    const uniqueAirlines = Array.from(new Set(sanitizedLegs.map((l) => l.airline)));

    return {
      valid: true,
      errors: {},
      sanitized: {
        passengerName,
        passportNumber,
        email,
        phone,
        origin: sanitizedLegs[0].origin,
        destination: sanitizedLegs[sanitizedLegs.length - 1].destination,
        tripType: 'multi-city',
        departureDate: sanitizedLegs[0].departureDate,
        returnDate: '',
        adults,
        children,
        infants,
        cabinClass,
        flightId: sanitizedLegs.map((l) => l.flightId).join('+'),
        airline: uniqueAirlines.join(' / '),
        flightNumber: sanitizedLegs.map((l) => l.flightNumber).join(' · '),
        multiCityLegs: sanitizedLegs,
        notes: (input.notes ?? '').trim().slice(0, 500),
        totalFarePkr: breakdown.totalPkr,
      },
    };
  }

  const origin = (input.origin ?? '').trim().toUpperCase();
  const destination = (input.destination ?? '').trim().toUpperCase();

  if (!validCodes.has(origin)) {
    errors.origin = 'Please select a valid departure airport.';
  }
  if (!validCodes.has(destination) || destination === origin) {
    errors.destination = 'Please select a destination different from departure.';
  }

  const departureDate = (input.departureDate ?? '').trim();
  const returnDate = (input.returnDate ?? '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(departureDate)) {
    errors.departureDate = 'Please select a valid departure date.';
  }
  if (tripType === 'return') {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(returnDate)) {
      errors.returnDate = 'Please select a return date for a round-trip ticket.';
    } else if (departureDate && returnDate < departureDate) {
      errors.returnDate = 'Return date cannot be earlier than departure date.';
    }
  }

  const matching = findMatchingFlights(origin, destination);
  const flight = matching.find((f) => f.id === input.flightId) ?? matching[0];

  if (!flight) {
    errors.flightId = 'Please choose an available flight for this sector.';
  }

  if (Object.keys(errors).length > 0 || !flight) {
    return { valid: false, errors };
  }

  const breakdown = computeTicketFareBreakdown(
    flight.baseOneWayEconomyPkr,
    tripType,
    cabinClass,
    adults,
    children,
    infants
  );

  return {
    valid: true,
    errors: {},
    sanitized: {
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
      infants,
      cabinClass,
      flightId: flight.id,
      airline: flight.airline,
      flightNumber: flight.flightNumber,
      notes: (input.notes ?? '').trim().slice(0, 500),
      totalFarePkr: breakdown.totalPkr,
    },
  };
}

export function generateTicketReferenceCode(date = new Date(), suffixNumber?: number): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const suffix =
    typeof suffixNumber === 'number'
      ? String(Math.abs(Math.trunc(suffixNumber)) % 10000).padStart(4, '0')
      : String(Math.floor(1000 + Math.random() * 9000));
  return `AKT-${year}${month}-${suffix}`;
}
