import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePackageEstimate,
  formatPkr,
  generateReferenceCode,
  validateInquiry,
} from './inquiryLogic.ts';

test('calculatePackageEstimate computes exact PKR rates for 21-Days and 15-Days packages', () => {
  const est21 = calculatePackageEstimate('umrah-21-days', 'double', 2);
  assert.ok(est21);
  assert.equal(est21.perPersonPkr, 445000);
  assert.equal(est21.totalPkr, 890000);
  assert.equal(est21.formattedTotal, formatPkr(890000));

  const est15 = calculatePackageEstimate('umrah-15-days', 'quad', 4);
  assert.ok(est15);
  assert.equal(est15.perPersonPkr, 295000);
  assert.equal(est15.totalPkr, 1180000);
});

test('calculatePackageEstimate returns null for invalid package or occupancy', () => {
  assert.equal(calculatePackageEstimate('unknown-pkg', 'quad', 1), null);
  assert.equal(calculatePackageEstimate('umrah-15-days', 'suite', 1), null);
});

test('validateInquiry rejects missing or malformed fields', () => {
  const result = validateInquiry({
    fullName: 'Al',
    email: 'not-an-email',
    phone: '12345',
    packageId: 'invalid',
    occupancy: 'quad',
    travelersCount: 0,
    departureMonth: '',
    passportReady: false,
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.packageId);
  assert.ok(result.errors.travelersCount);
  assert.ok(result.errors.departureMonth);
});

test('validateInquiry accepts and sanitizes a valid Umrah consultation request', () => {
  const result = validateInquiry({
    fullName: '  Tariq Mahmood  ',
    email: 'Tariq.Mahmood@example.pk ',
    phone: '+92 300 5551234',
    packageId: 'umrah-21-days',
    occupancy: 'triple',
    travelersCount: 3,
    departureMonth: 'January 2027',
    passportReady: true,
    notes: ' Traveling with elderly parents. ',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.ok(result.sanitized);
  assert.equal(result.sanitized.fullName, 'Tariq Mahmood');
  assert.equal(result.sanitized.email, 'tariq.mahmood@example.pk');
  assert.equal(
    result.sanitized.packageTitle,
    '21-Days Umrah Package from Islamabad to Jeddah with Saudi Airways'
  );
  assert.equal(result.sanitized.estimatedTotalPkr, 385000 * 3);
  assert.equal(result.sanitized.notes, 'Traveling with elderly parents.');
});

test('validateInquiry accepts non-Umrah services such as Hotel Booking, Tour Packages, Travel Insurance, and Ziyarats', () => {
  const hotelReq = validateInquiry({
    serviceType: 'hotel-booking',
    serviceOption: 'Makkah al-Mukarramah — Haram View',
    fullName: 'Bilal Ahmed',
    email: 'bilal@example.pk',
    phone: '+92 309 7862945',
    travelersCount: 4,
    departureMonth: 'February 2027',
    passportReady: true,
  });

  assert.equal(hotelReq.valid, true);
  assert.equal(hotelReq.sanitized?.serviceType, 'hotel-booking');
  assert.equal(hotelReq.sanitized?.serviceLabel, 'Hotel Booking');
  assert.equal(hotelReq.sanitized?.packageTitle, 'Hotel Booking — Makkah al-Mukarramah — Haram View');

  const ziyaratReq = validateInquiry({
    serviceType: 'ziyarats',
    serviceOption: 'Makkah & Madinah Guided Ziyarats',
    fullName: 'Sana Ullah',
    email: 'sana@example.pk',
    phone: '+92 308 0002945',
    travelersCount: 6,
    departureMonth: 'March 2027 (Ramadan)',
    passportReady: true,
  });
  assert.equal(ziyaratReq.valid, true);
  assert.equal(ziyaratReq.sanitized?.serviceType, 'ziyarats');
});

test('generateReferenceCode produces predictable formatted code', () => {
  const code = generateReferenceCode(new Date('2026-12-01T10:00:00Z'), 42);
  assert.equal(code, 'AK-202612-0042');
});
