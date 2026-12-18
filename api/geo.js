// Returns the visitor's approximate location, which Vercel derives from the
// request's IP address and passes in x-vercel-ip-* headers. Nothing is stored.
export const config = { runtime: 'edge' };

export default function handler(request) {
  const h = request.headers;
  const lat = parseFloat(h.get('x-vercel-ip-latitude'));
  const lng = parseFloat(h.get('x-vercel-ip-longitude'));
  const city = h.get('x-vercel-ip-city');
  const body = Number.isFinite(lat) && Number.isFinite(lng)
    ? {
        lat,
        lng,
        city: city ? decodeURIComponent(city) : null,
        region: h.get('x-vercel-ip-country-region'),
        country: h.get('x-vercel-ip-country'),
      }
    : { error: 'unknown' };

  return new Response(JSON.stringify(body), {
    headers: {
      'content-type': 'application/json',
      // Per-visitor answer: never cache it in a shared cache.
      'cache-control': 'private, no-store',
    },
  });
}
