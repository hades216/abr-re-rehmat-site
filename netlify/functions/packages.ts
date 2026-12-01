import { UMRAH_PACKAGES } from '../../src/data/umrahPackages.ts';

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'GET') {
    return Response.json(
      { message: 'Method not allowed.' },
      { status: 405, headers: { Allow: 'GET' } }
    );
  }

  return Response.json({ packages: UMRAH_PACKAGES }, { status: 200 });
}
