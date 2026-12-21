// Reads the public GitHub contribution calendar and returns it as JSON.
// Cached at Vercel's edge for six hours so GitHub is hit only a few times a day.
export const config = { runtime: 'edge' };

const USER = 'Manoharreddi2';

export function parseContributions(html) {
  const counts = {};
  const tipRe = /<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*([^<]*)<\/tool-tip>/g;
  for (let m; (m = tipRe.exec(html)); ) {
    const n = m[2].match(/^([\d,]+)\s+contribution/);
    counts[m[1]] = n ? parseInt(n[1].replace(/,/g, ''), 10) : 0;
  }

  const days = [];
  const cellRe = /<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g;
  for (let m; (m = cellRe.exec(html)); ) {
    const tag = m[0];
    const date = tag.match(/data-date="([^"]+)"/)[1];
    const level = parseInt((tag.match(/data-level="(\d)"/) || [])[1] || '0', 10);
    const id = (tag.match(/\bid="([^"]+)"/) || [])[1];
    days.push({ date, level, count: id && id in counts ? counts[id] : null });
  }
  days.sort((a, b) => (a.date < b.date ? -1 : 1));

  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in the last year/);
  const total = totalMatch
    ? parseInt(totalMatch[1].replace(/,/g, ''), 10)
    : days.reduce((s, d) => s + (d.count || 0), 0);

  return { user: USER, total, days };
}

export default async function handler() {
  try {
    const res = await fetch(`https://github.com/users/${USER}/contributions`, {
      headers: { 'user-agent': 'portfolio-contributions', accept: 'text/html' },
    });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const data = parseContributions(await res.text());
    if (data.days.length < 7) throw new Error('No calendar found');
    return new Response(JSON.stringify(data), {
      headers: {
        'content-type': 'application/json',
        'cache-control': 'public, s-maxage=21600, stale-while-revalidate=86400',
      },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'unavailable' }), {
      status: 502,
      headers: { 'content-type': 'application/json', 'cache-control': 'public, s-maxage=600' },
    });
  }
}
