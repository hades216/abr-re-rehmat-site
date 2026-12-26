import {
  buildInquiryEmail,
  sendBookingNotificationEmail,
} from '../src/utils/emailNotifier.ts';
import { generateReferenceCode, validateInquiry } from '../src/utils/inquiryLogic.ts';

const MAX_BODY_BYTES = 100 * 1024;

export async function OPTIONS(): Promise<Response> {
  return new Response(null, {
    status: 204,
    headers: { Allow: 'POST, OPTIONS' },
  });
}

export async function POST(request: Request): Promise<Response> {
  const contentLength = Number(request.headers.get('content-length') ?? '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return Response.json(
      { message: 'Request payload is too large.' },
      { status: 413, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  let body: unknown;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
      return Response.json(
        { message: 'Request payload is too large.' },
        { status: 413, headers: { 'Cache-Control': 'no-store' } }
      );
    }
    body = JSON.parse(raw);
  } catch {
    return Response.json(
      { message: 'Invalid JSON request payload.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return Response.json(
      { message: 'Please submit a valid inquiry object.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const validation = validateInquiry(body as Record<string, unknown>);
  if (!validation.valid || !validation.sanitized) {
    return Response.json(
      {
        message: 'Please review the highlighted fields and try again.',
        errors: validation.errors,
      },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const referenceCode = generateReferenceCode();
  const record = {
    referenceCode,
    createdAt: new Date().toISOString(),
    ...validation.sanitized,
  };

  const emailResult = await sendBookingNotificationEmail(buildInquiryEmail(record));

  return Response.json(
    {
      referenceCode,
      status: 'received',
      emailSent: emailResult.sent,
      notificationEmail: emailResult.recipient,
      inquiry: record,
    },
    { status: 201, headers: { 'Cache-Control': 'no-store' } }
  );
}
