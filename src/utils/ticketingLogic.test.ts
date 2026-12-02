import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeMultiCityFareBreakdown,
  computeTicketFareBreakdown,
  findMatchingFlights,
  formatTravelersSummary,
  generateTicketReferenceCode,
  validateTicketBooking,
} from './ticketingLogic.ts';

test('computeTicketFareBreakdown calculates return, business, child, and infant fares accurately', () => {
  const econReturn = computeTicketFareBreakdown(100000, 'return', 'economy', 2, 0, 0);
  assert.equal(econReturn.perAdultPkr, 185000);
  assert.equal(econReturn.subtotalPkr, 370000);
  assert.equal(econReturn.taxesAndFeesPkr, 29600);
  assert.equal(econReturn.totalPkr, 399600);

  const bizOneWayWithInfant = computeTicketFareBreakdown(
    100000,
    'one-way',
    'business',
    1,
    1,
    1
  );
  assert.equal(bizOneWayWithInfant.perAdultPkr, 245000);
  assert.equal(bizOneWayWithInfant.perChildPkr, 183750);
  assert.equal(bizOneWayWithInfant.perInfantPkr, 36750);
  assert.equal(bizOneWayWithInfant.subtotalPkr, 245000 + 183750 + 36750);
});

test('computeMultiCityFareBreakdown aggregates multi-leg one-way fares with infants', () => {
  const multi = computeMultiCityFareBreakdown([85000, 95000], 'economy', 2, 0, 1);
  assert.equal(multi.perAdultPkr, 180000);
  assert.equal(multi.perInfantPkr, 27000);
  assert.equal(multi.subtotalPkr, 180000 * 2 + 27000);
  assert.equal(multi.taxesAndFeesPkr, Math.round(387000 * 0.08));
});

test('findMatchingFlights returns Saudi Airways for ISB-JED and fallback connecting carriers for other pairs', () => {
  const isbJed = findMatchingFlights('ISB', 'JED');
  assert.ok(isbJed.length >= 2);
  assert.equal(isbJed[0].airline, 'Saudi Airways');

  const isbAuh = findMatchingFlights('ISB', 'AUH');
  assert.ok(isbAuh.length >= 1);
  assert.equal(isbAuh[0].airline, 'Etihad Airways');
  assert.equal(isbAuh[0].flightNumber, 'EY 303');

  assert.ok(isbJed.some((flight) => flight.airline === 'Etihad Airways'));

  const pewMed = findMatchingFlights('PEW', 'MED');
  assert.equal(pewMed.length, 2);
  assert.equal(pewMed[0].stops, 1);

  assert.deepEqual(findMatchingFlights('ISB', 'ISB'), []);
});

test('validateTicketBooking rejects invalid passport, same origin/destination, backward return date, and excess infants', () => {
  const res = validateTicketBooking({
    passengerName: 'Al',
    passportNumber: '12',
    email: 'bad',
    phone: '123',
    origin: 'ISB',
    destination: 'ISB',
    tripType: 'return',
    departureDate: '2027-02-15',
    returnDate: '2027-02-10',
    adults: 1,
    children: 0,
    infants: 2,
    cabinClass: 'economy',
    flightId: 'sv-isb-jed-direct',
  });

  assert.equal(res.valid, false);
  assert.ok(res.errors.passengerName);
  assert.ok(res.errors.passportNumber);
  assert.ok(res.errors.email);
  assert.ok(res.errors.phone);
  assert.ok(res.errors.destination);
  assert.ok(res.errors.returnDate);
  assert.ok(res.errors.infants);
});

test('validateTicketBooking accepts and sanitizes a valid Saudi Airways ISB-JED booking with infant', () => {
  const res = validateTicketBooking({
    passengerName: '  Ayesha Siddiqui  ',
    passportNumber: 'ab1234567',
    email: 'Ayesha.S@example.pk',
    phone: '+92 321 5550192',
    origin: 'ISB',
    destination: 'JED',
    tripType: 'return',
    departureDate: '2027-01-12',
    returnDate: '2027-02-02',
    adults: 2,
    children: 1,
    infants: 1,
    cabinClass: 'economy',
    flightId: 'sv-isb-jed-direct',
    notes: ' Window seat preferred ',
  });

  assert.equal(res.valid, true);
  assert.ok(res.sanitized);
  assert.equal(res.sanitized.passengerName, 'Ayesha Siddiqui');
  assert.equal(res.sanitized.passportNumber, 'AB1234567');
  assert.equal(res.sanitized.airline, 'Saudi Airways');
  assert.equal(res.sanitized.flightNumber, 'SV 723');
  assert.equal(res.sanitized.infants, 1);
  assert.ok(res.sanitized.totalFarePkr > 0);
});

test('validateTicketBooking validates multi-city itinerary legs cleanly', () => {
  const res = validateTicketBooking({
    passengerName: 'Hamza Raza',
    passportNumber: 'PK9988776',
    email: 'hamza@example.pk',
    phone: '+92 308 0002945',
    origin: 'ISB',
    destination: 'JED',
    tripType: 'multi-city',
    departureDate: '2027-01-12',
    adults: 2,
    children: 1,
    infants: 1,
    cabinClass: 'economy',
    flightId: 'multi',
    airline: 'Multi',
    flightNumber: 'Multi',
    multiCityLegs: [
      { id: 'leg-1', origin: 'ISB', destination: 'DXB', departureDate: '2027-01-12' },
      { id: 'leg-2', origin: 'DXB', destination: 'JED', departureDate: '2027-01-16' },
      { id: 'leg-3', origin: 'MED', destination: 'ISB', departureDate: '2027-01-30' },
    ],
  });

  assert.equal(res.valid, true);
  assert.ok(res.sanitized);
  assert.equal(res.sanitized.tripType, 'multi-city');
  assert.equal(res.sanitized.multiCityLegs?.length, 3);
  assert.ok(res.sanitized.totalFarePkr > 0);
});

test('formatTravelersSummary formats adults, children, and infants cleanly', () => {
  assert.equal(formatTravelersSummary(2, 1, 1), '2 Adults, 1 Child, 1 Infant');
  assert.equal(formatTravelersSummary(1, 0, 0), '1 Adult');
});

test('generateTicketReferenceCode produces AKT formatted code', () => {
  assert.equal(
    generateTicketReferenceCode(new Date('2026-12-01T00:00:00Z'), 75),
    'AKT-202612-0075'
  );
});
