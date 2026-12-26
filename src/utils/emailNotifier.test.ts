import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_BOOKING_EMAIL,
  buildInquiryEmail,
  buildTicketEmail,
  escapeHtml,
  getNotificationRecipient,
  sanitizeEmailAddress,
  sanitizeHeaderValue,
  sendBookingNotificationEmail,
} from './emailNotifier.ts';
import { POST as inquiriesPost } from '../../api/inquiries.ts';
import { POST as ticketsPost } from '../../api/tickets.ts';

test('escapeHtml neutralizes HTML tags, quotes, and ampersands', () => {
  assert.equal(
    escapeHtml(`<script>alert("x'&y")</script>`),
    '&lt;script&gt;alert(&quot;x&#39;&amp;y&quot;)&lt;/script&gt;'
  );
});

test('sanitizeHeaderValue strips CR/LF and control characters', () => {
  assert.equal(
    sanitizeHeaderValue('New Inquiry\r\nBcc: attacker@evil.test\t\x00'),
    'New Inquiry Bcc: attacker@evil.test'
  );
});

test('sanitizeEmailAddress validates safe email addresses only', () => {
  assert.equal(sanitizeEmailAddress('Client@Example.PK '), 'client@example.pk');
  assert.equal(sanitizeEmailAddress('bad\r\nBcc:evil@example.com'), undefined);
  assert.equal(sanitizeEmailAddress('Name <a@example.com>'), undefined);
  assert.equal(sanitizeEmailAddress('not-an-email'), undefined);
});

test('getNotificationRecipient defaults to info.abrekaramtravels@gmail.com', () => {
  assert.equal(DEFAULT_BOOKING_EMAIL, 'info.abrekaramtravels@gmail.com');
  assert.equal(getNotificationRecipient(undefined), 'info.abrekaramtravels@gmail.com');
  assert.equal(getNotificationRecipient('invalid'), 'info.abrekaramtravels@gmail.com');
  assert.equal(
    getNotificationRecipient('desk@abrekaram.pk'),
    'desk@abrekaram.pk'
  );
});

test('buildInquiryEmail includes Umrah duration, cities, sharing occupancy, escapes HTML, and omits prices', () => {
  const email = buildInquiryEmail({
    referenceCode: 'AK-202612-1042',
    createdAt: '2026-12-26T10:00:00.000Z',
    serviceType: 'umrah-packages',
    serviceLabel: 'Umrah Packages',
    serviceOption: '21-Days Umrah Package from Islamabad to Jeddah with Saudi Airways',
    fullName: 'Tariq Mahmood\r\nBcc: injected@test.com',
    email: 'tariq@example.pk',
    phone: '+92 308 0002945',
    packageId: 'umrah-21-days',
    packageTitle: '21-Days Umrah Package from Islamabad to Jeddah with Saudi Airways',
    occupancy: 'sharing',
    travelersCount: 3,
    departureMonth: 'January 2027',
    passportReady: true,
    notes: '<b>Need wheelchair</b>',
    estimatedTotalPkr: 1035000,
    duration: '21 Days',
    departureCity: 'Islamabad (Pakistan)',
    arrivalCity: 'Jeddah (Saudi Arabia)',
  });

  assert.equal(email.subject.includes('\r'), false);
  assert.equal(email.subject.includes('\n'), false);
  assert.equal(email.replyTo, 'tariq@example.pk');
  assert.match(email.text, /Duration: 21 Days/);
  assert.match(email.text, /Room Occupancy: Sharing/);
  assert.match(email.text, /Departure City: Islamabad \(Pakistan\)/);
  assert.match(email.text, /Arrival City: Jeddah \(Saudi Arabia\)/);
  assert.doesNotMatch(email.text, /1,035,000|1035000|PKR/);
  assert.match(email.html, /&lt;b&gt;Need wheelchair&lt;\/b&gt;/);
  assert.doesNotMatch(email.html, /<b>Need wheelchair<\/b>/);
});

test('buildInquiryEmail for Air Ticket includes airport names, pax breakdown, and dates', () => {
  const email = buildInquiryEmail({
    referenceCode: 'AK-202612-2099',
    createdAt: '2026-12-26T10:05:00.000Z',
    serviceType: 'air-ticket',
    serviceLabel: 'Air Ticket',
    serviceOption: 'Saudi Airways — Islamabad / Lahore / Karachi to Jeddah or Madinah',
    fullName: 'Sana Khan',
    email: 'sana@example.pk',
    phone: '+92 309 7862945',
    packageId: 'umrah-21-days',
    packageTitle: 'Air Ticket — Saudi Airways',
    occupancy: 'quad',
    travelersCount: 4,
    departureMonth: '2027-02-10',
    passportReady: true,
    notes: '',
    estimatedTotalPkr: 0,
    departureCity: 'ISB',
    arrivalCity: 'JED',
    adults: 2,
    children: 1,
    infants: 1,
    departureDate: '2027-02-10',
    returnDate: '2027-02-24',
  });

  assert.match(email.text, /Islamabad International Airport \(ISB\)/);
  assert.match(email.text, /King Abdulaziz International Airport, Jeddah \(JED\)/);
  assert.match(email.text, /2 Adults, 1 Child, 1 Infant/);
  assert.match(email.text, /Departure Date: 2027-02-10/);
  assert.match(email.text, /Return Date: 2027-02-24/);
});

test('buildTicketEmail includes full official airport names for multi-city legs and omits prices', () => {
  const email = buildTicketEmail({
    referenceCode: 'AKT-202612-8841',
    createdAt: '2026-12-26T10:10:00.000Z',
    passengerName: 'Usman Raza',
    passportNumber: 'AB1234567',
    email: 'usman@example.pk',
    phone: '+92 308 0002945',
    origin: 'ISB',
    destination: 'JED',
    tripType: 'multi-city',
    departureDate: '2027-01-12',
    returnDate: '',
    adults: 1,
    children: 1,
    infants: 0,
    cabinClass: 'business',
    flightId: 'ek-isb-dxb+sv-dxb-jed',
    airline: 'Emirates / Saudi Airways',
    flightNumber: 'EK 615 · SV 591',
    multiCityLegs: [
      {
        id: 'leg-1',
        origin: 'ISB',
        destination: 'DXB',
        departureDate: '2027-01-12',
        flightId: 'ek-isb-dxb-direct',
        airline: 'Emirates',
        flightNumber: 'EK 615',
      },
      {
        id: 'leg-2',
        origin: 'DXB',
        destination: 'JED',
        departureDate: '2027-01-16',
        flightId: 'sv-dxb-jed-conn',
        airline: 'Saudi Airways',
        flightNumber: 'SV 591',
      },
    ],
    notes: 'Window seat <please>',
    totalFarePkr: 540000,
  });

  assert.match(email.text, /Islamabad International Airport \(ISB\)/);
  assert.match(email.text, /Dubai International Airport \(DXB\)/);
  assert.match(email.text, /King Abdulaziz International Airport, Jeddah \(JED\)/);
  assert.match(email.text, /1 Adult, 1 Child/);
  assert.doesNotMatch(email.text, /540,000|540000|PKR/);
  assert.match(email.html, /Window seat &lt;please&gt;/);
});

test('sendBookingNotificationEmail degrades gracefully when no provider credentials are set', async () => {
  const savedResend = process.env.RESEND_API_KEY;
  const savedUser = process.env.SMTP_USER;
  const savedPass = process.env.SMTP_PASS;
  delete process.env.RESEND_API_KEY;
  delete process.env.SMTP_USER;
  delete process.env.SMTP_PASS;

  try {
    const result = await sendBookingNotificationEmail({
      subject: 'Test Inquiry',
      text: 'Hello',
      html: '<p>Hello</p>',
      replyTo: 'guest@example.pk',
    });
    assert.deepEqual(result, {
      sent: false,
      provider: 'none',
      recipient: 'info.abrekaramtravels@gmail.com',
      reason: 'not_configured',
    });

    const inqRes = await inquiriesPost(
      new Request('https://example.com/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceType: 'umrah-packages',
          packageId: 'umrah-15-days',
          occupancy: 'sharing',
          travelersCount: 1,
          departureMonth: 'January 2027',
          passportReady: true,
          fullName: 'Hamza Qureshi',
          email: 'hamza@example.pk',
          phone: '+92 308 0002945',
        }),
      })
    );
    assert.equal(inqRes.status, 201);
    const inqBody = (await inqRes.json()) as {
      emailSent: boolean;
      notificationEmail: string;
    };
    assert.equal(inqBody.notificationEmail, 'info.abrekaramtravels@gmail.com');
    assert.equal(inqBody.emailSent, false);

    const tktRes = await ticketsPost(
      new Request('https://example.com/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          passengerName: 'Zainab Ali',
          passportNumber: 'CD9876543',
          email: 'zainab@example.pk',
          phone: '+92 308 0002945',
          origin: 'ISB',
          destination: 'DXB',
          tripType: 'one-way',
          departureDate: '2027-01-12',
          adults: 1,
          children: 0,
          infants: 0,
          cabinClass: 'economy',
          flightId: 'ek-isb-dxb-direct',
          airline: 'Emirates',
          flightNumber: 'EK 615',
        }),
      })
    );
    assert.equal(tktRes.status, 201);
    const tktBody = (await tktRes.json()) as {
      emailSent: boolean;
      notificationEmail: string;
    };
    assert.equal(tktBody.notificationEmail, 'info.abrekaramtravels@gmail.com');
    assert.equal(tktBody.emailSent, false);
  } finally {
    if (savedResend !== undefined) process.env.RESEND_API_KEY = savedResend;
    if (savedUser !== undefined) process.env.SMTP_USER = savedUser;
    if (savedPass !== undefined) process.env.SMTP_PASS = savedPass;
  }
});
