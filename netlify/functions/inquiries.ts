import { generateReferenceCode, validateInquiry } from '../../src/utils/inquiryLogic.ts';

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return Response.json(
      { message: 'Method not allowed.' },
      { status: 405, headers: { Allow: 'POST' } }
    );
  }

  try {
    const body = await req.json();
    const validation = validateInquiry(body ?? {});

    if (!validation.valid || !validation.sanitized) {
      return Response.json(
        {
          message: 'Please review the highlighted fields and try again.',
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    const referenceCode = generateReferenceCode();
    const record = {
      referenceCode,
      createdAt: new Date().toISOString(),
      ...validation.sanitized,
    };

    return Response.json(
      {
        referenceCode,
        status: 'received',
        inquiry: record,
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
