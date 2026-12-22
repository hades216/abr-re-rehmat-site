import { UMRAH_PACKAGES } from '../src/data/umrahPackages.ts';

export async function OPTIONS(): Promise<Response> {
  return new Response(null, {
    status: 204,
    headers: { Allow: 'GET, OPTIONS' },
  });
}

export async function GET(): Promise<Response> {
  return Response.json(
    { packages: UMRAH_PACKAGES },
    {
      status: 200,
      headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' },
    }
  );
}
