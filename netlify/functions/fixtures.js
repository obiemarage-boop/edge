// Netlify Function: proxies football-data.org so the API key never reaches
// the browser, and caches the response for COMP_CACHE_TTL_MS to stay under
// the free-tier rate limit (10 req/min) when multiple clients are polling.
//
// Requires the FOOTBALL_DATA_API_KEY environment variable to be set in the
// Netlify project (Site configuration -> Environment variables). Without
// it, this function returns 501 and the frontend falls back to the static
// sample fixtures in src/data.js.

const API_BASE = 'https://api.football-data.org/v4';

// football-data.org competition codes mapped to this app's compId scheme.
// International tournaments (WC, EURO, COPA) aren't included here: the free
// tier only exposes them during the tournament window, so they're omitted
// and the app's static sample fixtures cover that case instead.
const COMPETITIONS = [
  { code: 'PL', compId: 'PL' },
  { code: 'PD', compId: 'LL' },
  { code: 'SA', compId: 'SA' },
  { code: 'BL1', compId: 'BL' },
  { code: 'FL1', compId: 'L1' },
  { code: 'CL', compId: 'UCL' },
];

const CACHE_TTL_MS = 60_000;
let cache = { at: 0, body: null };

function dateRange() {
  const from = new Date(Date.now() - 24 * 3600_000).toISOString().slice(0, 10);
  const to = new Date(Date.now() + 3 * 24 * 3600_000).toISOString().slice(0, 10);
  return { from, to };
}

async function fetchCompetition(code, token, from, to) {
  const url = `${API_BASE}/competitions/${code}/matches?dateFrom=${from}&dateTo=${to}`;
  const res = await fetch(url, { headers: { 'X-Auth-Token': token } });
  if (!res.ok) return [];
  const json = await res.json();
  return json.matches || [];
}

function normalize(match, compId) {
  return {
    id: `live-${match.id}`,
    utcDate: match.utcDate,
    status: match.status,
    compId,
    venue: match.venue || null,
    home: { name: match.homeTeam?.name, code: match.homeTeam?.tla },
    away: { name: match.awayTeam?.name, code: match.awayTeam?.tla },
    scoreHome: match.score?.fullTime?.home ?? match.score?.halfTime?.home ?? null,
    scoreAway: match.score?.fullTime?.away ?? match.score?.halfTime?.away ?? null,
  };
}

export default async (req) => {
  const token = process.env.FOOTBALL_DATA_API_KEY;
  if (!token) {
    return new Response(JSON.stringify({ error: 'FOOTBALL_DATA_API_KEY not configured' }), {
      status: 501,
      headers: { 'content-type': 'application/json' },
    });
  }

  if (Date.now() - cache.at < CACHE_TTL_MS && cache.body) {
    return new Response(cache.body, { headers: { 'content-type': 'application/json' } });
  }

  const { from, to } = dateRange();
  const results = await Promise.all(
    COMPETITIONS.map(({ code, compId }) =>
      fetchCompetition(code, token, from, to)
        .then(matches => matches.map(m => normalize(m, compId)))
        .catch(() => [])
    )
  );

  const fixtures = results.flat();
  const body = JSON.stringify({ fetchedAt: new Date().toISOString(), fixtures });
  cache = { at: Date.now(), body };

  return new Response(body, { headers: { 'content-type': 'application/json' } });
};
