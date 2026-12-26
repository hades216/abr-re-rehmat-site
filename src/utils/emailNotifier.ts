import nodemailer from 'nodemailer';
import { formatAirportWithName } from '../data/flightRoutes.ts';
import type { SanitizedInquiry } from './inquiryLogic.ts';
import { formatTravelersSummary, type SanitizedTicketBooking } from './ticketingLogic.ts';

export const DEFAULT_BOOKING_EMAIL = 'info.abrekaramtravels@gmail.com';
const EMAIL_PATTERN = /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]{2,}$/;
const AIRPORT_CODE_PATTERN = /^[A-Z]{3}$/;

export interface StoredInquiryRecord extends SanitizedInquiry {
  referenceCode: string;
  createdAt: string;
}

export interface StoredTicketRecord extends SanitizedTicketBooking {
  referenceCode: string;
  createdAt: string;
}

export interface EmailMessageContent {
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}

export interface EmailDeliveryResult {
  sent: boolean;
  provider: 'resend' | 'smtp' | 'none';
  recipient: string;
  reason?: 'not_configured' | 'delivery_failed';
}

export function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeHeaderValue(value: unknown): string {
  return String(value ?? '')
    .replace(/[\r\n\x00-\x1f\x7f]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function sanitizeEmailAddress(value: unknown): string | undefined {
  const cleaned = sanitizeHeaderValue(value).toLowerCase();
  if (!cleaned || cleaned.length > 254 || !EMAIL_PATTERN.test(cleaned)) {
    return undefined;
  }
  return cleaned;
}

export function getNotificationRecipient(
  envValue: string | undefined = process.env.BOOKING_NOTIFICATION_EMAIL
): string {
  return sanitizeEmailAddress(envValue) ?? DEFAULT_BOOKING_EMAIL;
}

function formatAirportOrText(value: string): string {
  const trimmed = value.trim();
  if (AIRPORT_CODE_PATTERN.test(trimmed.toUpperCase())) {
    return formatAirportWithName(trimmed.toUpperCase());
  }
  return trimmed;
}

function capitalizeLabel(value: string): string {
  if (!value) return '';
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function buildEmailRows(
  heading: string,
  subtitle: string,
  referenceCode: string,
  rows: Array<{ label: string; value: string }>
): { text: string; html: string } {
  const safeRows = rows.filter((row) => row.value.trim().length > 0);
  const textLines = [
    'Abr E Karam Aviation Travel and Tours',
    heading,
    `Reference: ${referenceCode}`,
    '',
    ...safeRows.map((row) => `${row.label}: ${row.value}`),
    '',
    subtitle,
  ];

  const htmlRows = safeRows
    .map(
      (row) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e7e2d5;color:#52615b;font-size:13px;font-weight:600;width:36%;vertical-align:top;">
            ${escapeHtml(row.label)}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #e7e2d5;color:#15251f;font-size:14px;line-height:1.45;vertical-align:top;word-break:break-word;">
            ${escapeHtml(row.value)}
          </td>
        </tr>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#f6f3eb;font-family:Arial,Helvetica,sans-serif;color:#15251f;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px;margin:0 auto;background-color:#ffffff;border:1px solid #dfd7c5;border-radius:10px;overflow:hidden;">
      <tr>
        <td style="background-color:#0b3d2e;padding:22px 24px;border-bottom:4px solid #c9a227;">
          <p style="margin:0 0 6px 0;color:#e6c767;font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;">
            Abr E Karam Aviation Travel and Tours
          </p>
          <h1 style="margin:0;color:#ffffff;font-size:21px;font-weight:700;line-height:1.3;">
            ${escapeHtml(heading)}
          </h1>
          <p style="margin:8px 0 0 0;color:#d6e4de;font-size:13px;">
            Reference Code: <strong style="color:#ffffff;">${escapeHtml(referenceCode)}</strong>
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding:18px 24px 6px 24px;">
          <p style="margin:0;color:#41524c;font-size:14px;line-height:1.5;">
            ${escapeHtml(subtitle)}
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding:12px 24px 20px 24px;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #e7e2d5;border-radius:6px;border-collapse:collapse;">
            ${htmlRows}
          </table>
        </td>
      </tr>
      <tr>
        <td style="background-color:#f9f7f2;padding:14px 24px;border-top:1px solid #e7e2d5;color:#62706b;font-size:12px;line-height:1.5;">
          Reply directly to this email to respond to the client. Desk quotes and PNR confirmations are shared directly by Abr E Karam Aviation, Gulberg Greens, Islamabad.
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { text: textLines.join('\n'), html };
}

export function buildInquiryEmail(record: StoredInquiryRecord): EmailMessageContent {
  const isUmrah = record.serviceType === 'umrah-packages';
  const isAirTicket = record.serviceType === 'air-ticket';

  const rows: Array<{ label: string; value: string }> = [
    { label: 'Reference Code', value: record.referenceCode },
    { label: 'Submitted At (UTC)', value: record.createdAt },
    { label: 'Service Category', value: record.serviceLabel },
    { label: isUmrah ? 'Selected Package' : 'Service Preference', value: record.serviceOption },
  ];

  if (isUmrah) {
    if (record.duration) rows.push({ label: 'Duration', value: record.duration });
    rows.push({ label: 'Room Occupancy', value: capitalizeLabel(record.occupancy) });
    if (record.departureCity) rows.push({ label: 'Departure City', value: record.departureCity });
    if (record.arrivalCity) rows.push({ label: 'Arrival City', value: record.arrivalCity });
    rows.push({ label: 'Pilgrims', value: String(record.travelersCount) });
    rows.push({ label: 'Departure Window', value: record.departureMonth });
  } else if (isAirTicket) {
    if (record.departureCity) {
      rows.push({ label: 'Departure', value: formatAirportOrText(record.departureCity) });
    }
    if (record.arrivalCity) {
      rows.push({ label: 'Arrival', value: formatAirportOrText(record.arrivalCity) });
    }
    if (record.departureDate) rows.push({ label: 'Departure Date', value: record.departureDate });
    if (record.returnDate) rows.push({ label: 'Return Date', value: record.returnDate });
    if (record.adults !== undefined) {
      rows.push({
        label: 'Passengers',
        value: formatTravelersSummary(
          record.adults,
          record.children ?? 0,
          record.infants ?? 0
        ),
      });
    } else {
      rows.push({ label: 'Travelers', value: String(record.travelersCount) });
    }
    if (!record.departureDate && record.departureMonth) {
      rows.push({ label: 'Preferred Travel Window', value: record.departureMonth });
    }
  } else {
    rows.push({ label: 'Travelers', value: String(record.travelersCount) });
    rows.push({ label: 'Preferred Travel Window', value: record.departureMonth });
  }

  rows.push(
    { label: 'Passport Ready', value: record.passportReady ? 'Yes' : 'No / Pending' },
    { label: 'Full Name', value: record.fullName },
    { label: 'Phone / WhatsApp', value: record.phone },
    { label: 'Email Address', value: record.email },
    { label: 'Quote Status', value: 'Contact for Quote (Desk-confirmed)' }
  );

  if (record.notes) {
    rows.push({ label: 'Additional Notes', value: record.notes });
  }

  const subject = sanitizeHeaderValue(
    `New ${record.serviceLabel} Inquiry — ${record.referenceCode} (${record.fullName})`
  );
  const { text, html } = buildEmailRows(
    `New ${record.serviceLabel} Inquiry`,
    'A new consultation or booking inquiry has been submitted on the Abr E Karam Aviation website.',
    record.referenceCode,
    rows
  );

  return {
    subject,
    text,
    html,
    replyTo: sanitizeEmailAddress(record.email),
  };
}

export function buildTicketEmail(record: StoredTicketRecord): EmailMessageContent {
  const isMultiCity = record.tripType === 'multi-city' && Array.isArray(record.multiCityLegs);
  const tripLabel =
    record.tripType === 'multi-city'
      ? 'Multi-City'
      : record.tripType === 'one-way'
        ? 'One-Way'
        : 'Round-Trip';

  const rows: Array<{ label: string; value: string }> = [
    { label: 'Booking Reference', value: record.referenceCode },
    { label: 'Submitted At (UTC)', value: record.createdAt },
    { label: 'Trip Type', value: tripLabel },
    { label: 'Cabin Class', value: capitalizeLabel(record.cabinClass) },
    { label: 'Airline & Flight', value: `${record.airline} · ${record.flightNumber}` },
  ];

  if (isMultiCity && record.multiCityLegs) {
    record.multiCityLegs.forEach((leg, index) => {
      rows.push({
        label: `Flight ${index + 1}`,
        value: `${formatAirportWithName(leg.origin)} → ${formatAirportWithName(leg.destination)} (${leg.departureDate}) · ${leg.airline} ${leg.flightNumber}`,
      });
    });
  } else {
    rows.push({
      label: 'Departure Airport',
      value: formatAirportWithName(record.origin),
    });
    rows.push({
      label: 'Arrival Airport',
      value: formatAirportWithName(record.destination),
    });
    rows.push({ label: 'Departure Date', value: record.departureDate });
    if (record.returnDate) {
      rows.push({ label: 'Return Date', value: record.returnDate });
    }
  }

  rows.push(
    {
      label: 'Passengers',
      value: formatTravelersSummary(record.adults, record.children, record.infants),
    },
    { label: 'Lead Passenger Name', value: record.passengerName },
    { label: 'Passport Number', value: record.passportNumber },
    { label: 'Phone / WhatsApp', value: record.phone },
    { label: 'Email Address', value: record.email },
    { label: 'Fare Status', value: 'Contact for Fare (Desk-confirmed)' }
  );

  if (record.notes) {
    rows.push({ label: 'Additional Notes', value: record.notes });
  }

  const subject = sanitizeHeaderValue(
    `New Flight Booking Request — ${record.referenceCode} (${record.passengerName})`
  );
  const { text, html } = buildEmailRows(
    'New Flight Ticket Booking Request',
    'A passenger has requested a flight reservation through the Abr E Karam Aviation ticketing desk.',
    record.referenceCode,
    rows
  );

  return {
    subject,
    text,
    html,
    replyTo: sanitizeEmailAddress(record.email),
  };
}

function resolveFromAddress(configuredFrom: string | undefined, fallbackEmail: string): string {
  const safeConfigured = sanitizeHeaderValue(configuredFrom);
  if (safeConfigured && EMAIL_PATTERN.test(safeConfigured)) {
    return `Abr E Karam Aviation <${safeConfigured}>`;
  }
  if (
    safeConfigured &&
    /^[^<>\r\n"]+<[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]{2,}>$/.test(safeConfigured)
  ) {
    return safeConfigured;
  }
  return `Abr E Karam Aviation <${fallbackEmail}>`;
}

export async function sendBookingNotificationEmail(
  message: EmailMessageContent
): Promise<EmailDeliveryResult> {
  const recipient = getNotificationRecipient();
  const safeSubject = sanitizeHeaderValue(message.subject);
  const safeReplyTo = sanitizeEmailAddress(message.replyTo);

  const resendApiKey = (process.env.RESEND_API_KEY ?? '').trim();
  if (resendApiKey) {
    try {
      const fromAddress = resolveFromAddress(
        process.env.BOOKING_FROM_EMAIL,
        'onboarding@resend.dev'
      );
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipient],
          subject: safeSubject,
          text: message.text,
          html: message.html,
          ...(safeReplyTo ? { reply_to: safeReplyTo } : {}),
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        console.error(`Booking notification email rejected by Resend (status ${response.status}).`);
        return { sent: false, provider: 'resend', recipient, reason: 'delivery_failed' };
      }

      return { sent: true, provider: 'resend', recipient };
    } catch {
      console.error('Booking notification email delivery failed via Resend.');
      return { sent: false, provider: 'resend', recipient, reason: 'delivery_failed' };
    }
  }

  const smtpUser = sanitizeEmailAddress(process.env.SMTP_USER);
  const smtpPass = (process.env.SMTP_PASS ?? '').trim();
  if (smtpUser && smtpPass) {
    try {
      const smtpHost = sanitizeHeaderValue(process.env.SMTP_HOST) || 'smtp.gmail.com';
      const parsedPort = Number(process.env.SMTP_PORT);
      const smtpPort =
        Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535
          ? parsedPort
          : 465;

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 10000,
      });

      await transporter.sendMail({
        from: resolveFromAddress(process.env.BOOKING_FROM_EMAIL, smtpUser),
        to: recipient,
        subject: safeSubject,
        text: message.text,
        html: message.html,
        ...(safeReplyTo ? { replyTo: safeReplyTo } : {}),
      });

      return { sent: true, provider: 'smtp', recipient };
    } catch {
      console.error('Booking notification email delivery failed via SMTP.');
      return { sent: false, provider: 'smtp', recipient, reason: 'delivery_failed' };
    }
  }

  return { sent: false, provider: 'none', recipient, reason: 'not_configured' };
}
