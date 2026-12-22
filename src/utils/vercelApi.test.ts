import test from 'node:test';
import assert from 'node:assert/strict';
import { GET as healthGet, OPTIONS as healthOptions } from '../../api/health.ts';
import { GET as packagesGet, OPTIONS as packagesOptions } from '../../api/packages.ts';
import { POST as inquiriesPost, OPTIONS as inquiriesOptions } from '../../api/inquiries.ts';
import {
  GET as ticketsGet,
  POST as ticketsPost,
  OPTIONS as ticketsOptions,
} from '../../api/tickets.ts';

test('Vercel health endpoint returns ok and supports OPTIONS', async () => {
  const optRes = await healthOptions();
  assert.equal(optRes.status, 204);

  const getRes = await healthGet();
  assert.equal(getRes.status, 200);
  const body = (await getRes.json()) as { ok: boolean; timestamp: string };
  assert.equal(body.ok, true);
  assert.ok(typeof body.timestamp === 'string' && body.timestamp.length > 0);
});

test('Vercel packages endpoint returns curated Umrah packages', async () => {
  const optRes = await packagesOptions();
  assert.equal(optRes.status, 204);

  const res = await packagesGet();
  assert.equal(res.status, 200);
  const body = (await res.json()) as { packages: Array<{ id: string }> };
  assert.equal(body.packages.length, 2);
  assert.equal(body.packages[0].id, 'umrah-21-days');
  assert.equal(body.packages[1].id, 'umrah-15-days');
});

test('Vercel inquiries endpoint validates, blocks oversized payloads, and creates AK reference', async () => {
  const optRes = await inquiriesOptions();
  assert.equal(optRes.status, 204);

  const invalidJsonRes = await inquiriesPost(
    new Request('https://example.com/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{invalid',
    })
  );
  assert.equal(invalidJsonRes.status, 400);

  const oversizedRes = await inquiriesPost(
    new Request('https://example.com/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ notes: 'a'.repeat(110 * 1024) }),
    })
  );
  assert.equal(oversizedRes.status, 413);

  const invalidFieldsRes = await inquiriesPost(
    new Request('https://example.com/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName: 'A' }),
    })
  );
  assert.equal(invalidFieldsRes.status, 400);

  const validRes = await inquiriesPost(
    new Request('https://example.com/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        serviceType: 'umrah-packages',
        packageId: 'umrah-21-days',
        occupancy: 'quad',
        travelersCount: 2,
        departureMonth: 'January 2027',
        passportReady: true,
        fullName: 'Muhammad Bilal',
        email: 'bilal@example.pk',
        phone: '+92 308 0002945',
      }),
    })
  );
  assert.equal(validRes.status, 201);
  const body = (await validRes.json()) as {
    referenceCode: string;
    status: string;
    inquiry: { estimatedTotalPkr: number };
  };
  assert.match(body.referenceCode, /^AK-\d{6}-\d{4}$/);
  assert.equal(body.status, 'received');
  assert.equal(body.inquiry.estimatedTotalPkr, 345000 * 2);
});

test('Vercel tickets endpoint serves flights, blocks oversized payloads, and creates AKT reference', async () => {
  const optRes = await ticketsOptions();
  assert.equal(optRes.status, 204);

  const getRes = await ticketsGet();
  assert.equal(getRes.status, 200);
  const flightsBody = (await getRes.json()) as { flights: unknown[] };
  assert.ok(flightsBody.flights.length > 0);

  const oversizedRes = await ticketsPost(
    new Request('https://example.com/api/tickets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ notes: 'x'.repeat(110 * 1024) }),
    })
  );
  assert.equal(oversizedRes.status, 413);

  const validRes = await ticketsPost(
    new Request('https://example.com/api/tickets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        passengerName: 'Ayesha Siddiqui',
        passportNumber: 'AB1234567',
        email: 'ayesha@example.pk',
        phone: '+92 308 0002945',
        origin: 'ISB',
        destination: 'JED',
        tripType: 'return',
        departureDate: '2027-01-12',
        returnDate: '2027-02-02',
        adults: 2,
        children: 0,
        infants: 0,
        cabinClass: 'economy',
        flightId: 'sv-isb-jed-direct',
        airline: 'Saudi Airways',
        flightNumber: 'SV 723',
      }),
    })
  );
  assert.equal(validRes.status, 201);
  const bookingBody = (await validRes.json()) as {
    referenceCode: string;
    status: string;
  };
  assert.match(bookingBody.referenceCode, /^AKT-\d{6}-\d{4}$/);
  assert.equal(bookingBody.status, 'received');
});
