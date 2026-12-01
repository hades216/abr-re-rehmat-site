import { SCHEDULED_FLIGHTS } from '../../src/data/flightRoutes.ts';
import {
  generateTicketReferenceCode,
  validateTicketBooking,
} from '../../src/utils/ticketingLogic.ts';

export default async function handler(req: Request): Promise<Response> {
  if (req.method === 'GET') {
    return Response.json({ flights: SCHEDULED_FLIGHTS }, { status: 200 });
  }

  if (req.method !== 'POST') {
    return Response.json(
      { message: 'Method not allowed.' },
      { status: 405, headers: { Allow: 'GET, POST' } }
    );
  }

  try {
    const body = await req.json();
    const validation = validateTicketBooking(body ?? {});

    if (!validation.valid || !validation.sanitized) {
      return Response.json(
        {
          message: 'Please review the highlighted passenger or flight fields.',
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    const referenceCode = generateTicketReferenceCode();
    const record = {
      referenceCode,
      createdAt: new Date().toISOString(),
      ...validation.sanitized,
    };

    return Response.json(
      {
        referenceCode,
        status: 'received',
        booking: record,
      },
      { status: 201 }
    );
  } catch {
    return Response.json(
      { message: 'Invalid JSON request payload.' },
      { status: 400 }
    );
  }
}
