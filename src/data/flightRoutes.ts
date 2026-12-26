export interface AirportOption {
  code: string;
  city: string;
  name: string;
  country: string;
}

export interface FlightRouteOption {
  id: string;
  airline: string;
  airlineCode: string;
  flightNumber: string;
  origin: string;
  destination: string;
  stops: number;
  stopCity?: string;
  durationLabel: string;
  departureTime: string;
  arrivalTime: string;
  baggageEconomy: string;
  baggageBusiness: string;
  baseOneWayEconomyPkr: number;
  umrahEligible: boolean;
}

export const AIRPORTS: AirportOption[] = [
  { code: 'ISB', city: 'Islamabad', name: 'Islamabad International Airport', country: 'Pakistan' },
  { code: 'LHE', city: 'Lahore', name: 'Allama Iqbal International Airport', country: 'Pakistan' },
  { code: 'KHI', city: 'Karachi', name: 'Jinnah International Airport', country: 'Pakistan' },
  { code: 'PEW', city: 'Peshawar', name: 'Bacha Khan International Airport', country: 'Pakistan' },
  { code: 'JED', city: 'Jeddah', name: 'King Abdulaziz International Airport', country: 'Saudi Arabia' },
  { code: 'MED', city: 'Madinah', name: 'Prince Mohammad bin Abdulaziz Airport', country: 'Saudi Arabia' },
  { code: 'RUH', city: 'Riyadh', name: 'King Khalid International Airport', country: 'Saudi Arabia' },
  { code: 'DXB', city: 'Dubai', name: 'Dubai International Airport', country: 'UAE' },
  { code: 'AUH', city: 'Abu Dhabi', name: 'Zayed International Airport', country: 'UAE' },
  { code: 'DOH', city: 'Doha', name: 'Hamad International Airport', country: 'Qatar' },
  { code: 'LHR', city: 'London', name: 'London Heathrow Airport', country: 'United Kingdom' },
];

export const SCHEDULED_FLIGHTS: FlightRouteOption[] = [
  {
    id: 'sv-isb-jed-direct',
    airline: 'Saudi Airways',
    airlineCode: 'SV',
    flightNumber: 'SV 723',
    origin: 'ISB',
    destination: 'JED',
    stops: 0,
    durationLabel: '5h 30m',
    departureTime: '02:15 PKT',
    arrivalTime: '05:45 AST',
    baggageEconomy: '2 × 23 kg + 7 kg Cabin',
    baggageBusiness: '2 × 32 kg + 9 kg Cabin',
    baseOneWayEconomyPkr: 112000,
    umrahEligible: true,
  },
  {
    id: 'sv-isb-jed-evening',
    airline: 'Saudi Airways',
    airlineCode: 'SV',
    flightNumber: 'SV 727',
    origin: 'ISB',
    destination: 'JED',
    stops: 0,
    durationLabel: '5h 35m',
    departureTime: '17:40 PKT',
    arrivalTime: '21:15 AST',
    baggageEconomy: '2 × 23 kg + 7 kg Cabin',
    baggageBusiness: '2 × 32 kg + 9 kg Cabin',
    baseOneWayEconomyPkr: 118500,
    umrahEligible: true,
  },
  {
    id: 'pk-isb-jed-direct',
    airline: 'Pakistan International Airlines',
    airlineCode: 'PK',
    flightNumber: 'PK 741',
    origin: 'ISB',
    destination: 'JED',
    stops: 0,
    durationLabel: '5h 40m',
    departureTime: '11:10 PKT',
    arrivalTime: '14:50 AST',
    baggageEconomy: '2 × 20 kg + 7 kg Cabin',
    baggageBusiness: '2 × 30 kg + 7 kg Cabin',
    baseOneWayEconomyPkr: 104000,
    umrahEligible: true,
  },
  {
    id: 'ey-isb-jed-via-auh',
    airline: 'Etihad Airways',
    airlineCode: 'EY',
    flightNumber: 'EY 303 / EY 613',
    origin: 'ISB',
    destination: 'JED',
    stops: 1,
    stopCity: 'Abu Dhabi',
    durationLabel: '7h 50m',
    departureTime: '04:30 PKT',
    arrivalTime: '10:20 AST',
    baggageEconomy: '2 × 23 kg + 7 kg Cabin',
    baggageBusiness: '2 × 32 kg + 12 kg Cabin',
    baseOneWayEconomyPkr: 114500,
    umrahEligible: true,
  },
  {
    id: 'sv-isb-med-direct',
    airline: 'Saudi Airways',
    airlineCode: 'SV',
    flightNumber: 'SV 729',
    origin: 'ISB',
    destination: 'MED',
    stops: 0,
    durationLabel: '5h 25m',
    departureTime: '04:10 PKT',
    arrivalTime: '07:35 AST',
    baggageEconomy: '2 × 23 kg + 7 kg Cabin',
    baggageBusiness: '2 × 32 kg + 9 kg Cabin',
    baseOneWayEconomyPkr: 119000,
    umrahEligible: true,
  },
  {
    id: 'sv-lhe-jed-direct',
    airline: 'Saudi Airways',
    airlineCode: 'SV',
    flightNumber: 'SV 739',
    origin: 'LHE',
    destination: 'JED',
    stops: 0,
    durationLabel: '5h 20m',
    departureTime: '03:05 PKT',
    arrivalTime: '06:25 AST',
    baggageEconomy: '2 × 23 kg + 7 kg Cabin',
    baggageBusiness: '2 × 32 kg + 9 kg Cabin',
    baseOneWayEconomyPkr: 110000,
    umrahEligible: true,
  },
  {
    id: 'sv-khi-jed-direct',
    airline: 'Saudi Airways',
    airlineCode: 'SV',
    flightNumber: 'SV 701',
    origin: 'KHI',
    destination: 'JED',
    stops: 0,
    durationLabel: '4h 40m',
    departureTime: '01:50 PKT',
    arrivalTime: '04:30 AST',
    baggageEconomy: '2 × 23 kg + 7 kg Cabin',
    baggageBusiness: '2 × 32 kg + 9 kg Cabin',
    baseOneWayEconomyPkr: 98000,
    umrahEligible: true,
  },
  {
    id: 'sv-isb-ruh-direct',
    airline: 'Saudi Airways',
    airlineCode: 'SV',
    flightNumber: 'SV 725',
    origin: 'ISB',
    destination: 'RUH',
    stops: 0,
    durationLabel: '4h 50m',
    departureTime: '09:30 PKT',
    arrivalTime: '12:20 AST',
    baggageEconomy: '2 × 23 kg + 7 kg Cabin',
    baggageBusiness: '2 × 32 kg + 9 kg Cabin',
    baseOneWayEconomyPkr: 102000,
    umrahEligible: false,
  },
  {
    id: 'ek-isb-dxb-direct',
    airline: 'Emirates',
    airlineCode: 'EK',
    flightNumber: 'EK 615',
    origin: 'ISB',
    destination: 'DXB',
    stops: 0,
    durationLabel: '3h 30m',
    departureTime: '08:20 PKT',
    arrivalTime: '10:50 GST',
    baggageEconomy: '30 kg + 7 kg Cabin',
    baggageBusiness: '40 kg + 2 × 7 kg Cabin',
    baseOneWayEconomyPkr: 84000,
    umrahEligible: false,
  },
  {
    id: 'ey-isb-auh-direct',
    airline: 'Etihad Airways',
    airlineCode: 'EY',
    flightNumber: 'EY 303',
    origin: 'ISB',
    destination: 'AUH',
    stops: 0,
    durationLabel: '3h 35m',
    departureTime: '04:30 PKT',
    arrivalTime: '07:05 GST',
    baggageEconomy: '30 kg + 7 kg Cabin',
    baggageBusiness: '40 kg + 12 kg Cabin',
    baseOneWayEconomyPkr: 86500,
    umrahEligible: false,
  },
  {
    id: 'ey-lhe-auh-direct',
    airline: 'Etihad Airways',
    airlineCode: 'EY',
    flightNumber: 'EY 285',
    origin: 'LHE',
    destination: 'AUH',
    stops: 0,
    durationLabel: '3h 25m',
    departureTime: '04:15 PKT',
    arrivalTime: '06:40 GST',
    baggageEconomy: '30 kg + 7 kg Cabin',
    baggageBusiness: '40 kg + 12 kg Cabin',
    baseOneWayEconomyPkr: 85000,
    umrahEligible: false,
  },
  {
    id: 'qr-isb-doh-direct',
    airline: 'Qatar Airways',
    airlineCode: 'QR',
    flightNumber: 'QR 633',
    origin: 'ISB',
    destination: 'DOH',
    stops: 0,
    durationLabel: '3h 45m',
    departureTime: '03:20 PKT',
    arrivalTime: '05:05 AST',
    baggageEconomy: '30 kg + 7 kg Cabin',
    baggageBusiness: '40 kg + 15 kg Cabin',
    baseOneWayEconomyPkr: 92000,
    umrahEligible: false,
  },
  {
    id: 'pk-isb-lhr-direct',
    airline: 'Pakistan International Airlines',
    airlineCode: 'PK',
    flightNumber: 'PK 785',
    origin: 'ISB',
    destination: 'LHR',
    stops: 0,
    durationLabel: '8h 25m',
    departureTime: '12:40 PKT',
    arrivalTime: '17:05 GMT',
    baggageEconomy: '2 × 23 kg + 7 kg Cabin',
    baggageBusiness: '2 × 32 kg + 10 kg Cabin',
    baseOneWayEconomyPkr: 168000,
    umrahEligible: false,
  },
];

export function getAirportByCode(code: string): AirportOption | undefined {
  return AIRPORTS.find((airport) => airport.code === code);
}

export function formatAirportWithName(code: string): string {
  const airport = getAirportByCode(code);
  if (!airport) return code;
  const includesCity = airport.name.toLowerCase().includes(airport.city.toLowerCase());
  return includesCity
    ? `${airport.name} (${airport.code})`
    : `${airport.name}, ${airport.city} (${airport.code})`;
}

