import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeTicketFareBreakdown,
  findMatchingFlights,
  generateTicketReferenceCode,
  validateTicketBooking,
} from './ticketingLogic.ts';

test('computeTicketFareBreakdown calculates return and business fares accurately', () => {
  const econReturn = computeTicketFareBreakdown(100000, 'return', 'economy', 2, 0);
  assert.equal(econReturn.perAdultPkr, 185000);
  assert.equal(econReturn.subtotalPkr, 370000);
  assert.equal(econReturn.taxesAndFeesPkr, 29600);
  assert.equal(econReturn.totalPkr, 399600);

  const bizOneWay = computeTicketFareBreakdown(100000, 'one-way', 'business', 1, 1);
  assert.equal(bizOneWay.perAdultPkr, 245000);
  assert.equal(bizOneWay.perChildPkr, 183750);
  assert.equal(bizOneWay.subtotalPkr, 428750);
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

test('validateTicketBooking rejects invalid passport, same origin/destination, and backward return date', () => {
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
    adults: 0,
    children: 0,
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
  assert.ok(res.errors.adults);
});

test('validateTicketBooking accepts and sanitizes a valid Saudi Airways ISB-JED booking', () => {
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
  assert.ok(res.sanitized.totalFarePkr > 0);
});

test('generateTicketReferenceCode produces AKT formatted code', () => {
  assert.equal(
    generateTicketReferenceCode(new Date('2026-12-01T00:00:00Z'), 75),
    'AKT-202612-0075'
  );
});
